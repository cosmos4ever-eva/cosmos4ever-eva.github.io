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
    const gap=Math.max(1.15,Math.min(3.8,width/650)),step=Math.max(1,Math.round(gap*ratio));
    for(let y=0;y<atlas.height;y+=step)for(let x=0;x<atlas.width;x+=step){
      const seed=x+y*atlas.width;
      const px=Math.min(atlas.width-1,x+Math.floor(rand(seed+3)*step)),py=Math.min(atlas.height-1,y+Math.floor(rand(seed+5)*step));
      if(textPixels[(py*atlas.width+px)*4+3]>100)targets.push([(px+.15+rand(seed+8)*.7)/ratio,(py+.15+rand(seed+12)*.7)/ratio]);
      else if(textPixels[(y*atlas.width+x)*4+3]>100)targets.push([x/ratio,y/ratio]);
    }
    // Jittered, mask-checked destinations break the grid while preserving thin strokes.
    for(let i=targets.length-1;i>0;i--){const j=Math.floor(rand(i+19)*(i+1));[targets[i],targets[j]]=[targets[j],targets[i]];}
    if(!targets.length)throw new Error('Empty verse mask');
    const sw=Math.min(640,Math.round(width)),sh=Math.round(height*sw/width),sample=makeCanvas(sw,sh),s=sample.getContext('2d',{willReadFrequently:true});
    const scale=Math.max(sw/image.naturalWidth,sh/image.naturalHeight);
    const pos=getComputedStyle(image).objectPosition.split(' ');
    const ox=(sw-image.naturalWidth*scale)*parseFloat(pos[0])/100,oy=(sh-image.naturalHeight*scale)*parseFloat(pos[1])/100;
    s.drawImage(image,ox,oy,image.naturalWidth*scale,image.naturalHeight*scale);
    const pixels=s.getImageData(0,0,sw,sh).data,candidates=[];
    for(let y=0;y<sh;y+=2)for(let x=0;x<sw;x+=2){
      const px=Math.min(sw-1,x+Math.floor(rand(x+y*sw+6)*2)),py=Math.min(sh-1,y+Math.floor(rand(x+y*sw+15)*2));
      const k=(py*sw+px)*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2];
      if(Math.max(r,g,b)<38)continue;
      candidates.push({x:(px+rand(x+y*sw+23))/sw*width,y:(py+rand(x+y*sw+31))/sh*height,r,g,b});
    }
    for(let i=candidates.length-1;i>0;i--){const j=Math.floor(rand(i+67)*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
    const count=Math.min(width<650?7000:12000,candidates.length,targets.length);
    points=Array.from({length:count},(_,i)=>{
      const p=candidates[Math.floor(i*candidates.length/count)],t=targets[Math.floor(i*targets.length/count)];
      const angle=rand(i+7)*Math.PI*2,spread=(.14+rand(i+13)*.32)*Math.min(width,height);
      const mean=(p.r+p.g+p.b)/3;
      const channel=v=>Math.round(Math.min(255,Math.pow(Math.max(0,mean+(v-mean)*1.25)/255,.82)*255));
      const color=`rgb(${channel(p.r)},${channel(p.g)},${channel(p.b)})`;
      const grain=.32+Math.pow(rand(i+9),1.6)*1.15,kind=rand(i+51),rotation=rand(i+71)*Math.PI*2;
      return {...p,color,kind,rotation,ux:Math.cos(rotation),uy:Math.sin(rotation),alpha:.65+rand(i+55)*.35,textSize:gap*grain,tx:t[0],ty:t[1],sx:clamp((p.x+Math.cos(angle)*spread)/width)*width,sy:clamp((p.y+Math.sin(angle)*spread)/height)*height,seed:rand(i+41),size:Math.max(2.4,Math.sqrt(candidates.length*4*(width/sw)**2/count)*.83)*grain};
    });
    ready=true;hero.classList.add('morph-ready');
  }
  function fallback() {
    ready=false;canvas.hidden=true;hero.classList.remove('morph-ready');
    image.style.opacity=target?'0':'1';heading.classList.toggle('verse-fallback',!!target);
  }
  function draw(now) {
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    const scatter=ease(progress/.38),gather=ease((progress-.32)/.68);
    // Image and text atlas are sampling sources only; every visible mark is a particle.
    image.style.opacity='0';
    for(const p of points){
      const drift=(1-scatter)*Math.sin(now*.0007+p.seed*20)*1.3;
      const x=(p.x+(p.sx-p.x)*scatter)*(1-gather)+p.tx*gather+drift;
      const y=(p.y+(p.sy-p.y)*scatter)*(1-gather)+p.ty*gather+drift*.6;
      ctx.fillStyle=p.color;ctx.globalAlpha=p.alpha;
      const size=p.size+(p.textSize-p.size)*gather;
      if(p.kind<.78){
        // Fine sand: tiny uneven flecks, not a field of identical circles.
        ctx.beginPath();ctx.ellipse(x,y,size*.45,size*(.16+p.seed*.2),p.rotation,0,Math.PI*2);ctx.fill();
      }else if(p.kind<.975){
        const u=p.ux*size*.7,v=p.uy*size*.7;
        ctx.beginPath();ctx.moveTo(x+u,y+v);ctx.lineTo(x-u*.65-v*.4,y-v*.65+u*.4);ctx.lineTo(x-u*.3+v*.3,y-v*.3-u*.3);ctx.closePath();ctx.fill();
      }else{
        // Only a few points carry a soft halo; no full-canvas blur or shadow pass.
        ctx.globalAlpha=p.alpha*.12;ctx.beginPath();ctx.arc(x,y,size*1.2,0,Math.PI*2);ctx.fill();
        ctx.globalAlpha=p.alpha;ctx.fillRect(x-size*.3,y-size*.3,size*.6,size*.6);
      }
    }
    ctx.globalAlpha=1;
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
    if(!ready){progress=target;fallback();return;}
    if(reduced.matches){progress=target;draw(clock);return;}
    heading.classList.remove('verse-fallback');start();
  });
  async function init(){
    try{
      await Promise.all([image.decode(),document.fonts.load('100px "Motto Script"')]);
      if(!ctx)throw new Error('Canvas unavailable');
      prepare();canvas.hidden=false;
      draw(clock);if(!reduced.matches)start();
    }catch{fallback();}
  }
  window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!image.complete)return;try{prepare();canvas.hidden=false;draw(clock);if(!reduced.matches)start();}catch{fallback();}},180);});
  reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;progress=target;init();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else start();});
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(!inView){cancelAnimationFrame(frame);frame=0;}else start();},{threshold:0}).observe(hero);
  syncText();init();
})();
