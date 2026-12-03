(() => {
  const hero = document.querySelector('.hero');
  const image = document.querySelector('.astronaut-image');
  const button = document.querySelector('.touch-surface');
  const heading = document.querySelector('.hero-verse');
  const hint = document.querySelector('.touch-hint');
  if (!hero || !image || !button || !heading) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'morph-canvas'; canvas.setAttribute('aria-hidden', 'true');
  hero.append(canvas);
  const ctx = canvas.getContext('2d');
  let points = [], atlas, width, height, ratio, frame = 0, last = 0;
  let progress = 0, target = 0, ready = false, inView = true, timer, clock = 0;
  const clamp = t => Math.max(0, Math.min(1, t));
  const ease = t => { t = clamp(t); return t*t*(3-2*t); };
  const rand = n => { const v = Math.sin(n*127.1+311.7)*43758.5453; return v-Math.floor(v); };
  function makeCanvas(w,h) { const c=document.createElement('canvas'); c.width=w;c.height=h;return c; }
  function prepare() {
    const bounds=hero.getBoundingClientRect();width=bounds.width;height=bounds.height;
    ratio=Math.min(devicePixelRatio||1,1.5,1800/width);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    atlas=makeCanvas(canvas.width,canvas.height);
    const ink=atlas.getContext('2d',{willReadFrequently:true});ink.scale(ratio,ratio);
    ink.fillStyle='#fff5e8';ink.textAlign='center';ink.textBaseline='alphabetic';
    for(const line of heading.querySelectorAll('span')) {
      const style=getComputedStyle(line),r=line.getBoundingClientRect();
      ink.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      if('letterSpacing' in ink) ink.letterSpacing=style.letterSpacing;
      const m=ink.measureText(line.textContent),a=m.fontBoundingBoxAscent??parseFloat(style.fontSize)*.8,d=m.fontBoundingBoxDescent??parseFloat(style.fontSize)*.2;
      ink.fillText(line.textContent,r.left-bounds.left+r.width/2,r.top-bounds.top+(r.height-a-d)/2+a);
    }
    const textPixels=ink.getImageData(0,0,atlas.width,atlas.height).data,targets=[];
    for(let y=0;y<atlas.height;y+=2)for(let x=0;x<atlas.width;x+=2)if(textPixels[(y*atlas.width+x)*4+3]>100)targets.push([x/ratio,y/ratio]);
    if(!targets.length)throw new Error('Empty verse mask');
    const sw=Math.min(640,Math.round(width)),sh=Math.round(height*sw/width),sample=makeCanvas(sw,sh),s=sample.getContext('2d',{willReadFrequently:true});
    const scale=Math.max(sw/image.naturalWidth,sh/image.naturalHeight);
    const pos=getComputedStyle(image).objectPosition.split(' ');
    const ox=(sw-image.naturalWidth*scale)*parseFloat(pos[0])/100,oy=(sh-image.naturalHeight*scale)*parseFloat(pos[1])/100;
    s.drawImage(image,ox,oy,image.naturalWidth*scale,image.naturalHeight*scale);
    const pixels=s.getImageData(0,0,sw,sh).data,candidates=[];
    for(let y=0;y<sh;y+=2)for(let x=0;x<sw;x+=2){
      const k=(y*sw+x)*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2];
      if(Math.max(r,g,b)<38)continue;
      candidates.push({x:x/sw*width,y:y/sh*height,r,g,b});
    }
    const count=Math.min(width<650?7000:12000,candidates.length);
    points=Array.from({length:count},(_,i)=>{
      const p=candidates[Math.floor(i*candidates.length/count)],t=targets[Math.floor(rand(i+19)*targets.length)];
      const angle=rand(i+7)*Math.PI*2,spread=(.14+rand(i+13)*.32)*Math.min(width,height);
      return {...p,tx:t[0],ty:t[1],sx:clamp((p.x+Math.cos(angle)*spread)/width)*width,sy:clamp((p.y+Math.sin(angle)*spread)/height)*height,seed:rand(i+41),size:.8+rand(i+9)*1.3};
    });
    ready=true;hero.classList.add('morph-ready');
  }
  function fallback() {
    ready=false;canvas.hidden=true;hero.classList.remove('morph-ready');
    image.style.opacity=target?'0':'1';heading.classList.toggle('verse-fallback',!!target);
  }
  function draw(now) {
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    const scatter=ease(progress/.38),gather=ease((progress-.32)/.68),solid=ease((progress-.88)/.12);
    // The photograph supplies fine details at rest; it vanishes as its sampled points leave.
    image.style.opacity=String(.88*(1-ease(progress/.22)));
    if(progress===1){ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(atlas,0,0);return;}
    for(const p of points){
      const drift=(1-scatter)*Math.sin(now*.0007+p.seed*20)*1.3;
      const x=(p.x+(p.sx-p.x)*scatter)*(1-gather)+p.tx*gather+drift;
      const y=(p.y+(p.sy-p.y)*scatter)*(1-gather)+p.ty*gather+drift*.6;
      const r=Math.round(p.r+(255-p.r)*gather),g=Math.round(p.g+(245-p.g)*gather),b=Math.round(p.b+(232-p.b)*gather);
      ctx.fillStyle=`rgb(${r},${g},${b})`;ctx.globalAlpha=(.55+p.seed*.4)*(1-solid*.7);
      ctx.fillRect(x,y,p.size,p.size);
    }
    ctx.globalAlpha=1;
    if(solid){ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=solid;ctx.drawImage(atlas,0,0);ctx.globalAlpha=1;}
  }
  function tick(now) {
    frame=0;
    if(document.hidden||!inView||!ready||reduced.matches)return;
    if(!last)last=now;
    const dt=Math.min(now-last,70);
    if(dt>=32){
      last=now;clock+=dt;
      if(progress!==target)progress=target>progress?Math.min(target,progress+dt/5200):Math.max(target,progress-dt/5200);
      draw(clock);
    }
    if(progress!==1||target!==1)frame=requestAnimationFrame(tick);
  }
  function start(){if(!frame&&ready&&!reduced.matches&&!document.hidden&&inView){last=0;frame=requestAnimationFrame(tick);}}
  function syncText(){
    button.setAttribute('aria-expanded',String(!!target));
    button.querySelector('.sr-only').textContent=target?'轻触，让诗句重聚成宇航员':'轻触，让宇航员散成星尘，聚成诗句';
    hint.firstChild.textContent=target?'再轻触，回到星际':'轻触，让星尘写成诗';
  }
  button.addEventListener('click',()=>{
    target=1-target;syncText();
    if(reduced.matches||!ready){progress=target;fallback();return;}
    heading.classList.remove('verse-fallback');start();
  });
  async function init(){
    try{
      await Promise.all([image.decode(),document.fonts.load('100px "Motto Script"')]);
      if(!ctx)throw new Error('Canvas unavailable');
      prepare();canvas.hidden=false;
      if(reduced.matches){fallback();return;}
      draw(clock);start();
    }catch{fallback();}
  }
  window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!image.complete)return;try{prepare();if(reduced.matches)fallback();else{canvas.hidden=false;draw(clock);start();}}catch{fallback();}},180);});
  reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;progress=target;init();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else start();});
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(!inView){cancelAnimationFrame(frame);frame=0;}else start();},{threshold:0}).observe(hero);
  syncText();init();
})();
