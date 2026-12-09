(() => {
  const hero = document.querySelector('.hero');
  const image = document.querySelector('.astronaut-image');
  const button = document.querySelector('.touch-surface');
  const heading = document.querySelector('.hero-verse');
  const world=document.querySelector('.helmet-world'),back=document.querySelector('.world-back');
  if (!hero || !image || !button || !heading) return;
  const projectPanel=hero.querySelector('.planet-project-panel:not(.project-dossier)'),dossier=hero.querySelector('.project-dossier'),projectLink=hero.querySelector('.planet-project-link');
  const swipeCue=hero.querySelector('.swipe-cue'),swipeCueText=swipeCue.querySelector('span');
  let infoOpen=false,dossierOpen=false;
  const probeDock=document.createElement('div');probeDock.className='probe-dock';probeDock.hidden=true;
  const collectButton=document.createElement('button');collectButton.type='button';collectButton.className='probe-collect';
  projectPanel.id='project-information';collectButton.setAttribute('aria-controls',projectPanel.id);
  const collectLabel=document.createElement('img');collectLabel.src='assets/collect-data-pixel.svg?v=65';collectLabel.alt='COLLECT DATA';
  collectButton.append(collectLabel);collectButton.setAttribute('aria-expanded','false');
  back.replaceChildren();const orbitLabel=document.createElement('img');orbitLabel.src='assets/return-orbit-pixel.svg?v=65';orbitLabel.alt='RETURN TO ORBIT';back.append(orbitLabel);
  probeDock.append(collectButton,back);hero.append(probeDock);
  const spaceEffects=window.createSpaceEffects(hero,projectPanel,matchMedia('(prefers-reduced-motion: reduce)'),probeDock);
  function setInfoOpen(value){
    infoOpen=value;collectLabel.src=value?'assets/return-cabin-pixel.svg?v=65':'assets/collect-data-pixel.svg?v=65';collectLabel.alt=value?'RETURN TO CABIN':'COLLECT DATA';
    collectButton.setAttribute('aria-expanded',String(value));
    if(!value&&projectPanel.contains(document.activeElement))collectButton.focus();
  }
  function setDirectSwipe(value){
    hero.classList.toggle('landed-from-overview',value);
    const label=value?'向右滑动继续速览':'点击星球或者向右滑动速览';
    swipeCueText.textContent=label;swipeCue.setAttribute('aria-label',label);
  }
  collectButton.addEventListener('click',()=>{setInfoOpen(!infoOpen);if(reduced.matches)draw(clock);else start();});
  const projectTitle=dossier.querySelector('.planet-project-title'),projectSummary=dossier.querySelector('.planet-project-summary');
  const projects=[
    {title:'LEARNING ASSISTANT',summary:'课程问答、学习计划与练习反馈',href:'overview.html#nlp'},
    {title:'FitMind · 居家训练复盘',summary:'动作分析、训练复盘与个人 Agent',href:'overview.html#fitmind'},
    {title:'Echo Atlas · 私人摄影记录',summary:'照片展览、回想问题与可编辑 AI 草稿',href:'index.html#echo-atlas'}
  ];
  let activeProject=0,planetTint=0;
  let system;
  const descriptions=[
    '基于 NLP 课程资料，结合学习问题与练习表现，提供有课程依据的个性化反馈与辅导，降低认知负荷，形成学习闭环。',
    '上传居家训练视频，查看动作计数与复盘依据。通过对话纠正结果、表达偏好，让下一次训练建立在已确认的历史上。',
    '通过展览、照片墙与记录重新浏览个人摄影。AI只在用户授权后提出回想问题与草稿，用户可修改、预览、应用和撤销。当前为本地原型，真实用户效果尚待验证。'
  ];

  function selectProject(index){
    activeProject=(index+projects.length)%projects.length;
    const project=projects[activeProject];
    projectLink.href=project.href;projectLink.setAttribute('aria-label',`打开 ${project.title}项目`);
    projectTitle.setAttribute('aria-label',project.title);
    const titleImage=document.createElement('img');titleImage.className='project-title-pixels';
    titleImage.src=['assets/nlp-label-pixel.svg?v=51','assets/fitmind-label-pixel.svg?v=51','assets/echo-atlas-label-pixel.svg'][activeProject];
    titleImage.alt=['LEARNING ASSISTANT','FITMIND','ECHO ATLAS'][activeProject];projectTitle.replaceChildren(titleImage);
    dossier.querySelector('.planet-project-description').textContent=descriptions[activeProject];


    projectPanel.querySelector('.planet-project-title').replaceChildren(titleImage.cloneNode(true));
    projectPanel.querySelector('.planet-project-summary').textContent=project.summary;
    projectPanel.querySelector('.planet-project-description').textContent=descriptions[activeProject];
    projectPanel.querySelector('.satellite-land').href=project.href;
    if(system)system.select(activeProject);
    projectSummary.textContent=['把课程资料，变成下一步学习行动。','把一次居家练习，变成可回看的复盘。','让照片留下线索，让表达仍属于自己。'][activeProject];
    dossier.querySelector('.dossier-number').textContent=`PROJECT / 0${activeProject+1}`;
    dossier.querySelector('.dossier-category').textContent=['EDUCATION / AI','FITNESS / AI','PHOTOGRAPHY / HUMAN-AI INTERACTION'][activeProject];
    dossier.querySelector('.dossier-meta div:last-child dd').innerHTML='<i aria-hidden="true"></i>'+(activeProject===2?'本地原型':'在线 Demo');
    const preview=dossier.querySelector('.dossier-image');
    const imageLink=dossier.querySelector('.dossier-full-image');
    const pending=dossier.querySelector('.dossier-preview-pending');
    const tabs=dossier.querySelector('.dossier-preview-tabs');
    const tabNav=dossier.querySelector('.dossier-tab-nav');
    const tabPrev=tabNav.querySelector('.dossier-tab-prev'),tabNext=tabNav.querySelector('.dossier-tab-next');
    const updateTabArrows=()=>{
      tabPrev.disabled=tabs.scrollLeft<=1;
      tabNext.disabled=tabs.scrollLeft+tabs.clientWidth>=tabs.scrollWidth-1;
    };
    const scrollTabs=direction=>tabs.scrollBy({left:direction*Math.max(160,tabs.clientWidth*.75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    tabPrev.onclick=()=>scrollTabs(-1);tabNext.onclick=()=>scrollTabs(1);
    tabs.onscroll=updateTabArrows;
    if(!tabs.resizeObserver){tabs.resizeObserver=new ResizeObserver(()=>tabs.onscroll?.());tabs.resizeObserver.observe(tabs);}

    const shots=activeProject===2?[{label:'Echo Atlas 行星',src:'assets/echo-atlas-planet-original.gif?v=280',caption:'Echo Atlas · 项目标识，非产品截图'}]:activeProject===1?[
      {label:'01 上传视频',src:'assets/fitmind-upload-preview.jpg',caption:'上传视频 · 完整功能区域'},
      {label:'02 动作分析',src:'assets/fitmind-analysis-summary.png',detail:'assets/fitmind-analysis-feedback.png',caption:'动作分析·实际复盘 · 片段回看和反馈'},
      {label:'03 训练偏好',src:'assets/fitmind-preferences-preview.png',caption:'训练偏好 · 对话设置与高级参数'},
      {label:'04 知识问答',src:'assets/fitmind-knowledge-preview.jpg',caption:'知识问答 · 实际词项检索结果与引用'},
      {label:'05 用户画像',src:'assets/fitmind-profile-preview.png',caption:'用户画像 · 训练记录与成长变化'}
    ]:[
      {label:'01 学习助手',src:'assets/learning-product-preview.jpg',detail:'assets/learning-result-preview.png',slideLabels:['学习助手','学习结果与专项工具'],caption:'学习助手 · 学习安排与结果'},
      {label:'02 智能问答',src:'assets/nlp-question-preview.png',detail:'assets/nlp-answer-preview.png',slideLabels:['智能问答','回答与证据'],caption:'Graph-RAG · 智能问答与课程证据'},
      {label:'03 自动出题与答题',src:'assets/nlp-practice-setup.png',detail:'assets/nlp-practice-results.png',slideLabels:['自动出题','生成结果与质量自检'],caption:'自动出题与答题 · 题目生成与质量自检'},
      {label:'04 错题本',src:'assets/nlp-mistakes-overview.png',detail:'assets/nlp-mistakes-review.png',slideLabels:['错题记录与手动添加','错题词条复习'],caption:'错题本 · 薄弱知识点记录与复习'},
      {label:'05 概念辨析',src:'assets/nlp-compare-setup.png',detail:'assets/nlp-compare-results.png',slideLabels:['概念选择','辨析结果与小题'],caption:'概念辨析 · 易混概念对比与辨析练习'},
      {label:'06 学习路径',src:'assets/nlp-path-setup.png',detail:'assets/nlp-path-results.png',slideLabels:['目标知识点选择','推荐路径与学习步骤'],caption:'学习路径 · 先修关系与学习步骤'},
      {label:'07 知识覆盖度',src:'assets/nlp-coverage-overview.png',detail:'assets/nlp-coverage-graph.png',slideLabels:['知识覆盖统计','知识图谱覆盖高亮'],caption:'知识覆盖度 · 覆盖统计与图谱状态'},
      {label:'08 学习诊断报告',src:'assets/nlp-report-overview.png',detail:'assets/nlp-report-profile.png',slideLabels:['诊断摘要与学习状态','优先任务与能力画像'],additionalSlides:[{src:'assets/nlp-report-plan.png',alt:'下一步学习计划'}],caption:'学习诊断报告 · 学习状态、能力画像与后续计划'}
    ];
    const showShot=index=>{
      dossier.querySelector('.dossier-image-controls')?.remove();
      imageLink.classList.remove('analysis-slide');
      const shot=shots[index];imageLink.hidden=!shot.src;pending.hidden=!!shot.src;
      if(shot.src){preview.src=shot.src;preview.alt=shot.caption;imageLink.href=shot.src;imageLink.setAttribute('aria-label',shot.caption+'，打开原图');}
      if(shot.detail){
        imageLink.classList.add('analysis-slide');
        const labels=shot.slideLabels||['复盘结论','片段回看与反馈'];
        const slides=[{src:shot.src,alt:labels[0]},{src:shot.detail,alt:labels[1]},...(shot.additionalSlides||[])];
        let current=0;
        const controls=document.createElement('div');controls.className='dossier-image-controls';
        const previous=document.createElement('button'),next=document.createElement('button'),counter=document.createElement('span');
        previous.type=next.type='button';previous.textContent='←';next.textContent='→';
        previous.setAttribute('aria-label','上一张截图');next.setAttribute('aria-label','下一张截图');counter.setAttribute('aria-live','polite');
        const render=()=>{const slide=slides[current];preview.src=slide.src;preview.alt=slide.alt;imageLink.href=slide.src;imageLink.setAttribute('aria-label',slide.alt+'，打开原图');counter.textContent=`${current+1} / ${slides.length} · ${slide.alt}`;};
        previous.addEventListener('click',()=>{current=(current+slides.length-1)%slides.length;render();});
        next.addEventListener('click',()=>{current=(current+1)%slides.length;render();});
        controls.append(previous,counter,next);imageLink.after(controls);render();
      }
      if(!shot.detail){
        const spacer=document.createElement('div');spacer.className='dossier-image-controls dossier-controls-spacer';spacer.setAttribute('aria-hidden','true');imageLink.after(spacer);
      }
      dossier.querySelector('.dossier-caption').textContent=shot.caption;
      [...tabs.children].forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===index)));
    };
    tabs.replaceChildren();tabs.hidden=shots.length===1;tabNav.hidden=shots.length===1;tabs.scrollLeft=0;
    shots.forEach((shot,index)=>{const tab=document.createElement('button');tab.type='button';tab.textContent=shot.label;tab.addEventListener('click',()=>showShot(index));tabs.append(tab);});
    showShot(0);
    requestAnimationFrame(updateTabArrows);
    const demo=dossier.querySelector('.project-demo-link');
    demo.href=['https://nlp-rag-learning-assistant.streamlit.app/','https://cosmos4ever-eva.github.io/fitmind/fitmind-demo.html','https://github.com/cosmos4ever-eva/echo-atlas'][activeProject];
    demo.textContent=activeProject===2?'查看项目代码 ↗':'体验 Demo ↗';
    if(!ready){planetImage.style.filter=activeProject===1?'hue-rotate(170deg)':'none';return;}
    if(reduced.matches){planetTint=activeProject===1?1:0;draw(clock);}else start();
  }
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
  const exploreHand=window.createExploreHand();
  system=window.createPlanetSystem(hero,planetAtlas,reduced,index=>{dossierOpen=false;setInfoOpen(false);setDirectSwipe(false);hero.classList.add('project-selected');selectProject(index);updateBack();if(reduced.matches)draw(clock);else start();});
  function updateBack(){
    back.setAttribute('aria-label','RETURN TO ORBIT');back.title='RETURN TO ORBIT';
  }
  const exploreCells=[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[0,2],[0,3],[1,3],[2,3],[3,3],[0,4],[0,5],[0,6],[1,6],[2,6],[3,6],[4,6],[6,0],[10,0],[6,1],[10,1],[7,2],[9,2],[8,3],[7,4],[9,4],[6,5],[10,5],[6,6],[10,6],[12,0],[13,0],[14,0],[15,0],[12,1],[16,1],[12,2],[16,2],[12,3],[13,3],[14,3],[15,3],[12,4],[12,5],[12,6],[18,0],[18,1],[18,2],[18,3],[18,4],[18,5],[18,6],[19,6],[20,6],[21,6],[22,6],[25,0],[26,0],[27,0],[24,1],[28,1],[24,2],[28,2],[24,3],[28,3],[24,4],[28,4],[24,5],[28,5],[25,6],[26,6],[27,6],[30,0],[31,0],[32,0],[33,0],[30,1],[34,1],[30,2],[34,2],[30,3],[31,3],[32,3],[33,3],[30,4],[32,4],[30,5],[33,5],[30,6],[34,6],[36,0],[37,0],[38,0],[39,0],[40,0],[36,1],[36,2],[36,3],[37,3],[38,3],[39,3],[36,4],[36,5],[36,6],[37,6],[38,6],[39,6],[40,6]];
  let explorePixels=[],exploreBounds=null,clickWave=null,exploreHighlight=0;
  let portraitPixels=[],pixelSize=5,nightSky,skyStars=[],verseCaret=null,caretStarted=null,textLetterCount=0;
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
    const stars=Math.round(width*height/10500);skyStars=[];
    for(let i=0;i<stars;i++){
      const x=Math.floor(rand(i+141)*width/3)*3,y=Math.floor(rand(i+162)*height/3)*3;
      const size=i%13===0?4:2,tone=120+Math.floor(rand(i+173)*115);
      skyStars.push({x,y,size,tone,phase:rand(i+811)*Math.PI*2,speed:.65+rand(i+953)*1.25});
    }
    atlas=makeCanvas(canvas.width,canvas.height);
    const ink=atlas.getContext('2d',{willReadFrequently:true});ink.scale(ratio,ratio);
    ink.fillStyle='#fff5e8';ink.textAlign='center';ink.textBaseline='alphabetic';
    // Use the same 5-by-7 bitmap alphabet as EXPLORE, without font rasterization.
    const glyphs={A:['01110','10001','10001','11111','10001','10001','10001'],D:['11110','10001','10001','10001','10001','10001','11110'],N:['10001','11001','11001','10101','10011','10011','10001'],T:['11111','00100','00100','00100','00100','00100','00100'],G:['01110','10001','10000','10111','10001','10001','01110'],I:['11111','00100','00100','00100','00100','00100','11111'],H:['10001','10001','10001','11111','10001','10001','10001'],'.':['00000','00000','00000','00000','00000','00100','00100']};
    for(const [index,ch] of [...'EXPLORE'].entries()){
      glyphs[ch]=Array.from({length:7},(_,y)=>Array.from({length:5},(_,x)=>exploreCells.some(([gx,gy])=>gx===index*6+x&&gy===y)?'1':'0').join(''));
    }
    const lines=[...heading.querySelectorAll('span')],targets=[];
    const maxColumns=Math.max(...lines.map(line=>line.textContent.length*6-1));
    const unit=Math.max(2,Math.floor(Math.min(width*.84/maxColumns,height*.045/7)));
    const step=unit*ratio/2;
    let letterCount=0;
    const totalLetters=lines.reduce((sum,line)=>sum+[...line.textContent].filter(ch=>ch.trim()).length,0);
    lines.forEach((line,row)=>{
      const text=line.textContent.toUpperCase(),left=(width-(text.length*6-1)*unit)/2;
      const top=height*(width<650?.19:.16)+row*unit*11;
      [...text].forEach((ch,column)=>{
        if(!ch.trim())return;
        const order=letterCount++,glyph=glyphs[ch];
        if(!glyph)return;
        glyph.forEach((bits,y)=>[...bits].forEach((bit,x)=>{
          if(bit!=='1')return;
          for(let q=0;q<4;q++)targets.push([left+(column*6+x+(q%2)*.5)*unit,top+(y+Math.floor(q/2)*.5)*unit,order/Math.max(1,totalLetters-1)*.68,order]);
        }));
      });
      verseCaret={x:left+(text.length*6)*unit,y:top,height:7*unit};
    });
    textLetterCount=letterCount;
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
    reflectionMap={rgba,pw,ph,globe,cs,sn,imageWidth:image.naturalWidth,imageHeight:image.naturalHeight,scale:scale*projection,ox:ox*projection,oy:oy*projection};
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
    const destinations=targets.map(t=>({x:t[0],y:t[1],delay:.08+t[2]*.48,duration:.5,size:step/ratio,letter:t[3],kind:'text'}));
    for(let i=portraitPixels.length-1;i>0;i--){const j=Math.floor(rand(i+81)*(i+1));[portraitPixels[i],portraitPixels[j]]=[portraitPixels[j],portraitPixels[i]];}
    const count=Math.max(portraitPixels.length,destinations.length);
    flights=Array.from({length:count},(_,i)=>{
      const source=portraitPixels[i%portraitPixels.length];
      // Unused portrait pixels dissolve locally instead of assembling the obsolete globe.
      const dest=i<destinations.length?destinations[i]:{
        x:source.x+(rand(i+501)-.5)*28,y:source.y-12-rand(i+502)*24,
        delay:rand(i+503)*.05,duration:.34,size:pixelSize,kind:'dissolve'
      };
      return {source,dest,seed:rand(i+46),dx:0,dy:0};
    });
    ready=true;hero.classList.add('morph-ready');
  }
  function fallback() {
    ready=false;canvas.hidden=true;orbit.style.visibility='visible';hero.classList.remove('morph-ready');
    image.style.opacity=target?'0':'1';heading.classList.toggle('verse-fallback',!!target);
    world.style.opacity=String(target);world.style.clipPath=target?'none':'circle(0px)';
    projectPanel.hidden=!target;projectLink.hidden=true;selectProject(activeProject);
  }
  function drawNightSky(time){
    ctx.globalAlpha=1;ctx.drawImage(nightSky,0,0,width,height);
    for(const star of skyStars){
      const wave=.5+.5*Math.sin(time*star.speed+star.phase);
      ctx.globalAlpha=reduced.matches||progress<.5?.65:.16+.84*wave;
      ctx.fillStyle=`rgb(${star.tone},${star.tone},${star.tone})`;
      ctx.fillRect(star.x,star.y,star.size,star.size);
    }
    ctx.globalAlpha=1;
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
  function pixelTwinkle(time,seed){
    return reduced.matches?1:.3+.7*(.5+.5*Math.sin(time*(1.3+seed)+seed*Math.PI*2));
  }
  const exploreFault={next:0,until:0,pulse:0,id:0,frame:0,mode:0,letter:0,second:3};
  function updateExploreFault(time){
    const state=exploreFault;
    if(time>=state.next){
      state.id++;state.until=time+.12+rand(state.id+2901)*.63;
      state.next=state.until+.15+Math.pow(rand(state.id+2902),2)*1.7;
      state.pulse=time;
    }
    if(time<state.until&&time>=state.pulse){
      state.frame++;const seed=state.id*61+state.frame*19;
      state.pulse=time+.045+rand(seed+2910)*.16;
      state.letter=Math.floor(rand(seed+2911)*7);
      state.second=(state.letter+2+Math.floor(rand(seed+2912)*4))%7;
      state.mode=Math.floor(rand(seed+2913)*3);
    }
    return state;
  }
  function drawExplore(time){
    if(!exploreBounds)return;
    const b=exploreBounds,unit=b.w/41,fade=1-ease(progress*6);
    const highlighted=button.matches(':hover')||button.matches(':focus-visible');
    exploreHighlight+=((highlighted?1:0)-exploreHighlight)*(reduced.matches?1:.25);
    if(Math.abs((highlighted?1:0)-exploreHighlight)<.015)exploreHighlight=highlighted?1:0;
    const state=updateExploreFault(time);
    const fault=!reduced.matches&&time<state.until;
    const {frame,letter,second,mode}=state;
    // Blend unrelated waves and slowly varying noise instead of a repeating pulse.
    const step=Math.floor(time/.83),fraction=time/.83-step,smooth=fraction*fraction*(3-2*fraction);
    const uneven=rand(step+3101)*(1-smooth)+rand(step+3102)*smooth;
    const glow=reduced.matches?1:.56+.27*uneven+.09*Math.sin(time*1.73+.9)+.07*Math.sin(time*4.19+2.1);
    if(fade>0){
      for(const p of explorePixels){
        const x=b.x+p.x*unit,y=b.y+p.y*unit,phase=p.seed*Math.PI*2;
        const distance=Math.hypot(x-pointer.x,y-pointer.y);
        const force=pointer.active&&!reduced.matches?ease(1-distance/85):0;
        // Stir locally rather than evacuating the pointer center.
        p.dx+=(force*(Math.sin(time*2.3+phase)*19+(pointer.y-y)*.13)-p.dx)*.14;
        p.dy+=(force*(Math.cos(time*2+phase)*15-(pointer.x-x)*.13)-p.dy)*.14;
        const shimmer=.65+.35*pixelTwinkle(time,p.seed);
        ctx.globalAlpha=fade*shimmer*glow;ctx.fillStyle='#fff';
        const drift=reduced.matches?0:Math.sin(time*.7+phase)*1.4;
        let fx=0,fy=0;
        const selected=Math.floor(p.x/6)===letter||Math.floor(p.x/6)===second;
        if(fault&&selected){
          if(mode===0)ctx.globalAlpha*=p.seed<.75?.12:.55;
          else if(mode===1)ctx.globalAlpha=fade;
          else{
            const slice=Math.floor(p.y*2);
            fx=(slice%2?1:-1)*Math.max(2,unit*.6);fy=(frame%3-1)*Math.max(1,unit*.15);
            if(p.seed<.16)ctx.globalAlpha*=.15;
            if(p.seed>.88&&!highlighted){ctx.fillStyle='#a8c4d0';}
          }
        }
        ctx.globalAlpha+=(fade*(.94+.06*p.seed)-ctx.globalAlpha)*exploreHighlight;
        ctx.fillRect(Math.round(x+p.dx+drift+fx),Math.round(y+p.dy+fy),Math.max(1,unit*.43),Math.max(1,unit*.43));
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
  function verseGlitch(time){
    if(reduced.matches||progress<.99||target!==1||system.amount>.01)return null;
    // Irregular bursts affect only verse pixels; sky and planets render normally.
    const cycle=Math.floor(time/1.8),age=time-cycle*1.8;
    const burst=1.2+rand(cycle+413)*.25;
    if(age>burst)return null;
    const frame=Math.floor(age/.12),pick=rand(cycle+731);
    return {frame,letter:Math.floor(pick*textLetterCount),
      span:6+Math.floor(rand(cycle+271)*4),
      mode:[1,0,1,0,2,3,0,1,2,0,1,3][frame%12],
      shift:(rand(frame+933)>.5?1:-1)*Math.max(5,width*.004)};
  }

  function draw(now) {
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    image.style.opacity='0';
    planetTint+=((activeProject===1?1:0)-planetTint)*.055;
    projectLink.hidden=true;
    world.style.opacity=String(ease(progress));world.style.clipPath='none';
    // The original GIF is only a fallback; all scene pixels share this canvas.
    orbit.style.visibility=planetFrames?'hidden':'visible';
    const time=reduced.matches?0:now*.001,radius=Math.min(165,Math.max(100,width*.11));
    const frameIndex=reduced.matches?0:Math.floor(now/510)%60;
    drawNightSky(time);
    system.draw(ctx,width,height,time,progress,pointer);
    const atCraft=target===1&&progress>=.98&&system.amount>=.98;
    projectPanel.hidden=!(atCraft&&infoOpen&&!dossierOpen);
    dossier.hidden=!(atCraft&&dossierOpen);
    hero.classList.toggle("project-dossier-open",atCraft&&dossierOpen);
    probeDock.hidden=!atCraft;collectButton.hidden=!atCraft;
    spaceEffects.draw(width,height,time,atCraft);
    const glitch=verseGlitch(time);
    for(const p of flights){
      const a=p.source,b=p.dest,u=ease((progress-b.delay)/b.duration),phase=p.seed*Math.PI*2;
      const arc=Math.sin(u*Math.PI),distance=Math.hypot(b.x-a.x,b.y-a.y);
      // Curved flights have zero offset at both ends, so there is no hand-off snap.
      let x=a.x+(b.x-a.x)*u+Math.sin(phase)*Math.min(180,distance*.22)*arc;
      let y=a.y+(b.y-a.y)*u-Math.min(160,distance*.18)*arc;
      const driftX=reduced.matches?0:Math.sin(time*.2)*12;
      const driftY=reduced.matches?0:Math.cos(time*.17)*10;
      const textSettle=b.kind==='text'?u:0;
      const localRadius=radius+(Math.min(95,width*.16)-radius)*textSettle;
      const influence=pointer.active&&!reduced.matches?ease(1-Math.hypot(x+driftX-pointer.x,y+driftY-pointer.y)/localRadius):0;
      const portraitX=(pointer.x-x)*.45+Math.sin(time*1.3+phase)*radius*.25;
      const portraitY=(pointer.y-y)*.45+Math.cos(time*1.5+phase)*radius*.25;
      // Bounded, phase-shifted motion stirs letters without pushing a hole around the cursor.
      const amplitude=Math.max(9,Math.min(18,b.size*5));
      const textX=Math.sin(time*2.1+phase)*amplitude+Math.cos(time*1.1+phase*2)*amplitude*.3;
      const textY=Math.cos(time*1.8+phase)*amplitude*.8+Math.sin(time*1.4+phase*2)*amplitude*.25;
      p.dx+=(influence*(portraitX+(textX-portraitX)*textSettle)-p.dx)*.13;
      p.dy+=(influence*(portraitY+(textY-portraitY)*textSettle)-p.dy)*.13;
      x+=driftX+p.dx;y+=driftY+p.dy;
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
        const letterColor=p.seed<.94?[250,241,222]:p.seed<.97?[204,219,237]:[243,222,182];
        rgb=rgb.map((v,c)=>v+(letterColor[c]-v)*u);
      }
      // Non-letter fragments disappear locally, with no intermediate sphere.
      if(b.kind==='dissolve')alpha*=1-ease(progress/.38);
      else alpha*=1-system.amount;
      const size=pixelSize+(b.size-pixelSize)*u;
      const portraitShimmer=particleBrightness(time,p.seed);
      const letterShimmer=pixelTwinkle(time,p.seed);
      let shimmer=portraitShimmer+(letterShimmer-portraitShimmer)*textSettle;
      if(glitch&&b.kind==='text'){
        const selected=(b.letter-glitch.letter+textLetterCount)%textLetterCount<glitch.span;
        const slice=Math.floor(b.y/Math.max(3,size*2));
        const torn=(slice+glitch.frame)%17===0;
        if(selected||torn){
          if(selected&&glitch.mode===0){alpha*=.06;}
          else if(selected&&glitch.mode===1){rgb=[255,255,255];shimmer=1;}
          else{
            x+=glitch.shift*(slice%2?1:-.7);
            if(selected)y+=((glitch.frame%3)-1)*2;
            if(p.seed<.18)alpha*=.15;
            if(p.seed>.78)rgb=[172,224,242];
            // Sparse chromatic echoes stay on the damaged glyphs, never the backdrop.
            if(p.seed>.9){
              ctx.globalAlpha=alpha*.45;ctx.fillStyle='#bc92bd';
              ctx.fillRect(Math.round(x-glitch.shift*1.5),Math.round(y),Math.max(2,size),Math.max(2,size));
            }
          }
        }
      }
      ctx.fillStyle=`rgb(${rgb.map(v=>Math.round(v*shimmer)).join(',')})`;ctx.globalAlpha=alpha;
      ctx.fillRect(Math.round(x),Math.round(y),Math.max(2,size),Math.max(2,size));
    }
    if(progress>=.92&&target===1&&verseCaret&&system.amount<.01){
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
    updateBack();
    drawExplore(time);
    exploreHand.draw(ctx,exploreBounds,pointer,width,height,now,progress,document.activeElement===button,reduced.matches,reflectionMap);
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
    if(!target){projectPanel.hidden=true;projectLink.hidden=true;probeDock.hidden=true;}
    back.hidden=!target;hero.classList.toggle('world-open',!!target);
  }
  function enterSystem(contact){
    if(contact)clickWave={...contact,at:clock};
    setInfoOpen(false);setDirectSwipe(false);system.reset();updateBack();target=1;pointer.active=false;syncText();
    if(!ready){progress=target;fallback();return;}
    if(reduced.matches){progress=target;draw(clock);return;}
    heading.classList.remove('verse-fallback');start();
  }
  button.addEventListener('focus',()=>start());
  button.addEventListener('blur',()=>start());
  button.addEventListener('click',e=>{
    if(suppressClick){suppressClick=false;return;}
    if(target||exploreHand.busy)return;
    if(!ready||reduced.matches){enterSystem();return;}
    exploreHand.tap(clock,enterSystem);start();
  });
  function leaveWorld(){
    if(dossierOpen){dossier.querySelector('.dossier-close').click();return;}
    if(infoOpen){setInfoOpen(false);if(reduced.matches)draw(clock);else start();return;}
    if(system.active){system.back();setDirectSwipe(false);hero.classList.remove('project-selected');if(reduced.matches)draw(clock);updateBack();if(!reduced.matches)start();return;}
    target=0;pointer.active=false;setDirectSwipe(false);hero.classList.remove('project-selected');syncText();hero.querySelector('.system-picker').hidden=true;
    if(!ready){fallback();return;}if(reduced.matches){progress=0;draw(clock);}else start();
  }
  projectPanel.querySelector('.satellite-land').addEventListener('click',event=>{
    event.preventDefault();dossierOpen=true;
    if(reduced.matches)draw(clock);else start();
    requestAnimationFrame(()=>dossier.querySelector('.dossier-close').focus({preventScroll:true}));
  });
  dossier.querySelector('.dossier-close').addEventListener('click',()=>{
    dossierOpen=false;setDirectSwipe(false);setInfoOpen(true);
    if(reduced.matches)draw(clock);else start();
    requestAnimationFrame(()=>projectPanel.querySelector('.satellite-land').focus({preventScroll:true}));
  });
  dossier.addEventListener('wheel',event=>event.stopPropagation(),{passive:true});
  projectPanel.addEventListener('wheel',event=>event.stopPropagation(),{passive:true});
  back.addEventListener('click',()=>{
    dossierOpen=false;
    setInfoOpen(false);setDirectSwipe(false);system.back();hero.classList.remove('project-selected');probeDock.hidden=true;pointer.active=false;
    if(reduced.matches)draw(clock);else start();
    hero.querySelectorAll('.system-planet')[activeProject]?.focus({preventScroll:true});
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(exploreHand.busy){exploreHand.cancel();button.blur();pointer.active=false;}else if(target)leaveWorld();}});
  hero.addEventListener('pointermove',e=>{
    if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>12)suppressClick=true;
    if(e.pointerType==='touch'||reduced.matches)return;
    const r=hero.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.active=true;start();
  });
  hero.addEventListener('pointerleave',()=>{pointer.active=false;start();});
  hero.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};suppressClick=false;});
  hero.addEventListener('pointerup',()=>{down=null;});
  hero.addEventListener('pointercancel',()=>{down=null;pointer.active=false;suppressClick=true;start();});
  function openProjectDossier(index){
    const rail=document.querySelector('#main');
    target=progress=1;pointer.active=false;dossierOpen=true;setInfoOpen(false);
    system.restore({detail:true,index,orbitTime:system.snapshot().orbitTime});
    hero.classList.add('world-open','project-selected');setDirectSwipe(true);selectProject(index);syncText();updateBack();
    rail.scrollTo({left:hero.offsetLeft,behavior:reduced.matches?'auto':'smooth'});
    if(ready){draw(clock);if(!reduced.matches)start();}
    requestAnimationFrame(()=>dossier.querySelector('.dossier-close').focus({preventScroll:true}));
  }
  document.querySelectorAll('[data-land-project]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();history.pushState(null,'','#home');openProjectDossier(Number(link.dataset.landProject)||0);
  }));
  let restoredView=false;
  function saveView(){
    if(!ready)return;
    const rail=document.querySelector('#main'),pages=[...rail.children].filter(el=>el.tagName==='SECTION');
    const page=pages.reduce((best,p)=>Math.abs(p.offsetLeft-rail.scrollLeft)<Math.abs(best.offsetLeft-rail.scrollLeft)?p:best,pages[0]);
    try{sessionStorage.setItem('cosmos-view-v1',JSON.stringify({world:target===1,system:system.snapshot(),infoOpen,dossierOpen,project:activeProject,page:page?.id}));}catch{}
  }
  window.addEventListener('pagehide',saveView);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveView();});
  function restoreView(){
    if(restoredView)return;restoredView=true;
    let saved;try{saved=JSON.parse(sessionStorage.getItem('cosmos-view-v1'));}catch{}
    if(!saved||typeof saved.world!=='boolean')return;
    target=progress=saved.world?1:0;
    system.restore(saved.world&&saved.system?saved.system:{});
    dossierOpen=!!(saved.world&&saved.system?.detail&&saved.dossierOpen);hero.classList.toggle('project-selected',!!(saved.world&&saved.system?.detail));selectProject(Number.isInteger(saved.project)&&saved.project>=0&&saved.project<projects.length?saved.project:0);setInfoOpen(!!(saved.world&&saved.system?.detail&&saved.infoOpen));
    syncText();updateBack();
  }
  async function init(){
    try{
      await Promise.all([image.decode(),planetLoaded,system.loaded,document.fonts.load('100px "Motto Script"')]);
      if(!ctx)throw new Error('Canvas unavailable');
      prepare();canvas.hidden=false;restoreView();
      draw(clock);if(!reduced.matches)start();
    }catch{fallback();}
  }
  window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!image.complete)return;try{prepare();canvas.hidden=false;draw(clock);if(!reduced.matches)start();}catch{fallback();}},180);});
  reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;progress=target;init();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else start();});
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(!inView){pointer.active=false;cancelAnimationFrame(frame);frame=0;}else start();},{threshold:0}).observe(hero);
  syncText();init();
})();

// Build a non-repeating star field: every star owns its position, scale and pulse.
(() => {
  const mulberry32=seed=>()=>{let t=seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
  document.querySelectorAll('#main>.explore,#main>.about').forEach((section,sectionIndex)=>{
    if(section.querySelector(':scope>.section-stars'))return;
    const random=mulberry32(0xC05A05+sectionIndex*7919),field=document.createElement('span');
    field.className='section-stars';field.setAttribute('aria-hidden','true');
    for(let index=0;index<34;index+=1){
      const star=document.createElement('i'),size=random()<.72?1:random()<.82?2:3;
      star.style.setProperty('--star-x',`${(2+random()*96).toFixed(2)}%`);
      star.style.setProperty('--star-y',`${(3+random()*94).toFixed(2)}%`);
      star.style.setProperty('--star-size',`${size}px`);
      star.style.setProperty('--star-duration',`${(3.2+random()*6.8).toFixed(2)}s`);
      star.style.setProperty('--star-delay',`${(-random()*10).toFixed(2)}s`);
      star.style.setProperty('--star-dim',`${(.08+random()*.2).toFixed(2)}`);
      star.style.setProperty('--star-peak',`${(.48+random()*.48).toFixed(2)}`);
      field.append(star);
    }
    section.prepend(field);
  });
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
  let savedPage;try{savedPage=JSON.parse(sessionStorage.getItem('cosmos-view-v1'))?.page;}catch{}
  const reloaded=performance.getEntriesByType('navigation')[0]?.type==='reload';
  const initialPage=(reloaded?savedPage:null)||location.hash.slice(1)||savedPage;
  if(initialPage)requestAnimationFrame(()=>{const page=document.getElementById(aliases[initialPage]||initialPage);if(pages.includes(page))rail.scrollTo({left:page.offsetLeft,behavior:'instant'});});
})();

// Each perimeter tile has its own brightness cycle; hover only raises its brightness floor.
(() => {
  document.querySelectorAll('.planet-project-panel .landing-actions a').forEach(link=>{
    const rim=document.createElement('span');rim.className='action-pixel-rim';rim.setAttribute('aria-hidden','true');link.append(rim);
    let previous='';
    function layout(){
      const w=link.offsetWidth,h=link.offsetHeight,key=`${w}:${h}`;
      if(!w||!h||key===previous)return;previous=key;
      const tiles=document.createDocumentFragment();let i=0;
      function dot(x,y){
        const n=i++,pixel=document.createElement('i');
        const seed=Math.abs(Math.sin((n+1)*127.1)*43758.5453)%1;
        pixel.style.cssText=`left:${x}px;top:${y}px;animation-duration:${2.2+seed*3.4}s;animation-delay:${-seed*9-n*.17}s`;
        tiles.append(pixel);
      }
      for(let x=0;x<w-2;x+=8){dot(x,0);dot(x,h-3);}
      for(let y=8;y<h-3;y+=8){dot(0,y);dot(w-3,y);}
      rim.replaceChildren(tiles);
    }
    new ResizeObserver(layout).observe(link);layout();
  });
})();

// Disturb only the lettering near the pointer; the border remains in place.
(() => {
  const link=document.querySelector('.satellite-land'),svg=link?.querySelector('svg.land-label-pixels');
  if(!svg)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),tiles=[...svg.querySelectorAll('rect')];
  link.addEventListener('pointermove',event=>{
    if(reduced.matches)return;
    const r=svg.getBoundingClientRect(),x=(event.clientX-r.left)*83/r.width,y=(event.clientY-r.top)*7/r.height;
    tiles.forEach((tile,i)=>{const tx=Number(tile.getAttribute('x')),ty=Number(tile.getAttribute('y')),force=Math.max(0,1-Math.hypot(tx-x,ty-y)/12);tile.setAttribute('transform',`translate(${Math.sin(i*2.4+x)*1.4*force} ${Math.cos(i*1.7+y)*1.2*force})`);});
  });
  link.addEventListener('pointerleave',()=>tiles.forEach(tile=>tile.removeAttribute('transform')));
})();
