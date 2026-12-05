// The same planet moves from its orbit to the project reading view.
window.createPlanetSystem=function(hero,atlas,reduced,onSelect){
  const picker=hero.querySelector('.system-picker'),buttons=[...picker.querySelectorAll('button')];
  const preview=document.createElement('div');preview.className='planet-hover-card';preview.id='planet-hover-card';preview.role='tooltip';preview.hidden=true;
  const previewTitle=document.createElement('strong'),previewText=document.createElement('p'),previewHint=document.createElement('small');
  previewHint.textContent='点击星球，探索项目 →';preview.append(previewTitle,previewText,previewHint);picker.append(preview);
  const previews=[
    ['LEARNING ASSISTANT','基于 NLP 课程资料，结合学习问题与练习表现，提供有课程依据的个性化反馈与辅导，降低认知负荷，形成学习闭环。'],
    ['FITMIND','上传居家训练视频，查看动作计数与训练复盘；通过对话记录偏好，让下一次训练更适合自己。']
  ];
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
  setSignText(previewHint,'点击星球，探索项目 →',71);
  let previewIndex=-1,previewTimer;
  function hidePreview(){clearTimeout(previewTimer);preview.hidden=true;previewIndex=-1;buttons.forEach(b=>b.removeAttribute('aria-describedby'));}
  function placePreview(){
    if(previewIndex<0||picker.hidden)return;
    const r=buttons[previewIndex].getBoundingClientRect(),base=picker.getBoundingClientRect();
    const width=preview.offsetWidth,height=preview.offsetHeight;
    let x=r.right-base.left+24;
    if(x+width>base.width-16)x=r.left-base.left-width-24;
    x=Math.max(16,Math.min(x,base.width-width-16));
    const y=Math.max(90,Math.min(r.top-base.top+(r.height-height)/2,base.height-height-24));
    preview.style.left=x+'px';preview.style.top=y+'px';
  }
  function showPreview(i){
    if(picker.hidden||amount>.001)return;
    clearTimeout(previewTimer);previewIndex=i;setSignText(previewTitle,previews[i][0]);setSignText(previewText,previews[i][1],23);
    preview.hidden=false;buttons[i].setAttribute('aria-describedby',preview.id);placePreview();
  }
  function scheduleHide(){clearTimeout(previewTimer);previewTimer=setTimeout(()=>{if(!hovered.size&&!focused.size)hidePreview();},120);}
  preview.addEventListener('pointerenter',()=>{clearTimeout(previewTimer);if(previewIndex>=0)hovered.add(previewIndex);});
  preview.addEventListener('pointerleave',()=>{hovered.delete(previewIndex);scheduleHide();});
  picker.addEventListener('keydown',e=>{if(e.key==='Escape'&&!preview.hidden){e.stopPropagation();hidePreview();}});
  let amount=0,target=0,selected=0,previous=null,frozen=null,lastTime=0,orbitTime=0;
  const hovered=new Set(),focused=new Set();
  const disturbances=new Map();let trackSize="";
  function radii(i,w,h){const scale=i===0?.72:1.18;return {rx:w*.31*scale,ry:h*.19*scale};}
  const fitmindAtlas=new Image();fitmindAtlas.src='assets/fitmind-planet-frames.png';
  const loaded=fitmindAtlas.decode().catch(()=>{});
  const frames=new Map(),smooth=t=>t*t*(3-2*t);
  function orbitPoint(i,w,h,angle,time){
    const {rx,ry}=radii(i,w,h);
    // Both orbital planes turn around the same central vertical axis.
    const turn=reduced.matches?0:time*Math.PI*2/110;
    const localX=Math.cos(angle)*rx,depth=Math.sin(angle)*rx*.6;
    return {x:w*.5+localX*Math.cos(turn)+depth*Math.sin(turn),y:h*.62+Math.sin(angle)*ry};
  }
  function position(i,w,h,time){
    const narrow=w<650,angle=(i===0?2.7:-.35)+time*Math.PI*2/(i===0?90:125);
    const point=orbitPoint(i,w,h,angle,time);
    return {...point,size:Math.min(w*(narrow?.22:.13),h*.22)*(i===0?.48:.64)};
  }
  function sprite(i,frame){
    const source=i===1?fitmindAtlas:atlas;
    if(!source.complete||!source.naturalWidth)return null;
    const key=i*60+frame;if(frames.has(key))return frames.get(key);
    const c=document.createElement('canvas');c.width=c.height=100;const ink=c.getContext('2d');
    ink.drawImage(source,frame*100,0,100,100,0,0,100,100);

    frames.set(key,c);return c;
  }
  function enter(i){if(amount>0.01)return;hidePreview();selected=i;target=1;frozen=previous?.map(p=>({...p}));onSelect(i);buttons[i].blur();}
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
    restore(saved){hidePreview();hovered.clear();focused.clear();selected=saved.index===1?1:0;orbitTime=Number.isFinite(saved.orbitTime)?saved.orbitTime:0;target=saved.detail?1:0;amount=target;frozen=null;},
    draw(ctx,w,h,time,visibility,pointer={active:false}){
      const dt=Math.max(0,Math.min(.07,time-lastTime));lastTime=time;
      if(!reduced.matches&&visibility>.98&&amount===0&&target===0&&!hovered.size&&!focused.size)orbitTime+=dt;
      amount=reduced.matches?target:Math.max(0,Math.min(1,amount+(target?1:-1)*dt/1.65));
      const u=smooth(amount),appear=smooth(Math.max(0,Math.min(1,(visibility-.55)/.45)));
      if(amount===0)frozen=null;
      const positions=[0,1].map(i=>position(i,w,h,reduced.matches?0:orbitTime));previous=positions;
      picker.hidden=visibility<.98||amount>.001||target===1;
      ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=appear*(1-u);
      // Brighter square segments, spaced by screen distance along each ellipse.
      const block=Math.max(2,Math.round(w/420));
      const sizeKey=w+','+h;if(sizeKey!==trackSize){disturbances.clear();trackSize=sizeKey;}
      const response=1-Math.exp(-dt*9),radius=Math.min(115,Math.max(65,w*.075));
      for(let i=0;i<2;i++){
        const {rx,ry}=radii(i,w,h),steps=Math.ceil(Math.PI*2*rx);
        let lastX=Infinity,lastY=Infinity;
        for(let j=0;j<steps;j++){
          const a=j/steps*Math.PI*2;
          const point=orbitPoint(i,w,h,a,reduced.matches?0:orbitTime);
          const x=Math.round(point.x/block)*block;
          const y=Math.round(point.y/block)*block;
          if(Math.hypot(x-lastX,y-lastY)<block*2.5)continue;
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
          lastX=x;lastY=y;
        }
      }
      const pulse=reduced.matches?1:.30+.70*(.5+.5*Math.sin(time*1.65));
      for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){
        if(Math.abs(x)+Math.abs(y)>3)continue;
        const twinkle=reduced.matches?1:.75+.25*(.5+.5*Math.sin(time*2.1+x*1.7+y));
        ctx.globalAlpha=appear*(1-u)*pulse*twinkle;
        ctx.fillStyle=(x===0||y===0)?'#fff3d2':'#d5b77a';
        ctx.fillRect(Math.round(w*.5+x*4),Math.round(h*.62+y*4),3,3);
      }
      for(let i=0;i<2;i++){
        const p=frozen?.[i]||positions[i];
        const landingPhase=smooth(amount);
        const detailSize=Math.min(w*.64,h*.83),endX=w<650?w*.13:w*.18,endY=h*.87;
        let x=p.x,y=p.y,size=p.size;
        if(i===selected){x=p.x+(endX-p.x)*landingPhase;y=p.y+(endY-p.y)*landingPhase;size+=(detailSize-size)*landingPhase;}
        ctx.globalAlpha=appear*(i===selected?1:1-u);
        const img=sprite(i,reduced.matches?0:Math.floor(time*1000/510)%60);
        if(img)ctx.drawImage(img,Math.round(x-size/2),Math.round(y-size/2),Math.round(size),Math.round(size));
        else{ctx.fillStyle=i?'#8caacb':'#dfc58a';ctx.fillRect(x-size/2,y-size/2,size,size);}
        const button=buttons[i];button.style.left=p.x+'px';button.style.top=p.y+'px';button.style.width=p.size+'px';button.style.height=p.size+'px';
      }
      if(picker.hidden)hidePreview();else if(!preview.hidden)placePreview();
      ctx.restore();
    }
  };
};
