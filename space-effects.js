window.createSpaceEffects=function(hero,panel,reduced,dock){
  const probe=document.createElement('canvas'),border=document.createElement('canvas');
  probe.className='project-probe';border.className='project-border-pixels';
  for(const c of [probe,border]){c.setAttribute('aria-hidden','true');c.hidden=true;hero.append(c);}
  const source=new Image();source.src='assets/rosetta-pixel.png';let pixels=[],pulse=null,mouse=null,floatTime=0,lastFloatTime=null;
  source.decode().then(()=>{
    const c=document.createElement('canvas');c.width=150;c.height=84;const g=c.getContext('2d');g.drawImage(source,0,0,150,84);
    const data=g.getImageData(0,0,150,84).data;
    for(let y=0;y<84;y++)for(let x=0;x<150;x++){const k=(y*150+x)*4;if(data[k+3]>100)pixels.push({x,y,color:`rgb(${data[k]},${data[k+1]},${data[k+2]})`,alpha:data[k+3]/255});}
  }).catch(()=>{});
  function point(e){const r=hero.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
  hero.addEventListener('pointermove',e=>{mouse=e.pointerType==='touch'?null:point(e);});
  hero.addEventListener('pointerleave',()=>mouse=null);
  hero.addEventListener('pointerdown',e=>{if(!reduced.matches)pulse={...point(e),at:performance.now()};},true);
  function offset(x,y,seed){
    if(reduced.matches)return {x:0,y:0};
    const now=performance.now(),phase=seed*2.399;let strength=0;
    if(mouse)strength=Math.max(0,1-Math.hypot(x-mouse.x,y-mouse.y)/85)*3;
    if(pulse){const age=(now-pulse.at)/1000;if(age<1.5)strength+=Math.max(0,1-Math.hypot(x-pulse.x,y-pulse.y)/150)*Math.sin(Math.PI*age/1.5)*20;}
    return {x:Math.sin(now*.006+phase)*strength,y:Math.cos(now*.005+phase)*strength*.8};
  }
  offset.active=(x,y,r)=>!reduced.matches&&((mouse&&Math.hypot(x-mouse.x,y-mouse.y)<r+85)||(pulse&&performance.now()-pulse.at<1500&&Math.hypot(x-pulse.x,y-pulse.y)<r+150));
  const glyphCache=new Map(),textStates=new WeakMap();
  function drawPixelText(img,time){
    if(!img)return;
    if(reduced.matches){const prior=textStates.get(img);if(prior)prior.canvas.hidden=true;img.style.visibility='';return;}
    const url=img.getAttribute('src');
    if(!glyphCache.has(url)){
      glyphCache.set(url,null);
      fetch(url).then(r=>{if(!r.ok)throw Error('Missing pixel label');return r.text();}).then(xml=>{
        const svg=new DOMParser().parseFromString(xml,'image/svg+xml').documentElement;
        const box=svg.getAttribute('viewBox').split(/\s+/).map(Number);
        glyphCache.set(url,{width:box[2],height:box[3],points:[...svg.querySelectorAll('rect')].map(r=>({x:+r.getAttribute('x'),y:+r.getAttribute('y')}))});
      }).catch(()=>{});
      return;
    }
    const glyph=glyphCache.get(url);if(!glyph){const prior=textStates.get(img);if(prior)prior.canvas.hidden=true;img.style.visibility='';return;}
    let state=textStates.get(img);
    if(!state||state.url!==url){
      state?.canvas.remove();const canvas=document.createElement('canvas');canvas.className='interactive-pixel-label';canvas.setAttribute('aria-hidden','true');img.after(canvas);
      state={url,canvas,points:glyph.points.map(p=>({...p,dx:0,dy:0}))};textStates.set(img,state);
    }
    const r=img.getBoundingClientRect(),base=hero.getBoundingClientRect(),pad=12;
    if(!r.width||!r.height)return;
    const canvas=state.canvas;canvas.hidden=false;size(canvas,Math.ceil(r.width+pad*2),Math.ceil(r.height+pad*2));
    canvas.style.left=(img.offsetLeft-pad)+'px';canvas.style.top=(img.offsetTop-pad)+'px';canvas.style.width=canvas.width+'px';canvas.style.height=canvas.height+'px';
    img.style.visibility='hidden';
    const ink=canvas.getContext('2d');ink.clearRect(0,0,canvas.width,canvas.height);ink.fillStyle='#f1eadc';
    const sx=r.width/glyph.width,sy=r.height/glyph.height;
    const highlight=img.parentElement.matches(':hover,:focus-visible');
    state.points.forEach((p,i)=>{
      const x=p.x*sx,y=p.y*sy,phase=i*2.399;
      const influence=mouse?Math.max(0,1-Math.hypot(r.left-base.left+x-mouse.x,r.top-base.top+y-mouse.y)/65):0;
      p.dx+=(Math.sin(time*2.4+phase)*7*influence-p.dx)*.16;
      p.dy+=(Math.cos(time*2.1+phase)*6*influence-p.dy)*.16;
      const wave=.5+.5*Math.sin(time*(.8+(i%9)*.08)+phase);
      ink.globalAlpha=highlight?.85+.15*wave:.55+.45*wave;
      ink.fillRect(Math.round(x+pad+p.dx),Math.round(y+pad+p.dy),Math.max(1,sx),Math.max(1,sy));
    });
  }
  function size(c,w,h){if(c.width!==w||c.height!==h){c.width=w;c.height=h;}}
  return {offset,draw(w,h,time,active){
    const elapsed=lastFloatTime===null?0:Math.max(0,Math.min(.1,time-lastFloatTime));lastFloatTime=time;
    const paused=active&&!!(dock.querySelector('button:hover,button:focus-visible')||panel.querySelector('.planet-project-title:hover,.planet-project-title:focus-visible'));
    if(active&&!paused&&!reduced.matches)floatTime+=elapsed;
    dock.classList.toggle('motion-paused',paused);
    probe.hidden=border.hidden=!active;
    if(!active){dock.classList.remove('at-craft');dock.style.removeProperty('left');dock.style.removeProperty('top');dock.style.removeProperty('width');dock.style.removeProperty('transform');return;}
    dock.classList.add('at-craft');
    const unit=Math.max(1,Math.floor(Math.min(w<650?w*.88:w*.50,660,h*.66)/150));
    const pw=150*unit,ph=84*unit;
    const left=w<650?(w-pw)/2:Math.max(w*.39,Math.min(w-pw-20,w*.68-pw/2));
    const top=Math.max(75,h*.10);
    const dockWidth=Math.min(w-32,Math.max(400,pw*.8));
    const dockLeft=Math.max(16,Math.min(w-dockWidth-16,left+pw/2-dockWidth/2));
    const dockTop=top+ph+48;
    dock.style.left=dockLeft+'px';dock.style.top=dockTop+'px';dock.style.width=dockWidth+'px';
    const orbitControl=dock.querySelector('.world-back');
    // Shift only the orbit callout, leaving the collection control in place.
    if(orbitControl){
      orbitControl.style.left='0px';
      const room=w-24-(dockLeft+orbitControl.offsetLeft+orbitControl.offsetWidth);
      orbitControl.style.left=Math.max(0,Math.min(w<650?58:155,room))+'px';
      orbitControl.style.top=(w<650?-20:-36)+'px';
    }
    const panelTop=dockTop+dock.offsetHeight+20;
    if(!panel.classList.contains('project-dossier')){panel.style.top=panelTop+'px';panel.style.maxHeight=Math.max(100,h-panelTop-24)+'px';}
    const pad=28;size(probe,pw+pad*2,ph+pad*2);probe.style.width=probe.width+'px';probe.style.left=(left-pad)+'px';probe.style.top=(top-pad)+'px';
    const g=probe.getContext('2d');g.clearRect(0,0,probe.width,probe.height);
    const dx=reduced.matches?0:Math.sin(floatTime*.45)*9,dy=reduced.matches?0:Math.sin(floatTime*.62)*13;
    dock.style.transform=`translate(${dx}px,${dy}px)`;
    for(const p of pixels){const x=p.x*unit+dx,y=p.y*unit+dy,d=offset(left+x,top+y,p.x+p.y*150);g.globalAlpha=p.alpha;g.fillStyle=p.color;g.fillRect(Math.round(x+pad+d.x),Math.round(y+pad+d.y),unit,unit);}
    size(border,Math.round(w),Math.round(h));border.style.width=w+'px';border.style.height=h+'px';const b=border.getContext('2d');b.clearRect(0,0,w,h);
    // Each callout ends below the opaque sprite silhouette, never across the ship.
    const grid=2,snap=v=>Math.round(v/grid)*grid;
    let lineIndex=0;
    const linePixel=(x,y,solid=false)=>{
      const seed=lineIndex++,hash=Math.sin(seed*127.1+311.7)*43758.5453,phase=hash-Math.floor(hash);
      const d=offset(x,y,seed+927);
      b.globalAlpha=reduced.matches?.85:.3+.7*(.5+.5*Math.sin(time*(.7+phase)+phase*Math.PI*2));
      b.fillStyle=solid?'#fff':'#edf2f6';
      b.fillRect(Math.round(x+d.x),Math.round(y+d.y),solid?grid:3,solid?grid:3);
    };
    const horizontal=(x1,x2,y)=>{for(let x=Math.min(x1,x2);x<=Math.max(x1,x2);x+=5)linePixel(x,y);};
    const vertical=(x,y1,y2)=>{for(let y=Math.min(y1,y2);y<=Math.max(y1,y2);y+=5)linePixel(x,y);};
    [...dock.querySelectorAll('button')].forEach((control,index)=>{
      let rim=control.querySelector('.control-pixel-rim');
      if(!rim){rim=document.createElement('canvas');rim.className='control-pixel-rim';rim.setAttribute('aria-hidden','true');control.append(rim);}
      const cw=control.offsetWidth,ch=control.offsetHeight;size(rim,cw,ch);
      const ink=rim.getContext('2d');ink.clearRect(0,0,cw,ch);ink.fillStyle='#fff';
      const highlighted=control.matches(':hover,:focus-visible');
      let dotIndex=0;
      const drawRimDot=(x,y)=>{
        const n=dotIndex++ +index*173;
        const hash=Math.sin(n*127.1+311.7)*43758.5453,seed=hash-Math.floor(hash);
        const wave=.5+.5*Math.sin(time*(.7+seed*1.1)+seed*Math.PI*2);
        ink.globalAlpha=highlighted?.85+.15*wave:reduced.matches?.85:.25+.75*wave;
        ink.fillRect(x,y,3,3);
      };
      for(let x=0;x<cw-3;x+=8){drawRimDot(x,0);drawRimDot(x,ch-3);}
      for(let y=8;y<ch-3;y+=8){drawRimDot(0,y);drawRimDot(cw-3,y);}

      const column=index===0?60:108;
      let bottom=0;
      for(const pixel of pixels)if(Math.abs(pixel.x-column)<=3)bottom=Math.max(bottom,pixel.y+1);
      const anchorX=snap(left+column*unit+dx),anchorY=snap(top+bottom*unit+dy+18);
      const startX=snap(dockLeft+control.offsetLeft+control.offsetWidth/2+dx),startY=snap(dockTop+dy);
      b.fillStyle='#edf2f6';b.globalAlpha=reduced.matches?.8:.7+.15*Math.sin(time*.8+index);
      if(index===1){
        const buttonLeft=snap(dockLeft+control.offsetLeft+dx),buttonMiddle=snap(dockTop+control.offsetTop+control.offsetHeight/2+dy);
        vertical(anchorX,anchorY,buttonMiddle);horizontal(anchorX,buttonLeft,buttonMiddle);
      }else{
        const elbowY=snap(top+ph+dy+28);
        vertical(startX,startY,elbowY);horizontal(startX,anchorX,elbowY);vertical(anchorX,elbowY,anchorY);
      }
      b.fillStyle='#fff';b.globalAlpha=.9;
      for(let cy=-2;cy<=2;cy++)for(let cx=-2;cx<=2;cx++)if(cx*cx+cy*cy<=5)linePixel(anchorX+cx*grid,anchorY+cy*grid,true);
    });
    dock.querySelectorAll('button img').forEach(img=>drawPixelText(img,time));
    if(panel.hidden||panel.classList.contains('project-dossier'))return;
    const cardX=dx,cardY=dy;
    panel.style.transform=`translate(${cardX}px,${cardY}px)`;
    drawPixelText(panel.querySelector('.project-title-pixels'),time);
    const x=panel.offsetLeft+cardX,y=panel.offsetTop+cardY,bw=panel.offsetWidth,bh=panel.offsetHeight;
    let borderIndex=0;
    const dot=(px,py,seed)=>{
      const d=offset(px,py,seed),hash=Math.sin((borderIndex++)*127.1+311.7)*43758.5453;
      const phase=hash-Math.floor(hash);
      b.globalAlpha=reduced.matches?.8:.28+.72*(.5+.5*Math.sin(time*(.65+phase*1.1)+phase*Math.PI*2));
      b.fillStyle='#9bb3d1';b.fillRect(Math.round(px+d.x),Math.round(py+d.y),3,3);
    };
    for(let i=0;i<bw;i+=10){dot(x+i,y,i);dot(x+i,y+bh-3,i+2);}
    for(let i=10;i<bh-3;i+=10){dot(x,y+i,i+3);dot(x+bw-3,y+i,i+5);}
  }};
};
