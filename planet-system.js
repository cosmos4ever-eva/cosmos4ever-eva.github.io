// The same planet moves from its orbit to the project reading view.
window.createPlanetSystem=function(hero,atlas,reduced,onSelect){
  const picker=hero.querySelector('.system-picker'),buttons=[...picker.querySelectorAll('button')];
  const preview=document.createElement('div');preview.className='planet-hover-card';preview.id='planet-hover-card';preview.role='group';preview.setAttribute('aria-label','项目预览');preview.hidden=true;
  const previewTitle=document.createElement('strong'),previewText=document.createElement('p'),previewHint=document.createElement('button');
  const previewNumber=document.createElement('span'),previewTags=document.createElement('div'),previewConnector=document.createElement('i');
  previewNumber.className='project-label-number';previewTags.className='project-label-tags';previewConnector.className='project-label-connector';previewConnector.setAttribute('aria-hidden','true');
  previewHint.type='button';previewHint.className='project-label-open';previewHint.textContent='EXPLORE';previewHint.setAttribute('aria-label','探索项目');
  // Outline Saturn: clear lettering over the globe and its tilted ring.
  const ns='http://www.w3.org/2000/svg',explorePlanet=document.createElementNS(ns,'svg');
  explorePlanet.setAttribute('viewBox','0 0 100 64');explorePlanet.setAttribute('aria-hidden','true');explorePlanet.classList.add('project-explore-planet');
  const globe=document.createElementNS(ns,'circle');globe.setAttribute('cx','50');globe.setAttribute('cy','32');globe.setAttribute('r','23');
  explorePlanet.append(globe);
  const exploreLabel=document.createElement('span');exploreLabel.className='project-explore-letter-ring';exploreLabel.setAttribute('aria-hidden','true');
  const exploreLetters=[...'EXPLORE'].map((char,i)=>{
    const letter=document.createElement('i');letter.textContent=char;
    letter.style.transform=`translate(-50%,-50%) rotateY(${(i-3)*17}deg) translateZ(30px)`;
    exploreLabel.append(letter);return letter;
  });
  previewHint.replaceChildren(explorePlanet,exploreLabel);
  let explorePhase=0,exploreSpeed=0,exploreHover=false,exploreFocus=false;
  previewHint.addEventListener('pointerenter',()=>{exploreHover=true;});
  previewHint.addEventListener('pointerleave',()=>{exploreHover=false;});
  previewHint.addEventListener('focus',()=>{exploreFocus=true;});
  previewHint.addEventListener('blur',()=>{exploreFocus=false;});
  function drawExploreOrbit(dt=0){
    const active=!preview.hidden&&(exploreHover||(exploreFocus&&previewHint.matches(':focus-visible')))&&!reduced.matches;
    if(reduced.matches||preview.hidden){explorePhase=0;exploreSpeed=0;}
    else if(active){
      exploreSpeed+=(Math.PI*2/6-exploreSpeed)*(1-Math.exp(-dt*8));
      explorePhase=(explorePhase-exploreSpeed*dt)%(Math.PI*2);
    }else{
      // Return along the shortest arc, retaining each letter's place on the ring.
      exploreSpeed=0;
      explorePhase=Math.atan2(Math.sin(explorePhase),Math.cos(explorePhase))*Math.exp(-dt*8);
      if(Math.abs(explorePhase)<.001)explorePhase=0;
    }
    exploreLabel.style.transform=`translate(-50%,-50%) rotateZ(-18deg) rotateX(-18deg) rotateY(${explorePhase}rad)`;
    exploreLetters.forEach((letter,i)=>{
      const depth=Math.cos(explorePhase+(i-3)*17*Math.PI/180);
      letter.style.opacity=String(.55+.45*Math.max(0,depth));
    });
  }
  drawExploreOrbit();
  const previewHeading=document.createElement('div');previewHeading.className='project-label-heading';previewHeading.append(previewTitle,previewHint);
  const hologramCorners=document.createElement('span');hologramCorners.className='project-hologram-corners';hologramCorners.setAttribute('aria-hidden','true');
  for(let corner=0;corner<4;corner++)hologramCorners.append(document.createElement('i'));
  preview.append(hologramCorners,previewConnector,previewNumber,previewHeading,previewText,previewTags);picker.append(preview);
  const previews=[
    ['LEARNING ASSISTANT','把课程资料变成个性化学习辅导。',['课程问答','学习计划','练习反馈']],
    ['FITMIND','居家训练的视频复盘助手。',['视频分析','动作反馈','训练记录']],
    ['ECHO ATLAS','照片、文字与声音组成的私人记忆空间。',['照片记录','人本 AI','自主表达']]
  ];
  previewHint.addEventListener('click',()=>{if(previewIndex>=0)enter(previewIndex);});
  function setSignText(element,text,offset=0){
    element.replaceChildren();element.setAttribute('aria-label',text);
    for(const [index,char] of [...text].entries()){
      const pixel=document.createElement('span');pixel.className='sign-char';pixel.textContent=char;pixel.setAttribute('aria-hidden','true');
      const seed=((index+offset)*137.508%360)/360;
      pixel.style.setProperty('--sign-time',(4.5+seed*3).toFixed(2)+'s');
      pixel.style.setProperty('--sign-delay',(-seed*5).toFixed(2)+'s');
      element.append(pixel);
    }
  }
  let previewIndex=-1,previewTimer;
  function hidePreview(){exploreHover=false;exploreFocus=false;clearTimeout(previewTimer);preview.hidden=true;previewIndex=-1;buttons.forEach(b=>b.removeAttribute('aria-describedby'));}
  function placePreview(){
    if(previewIndex<0||picker.hidden)return;
    const r=buttons[previewIndex].getBoundingClientRect(),base=picker.getBoundingClientRect();
    const width=preview.offsetWidth,height=preview.offsetHeight;
    let x=r.right-base.left+24;
    if(x+width>base.width-16)x=r.left-base.left-width-24;
    x=Math.max(16,Math.min(x,base.width-width-16));
    const y=Math.max(90,Math.min(r.top-base.top+(r.height-height)/2,base.height-height-24));
    preview.style.left=x+'px';preview.style.top=y+'px';
    preview.dataset.side=x>=r.right-base.left?'right':'left';
    preview.style.setProperty('--connector-y',Math.max(12,Math.min(height-12,r.top-base.top+r.height/2-y))+'px');
  }
  function showPreview(i){
    if(picker.hidden||amount>.001)return;
    clearTimeout(previewTimer);previewIndex=i;setSignText(previewTitle,previews[i][0]);previewText.textContent=previews[i][1];
    preview.dataset.project=String(i);
    previewNumber.textContent='PROJECT / '+String(i+1).padStart(2,'0');
    previewTags.replaceChildren(...previews[i][2].map(text=>{const tag=document.createElement('span');tag.textContent=text;return tag;}));
    preview.hidden=false;buttons[i].setAttribute('aria-describedby',preview.id);placePreview();
  }
  function scheduleHide(){clearTimeout(previewTimer);previewTimer=setTimeout(()=>{if(!hovered.size&&!focused.size)hidePreview();},120);}
  preview.addEventListener('focusin',()=>{clearTimeout(previewTimer);if(previewIndex>=0)focused.add(previewIndex);});
  preview.addEventListener('focusout',e=>{if(!preview.contains(e.relatedTarget)){focused.delete(previewIndex);scheduleHide();}});
  preview.addEventListener('pointerenter',()=>{clearTimeout(previewTimer);if(previewIndex>=0)hovered.add(previewIndex);});
  preview.addEventListener('pointerleave',()=>{hovered.delete(previewIndex);scheduleHide();});
  picker.addEventListener('keydown',e=>{if(e.key==='Escape'&&!preview.hidden){e.stopPropagation();hidePreview();}});
  let amount=0,target=0,selected=0,previous=null,frozen=null,lastTime=0,orbitTime=0;
  const hovered=new Set(),focused=new Set();
  const disturbances=new Map();let trackSize="";
  function radii(i,w,h){const scale=[.56,1.24,.90][i];return {rx:w*.31*scale,ry:h*.19*scale};}
  const fitmindAtlas=new Image();fitmindAtlas.src='assets/fitmind-planet-frames.png';
  const echoAtlas=new Image();echoAtlas.src='assets/echo-atlas-planet-frames.png?v=280';
  const loaded=Promise.all([fitmindAtlas.decode().catch(()=>{}),echoAtlas.decode().catch(()=>{})]);
  const frames=new Map(),smooth=t=>t*t*(3-2*t);
  function orbitPoint(i,w,h,angle){
    const {rx,ry}=radii(i,w,h);
    // Fixed ellipse: only the particles' angular positions advance.
    return {x:w*.5+Math.cos(angle)*rx,y:h*.62+Math.sin(angle)*ry};
  }
  function position(i,w,h,time){
    const narrow=w<650,angle=[2.7,-.35,1.3][i]+time*Math.PI*2/[90,125,108][i];
    const point=orbitPoint(i,w,h,angle);
    return {...point,size:Math.min(w*(narrow?.22:.13),h*.22)*(i===0?.48:.64)*.84};
  }
  function sprite(i,frame){
    const source=[atlas,fitmindAtlas,echoAtlas][i];
    if(!source.complete||!source.naturalWidth)return null;
    const key=i*60+frame;if(frames.has(key))return frames.get(key);
    const c=document.createElement('canvas');c.width=c.height=100;const ink=c.getContext('2d');
    ink.drawImage(source,frame*100,0,100,100,0,0,100,100);

    frames.set(key,c);return c;
  }
  function enter(i){if(amount>0.01)return;hidePreview();hovered.clear();focused.clear();selected=i;target=1;frozen=previous?.map(p=>({...p}));onSelect(i);buttons[i].blur();}
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>enter(i));
    button.addEventListener('pointerenter',()=>{hovered.add(i);showPreview(i);});
    button.addEventListener('pointerleave',()=>{hovered.delete(i);scheduleHide();});
    button.addEventListener('focus',()=>{focused.add(i);showPreview(i);});
    button.addEventListener('blur',()=>{focused.delete(i);scheduleHide();});
  });
  return {
    loaded,
    get amount(){return amount;},get active(){return target===1||amount>.001;},
    back(){target=0;},reset(){hidePreview();hovered.clear();focused.clear();target=0;amount=0;frozen=null;},
    select(i){selected=i;},
    snapshot(){return {detail:target===1,index:selected,orbitTime};},
    restore(saved){hidePreview();hovered.clear();focused.clear();selected=Number.isInteger(saved.index)&&saved.index>=0&&saved.index<buttons.length?saved.index:0;orbitTime=Number.isFinite(saved.orbitTime)?saved.orbitTime:0;target=saved.detail?1:0;amount=target;frozen=null;},
    draw(ctx,w,h,time,visibility,pointer={active:false}){
      const dt=Math.max(0,Math.min(.07,time-lastTime));lastTime=time;
      drawExploreOrbit(dt);
      if(!reduced.matches&&visibility>.98&&amount===0&&target===0&&!hovered.size&&!focused.size)orbitTime+=dt;
      amount=reduced.matches?target:Math.max(0,Math.min(1,amount+(target?1:-1)*dt/1.65));
      const u=smooth(amount),appear=smooth(Math.max(0,Math.min(1,(visibility-.55)/.45)));
      if(amount===0)frozen=null;
      const positions=buttons.map((_,i)=>i).map(i=>position(i,w,h,reduced.matches?0:orbitTime));previous=positions;
      picker.hidden=visibility<.98||amount>.001||target===1;
      ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=appear*(1-u);
      // Brighter square segments, spaced by screen distance along each ellipse.
      const block=Math.max(2,Math.round(w/420));
      const sizeKey=w+','+h;if(sizeKey!==trackSize){disturbances.clear();trackSize=sizeKey;}
      const response=1-Math.exp(-dt*9),radius=Math.min(115,Math.max(65,w*.075));
      for(let i=0;i<buttons.length;i++){
        const {rx,ry}=radii(i,w,h);
        const circumference=Math.PI*(3*(rx+ry)-Math.sqrt((3*rx+ry)*(rx+3*ry)));
        const steps=Math.ceil(circumference/(block*3));
        const travel=reduced.matches?0:orbitTime*Math.PI*2/[90,125,108][i];
        for(let j=0;j<steps;j++){
          const a=j/steps*Math.PI*2+travel;
          const point=orbitPoint(i,w,h,a);
          const x=Math.round(point.x/block)*block;
          const y=Math.round(point.y/block)*block;
          const key=i+':'+j,phase=j*2.399+i*1.7;
          const d=disturbances.get(key)||{x:0,y:0};
          const proximity=pointer.active&&!reduced.matches&&amount<.01?
            smooth(Math.max(0,1-Math.hypot(x-pointer.x,y-pointer.y)/radius)):0;
          // Oscillating tangential motion mixes the pixels locally, without radial repulsion.
          const tx=proximity*(Math.sin(time*2.0+phase)*23+Math.cos(time*1.1+phase*.4)*9);
          const ty=proximity*(Math.cos(time*1.8+phase)*19+Math.sin(time*1.3+phase*.5)*7);
          if(reduced.matches){d.x=0;d.y=0;}else{d.x+=(tx-d.x)*response;d.y+=(ty-d.y)*response;}
          disturbances.set(key,d);
          const shimmer=reduced.matches?1:.32+.68*(.5+.5*Math.sin(time*(.85+(j%7)*.09)+phase));
          ctx.globalAlpha=appear*(1-u)*shimmer;
          ctx.fillStyle=i===0?'#b7c7df':'#9bb3d1';
          ctx.fillRect(Math.round(x+d.x),Math.round(y+d.y),block,block);
        }
      }
      const cursorPulse=reduced.matches?1:.42+.58*(.5+.5*Math.sin(time*1.65));
      const cursorBlock=Math.max(3,Math.round(w/520)),cursorStep=cursorBlock+2,cursorWidth=cursorBlock*2+2;
      for(let row=-3;row<=3;row++){
        const twinkle=reduced.matches?1:.76+.24*(.5+.5*Math.sin(time*2.1+row*.7));
        ctx.globalAlpha=appear*(1-u)*cursorPulse*twinkle;
        ctx.fillStyle=Math.abs(row)<2?'#fff3d2':'#d5b77a';
        for(let column=0;column<2;column++)ctx.fillRect(Math.round(w*.5-cursorWidth/2+column*(cursorBlock+2)),Math.round(h*.62+row*cursorStep),cursorBlock,cursorBlock);
      }
      for(let i=0;i<buttons.length;i++){
        const p=frozen?.[i]||positions[i];
        const landingPhase=smooth(amount);
        const detailSize=Math.min(w*.64,h*.83),endX=w<650?w*.13:w*.18,endY=h*.87;
        let x=p.x,y=p.y,size=p.size;
        if(i===selected){x=p.x+(endX-p.x)*landingPhase;y=p.y+(endY-p.y)*landingPhase;size+=(detailSize-size)*landingPhase;}
        ctx.globalAlpha=appear*(i===selected?1:1-u);
        const img=sprite(i,reduced.matches?0:Math.floor(time*1000/(i===2?170:510))%60);
        if(img)ctx.drawImage(img,Math.round(x-size/2),Math.round(y-size/2),Math.round(size),Math.round(size));
        else{ctx.fillStyle=i?'#8caacb':'#dfc58a';ctx.fillRect(x-size/2,y-size/2,size,size);}
        const button=buttons[i];button.style.left=p.x+'px';button.style.top=p.y+'px';button.style.width=p.size+'px';button.style.height=p.size+'px';
      }
      if(picker.hidden)hidePreview();else if(!preview.hidden)placePreview();
      ctx.restore();
    }
  };
};
