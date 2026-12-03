(() => {
  const hero = document.querySelector('.hero');
  const image = document.querySelector('.astronaut-image');
  const button = document.querySelector('.touch-surface');
  const heading = document.querySelector('.hero-verse');
  const world=document.querySelector('.helmet-world'),back=document.querySelector('.world-back');
  if (!hero || !image || !button || !heading) return;
  const projectPanel=hero.querySelector('.planet-project-panel'),projectLink=hero.querySelector('.planet-project-link');
  const projectTitle=hero.querySelector('.planet-project-title'),projectCount=hero.querySelector('.planet-project-count'),projectSummary=hero.querySelector('.planet-project-summary');
  const projects=[
    {title:'NLP 课程学习助手',summary:'课程问答、学习计划与练习反馈',href:'nlp-learning-agent.html'},
    {title:'FitMind · 居家训练复盘',summary:'动作分析、训练复盘与个人 Agent',href:'fitmind.html'}
  ];
  let activeProject=0,planetTint=0;
  function selectProject(index){
    activeProject=(index+projects.length)%projects.length;
    const project=projects[activeProject];
    projectLink.href=project.href;projectLink.setAttribute('aria-label',`打开 ${project.title}项目`);
    projectTitle.href=project.href;projectTitle.textContent=project.title+' ↗';
    projectSummary.textContent=project.summary;projectCount.textContent=`0${activeProject+1} / 0${projects.length}`;
    if(!ready){planetImage.style.filter=activeProject?'hue-rotate(170deg)':'none';return;}
    if(reduced.matches){planetTint=activeProject;draw(clock);}else start();
  }
  hero.querySelector('.planet-prev').addEventListener('click',()=>selectProject(activeProject-1));
  hero.querySelector('.planet-next').addEventListener('click',()=>selectProject(activeProject+1));
  projectPanel.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();selectProject(activeProject+(e.key==='ArrowRight'?1:-1));}});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const orbit=world.querySelector('.planet-orbit'),planetImage=orbit.querySelector('img');
  const planetAtlas=new Image();let planetFrames=null,flights=[];
  planetAtlas.src='assets/pixel-planet-frames.png';
  const planetLoaded=planetAtlas.decode().then(()=>{
    const buffer=makeCanvas(6000,100),ink=buffer.getContext('2d',{willReadFrequently:true});
    ink.drawImage(planetAtlas,0,0);planetFrames=ink.getImageData(0,0,6000,100).data;
  }).catch(()=>{});

  const canvas = document.createElement('canvas');
  canvas.className = 'morph-canvas'; canvas.setAttribute('aria-hidden', 'true');
  hero.append(canvas);
  const ctx = canvas.getContext('2d');
  const exploreCells=[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[0,2],[0,3],[1,3],[2,3],[3,3],[0,4],[0,5],[0,6],[1,6],[2,6],[3,6],[4,6],[6,0],[10,0],[6,1],[10,1],[7,2],[9,2],[8,3],[7,4],[9,4],[6,5],[10,5],[6,6],[10,6],[12,0],[13,0],[14,0],[15,0],[12,1],[16,1],[12,2],[16,2],[12,3],[13,3],[14,3],[15,3],[12,4],[12,5],[12,6],[18,0],[18,1],[18,2],[18,3],[18,4],[18,5],[18,6],[19,6],[20,6],[21,6],[22,6],[25,0],[26,0],[27,0],[24,1],[28,1],[24,2],[28,2],[24,3],[28,3],[24,4],[28,4],[24,5],[28,5],[25,6],[26,6],[27,6],[30,0],[31,0],[32,0],[33,0],[30,1],[34,1],[30,2],[34,2],[30,3],[31,3],[32,3],[33,3],[30,4],[32,4],[30,5],[33,5],[30,6],[34,6],[36,0],[37,0],[38,0],[39,0],[40,0],[36,1],[36,2],[36,3],[37,3],[38,3],[39,3],[36,4],[36,5],[36,6],[37,6],[38,6],[39,6],[40,6]];
  let explorePixels=[],exploreBounds=null,clickWave=null;
  let portraitPixels=[],pixelSize=5,nightSky,verseCaret=null,caretStarted=null;
  let reflectionMap=null;
  let visor={x:0,y:0,rx:1,ry:1},atlas, width, height, ratio, frame = 0, last = 0;
  const pointer={x:0,y:0,active:false};
  let down=null,suppressClick=false;
  let progress = 0, target = 0, ready = false, inView = true, timer, clock = 0;
  const clamp = t => Math.max(0, Math.min(1, t));
  const ease = t => { t = clamp(t); return t*t*(3-2*t); };
  const rand = n => { const v = Math.sin(n*127.1+311.7)*43758.5453; return v-Math.floor(v); };
  function makeCanvas(w,h) { const c=document.createElement('canvas'); c.width=w;c.height=h;return c; }
  function prepare() {
    const bounds=hero.getBoundingClientRect();width=bounds.width;height=bounds.height;
    const word=button.querySelector('.explor-word').getBoundingClientRect();
    exploreBounds={x:word.left-bounds.left,y:word.top-bounds.top,w:word.width,h:word.height};
    explorePixels=exploreCells.flatMap(([gx,gy],i)=>Array.from({length:4},(_,j)=>({x:gx+(j%2)*.5,y:gy+Math.floor(j/2)*.5,seed:rand(i*4+j+91),dx:0,dy:0})));
    pixelSize=Math.max(4,Math.round(width/210));
    ratio=Math.min(devicePixelRatio||1,1.5,1800/width);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    nightSky=makeCanvas(Math.ceil(width),Math.ceil(height));
    const sky=nightSky.getContext('2d'),tile=24;
    sky.fillStyle='#08090b';sky.fillRect(0,0,width,height);
    for(let y=0;y<height;y+=tile)for(let x=0;x<width;x+=tile){
      const tone=7+Math.floor(rand(x+y*width+121)*7);
      sky.fillStyle=`rgb(${tone},${tone},${tone+2})`;sky.fillRect(x,y,tile,tile);
    }
    const stars=Math.round(width*height/10500);
    for(let i=0;i<stars;i++){
      const x=Math.floor(rand(i+141)*width/3)*3,y=Math.floor(rand(i+162)*height/3)*3;
      const size=i%13===0?4:2,tone=70+Math.floor(rand(i+173)*120);
      sky.fillStyle=`rgb(${tone},${tone},${tone})`;sky.fillRect(x,y,size,size);
    }
    atlas=makeCanvas(canvas.width,canvas.height);
    const ink=atlas.getContext('2d',{willReadFrequently:true});ink.scale(ratio,ratio);
    ink.fillStyle='#fff5e8';ink.textAlign='center';ink.textBaseline='alphabetic';
    const letterLines=[];let letterCount=0;
    for(const line of heading.querySelectorAll('span')) {
      const style=getComputedStyle(line),r=line.getBoundingClientRect();
      ink.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      if('letterSpacing' in ink) ink.letterSpacing=style.letterSpacing;
      const m=ink.measureText(line.textContent),a=m.fontBoundingBoxAscent??parseFloat(style.fontSize)*.8,d=m.fontBoundingBoxDescent??parseFloat(style.fontSize)*.2;
      const textX=r.left-bounds.left+r.width/2,textY=r.top-bounds.top+(r.height-a-d)/2+a;
      ink.fillText(line.textContent,textX,textY);
      ink.strokeStyle='#fff5e8';ink.lineWidth=Math.max(1,pixelSize*.25);
      ink.strokeText(line.textContent,textX,textY);
      const left=r.left-bounds.left+(r.width-m.width)/2,letters=[];
      let prefix='';
      for(const ch of line.textContent){
        const from=ink.measureText(prefix).width;prefix+=ch;const to=ink.measureText(prefix).width;
        if(ch.trim())letters.push({center:left+(from+to)/2,order:letterCount++});
      }
      letterLines.push({center:r.top-bounds.top+r.height/2,letters});
      const fontSize=parseFloat(style.fontSize);
      verseCaret={x:Math.min(width-pixelSize*2,left+m.width+pixelSize*1.6),y:textY-fontSize*.72,height:fontSize*.8};
    }
    const textPixels=ink.getImageData(0,0,atlas.width,atlas.height).data,targets=[];
    const textCell=Math.max(3,pixelSize*.75),step=Math.max(1,Math.round(textCell*ratio));
    for(let y=0;y<atlas.height;y+=step)for(let x=0;x<atlas.width;x+=step){
      const px=Math.min(atlas.width-1,x+Math.floor(step/2)),py=Math.min(atlas.height-1,y+Math.floor(step/2));
      if(textPixels[(py*atlas.width+px)*4+3]>100)targets.push([px/ratio,py/ratio]);
    }
    for(const t of targets){
      const line=letterLines.reduce((best,line)=>Math.abs(line.center-t[1])<Math.abs(best.center-t[1])?line:best);
      const letter=line.letters.reduce((best,letter)=>Math.abs(letter.center-t[0])<Math.abs(best.center-t[0])?letter:best);
      t.push(letter.order/Math.max(1,letterCount-1)*.68);
    }
    // Shuffle assignment, while keeping destinations on the same square grid.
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
    // Keep the visor and its warm highlights fixed. Only the blue reflected
    // globe gets a spherical longitude lookup (about one turn per minute).
    const globe={x:1220/1672*image.naturalWidth,y:340/941*image.naturalHeight,
      rx:170/1672*image.naturalWidth,ry:76/941*image.naturalHeight,angle:.57};
    const cs=Math.cos(globe.angle),sn=Math.sin(globe.angle);
    reflectionMap={rgba,pw,ph,globe,cs,sn,scale:scale*projection,ox:ox*projection,oy:oy*projection};
    portraitPixels=[];
    for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){
      const k=(y*pw+x)*4,r=rgba[k],g=rgba[k+1],b=rgba[k+2];
      if(Math.max(r,g,b)<30)continue;
      const color=palette.reduce((best,c)=>{
        const distance=v=>(v[0]-r)**2+(v[1]-g)**2+(v[2]-b)**2;
        return distance(c)<distance(best)?c:best;
      });
      const ix=((x+.5)*pixelSize-ox*projection)/(scale*projection)-globe.x;
      const iy=((y+.5)*pixelSize-oy*projection)/(scale*projection)-globe.y;
      const gx=(ix*cs+iy*sn)/globe.rx,gy=(-ix*sn+iy*cs)/globe.ry;
      const edge=1-gx*gx-gy*gy;
      const reflection=edge>0&&b>r*1.08&&b>g*1.02?
        {longitude:Math.asin(Math.max(-1,Math.min(1,gx/Math.sqrt(1-gy*gy)))),latitude:gy,mix:ease(edge*7)}:null;
      portraitPixels.push({reflection,x:x*pixelSize,y:y*pixelSize,color:`rgb(${color.join(',')})`,rgb:color,seed:rand(x+y*pw),dx:0,dy:0});
    }
    // Each visible block travels directly from the portrait to its own destination.
    const destinations=targets.map(t=>({x:t[0],y:t[1],delay:.08+t[2]*.48,duration:.5,size:step/ratio,kind:'text'}));
    if(planetFrames){
      const cell=orbit.offsetWidth/110,left=orbit.offsetLeft+cell*5,top=orbit.offsetTop+cell*5;
      for(let y=0;y<100;y++)for(let x=0;x<100;x++){
        const k=(y*6000+x)*4;
        if(planetFrames[k+3]<128)continue;
        destinations.push({x:left+x*cell,y:top+y*cell,px:x,py:y,delay:rand(x+y*100)*.14,duration:.72,size:cell*.88,kind:'planet'});
      }
    }
    for(let i=portraitPixels.length-1;i>0;i--){const j=Math.floor(rand(i+81)*(i+1));[portraitPixels[i],portraitPixels[j]]=[portraitPixels[j],portraitPixels[i]];}
    const count=Math.max(portraitPixels.length,destinations.length);
    flights=Array.from({length:count},(_,i)=>{
      const source=portraitPixels[i%portraitPixels.length],dest=destinations[i%destinations.length];
      return {source,dest,seed:rand(i+46),dx:0,dy:0};
    });
    ready=true;hero.classList.add('morph-ready');
  }
  function fallback() {
    ready=false;canvas.hidden=true;orbit.style.visibility='visible';hero.classList.remove('morph-ready');
    image.style.opacity=target?'0':'1';heading.classList.toggle('verse-fallback',!!target);
    world.style.opacity=String(target);world.style.clipPath=target?'none':'circle(0px)';
    projectPanel.hidden=projectLink.hidden=!target;
  }
  function drawNightSky(time){
    ctx.globalAlpha=1;ctx.drawImage(nightSky,0,0,width,height);
    if(reduced.matches)return;
    // Exclude the entire helmet silhouette, including its dark transparent gaps.
    // A generous margin also covers drifting/hovering blocks around the visor.
    ctx.save();
    if(progress<.93){
      const dx=Math.sin(time*.2)*12,dy=Math.cos(time*.17)*10;
      ctx.beginPath();ctx.rect(0,0,width,height);
      ctx.ellipse(visor.x+dx,visor.y+dy,visor.rx*1.48+24,visor.ry*1.32+24,-.18,0,Math.PI*2);
      ctx.clip('evenodd');
    }
    // Gray-white stepped tails cross the background behind all scene pixels.
    for(const [offset,lane] of [[2,.6],[12.5,.95]]){
      const cycle=Math.floor(time/21),phase=time%21-offset;
      if(phase<0||phase>3.2)continue;
      const u=phase/3.2,travel=Math.min(width*.64,height*.9);
      const startX=width*(lane-.1*rand(cycle+9)),startY=height*.06;
      const headX=startX-travel*u,headY=startY+travel*u*.8;
      const block=Math.max(3,Math.round(width/450)),tail=Math.min(42,Math.round(width/35));
      const fade=Math.min(1,u*8,(1-u)*8);
      for(let j=tail;j>=0;j--){
        for(let strand=-1;strand<=1;strand++){
          if(j>4&&rand(j*7+strand+cycle*31)>.7)continue;
          const px=Math.round((headX+j*block+strand*block)/block)*block;
          const py=Math.round((headY-j*block*.8+strand*block)/block)*block;
          const tone=Math.round(210-j/tail*130);
          ctx.fillStyle=`rgb(${tone},${tone},${tone})`;ctx.globalAlpha=fade*(1-j/tail*.85);
          ctx.fillRect(px,py,block,block);
        }
      }
    }
    ctx.restore();ctx.globalAlpha=1;
  }
  function particleBrightness(time,seed){
    if(reduced.matches)return 1;
    // Each block breathes independently; a smaller group almost extinguishes.
    const wave=.5+.5*Math.sin(time*(1.1+seed*.85)+seed*Math.PI*2);
    const floor=seed>.78?.12:.32;
    return floor+(1-floor)*Math.pow(wave,.65);
  }
  function drawExplore(time){
    if(!exploreBounds)return;
    const b=exploreBounds,unit=b.w/41,fade=1-ease(progress*6);
    if(fade>0){
      for(const p of explorePixels){
        const x=b.x+p.x*unit,y=b.y+p.y*unit,phase=p.seed*Math.PI*2;
        const distance=Math.hypot(x-pointer.x,y-pointer.y);
        const force=pointer.active&&!reduced.matches?ease(1-distance/85):0;
        // Stir locally rather than evacuating the pointer center.
        p.dx+=(force*(Math.sin(time*2.3+phase)*19+(pointer.y-y)*.13)-p.dx)*.14;
        p.dy+=(force*(Math.cos(time*2+phase)*15-(pointer.x-x)*.13)-p.dy)*.14;
        const shimmer=reduced.matches?1:.3+.7*(.5+.5*Math.sin(time*(1.3+p.seed)+phase));
        ctx.globalAlpha=fade*shimmer;ctx.fillStyle='#fff';
        const drift=reduced.matches?0:Math.sin(time*.7+phase)*1.4;
        ctx.fillRect(Math.round(x+p.dx+drift),Math.round(y+p.dy),Math.max(1,unit*.43),Math.max(1,unit*.43));
      }
    }
    if(clickWave){
      const age=(time*1000-clickWave.at)/1500;
      if(age>=1){clickWave=null;}else{
        const reach=Math.min(width*.6,650)*(1-Math.pow(1-age,2));
        for(let i=0;i<180;i++){
          const seed=rand(i+801),angle=i/180*Math.PI*2;
          const radius=reach+(seed-.5)*28*age,size=3+Math.floor(seed*5);
          ctx.globalAlpha=(1-age)*(.45+seed*.55);ctx.fillStyle='#fff';
          ctx.fillRect(Math.round(clickWave.x+Math.cos(angle)*radius),Math.round(clickWave.y+Math.sin(angle)*radius),size,size);
        }
      }
    }
    ctx.globalAlpha=1;
  }
  function reflectedColor(p,time){
    if(!p.reflection||!reflectionMap||reduced.matches)return p.rgb;
    const m=reflectionMap,r=p.reflection,g=m.globe;
    const longitude=r.longitude-time*Math.PI*2/64;
    const gx=Math.sin(longitude)*Math.sqrt(1-r.latitude*r.latitude)*g.rx;
    const gy=r.latitude*g.ry;
    const sx=Math.max(0,Math.min(m.pw-1,Math.floor(((g.x+gx*m.cs-gy*m.sn)*m.scale+m.ox)/pixelSize)));
    const sy=Math.max(0,Math.min(m.ph-1,Math.floor(((g.y+gx*m.sn+gy*m.cs)*m.scale+m.oy)/pixelSize)));
    const k=(sy*m.pw+sx)*4;
    // Filter out gold hardware caught by the edge of the reflection crop.
    const blue=m.rgba[k+2],red=m.rgba[k],green=m.rgba[k+1];
    const ocean=blue>red*1.04?[red,green,blue]:[45,78,126];
    return p.rgb.map((v,c)=>v+(ocean[c]-v)*r.mix);
  }
  function draw(now) {
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    image.style.opacity='0';
    planetTint+=(activeProject-planetTint)*.055;
    projectPanel.hidden=projectLink.hidden=!(target===1&&progress>=.92);
    world.style.opacity=String(ease(progress));world.style.clipPath='none';
    // The original GIF is only a fallback; all scene pixels share this canvas.
    orbit.style.visibility=planetFrames?'hidden':'visible';
    const time=reduced.matches?0:now*.001,radius=Math.min(165,Math.max(100,width*.11));
    const frameIndex=reduced.matches?0:Math.floor(now/510)%60;
    drawNightSky(time);
    for(const p of flights){
      const a=p.source,b=p.dest,u=ease((progress-b.delay)/b.duration),phase=p.seed*Math.PI*2;
      const arc=Math.sin(u*Math.PI),distance=Math.hypot(b.x-a.x,b.y-a.y);
      // Curved flights have zero offset at both ends, so there is no hand-off snap.
      let x=a.x+(b.x-a.x)*u+Math.sin(phase)*Math.min(180,distance*.22)*arc;
      let y=a.y+(b.y-a.y)*u-Math.min(160,distance*.18)*arc;
      const driftX=reduced.matches?0:Math.sin(time*.2)*12;
      const driftY=reduced.matches?0:Math.cos(time*.17)*10;
      const influence=pointer.active&&!reduced.matches?ease(1-Math.hypot(x-pointer.x,y-pointer.y)/radius):0;
      p.dx+=(influence*((pointer.x-x)*.45+Math.sin(time*1.3+phase)*radius*.25)-p.dx)*.1;
      p.dy+=(influence*((pointer.y-y)*.45+Math.cos(time*1.5+phase)*radius*.25)-p.dy)*.1;
      // Settled letters keep their silhouette while still responding to the pointer.
      const textSettle=b.kind==='text'?u:0;
      const disturbance=1-textSettle*.8;
      x+=driftX+p.dx*disturbance;y+=driftY+p.dy*disturbance;
      const surface=reflectedColor(a,time);
      let rgb=surface.map((v,c)=>v+(a.rgb[c]-v)*u),alpha=1;
      if(b.kind==='planet'&&planetFrames){
        const k=(b.py*6000+frameIndex*100+b.px)*4;
        const original=[planetFrames[k],planetFrames[k+1],planetFrames[k+2]];
        const light=(original[0]+original[1]+original[2])/3;
        const blue=[light*.55,light*.8,Math.min(255,light*1.15)];
        rgb=surface.map((v,c)=>Math.round(v+(original[c]+(blue[c]-original[c])*planetTint-v)*u));
        alpha=1-u+u*planetFrames[k+3]/255;
        if(!reduced.matches){x+=Math.sin(time*.3+phase)*u*.6;y+=Math.cos(time*.26+phase)*u*.6;}
      }
      if(b.kind==='text'){
        // A mostly ivory palette keeps thin script readable; blue and gold remain accents.
        const letterColor=p.seed<.8?[250,241,222]:p.seed<.9?[170,198,230]:[239,205,147];
        rgb=rgb.map((v,c)=>v+(letterColor[c]-v)*u);
      }
      const size=pixelSize+(b.size-pixelSize)*u;
      const portraitShimmer=particleBrightness(time,p.seed);
      const letterShimmer=reduced.matches?1:.88+.12*(.5+.5*Math.sin(time*.9+phase));
      const shimmer=portraitShimmer+(letterShimmer-portraitShimmer)*textSettle;
      ctx.fillStyle=`rgb(${rgb.map(v=>Math.round(v*shimmer)).join(',')})`;ctx.globalAlpha=alpha;
      ctx.fillRect(Math.round(x),Math.round(y),Math.max(2,size),Math.max(2,size));
    }
    if(progress>=.92&&target===1&&verseCaret){
      if(caretStarted===null)caretStarted=now;
      if(reduced.matches||Math.floor((now-caretStarted)/620)%2===0){
        const dx=reduced.matches?0:Math.sin(time*.2)*12,dy=reduced.matches?0:Math.cos(time*.17)*10;
        ctx.globalAlpha=1;ctx.fillStyle='#ffffff';
        const block=Math.max(3,Math.round(pixelSize*.75)),gap=Math.max(1,Math.round(block*.25));
        const rows=Math.max(1,Math.floor((verseCaret.height+gap)/(block+gap)));
        for(let row=0;row<rows;row++){
          ctx.fillRect(Math.round(verseCaret.x+dx),Math.round(verseCaret.y+dy+row*(block+gap)),block,block);
        }
      }
    }else caretStarted=null;
    drawExplore(time);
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
    button.setAttribute('aria-label',target?'项目星球':'EXPLORE：探索项目星球');
    button.tabIndex=target?-1:0;
    if(!target){projectPanel.hidden=true;projectLink.hidden=true;}
    back.hidden=!target;hero.classList.toggle('world-open',!!target);
  }
  button.addEventListener('click',e=>{
    if(suppressClick){suppressClick=false;return;}
    if(target)return;
    if(ready&&!reduced.matches){const r=hero.getBoundingClientRect();clickWave={x:e.detail?e.clientX-r.left:exploreBounds.x+exploreBounds.w/2,y:e.detail?e.clientY-r.top:exploreBounds.y+exploreBounds.h/2,at:clock};}
    target=1;pointer.active=false;syncText();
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
      await Promise.all([image.decode(),planetLoaded,document.fonts.load('100px "Motto Script"')]);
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
