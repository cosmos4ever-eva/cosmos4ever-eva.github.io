(() => {
  const hero = document.querySelector('.hero');
  const image = document.querySelector('.astronaut-image');
  const button = document.querySelector('.touch-surface');
  const heading = document.querySelector('.hero-verse');
  const world=document.querySelector('.helmet-world'),back=document.querySelector('.world-back');
  if (!hero || !image || !button || !heading) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const orbit=world.querySelector('.planet-orbit'),planetImage=orbit.querySelector('img');
  const planetCanvas=document.createElement('canvas');
  planetCanvas.className='planet-pixels';planetCanvas.width=440;planetCanvas.height=440;
  planetCanvas.setAttribute('aria-hidden','true');planetCanvas.hidden=true;orbit.append(planetCanvas);
  const planetCtx=planetCanvas.getContext('2d'),planetAtlas=new Image();
  let planetFrames=null;
  planetAtlas.src='assets/pixel-planet-frames.png';
  planetAtlas.decode().then(()=>{
    if(!planetCtx)return;
    const buffer=makeCanvas(6000,100),ink=buffer.getContext('2d',{willReadFrequently:true});
    ink.drawImage(planetAtlas,0,0);planetFrames=ink.getImageData(0,0,6000,100).data;
    planetImage.hidden=true;planetCanvas.hidden=false;drawPlanet(clock);
  }).catch(()=>{}); // Keep the original GIF if the frame atlas cannot load.
  function drawPlanet(now){
    if(!planetFrames)return;
    const t=reduced.matches?0:now*.001,frameIndex=reduced.matches?0:Math.floor(now/510)%60;
    const assemble=reduced.matches?1:ease((progress-.12)/.32);
    planetCtx.clearRect(0,0,440,440);
    for(let y=0;y<100;y++)for(let x=0;x<100;x++){
      const k=(y*6000+frameIndex*100+x)*4;
      if(planetFrames[k+3]<128)continue;
      const seed=rand(x+y*100),phase=seed*Math.PI*2;
      const drift=reduced.matches?0:Math.sin(t*.3+phase)*.28;
      const scatter=(1-assemble)*14;
      const px=20+x*4+(drift+Math.cos(phase)*scatter)*4;
      const py=20+y*4+(Math.cos(t*.26+phase)*.22+Math.sin(phase)*scatter)*4;
      planetCtx.fillStyle=`rgb(${planetFrames[k]},${planetFrames[k+1]},${planetFrames[k+2]})`;
      planetCtx.globalAlpha=.92;planetCtx.fillRect(px,py,3.45,3.45);
    }
    planetCtx.globalAlpha=1;
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'morph-canvas'; canvas.setAttribute('aria-hidden', 'true');
  hero.append(canvas);
  const ctx = canvas.getContext('2d');
  let portraitPixels=[],pixelSize=5;
  let points = [],visor={x:0,y:0,rx:1,ry:1},atlas, width, height, ratio, frame = 0, last = 0;
  const pointer={x:0,y:0,active:false};
  let down=null,suppressClick=false;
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
    const letterLines=[];let letterCount=0;
    for(const line of heading.querySelectorAll('span')) {
      const style=getComputedStyle(line),r=line.getBoundingClientRect();
      ink.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      if('letterSpacing' in ink) ink.letterSpacing=style.letterSpacing;
      const m=ink.measureText(line.textContent),a=m.fontBoundingBoxAscent??parseFloat(style.fontSize)*.8,d=m.fontBoundingBoxDescent??parseFloat(style.fontSize)*.2;
      ink.fillText(line.textContent,r.left-bounds.left+r.width/2,r.top-bounds.top+(r.height-a-d)/2+a);
      const left=r.left-bounds.left+(r.width-m.width)/2,letters=[];
      let prefix='';
      for(const ch of line.textContent){
        const from=ink.measureText(prefix).width;prefix+=ch;const to=ink.measureText(prefix).width;
        if(ch.trim())letters.push({center:left+(from+to)/2,order:letterCount++});
      }
      letterLines.push({center:r.top-bounds.top+r.height/2,letters});
    }
    const textPixels=ink.getImageData(0,0,atlas.width,atlas.height).data,targets=[];
    const textCell=Math.max(3,Math.round(width/300)),step=Math.max(1,Math.round(textCell*ratio));
    for(let y=0;y<atlas.height;y+=step)for(let x=0;x<atlas.width;x+=step){
      const px=Math.min(atlas.width-1,x+Math.floor(step/2)),py=Math.min(atlas.height-1,y+Math.floor(step/2));
      if(textPixels[(py*atlas.width+px)*4+3]>100)targets.push([px/ratio,py/ratio]);
    }
    for(const t of targets){
      const line=letterLines.reduce((best,line)=>Math.abs(line.center-t[1])<Math.abs(best.center-t[1])?line:best);
      const letter=line.letters.reduce((best,letter)=>Math.abs(letter.center-t[0])<Math.abs(best.center-t[0])?letter:best);
      t.push(letter.order/Math.max(1,letterCount-1)*.68);
    }
    // Jittered, mask-checked destinations break the grid while preserving thin strokes.
    for(let i=targets.length-1;i>0;i--){const j=Math.floor(rand(i+19)*(i+1));[targets[i],targets[j]]=[targets[j],targets[i]];}
    if(!targets.length)throw new Error('Empty verse mask');
    const sw=Math.min(900,Math.round(width)),sh=Math.round(height*sw/width),sample=makeCanvas(sw,sh),s=sample.getContext('2d',{willReadFrequently:true});
    const scale=Math.max(sw/image.naturalWidth,sh/image.naturalHeight);
    const pos=getComputedStyle(image).objectPosition.split(' ');
    const ox=(sw-image.naturalWidth*scale)*parseFloat(pos[0])/100,oy=(sh-image.naturalHeight*scale)*parseFloat(pos[1])/100;
    s.drawImage(image,ox,oy,image.naturalWidth*scale,image.naturalHeight*scale);
    const projection=width/sw;
    visor={x:(ox+image.naturalWidth*scale*.68)*projection,y:(oy+image.naturalHeight*scale*.46)*projection,rx:image.naturalWidth*scale*.145*projection,ry:image.naturalHeight*scale*.225*projection};
    // Sample on a fixed pixel grid and use a compact ivory / slate / gold palette.
    pixelSize=Math.max(4,Math.round(width/210));
    const pw=Math.ceil(width/pixelSize),ph=Math.ceil(height/pixelSize);
    const pixelMap=makeCanvas(pw,ph),pixelInk=pixelMap.getContext('2d',{willReadFrequently:true});
    pixelInk.drawImage(sample,0,0,pw,ph);
    const rgba=pixelInk.getImageData(0,0,pw,ph).data;
    const palette=[[17,19,25],[35,39,51],[55,61,78],[79,87,107],[111,121,143],[149,157,172],[186,188,187],[218,217,205],[247,239,215],[255,245,221],[104,75,42],[159,111,49],[207,161,76],[247,218,137],[44,67,112],[74,107,160]];
    portraitPixels=[];
    for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){
      const k=(y*pw+x)*4,r=rgba[k],g=rgba[k+1],b=rgba[k+2];
      if(Math.max(r,g,b)<30)continue;
      const color=palette.reduce((best,c)=>{
        const distance=v=>(v[0]-r)**2+(v[1]-g)**2+(v[2]-b)**2;
        return distance(c)<distance(best)?c:best;
      });
      portraitPixels.push({x:x*pixelSize,y:y*pixelSize,color:`rgb(${color.join(',')})`,seed:rand(x+y*pw),dx:0,dy:0});
    }
    const pixels=s.getImageData(0,0,sw,sh).data,candidates=[];
    for(let y=0;y<sh;y+=2)for(let x=0;x<sw;x+=2){
      const px=Math.min(sw-1,x+Math.floor(rand(x+y*sw+6)*2)),py=Math.min(sh-1,y+Math.floor(rand(x+y*sw+15)*2));
      const k=(py*sw+px)*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2];
      if(Math.max(r,g,b)<38)continue;
      candidates.push({x:(px+rand(x+y*sw+23))/sw*width,y:(py+rand(x+y*sw+31))/sh*height,r,g,b});
    }
    for(let i=candidates.length-1;i>0;i--){const j=Math.floor(rand(i+67)*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
    const count=Math.min(width<650?14000:24000,candidates.length,targets.length);
    points=Array.from({length:count},(_,i)=>{
      const p=candidates[Math.floor(i*candidates.length/count)],t=targets[Math.floor(i*targets.length/count)];
      const mean=(p.r+p.g+p.b)/3;
      const channel=v=>Math.round(Math.min(255,Math.pow(Math.max(0,mean+(v-mean)*1.8)/255,.96)*255));
      const color=`rgb(${channel(p.r)},${channel(p.g)},${channel(p.b)})`;
      const grain=.65+Math.pow(rand(i+9),1.4)*1.35,kind=rand(i+51),rotation=rand(i+71)*Math.PI*2;
      return {...p,dx:0,dy:0,color,kind,rotation,ux:Math.cos(rotation),uy:Math.sin(rotation),alpha:.9+rand(i+55)*.1,tx:t[0],ty:t[1],delay:t[2],seed:rand(i+41),size:textCell*.86};
    });
    ready=true;hero.classList.add('morph-ready');
  }
  function fallback() {
    ready=false;canvas.hidden=true;hero.classList.remove('morph-ready');
    image.style.opacity=target?'0':'1';heading.classList.toggle('verse-fallback',!!target);
    world.style.opacity=String(target);world.style.clipPath=target?'none':'circle(0px)';
  }
  function grain(p,x,y,size,alpha){
    ctx.fillStyle=p.color;ctx.globalAlpha=p.alpha*alpha;
    ctx.fillRect(Math.round(x-size/2),Math.round(y-size/2),size,size);
  }
  function draw(now) {
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    image.style.opacity='0';
    const entry=ease(progress/.24),portraitAlpha=1-entry;
    if(entry>0)drawPlanet(now);
    world.style.opacity=String(entry);
    world.style.clipPath=entry===1?'none':`circle(${entry*Math.hypot(width,height)}px at ${visor.x}px ${visor.y}px)`;
    const time=reduced.matches?0:now*.001,radius=Math.min(165,Math.max(100,width*.11));
    if(portraitAlpha>.001){
      const zoom=1+entry*1.8;
      for(const p of portraitPixels){
        const x=visor.x+(p.x-visor.x)*zoom,y=visor.y+(p.y-visor.y)*zoom;
        const phase=p.seed*Math.PI*2;
        const influence=pointer.active&&!reduced.matches?ease(1-Math.hypot(x-pointer.x,y-pointer.y)/radius):0;
        // A coherent slow drift keeps the silhouette intact; hover mixes locally.
        const driftX=reduced.matches?0:Math.sin(time*.2)*12;
        const driftY=reduced.matches?0:Math.cos(time*.17)*10;
        p.dx+=((driftX+influence*((pointer.x-x)*.45+Math.sin(time*1.3+phase)*radius*.25))-p.dx)*.1;
        p.dy+=((driftY+influence*((pointer.y-y)*.45+Math.cos(time*1.5+phase)*radius*.25))-p.dy)*.1;
        ctx.fillStyle=p.color;ctx.globalAlpha=portraitAlpha;
        const edge=Math.ceil(pixelSize*zoom);
        ctx.fillRect(Math.round(x+p.dx),Math.round(y+p.dy),edge,edge);
      }
    }
    for(const p of points){
      if(portraitAlpha>.001)continue;
      const gather=ease((progress-.25-p.delay*.8)/.2);
      const phase=p.seed*Math.PI*2;
      let x,y,alpha,size;
      if(portraitAlpha>.001){
        const zoom=1+entry*1.8;
        x=visor.x+(p.x-visor.x)*zoom;y=visor.y+(p.y-visor.y)*zoom;
        alpha=portraitAlpha;size=p.size*(1+entry*.6);
      }else{
        if(gather<=0)continue;
        x=p.tx+Math.sin(phase)*24*(1-gather);y=p.ty+40*(1-gather);
        alpha=gather;size=p.size;
      }
      const coherence=.25-gather*.17;
      const waveX=Math.sin(time*.27+phase*coherence+x*.002)*.9+Math.sin(time*.17+phase*1.3)*.1;
      const waveY=Math.cos(time*.23+phase*coherence+y*.002)*.9+Math.sin(time*.15+phase*1.1)*.1;
      let influence=0;
      if(pointer.active&&!reduced.matches)influence=ease(1-Math.hypot(x-pointer.x,y-pointer.y)/radius);
      const ambient=reduced.matches?0:(22-gather*8)*(.85+p.seed*.15),spread=radius*(.22+p.seed*.18);
      const breezeX=waveX*ambient+influence*((pointer.x-x)*.72+Math.sin(time*1.9+phase*2.7)*spread);
      const breezeY=waveY*ambient*.9+influence*((pointer.y-y)*.72+Math.sin(time*2.3+phase*4.1)*spread*.85);
      p.dx+=(breezeX-p.dx)*.1;p.dy+=(breezeY-p.dy)*.1;
      grain(p,x+p.dx,y+p.dy,size,alpha);
    }
    // Meteors are reflections clipped to the visor, never full-page streaks.
    if(portraitAlpha>0&&!reduced.matches){
      ctx.save();ctx.beginPath();ctx.ellipse(visor.x,visor.y,visor.rx,visor.ry,-.18,0,Math.PI*2);ctx.clip();
      for(const shift of [0,5.4]){
        const flight=(time+shift)%12;
        if(flight>1.8)continue;
        const u=flight/1.8;
        const hx=visor.x+visor.rx*(.85-1.8*u),hy=visor.y+visor.ry*(-.65+1.4*u);
        for(let j=0;j<12;j++){
          ctx.globalAlpha=portraitAlpha*Math.sin(u*Math.PI)*(1-j/12)*.9;
          ctx.fillStyle=j<2?'#fff':'#bcc7d3';
          const size=j<2?2.6:1.8;ctx.fillRect(hx+j*4,hy-j*2.8,size,size);
        }
      }
      ctx.restore();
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
      if(progress!==target)progress=target>progress?Math.min(target,progress+dt/8000):Math.max(target,progress-dt/8000);
      draw(clock);
    }
    frame=requestAnimationFrame(tick);
  }
  function start(){if(!frame&&ready&&!reduced.matches&&!document.hidden&&inView){last=0;frame=requestAnimationFrame(tick);}}
  function syncText(){
    button.setAttribute('aria-expanded',String(!!target));
    button.querySelector('.sr-only').textContent=target?'头盔中的星球世界':'进入头盔中的星球世界';
    button.setAttribute('aria-label',target?'头盔中的星球世界':'进入头盔中的星球世界');
    back.hidden=!target;hero.classList.toggle('world-open',!!target);
  }
  button.addEventListener('click',()=>{
    if(suppressClick){suppressClick=false;return;}
    if(target)return;target=1;pointer.active=false;syncText();
    if(!ready){progress=target;fallback();return;}
    if(reduced.matches){progress=target;draw(clock);return;}
    heading.classList.remove('verse-fallback');start();
  });
  function leaveWorld(){target=0;pointer.active=false;syncText();if(!ready){fallback();return;}if(reduced.matches){progress=0;draw(clock);}else start();}
  back.addEventListener('click',leaveWorld);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&target)leaveWorld();});
  hero.addEventListener('pointermove',e=>{
    if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>12)suppressClick=true;
    if(e.pointerType==='touch'||reduced.matches)return;
    const r=hero.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.active=true;start();
  });
  hero.addEventListener('pointerleave',()=>{pointer.active=false;start();});
  hero.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};suppressClick=false;});
  hero.addEventListener('pointerup',()=>{down=null;});
  hero.addEventListener('pointercancel',()=>{down=null;pointer.active=false;suppressClick=true;start();});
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
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(!inView){pointer.active=false;cancelAnimationFrame(frame);frame=0;}else start();},{threshold:0}).observe(hero);
  syncText();init();
})();


(() => {
  const rail=document.querySelector('#main');
  const pages=[...rail.children].filter(el=>el.tagName==='SECTION');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const aliases={explore:'work',agents:'work',games:'work',fitmind:'work',main:'home'};
  function go(id){const page=document.getElementById(aliases[id]||id);if(!pages.includes(page))return;rail.scrollTo({left:page.offsetLeft,behavior:reduced.matches?'instant':'smooth'});}
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.hash.slice(1);if(!pages.some(p=>p.id===(aliases[id]||id)))return;e.preventDefault();history.pushState(null,'','#'+(aliases[id]||id));go(id);}));
  window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
  document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select,[contenteditable]'))return;if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();const i=Math.round(rail.scrollLeft/rail.clientWidth);go(pages[Math.max(0,Math.min(pages.length-1,i+(e.key==='ArrowRight'?1:-1)))].id);});
  let wheelTime=0;
  rail.addEventListener('wheel',e=>{
    if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||Math.abs(e.deltaY)<5)return;
    const i=Math.round(rail.scrollLeft/rail.clientWidth),page=pages[i];
    if(page.scrollHeight>page.clientHeight+2&&((e.deltaY>0&&page.scrollTop+page.clientHeight<page.scrollHeight-2)||(e.deltaY<0&&page.scrollTop>2)))return;
    e.preventDefault();if(performance.now()-wheelTime<850)return;
    wheelTime=performance.now();go(pages[Math.max(0,Math.min(pages.length-1,i+(e.deltaY>0?1:-1)))].id);
  },{passive:false});
  // Observe each page for navigation state, including native horizontal swipes.
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.intersectionRatio>.6)document.querySelectorAll('.header nav a').forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}),{root:rail,threshold:.6});pages.forEach(p=>observer.observe(p));
  if(location.hash)requestAnimationFrame(()=>go(location.hash.slice(1)));
})();
