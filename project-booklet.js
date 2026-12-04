(() => {
  const data = {
    'nlp-learning-agent.html': { name: 'LEARNING ASSISTANT', demo: 'https://nlp-rag-learning-assistant.streamlit.app/', color: '#e2c88b', pages: [
      ['01 / COURSE Q&A', '基于课程资料的问答', '课程答疑｜围绕 NLP 课件提问，获取概念解释与问题解答，并查看回答所引用的课程内容。', '概念辨析｜结合相关课件片段梳理相近概念；证据不足时明确说明，让学习者知道哪些内容还需确认。'],
      ['02 / LEARNING PLAN', '把学习问题拆成下一步', '学习任务拆解｜从当前困惑或学习目标出发，组织分步骤学习计划，并说明每一步的目的。', '衔接学习工具｜按问题需要进入课程问答、概念辨析或练习，让计划能够继续执行，减少在不同任务间寻找入口的负担。'],
      ['03 / PRACTICE & FEEDBACK', '先尝试，再获得个性化反馈', '课程练习｜依据课程资料生成练习，先呈现题目，提交作答后再提供反馈，保留独立思考的空间。', '个性化辅导｜结合学习问题与作答表现提供针对性反馈，指出需要回看的知识点，并给出下一步学习建议。'],
      ['04 / LEARNING LOOP', '让反馈回到下一轮学习', '反馈与复习衔接｜把提问、练习、反馈和复习连起来，让每次交互都能指向后续行动，以降低认知负荷、形成学习闭环为设计目标。', '课程证据支持｜通过检索相关课件、补充相邻页面与关联概念支撑辅导；遇到证据不足或工具失败时，给出明确说明与替代入口。']
    ]},
    'fitmind.html': { name: 'FITMIND', demo: 'https://cosmos4ever-eva.github.io/fitmind/fitmind-demo.html', color: '#b8dbea', pages: [
      ['01 / VIDEO REVIEW', '看懂一次居家跟练', '上传训练视频｜将跟练视频转为可复盘的动作报告，查看动作次数、幅度与躯干漂移等信息。', '识别能力边界｜结合姿态可见度判断是否能够评分，避免把看不清的动作当作确定结论；当前主要围绕侧卧动作迭代。'],
      ['02 / REPORT CHECK', '先核对，再记录', '核对分析结果｜对照视频检查识别次数与动作表现，区分模型观察和自己的实际训练情况。', '确认训练记录｜允许修正实际次数，保留原始预测；确认后再进入训练历史，避免错误识别直接成为后续复盘依据。'],
      ['03 / PERSONAL GUIDANCE', '把训练偏好放进当前对话', '表达训练需求｜通过对话补充训练重点、提醒偏好或对报告的修正，让反馈结合当前训练情境。', '有依据的建议｜检索相关运动知识并提供引用；资料不足时说明限制。本工具用于运动复盘，不替代医疗诊断。'],
      ['04 / NEXT SESSION', '带着上次反馈开始下一次', '衔接训练历史｜将已确认的训练记录与偏好带入下一次训练，让复盘有连续性，明确这次需要关注什么。', '本地记忆｜历史与长期记忆保存在当前浏览器，尚不支持账户同步；当前为可体验原型，尚无大规模用户效果验证。']
    ]}
  };
  const videoPlans={"nlp-learning-agent.html": [["课程问答", "一次带课程引用的回答", "输入一个 NLP 概念问题 → 查看回答 → 打开引用课件。", "这里从课程问题出发，回答会结合 NLP 课程资料，并提供引用。学习者可以回到原文核对解释，而不只得到一段无法追溯的答案。"], ["学习计划", "从困惑到可执行的学习步骤", "输入学习困惑或目标 → 展示分步骤计划 → 进入其中一个学习任务。", "当学习者不知道下一步怎么学时，系统把问题拆成具体步骤，并把计划衔接到问答或练习，减少寻找入口的负担。"], ["练习反馈", "一次作答后的针对性辅导", "生成练习 → 展示答案尚未出现 → 提交一次错误作答 → 查看反馈。", "练习先保留独立思考的空间。提交后，系统结合本次作答给出反馈，指出需要回看的知识点，并提供后续学习建议。"], ["学习闭环", "用反馈开始下一轮学习", "沿用上一段错题 → 回看相关知识 → 按建议继续提问或练习。", "反馈不是流程的终点。把薄弱知识点带回课程学习，再通过练习检查理解，让提问、练习、反馈和复习连成闭环。"]], "fitmind.html": [["视频复盘", "从跟练视频到动作报告", "上传一段侧卧训练视频 → 等待分析（剪短等待）→ 查看次数与动作指标。", "居家跟练缺少现场反馈。FitMind 将视频中的动作转为可检查的报告，帮助使用者回看次数、幅度与躯干表现。"], ["报告核对", "修正一次识别结果并确认记录", "对照视频检查次数 → 修改实际次数 → 确认训练记录。", "模型分析需要允许核对。这里保留原始预测，同时记录用户确认的实际情况，避免错误识别直接进入训练历史。"], ["个性化指导", "把训练偏好带入当前反馈", "在当前训练对话中填写一个偏好 → 查看系统的回应与建议。", "使用者可以说明这次希望关注什么。偏好与反馈留在当前训练情境中，让建议更贴近具体需求。"], ["下次训练", "带着已确认的记录再次开始", "展示已确认的历史记录 → 回到下次训练入口 → 展示相关偏好与重点。", "一次训练的复盘可以成为下一次的起点。历史记录与训练偏好保存在当前浏览器中，用来衔接后续训练。"]]};
  const dialog = document.createElement('dialog');
  dialog.className = 'expedition computer-expedition direct-terminal';
  dialog.setAttribute('aria-labelledby', 'expedition-title');
  dialog.innerHTML = `<canvas class="landing-terrain" aria-hidden="true"></canvas><canvas class="journal-campfire journal-campfire-sprite" width="36" height="48" aria-hidden="true"></canvas><canvas class="journal-ship-stairs" width="384" height="256" aria-hidden="true"></canvas><div class="descent-hud" aria-hidden="true"><span>LANDING</span><span class="altimeter">SURFACE APPROACH</span><i></i></div><button type="button" class="journal-return-control" aria-label="返回飞船"></button><section class="mission-book"><aside class="book-cover"><span>MISSION TERMINAL</span><div class="book-identity"><a class="book-demo" target="_blank" rel="noopener noreferrer"><div class="book-demo-art"><div class="book-emblem" aria-hidden="true">✦</div></div><span class="book-demo-hint"><span class="demo-idle">PLAY THE DEMO ↗</span><span class="demo-hover">PLAY THE DEMO ↗</span></span></a><div class="book-project-entry"><h2 id="expedition-title"></h2><button type="button" class="terminal-relock" aria-label="Back to lock screen" title="Back to lock screen">×</button></div></div></aside><article class="book-sheet"><nav class="terminal-tabs" aria-label="功能模块"></nav><div class="book-content" aria-live="polite"></div></article><div class="terminal-keyboard" aria-hidden="true"><div class="terminal-keys"></div><div class="terminal-trackpad"></div></div></section>`;
  document.body.append(dialog);
  const relockButton=dialog.querySelector('.terminal-relock');
  relockButton.textContent='';
  const cross=document.createElement('span');cross.className='relock-pixel-cross';cross.setAttribute('aria-hidden','true');
  for(let y=0;y<7;y++)for(let x=0;x<7;x++)if(x===y||x===6-y){const pixel=document.createElement('i');pixel.style.cssText=`left:${x*3}px;top:${y*3}px;animation-duration:${2.1+(x+y%3)*.23}s;animation-delay:${-(x*1.1+y*.7)}s`;cross.append(pixel);}
  relockButton.append(cross);dialog.append(relockButton);
  const laptop=dialog.querySelector('.mission-book');
  const campTable=document.createElement('canvas');campTable.className='camp-table';campTable.width=200;campTable.height=90;campTable.setAttribute('aria-hidden','true');dialog.insertBefore(campTable,laptop);
  const tableInk=campTable.getContext('2d');
  function tablePoly(points,color){tableInk.fillStyle=color;tableInk.beginPath();points.forEach(([x,y],i)=>i?tableInk.lineTo(x,y):tableInk.moveTo(x,y));tableInk.closePath();tableInk.fill();}
  // Folded metal legs, a thick stepped tabletop and a contact shadow.
  tablePoly([[18,82],[180,82],[195,88],[8,88]],'#05080b');
  tablePoly([[25,24],[32,24],[59,80],[53,83]],'#303a40');
  tablePoly([[64,25],[70,25],[30,82],[24,82]],'#455058');
  tablePoly([[133,25],[140,25],[178,82],[171,82]],'#303a40');
  tablePoly([[169,24],[176,24],[147,83],[141,80]],'#455058');
  tableInk.fillStyle='#626b6c';tableInk.fillRect(43,52,5,4);tableInk.fillRect(153,52,5,4);
  tableInk.fillStyle='#20292e';tableInk.fillRect(22,80,13,4);tableInk.fillRect(51,80,12,4);tableInk.fillRect(138,80,13,4);tableInk.fillRect(169,80,13,4);
  tablePoly([[18,0],[182,0],[182,4],[188,4],[188,10],[194,10],[194,18],[200,18],[200,29],[0,29],[0,18],[6,18],[6,10],[12,10],[12,4],[18,4]],'#444d52');
  tableInk.fillStyle='#596268';tableInk.fillRect(18,0,164,2);
  for(let y=4;y<25;y+=3)for(let x=16;x<184;x+=4){const n=Math.sin(x*17+y*31);if(n>.3){tableInk.fillStyle=n>.8?'#505a60':'#394248';tableInk.fillRect(x,y,4,3);}}
  tableInk.fillStyle='#131b20';tableInk.fillRect(20,12,160,14);
  tableInk.fillStyle='#70787a';tableInk.fillRect(0,27,200,2);
  tableInk.fillStyle='#293238';tableInk.fillRect(0,29,200,6);
  tableInk.fillStyle='#182126';tableInk.fillRect(0,35,200,3);
  function placeCampTable(){
    if(!dialog.open||dialog.classList.contains('terminal-desktop')||dialog.classList.contains('terminal-entering')||dialog.classList.contains('returning-to-ship'))return;
    const body=laptop.getBoundingClientRect(),keys=dialog.querySelector('.terminal-keyboard').getBoundingClientRect(),bounds=dialog.getBoundingClientRect();
    const width=Math.min(innerWidth*.94,body.width*1.32),height=width*.45;
    campTable.style.width=`${width}px`;campTable.style.height=`${height}px`;
    campTable.style.left=`${body.left+body.width/2-width/2-bounds.left}px`;
    campTable.style.top=`${keys.bottom-height*27/90-bounds.top+4}px`;
  }
  new ResizeObserver(()=>{requestAnimationFrame(placeCampTable);}).observe(laptop);
  laptop.addEventListener('transitionend',placeCampTable);
  window.addEventListener('resize',()=>{placeCampTable();placeShipReturn();});

  const hardware=document.createElement('div');hardware.className='terminal-hardware';hardware.setAttribute('aria-hidden','true');hardware.innerHTML='<div class="terminal-speaker"></div><span class="terminal-led"></span><div class="terminal-dial"></div><div class="terminal-dial small"></div><span class="terminal-hardware-label">COSMOS<br>FIELD / 01</span>';laptop.append(hardware);
  const lockScreen=document.createElement('section');lockScreen.className='terminal-lock';
  lockScreen.innerHTML='<div class="terminal-wallpaper" aria-hidden="true"><i></i><b></b></div><form class="terminal-login"><div class="login-heading"><div class="login-greeting"><div class="login-id" aria-label="用户 Dr.Island"></div><h3 class="login-welcome" data-typed="">WELCOME BACK</h3></div><button type="button" class="avatar-toggle" aria-label="选择像素小人" aria-expanded="false" aria-controls="terminal-avatar-options"></button></div><div class="avatar-options" id="terminal-avatar-options" hidden role="group" aria-label="选择小人"></div><label class="sr-only" for="terminal-demo-password">演示密码，无需真实密码</label><div class="terminal-password-row"><input id="terminal-demo-password" type="password" autocomplete="off" maxlength="8" aria-label="演示密码" spellcheck="false"><button type="submit" disabled>→</button></div></form>';
  laptop.append(lockScreen);
  const wallpaper=document.createElement('canvas');wallpaper.className='terminal-space-wallpaper';wallpaper.setAttribute('aria-hidden','true');lockScreen.querySelector('.terminal-wallpaper').replaceWith(wallpaper);
  function paintSpaceWallpaper(time){
    if(lockScreen.hidden||!lockScreen.clientWidth)return;
    const w=240,h=Math.max(100,Math.round(w*lockScreen.clientHeight/lockScreen.clientWidth));
    if(wallpaper.width!==w||wallpaper.height!==h){wallpaper.width=w;wallpaper.height=h;}
    const ctx=wallpaper.getContext('2d');ctx.fillStyle='#020408';ctx.fillRect(0,0,w,h);
    for(let i=0;i<82;i++){const x=Math.floor(pixelNoise(i*7+3)*w),y=Math.floor(pixelNoise(i*7+4)*h*.78);ctx.globalAlpha=reduced.matches?.7:.18+.8*(.5+.5*Math.sin(time*(.0007+pixelNoise(i+901)*.0013)+pixelNoise(i+900)*6.28));ctx.fillStyle=i%4?'#b5c2cb':'#fff7df';ctx.fillRect(x,y,1,1);}
    ctx.globalAlpha=1;
    // Staggered meteor shower stays inside the lock-screen sky.
    if(!reduced.matches){
      const now=time/1000,latest=Math.floor(now/.24);
      for(let event=latest-6;event<=latest;event++){
        if(event<0)continue;
        const age=now-event*.24,duration=.85+pixelNoise(event*13+700)*.6;
        if(age<0||age>duration)continue;
        const progress=age/duration,startX=25+pixelNoise(event*13+701)*260,startY=-10+pixelNoise(event*13+702)*h*.3;
        const travel=70+pixelNoise(event*13+703)*70,slope=.38+pixelNoise(event*13+704)*.2;
        const x=startX-travel*progress,y=startY+travel*slope*progress,tail=12+Math.floor(pixelNoise(event+705)*16);
        const fade=Math.sin(Math.PI*progress)*.85;
        for(let j=tail;j>=0;j--){
          const px=Math.round(x+j*1.4),py=Math.round(y-j*1.4*slope);
          if(py<0||py>h*.8||px<0||px>=w)continue;
          const behindLogin=px>w*.26&&px<w*.76&&py>h*.25&&py<h*.76;
          ctx.globalAlpha=fade*Math.pow(1-j/(tail+1),1.5)*(behindLogin?.28:1);
          ctx.fillStyle=j<2?'#e2edf0':j<6?'#9cbacb':'#54788f';ctx.fillRect(px,py,j===0?2:1,1);
        }
      }
      ctx.globalAlpha=1;
    }
    function surface(x){return Math.round(h*.84+Math.sin(x*.021)*4+Math.sin(x*.067)*2);}
    const planet=(current?.color||'#e2c88b').match(/[a-f\d]{2}/gi).map(v=>parseInt(v,16));
    const groundColor=(factor,shift=0)=>`rgb(${planet.map(v=>Math.max(0,Math.min(255,Math.round(v*factor+shift)))).join(',')})`;
    for(let x=0;x<w;x+=2){const y=surface(x);ctx.fillStyle=groundColor(.72);ctx.fillRect(x,y,2,h-y);ctx.fillStyle=groundColor(.88);ctx.fillRect(x,y,2,2);}
    // Each existing terrain grain has its own phase and speed; no shared flashing layer.
    for(let i=0;i<125;i++){
      const x=Math.floor(pixelNoise(i*5+202)*w/2)*2,y=surface(x)+3+Math.floor(pixelNoise(i*5+203)*(h-surface(x)-3));
      const wave=reduced.matches?0:Math.sin(time*(.00065+pixelNoise(i+1200)*.0011)+pixelNoise(i+1300)*Math.PI*2);
      const base=planet.map(v=>v*(i%3?.62:.51)),shift=Math.round(wave*(12+pixelNoise(i+1400)*10));
      ctx.fillStyle=`rgb(${base.map(value=>value+shift).join(',')})`;ctx.fillRect(x,y,2+(i%3)*2,1+(i%2));
    }
    const route=[14,60,106,154,204,154,106,60],cycle=Math.floor(time/3000),phase=reduced.matches?0:(time%3000)/3000;
    const start=route[cycle%route.length],end=route[(cycle+1)%route.length],progress=Math.max(0,Math.min(1,(phase-.12)/.62));
    const x=reduced.matches?154:Math.round(start+(end-start)*progress),ground=surface(x+10);
    const airborne=!reduced.matches&&phase>=.12&&phase<.74;
    const jump=airborne?4*25*progress*(1-progress):0;
    const base=airborne?surface(start+10)+(surface(end+10)-surface(start+10))*progress:ground;
    const squat=reduced.matches?0:phase<.12?Math.sin(phase/.12*Math.PI)*3:phase<.9?Math.sin((phase-.74)/.16*Math.PI)*4:0;
    const foot=Math.round(base-jump),bodyY=Math.round(foot-14+squat),tuck=airborne?Math.sin(progress*Math.PI)*4:0;
    ctx.globalAlpha=.25;ctx.fillStyle='#47545c';ctx.fillRect(x+2+Math.round(jump/10),ground+2,16-Math.round(jump/5),2);ctx.globalAlpha=1;
    function block(px,py,bw,bh,color){ctx.fillStyle=color;ctx.fillRect(Math.round(px),Math.round(py),bw,bh);}
    function limb(ax,ay,bx,by,color){const steps=Math.max(Math.abs(bx-ax),Math.abs(by-ay));for(let i=0;i<=steps;i+=1)block(ax+(bx-ax)*i/Math.max(1,steps),ay+(by-ay)*i/Math.max(1,steps),3,3,color);}
    ctx.save();
    if(end<start){ctx.translate(x*2+22,0);ctx.scale(-1,1);}
    // Use the selected avatar's actual head pixels and palette, with articulated limbs.
    const character=avatars[avatarIndex],suit=character.colors[0],shade=character.colors[1];
    const limbColor=avatarIndex===2?character.colors[2]:suit;
    const legColor=avatarIndex===2?shade:suit;
    character.rows.slice(0,6).forEach((row,y)=>[...row].forEach((value,col)=>{
      if(value!=='0')block(x+1+col*2,bodyY-12+y*2,2,2,character.colors[Number(value)-1]);
    }));
    // A side-facing visor/face and rear pack make the travel direction visible.
    if(avatarIndex===0){block(x+9,bodyY-8,9,5,shade);block(x+13,bodyY-7,4,2,character.colors[2]);}
    else if(avatarIndex===1||avatarIndex===3){block(x+7,bodyY-6,8,4,suit);block(x+14,bodyY-6,2,3,shade);}
    else {block(x+7,bodyY-6,8,5,character.colors[2]);block(x+14,bodyY-5,2,2,shade);block(x+16,bodyY-3,2,2,character.colors[2]);}
    block(x+4,bodyY+1,3,7,shade);
    block(x+7,bodyY,8,9,suit);
    character.rows.slice(6,10).forEach((row,y)=>{
      for(let col=3;col<7;col++)if(row[col]!=='0')block(x+1+col*2,bodyY+y*2,2,2,character.colors[Number(row[col])-1]);
    });
    const lift=airborne?Math.sin(progress*Math.PI)*8:0;
    limb(x+6,bodyY+2,x+2,bodyY+5-lift*.4,suit);limb(x+2,bodyY+5-lift*.4,x,bodyY+8-lift,limbColor);
    limb(x+15,bodyY+2,x+19,bodyY+4-lift*.5,suit);limb(x+19,bodyY+4-lift*.5,x+20,bodyY+7-lift,limbColor);
    for(const side of [-1,1]){const hip=x+10+side*3,knee=x+10+side*(4+tuck*.7+squat*.4),ankle=x+10+side*5;const kneeY=bodyY+11-tuck,ankleY=airborne?foot-3-tuck:ground-3;limb(hip,bodyY+7,knee,kneeY,legColor);limb(knee,kneeY,ankle,ankleY,legColor);block(ankle-1,ankleY+1,5,2,legColor);}
    ctx.restore();
    if(!reduced.matches&&phase>=.74&&phase<.9){const age=(phase-.74)/.16;ctx.globalAlpha=(1-age)*.5;block(x-3-age*12,ground-1,2,2,'#e0e4dd');block(x+22+age*12,ground-2,2,2,'#e0e4dd');ctx.globalAlpha=1;}

  }
  const loginForm=lockScreen.querySelector('form'),loginInput=lockScreen.querySelector('input'),unlockButton=lockScreen.querySelector('button[type=submit]');
  const avatarToggle=lockScreen.querySelector('.avatar-toggle'),avatarOptions=lockScreen.querySelector('.avatar-options');
  const avatarDock=document.createElement('div');avatarDock.className='avatar-dock';avatarToggle.before(avatarDock);avatarDock.append(avatarToggle,avatarOptions);
  const avatarHint=document.createElement('span');avatarHint.className='avatar-hint';avatarHint.id='terminal-avatar-hint';avatarHint.textContent='悬停换装';avatarDock.append(avatarHint);avatarToggle.setAttribute('aria-describedby',avatarHint.id);
  const loginId=lockScreen.querySelector('.login-id'),welcome=lockScreen.querySelector('.login-welcome');
  const avatars=[
    {name:'宇航员',colors:['#a8b9c4','#243b50','#e1c58a'],rows:['0001111000','0011111100','0112222110','0112332110','0112222110','0011111100','0001111000','0011311100','0111111110','0101111010','0001001000','0011001100']},
    {name:'机器人',colors:['#739ca6','#142c3a','#d6c797'],rows:['0000300000','0001111000','0011111100','0012112100','0011111100','0001221000','0001111000','0113113110','0101111010','0101111010','0001001000','0011001100']},
    {name:'探险家',colors:['#ad8a67','#394d5a','#d6c39b'],rows:['0001111000','0011111100','0111111110','0003333000','0003232000','0003333000','0001221000','0011221100','0311221130','0002222000','0002002000','0022002200']},
    {name:'外星旅人',colors:['#8da58c','#243b40','#b7c3ab'],rows:['0010000100','0001111000','0011111100','0112112110','0112112110','0011111100','0001331000','0001111000','0011111100','0101111010','0001001000','0011001100']}
  ];
  let avatarIndex=0;try{const saved=Number(localStorage.getItem('cosmos-terminal-avatar'));if(Number.isInteger(saved)&&saved>=0&&saved<avatars.length)avatarIndex=saved;}catch{}
  function avatarArt(index){const canvas=document.createElement('canvas');canvas.width=10;canvas.height=12;canvas.setAttribute('aria-hidden','true');const ctx=canvas.getContext('2d'),sprite=avatars[index];sprite.rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=='0'){ctx.fillStyle=sprite.colors[Number(v)-1];ctx.fillRect(x,y,1,1);}}));return canvas;}
  function avatarBorder(){
    const rim=document.createElement('span');rim.className='avatar-pixel-rim';rim.setAttribute('aria-hidden','true');let n=0;
    function tile(x,y){const dot=document.createElement('i'),seed=pixelNoise(++n*97);dot.style.cssText=`left:${x}%;top:${y}%;animation-duration:${1.8+seed*3}s;animation-delay:${-seed*7}s`;rim.append(dot);}
    for(let i=0;i<=7;i++){tile(i*100/7,0);tile(i*100/7,100);}
    for(let i=1;i<9;i++){tile(0,i*100/9);tile(100,i*100/9);}
    return rim;
  }
  function selectAvatar(index){avatarIndex=index;avatarToggle.replaceChildren(avatarArt(index),avatarBorder());avatarToggle.setAttribute('aria-label',avatars[index].name+'，悬停或聚焦以更换小人');[...avatarOptions.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));try{localStorage.setItem('cosmos-terminal-avatar',String(index));}catch{}if(dialog.open)paintSpaceWallpaper(performance.now());}
  avatars.forEach((sprite,index)=>{const button=document.createElement('button');button.type='button';button.className='avatar-choice';button.setAttribute('aria-label',sprite.name);button.title=sprite.name;button.append(avatarArt(index),avatarBorder());button.addEventListener('click',()=>{selectAvatar(index);avatarOptions.hidden=true;avatarToggle.setAttribute('aria-expanded','false');avatarToggle.focus();});avatarOptions.append(button);});
  selectAvatar(avatarIndex);
  function showAvatars(){avatarOptions.hidden=false;avatarToggle.setAttribute('aria-expanded','true');}
  function hideAvatars(){avatarOptions.hidden=true;avatarToggle.setAttribute('aria-expanded','false');}
  avatarDock.addEventListener('pointerenter',showAvatars);
  avatarDock.addEventListener('pointerleave',hideAvatars);
  avatarDock.addEventListener('focusin',showAvatars);
  avatarDock.addEventListener('focusout',event=>{if(!avatarDock.contains(event.relatedTarget))hideAvatars();});
  avatarToggle.addEventListener('click',showAvatars);
  avatarOptions.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();avatarOptions.hidden=true;avatarToggle.setAttribute('aria-expanded','false');avatarToggle.focus();}});
  unlockButton.setAttribute('aria-label','解锁电脑');
  const unlockCanvas=document.createElement('canvas');unlockCanvas.className='unlock-pixels';unlockCanvas.setAttribute('aria-hidden','true');unlockButton.append(unlockCanvas);
  const passwordRow=lockScreen.querySelector('.terminal-password-row');
  const passwordRim=document.createElement('canvas');passwordRim.className='password-rim';passwordRim.setAttribute('aria-hidden','true');passwordRow.append(passwordRim);
  function paintPasswordRim(time){
    if(lockScreen.hidden)return;
    const w=passwordRow.clientWidth,h=passwordRow.clientHeight;if(!w||!h)return;
    if(passwordRim.width!==w||passwordRim.height!==h){passwordRim.width=w;passwordRim.height=h;}
    const ctx=passwordRim.getContext('2d');ctx.clearRect(0,0,w,h);const bright=false;
    function dot(x,y){const seed=x*113+y*37;ctx.globalAlpha=bright?1:reduced.matches?.8:.32+.65*(.5+.5*Math.sin(time*.001*(.5+pixelNoise(seed)) + pixelNoise(seed+7)*Math.PI*2));ctx.fillStyle=bright?'#dae8ed':'#8aa6b8';ctx.fillRect(x,y,3,3);}
    for(let x=0;x<w-2;x+=8){dot(x,0);dot(x,h-3);}
    for(let y=8;y<h-3;y+=8){dot(0,y);dot(w-3,y);}
    ctx.globalAlpha=1;
  }
  let unlockPointer=null,unlockMaskKey='',unlockPoints=[];
  unlockButton.addEventListener('pointermove',event=>{const r=unlockButton.getBoundingClientRect();unlockPointer={x:(event.clientX-r.left)*unlockButton.clientWidth/r.width,y:(event.clientY-r.top)*unlockButton.clientHeight/r.height};});
  unlockButton.addEventListener('pointerleave',()=>unlockPointer=null);
  function paintUnlock(time){
    if(lockScreen.hidden)return;
    const w=unlockButton.clientWidth,h=unlockButton.clientHeight;if(!w||!h)return;
    const key=w+':'+h+':'+document.fonts.status;
    if(key!==unlockMaskKey){
      unlockMaskKey=key;unlockCanvas.width=w;unlockCanvas.height=h;
      const mask=document.createElement('canvas');mask.width=w;mask.height=h;
      const ink=mask.getContext('2d'),cx=Math.round(w/2),cy=Math.round(h/2);
      ink.fillStyle='#fff';ink.fillRect(cx-11,cy-1,20,3);
      for(let step=0;step<5;step++){ink.fillRect(cx+7-step*2,cy-1-step*2,3,3);ink.fillRect(cx+7-step*2,cy-1+step*2,3,3);}
      const data=ink.getImageData(0,0,w,h).data;unlockPoints=[];
      for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>128)unlockPoints.push({x,y,phase:pixelNoise(x+y*w)*6.28});
    }
    const ctx=unlockCanvas.getContext('2d');ctx.clearRect(0,0,w,h);
    const hover=unlockButton.matches(':hover,:focus-visible')&&!unlockButton.disabled;
    ctx.fillStyle=hover?'#fff1cf':'#dedfce';
    for(const p of unlockPoints){const force=hover&&unlockPointer&&!reduced.matches?Math.max(0,1-Math.hypot(p.x-unlockPointer.x,p.y-unlockPointer.y)/55):0;
      ctx.globalAlpha=reduced.matches?.9:.6+.4*(.5+.5*Math.sin(time*.001+p.phase));ctx.fillRect(Math.round(p.x+Math.sin(time*.003+p.phase)*.6*force),Math.round(p.y+Math.cos(time*.0025+p.phase)*.6*force),1,1);
    }
    ctx.globalAlpha=1;
  }
  let loginTimer=0;
  function setLocked(locked){
    dialog.classList.toggle('terminal-desktop',!locked);laptop.classList.toggle('terminal-is-locked',locked);lockScreen.hidden=!locked;avatarOptions.hidden=true;avatarToggle.setAttribute('aria-expanded','false');
    for(const el of laptop.querySelectorAll('.book-cover,.book-sheet'))el.inert=locked;
  }
  function beginLogin(){
    clearTimeout(loginTimer);if(!dialog.open||lockScreen.hidden)return;
    loginId.dataset.typed='Dr.Island';welcome.dataset.typed='WELCOME BACK';
    loginId.classList.remove('is-typing');welcome.classList.remove('is-typing');
    loginInput.focus({preventScroll:true});let count=0;
    function typeDot(){if(!dialog.open||lockScreen.hidden)return;loginInput.value='*'.repeat(++count);unlockButton.disabled=false;if(count<6)loginTimer=setTimeout(typeDot,135);}
    loginTimer=setTimeout(typeDot,300);
  }
  loginInput.addEventListener('input',()=>{clearTimeout(loginTimer);unlockButton.disabled=!loginInput.value.length;});
  let unlockBusy=false,zoomAnimation=null;
  loginForm.addEventListener('submit',async event=>{
    event.preventDefault();if(!loginInput.value.length||unlockBusy)return;
    unlockBusy=true;clearTimeout(loginTimer);unlockButton.disabled=true;loginInput.blur();
    if(!reduced.matches){
      const screen=lockScreen.getBoundingClientRect(),body=laptop.getBoundingClientRect();
      const scale=Math.max(innerWidth/screen.width,innerHeight/screen.height);
      const dx=innerWidth/2-(body.left+body.width/2)-(screen.left+screen.width/2-body.left-body.width/2)*scale;
      const dy=innerHeight/2-(body.top+body.height/2)-(screen.top+screen.height/2-body.top-body.height/2)*scale;
      laptop.style.transformOrigin='center center';dialog.classList.add('terminal-entering');
      zoomAnimation=laptop.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${scale})`}],{duration:780,easing:'cubic-bezier(.4,0,.15,1)',fill:'forwards'});
      try{await zoomAnimation.finished;}catch{return;}
    }
    if(!dialog.open)return;
    setLocked(false);zoomAnimation?.cancel();zoomAnimation=null;laptop.style.transformOrigin='';dialog.classList.remove('terminal-entering');
    loginInput.value='';unlockBusy=false;
    try{sessionStorage.setItem('cosmos-terminal-unlocked',currentKey);}catch{}
    render(true);startTyping();
    if(!reduced.matches)laptop.animate([{opacity:0},{opacity:1}],{duration:220,fill:'none'});
    dialog.querySelector('.terminal-tabs button[aria-pressed=true]')?.focus({preventScroll:true});
  });
  dialog.querySelector('.terminal-relock').addEventListener('click',async()=>{
    if(unlockBusy||returnBusy)return;
    unlockBusy=true;stopTyping(true);try{sessionStorage.removeItem('cosmos-terminal-unlocked');}catch{}
    if(!reduced.matches){
      zoomAnimation=laptop.animate([{opacity:1},{opacity:0}],{duration:140,fill:'forwards'});
      try{await zoomAnimation.finished;}catch{return;}
    }
    setLocked(true);loginInput.value='';unlockButton.disabled=true;
    zoomAnimation?.cancel();zoomAnimation=null;resumeTerrain();
    if(!reduced.matches){
      const screen=lockScreen.getBoundingClientRect(),body=laptop.getBoundingClientRect();
      const scale=Math.max(innerWidth/screen.width,innerHeight/screen.height);
      const dx=innerWidth/2-(body.left+body.width/2)-(screen.left+screen.width/2-body.left-body.width/2)*scale;
      const dy=innerHeight/2-(body.top+body.height/2)-(screen.top+screen.height/2-body.top-body.height/2)*scale;
      laptop.style.transformOrigin='center center';dialog.classList.add('terminal-entering');
      zoomAnimation=laptop.animate([{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${scale})`,opacity:0},{transform:`translate(calc(-50% + ${dx*.9}px),calc(-50% + ${dy*.9}px)) scale(${scale*.9})`,opacity:1,offset:.16},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:780,easing:'cubic-bezier(.22,.65,.25,1)',fill:'forwards'});
      try{await zoomAnimation.finished;}catch{return;}
      zoomAnimation.cancel();zoomAnimation=null;laptop.style.transformOrigin='';dialog.classList.remove('terminal-entering');
    }
    unlockBusy=false;placeShipReturn();placeCampTable();beginLogin();loginInput.focus({preventScroll:true});
  });
  const hands=document.createElement('canvas');hands.className='journal-holding-hands';hands.width=120;hands.height=80;hands.setAttribute('aria-hidden','true');laptop.prepend(hands);
  const gloves=new Image();gloves.src='assets/journal-holding-gloves-natural.png';
  const laptopRim=document.createElement('canvas');laptopRim.className='terminal-pixel-rim';laptopRim.setAttribute('aria-hidden','true');laptop.append(laptopRim);
  const keyPixels=document.createElement('canvas');keyPixels.className='terminal-key-pixels';keyPixels.width=120;keyPixels.height=48;keyPixels.setAttribute('aria-hidden','true');dialog.querySelector('.terminal-keyboard').append(keyPixels);
  const keyboard=dialog.querySelector('.terminal-keyboard');keyboard.removeAttribute('aria-hidden');keyboard.setAttribute('role','group');keyboard.setAttribute('aria-label','可按压的装饰键盘');
  const keyHits=document.createElement('div');keyHits.className='terminal-key-hits';keyboard.append(keyHits);
  const pressedKeys=new Set();
  const keyLayouts=[];
  const keyNames=['1234567890-+=','QWERTYUIOP[]\\','ASDFGHJKL;"↵⌫'];
  for(let row=0;row<3;row++)for(let col=0;col<13;col++)keyLayouts.push({x:9+col*8,y:4+row*7,width:6,label:keyNames[row][col]||'功能键'});
  [[9,12,'Ctrl'],[23,10,'Alt'],[35,49,'Space'],[86,10,'Alt'],[98,13,'Ctrl']].forEach(([x,width,label])=>keyLayouts.push({x,y:25,width,label}));
  keyLayouts.forEach(key=>{
    const button=document.createElement('button');button.type='button';button.className='terminal-key-hit';button.setAttribute('aria-label',key.label+' 按键');button.style.cssText=`left:${key.x/120*100}%;top:${key.y/48*100}%;width:${key.width/120*100}%;height:${6/48*100}%`;
    const id=key.x+':'+key.y;
    function press(){pressedKeys.add(id);paintLaptop(performance.now());}
    function release(){pressedKeys.delete(id);paintLaptop(performance.now());}
    button.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();button.setPointerCapture(e.pointerId);press();});
    ['pointerup','pointercancel','lostpointercapture','blur'].forEach(type=>button.addEventListener(type,release));
    button.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();press();}});
    button.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();release();}});
    keyHits.append(button);
  });
  function paintLaptop(time){
    if(dialog.classList.contains('direct-terminal')||!laptop.clientWidth)return;
    laptopRim.width=Math.max(40,Math.round(laptop.offsetWidth/10));laptopRim.height=Math.max(30,Math.round(laptop.offsetHeight/10));
    const rim=laptopRim.getContext('2d'),w=laptopRim.width,h=laptopRim.height;
    function tint(x,y,base){const seed=x*131+y*17;const level=.68+pixelNoise(seed)*.16+(reduced.matches?0:.26*Math.sin(time*.001*(.55+pixelNoise(seed+4)*.9)+seed));return base.map(v=>Math.round(v*level));}
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(x>1&&x<w-2&&y>1&&y<h-2)continue;rim.fillStyle='rgb('+tint(x,y,[143,151,155]).join(',')+')';rim.fillRect(x,y,1,1);}
    const keys=keyPixels.getContext('2d');
    keys.fillStyle='#747b80';keys.fillRect(0,0,120,48);
    keys.fillStyle='#454c52';keys.fillRect(8,3,104,31);
    function keycap(x,y,width){
      const down=pressedKeys.has(x+':'+y),top=y+(down?2:0);
      keys.fillStyle='#252c32';keys.fillRect(x+1,y+3,width,4);
      keys.fillStyle='#4c565e';keys.fillRect(x,y+3,width,3);
      keys.fillStyle='#667078';keys.fillRect(x,y+4,width-1,1);
      keys.fillStyle=down?'#818b90':'#969fa1';keys.fillRect(x,top,width-1,3);
      keys.fillStyle=down?'#9ba5a8':'#bcc3c1';keys.fillRect(x,top,width-1,1);keys.fillRect(x,top,1,3);
      keys.fillStyle='#49545e';keys.fillRect(x+width-1,top+1,1,down?3:5);
      keys.fillStyle='#46545e';keys.fillRect(x+2,top+1,1,1);
    }
    keyLayouts.forEach(key=>keycap(key.x,key.y,key.width));
    keys.fillStyle='#5b666d';keys.fillRect(44,36,32,9);
    keys.fillStyle='#9fa8aa';keys.fillRect(44,36,32,1);keys.fillRect(44,36,1,8);
    keys.fillStyle='#818c91';keys.fillRect(45,37,30,7);
    // Gentle individual grain variation preserves the keycap bevels and shadows.
    for(let y=0;y<48;y+=2)for(let x=0;x<120;x+=2){const seed=x*41+y*17;keys.globalAlpha=reduced.matches?.08:.04+.22*(.5+.5*Math.sin(time*.001*(.5+pixelNoise(seed))+seed));keys.fillStyle=pixelNoise(seed)>.5?'#a4b7c2':'#02070c';keys.fillRect(x,y,2,2);}keys.globalAlpha=1;
    if(hands.offsetWidth&&gloves.complete&&gloves.naturalWidth){const ctx=hands.getContext('2d');ctx.clearRect(0,0,120,80);ctx.imageSmoothingEnabled=false;ctx.drawImage(gloves,0,0,120,80);shimmerObject(hands,time);}
  }
  const demoEntry=dialog.querySelector('.book-demo');
  demoEntry.addEventListener('click',()=>{
    demoEntry.classList.remove('demo-activated');
    void demoEntry.offsetWidth;
    demoEntry.classList.add('demo-activated');
    setTimeout(()=>demoEntry.classList.remove('demo-activated'),450);
  });
  function pixelNoise(seed){
    let n=Math.imul(seed^0x45d9f3b,0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967295;
  }
  function shimmerObject(canvas,time,base=.52,range=.36){
    const ctx=canvas.getContext('2d'),frame=ctx.getImageData(0,0,canvas.width,canvas.height),pixels=frame.data;
    // Shade each native sprite pixel; preserve alpha and the original silhouette.
    for(let k=0;k<pixels.length;k+=4){
      if(!pixels[k+3])continue;
      const id=k/4,phase=pixelNoise(id*3+1)*Math.PI*2,speed=.5+pixelNoise(id*3+2)*1.1;
      const pulse=reduced.matches?base+range/2:base+range*(.5+.5*Math.sin(time*.001*speed+phase));
      for(let c=0;c<3;c++)pixels[k+c]=Math.min(255,Math.round(pixels[k+c]*pulse));
    }
    ctx.putImageData(frame,0,0);
  }
  const shipSprite=new Image();
  shipSprite.onload=()=>{paintShip(0);placeShipReturn();};
  shipSprite.src='assets/campsite-ship-white.png';
  function paintShip(time){
    if(!shipSprite.complete||!shipSprite.naturalWidth)return;
    const canvas=dialog.querySelector('.journal-ship-stairs'),ctx=canvas.getContext('2d');
    // Match the orbit probe's screen-space pixel size instead of a fixed fine texture.
    const unit=Math.max(1,Math.floor(Math.min(innerWidth<650?innerWidth*.88:innerWidth*.50,660,innerHeight*.66)/150));
    const width=Math.max(1,Math.round((canvas.clientWidth||680)/unit));
    const height=Math.round(width*shipSprite.naturalHeight/shipSprite.naturalWidth);
    if(canvas.width!==width)canvas.width=width;
    if(canvas.height!==height)canvas.height=height;
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingEnabled=false;
    ctx.drawImage(shipSprite,0,0,canvas.width,canvas.height);
    shimmerObject(canvas,time,.78,.16);
  }
  const musicButton=document.getElementById('campfire-toggle');
  const musicPlayer=musicButton?.closest('.campfire-player')||musicButton;
  const musicAnchor=document.createComment('music-home');
  if(musicPlayer)musicPlayer.before(musicAnchor);
  const musicDock=document.createElement('div');musicDock.className='journal-music';dialog.append(musicDock);
  const journalBrand=document.createElement('span');journalBrand.className='brand';journalBrand.textContent='cosmos4ever.';musicDock.append(journalBrand);
  let current, page = 0, opener, timer, currentKey;
  const readingKey = 'cosmos-journal-reading';
  function saveReading(){try{sessionStorage.setItem(readingKey,JSON.stringify({project:currentKey,page}));}catch{}}
  const closeButton=dialog.querySelector('.journal-return-control');
  closeButton.setAttribute('aria-label','返回飞船');
  closeButton.textContent='';
  lockScreen.append(closeButton);
  const closeRim=document.createElement('canvas');
  closeRim.className='journal-return-pixels';closeRim.setAttribute('aria-hidden','true');closeButton.append(closeRim);
  let closePointer=null;
  const returnShip=dialog.querySelector('.journal-ship-stairs');
  function placeShipReturn(){
    if(!dialog.open||dialog.classList.contains('terminal-desktop'))return;
    if(dialog.classList.contains('direct-terminal')){
      closeButton.style.width='';closeButton.style.left='';closeButton.style.top='';return;
    }
    const ship=returnShip.getBoundingClientRect(),bounds=dialog.getBoundingClientRect();
    const width=Math.min(innerWidth-24,Math.min(280,Math.max(220,innerWidth*.17)));
    closeButton.style.width=`${width}px`;
    closeButton.style.left=`${Math.max(12,Math.min(innerWidth-width-12,ship.left+ship.width*.60-width/2))-bounds.left}px`;
    closeButton.style.top=`${Math.max(90,ship.top+ship.height*.91-24)-bounds.top}px`;
  }
  function inShipReturnArea(e){
    if(dialog.classList.contains('returning-to-ship')||dialog.classList.contains('terminal-desktop')||dialog.classList.contains('terminal-entering')||!dialog.classList.contains('landed'))return false;
    if(closeButton.contains(e.target))return true;
    if(dialog.classList.contains('direct-terminal'))return false;
    if(e.target.closest('.mission-book,.journal-music,.terminal-relock'))return false;
    const book=laptop.getBoundingClientRect(),ship=returnShip.getBoundingClientRect();
    return e.clientX>=book.right-8&&e.clientY>=Math.max(90,ship.top);
  }
  dialog.addEventListener('pointermove',e=>dialog.classList.toggle('ship-return-hover',inShipReturnArea(e)));
  dialog.addEventListener('click',e=>{if(!closeButton.contains(e.target)&&inShipReturnArea(e)){e.preventDefault();close();}});
  dialog.addEventListener('pointerleave',()=>dialog.classList.remove('ship-return-hover'));
  closeButton.addEventListener('focus',()=>{if(closeButton.matches(':focus-visible'))dialog.classList.add('ship-return-focus');});
  closeButton.addEventListener('blur',()=>dialog.classList.remove('ship-return-focus'));
  new ResizeObserver(placeShipReturn).observe(dialog);

  closeButton.addEventListener('pointermove',e=>{const r=closeButton.getBoundingClientRect();closePointer={x:e.clientX-r.left,y:e.clientY-r.top};});
  closeButton.addEventListener('pointerleave',()=>closePointer=null);
  const letterRows={R:['11110','10001','10001','11110','10100','10010','10001'],E:['11111','10000','10000','11110','10000','10000','11111'],T:['11111','00100','00100','00100','00100','00100','00100'],U:['10001','10001','10001','10001','10001','10001','01110'],N:['10001','11001','11001','10101','10011','10011','10001'],O:['01110','10001','10001','10001','10001','10001','01110'],S:['01111','10000','10000','01110','00001','00001','11110'],H:['10001','10001','10001','11111','10001','10001','10001'],I:['11111','00100','00100','00100','00100','00100','11111'],P:['11110','10001','10001','11110','10000','10000','10000']};
  const closePixels=[];
  [...'RETURN TO SHIP'].forEach((letter,index)=>{(letterRows[letter]||[]).forEach((row,y)=>[...row].forEach((on,x)=>{if(on==='1')closePixels.push({x:index*6+x,y});}));});
  function paintCloseRim(time){
    const w=closeButton.clientWidth,h=closeButton.clientHeight;
    if(!w||!h)return;
    const pad=8;
    if(closeRim.width!==w+pad*2||closeRim.height!==h+pad*2){closeRim.width=w+pad*2;closeRim.height=h+pad*2;}
    const ctx=closeRim.getContext('2d');ctx.clearRect(0,0,closeRim.width,closeRim.height);
    let i=0;const bright=closeButton.matches(':hover')||dialog.classList.contains('ship-return-hover')||dialog.classList.contains('ship-return-focus');
    function dot(x,y,size,stir=false){const phase=i++*2.399;
      const influence=stir&&!reduced.matches&&closePointer?Math.max(0,1-Math.hypot(x-closePointer.x,y-closePointer.y)/65):0;
      const dx=Math.sin(time*.0024+phase)*6*influence,dy=Math.cos(time*.0021+phase)*5*influence;
      ctx.globalAlpha=bright&&!stir?1:reduced.matches?.85:(bright?.9:.62)+(bright?.1:.33)*(.5+.5*Math.sin(time*.001*(.7+(i%9)*.09)+phase));ctx.fillStyle=bright?'#ffffff':'#eeeeee';ctx.fillRect(Math.round(x+pad+dx),Math.round(y+pad+dy),size,size);
    }
    for(let x=0;x<w-2;x+=8){dot(x,0,3);dot(x,h-3,3);}
    for(let y=8;y<h-3;y+=8){dot(0,y,3);dot(w-3,y,3);}
    const scale=Math.min(2.7,(w-44)/77),ox=(w-77*scale)/2,oy=(h-7*scale)/2;
    for(const p of closePixels)dot(ox+p.x*scale,oy+p.y*scale,scale+.45,true);
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const interactiveText=[...dialog.querySelectorAll('#expedition-title, .login-welcome, .login-id')].map(el=>{
    const canvas=document.createElement('canvas');canvas.className='book-text-pixels';canvas.setAttribute('aria-hidden','true');
    const item={el,canvas,pointer:null,key:'',points:[]};
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();item.pointer={x:(e.clientX-r.left)*el.clientWidth/r.width,y:(e.clientY-r.top)*el.clientHeight/r.height};});
    el.addEventListener('pointerleave',()=>item.pointer=null);
    return item;
  });
  function paintBookText(time){
    for(const item of interactiveText){
      const {el,canvas}=item;if(el.hidden||!el.clientWidth)continue;
      const title=true;
      const grain=1;
      const loginText=el.matches('.login-welcome,.login-id');
      const label=loginText?(el.dataset.typed||''):current.name;
      const style=getComputedStyle(el),w=el.clientWidth,h=el.clientHeight,key=[w,h,label,style.font].join('|');
      if(item.key!==key){
        item.key=key;canvas.width=w;canvas.height=h;
        const mask=document.createElement('canvas');mask.width=w;mask.height=h;
        const ink=mask.getContext('2d');ink.font=title?style.font:'400 14px monospace';ink.textAlign='center';ink.textBaseline='middle';ink.fillStyle='#fff';ink.fillText(label,w/2,h/2,w-4);
        const pixels=ink.getImageData(0,0,w,h).data;item.points=[];
        for(let y=0;y<h;y+=grain)for(let x=0;x<w;x+=grain)if(pixels[(y*w+x)*4+3]>128)item.points.push({x,y,phase:pixelNoise(x+y*w)*Math.PI*2});
      }
      if(!canvas.isConnected)el.append(canvas);
      el.classList.add('has-pixel-text');
      const ink=canvas.getContext('2d');ink.clearRect(0,0,w,h);ink.fillStyle=el.matches(':hover')&&!el.disabled?'#fff1ca':title?'#f2efdf':'#bac7cf';
      const signTime=time+(el.classList.contains('login-id')?731:0),cycle=Math.floor(signTime/950);
      const fault=loginText&&!reduced.matches&&!el.classList.contains('is-typing')&&signTime%950<240;
      for(const p of item.points){
        const band=Math.floor(p.x/14),affected=fault&&pixelNoise(band+cycle*41)>.6;
        const jump=affected?Math.round(Math.sin(signTime*.04+band)*3):0;
        ink.globalAlpha=loginText&&!reduced.matches?.65+.35*(.5+.5*Math.sin(time*.001*(.7+p.phase*.12)+p.phase)):1;
        if(affected)ink.globalAlpha= pixelNoise(band+Math.floor(signTime/70))>.4?1:.28;
        ink.fillStyle=affected?'#d8eff4':el.matches(':hover')?'#fff1ca':'#f2efdf';
        const force=!reduced.matches&&!el.disabled&&item.pointer?Math.max(0,1-Math.hypot(p.x-item.pointer.x,p.y-item.pointer.y)/48):0;
        ink.fillRect(Math.round(p.x+jump+Math.sin(time*.003+p.phase)*(title?4:2)*force),Math.round(p.y+Math.cos(time*.0027+p.phase)*(title?3:1.5)*force),grain,grain);
      }
      ink.globalAlpha=1;
      if(el.classList.contains('is-typing')&&(reduced.matches||Math.floor(time/450)%2===0)){ink.font=style.font;const textWidth=ink.measureText(label).width;ink.fillStyle='#e3d4a6';ink.fillRect(Math.min(w-2,(w+textWidth)/2+3),h/2-10,2,20);}
    }
  }
  document.fonts.ready.then(()=>{for(const item of interactiveText)item.key='';});
  const content = dialog.querySelector('.book-content');
  let typingTimer=0,typingCharacters=[],typingIndex=0;
  function stopTyping(reveal=false){
    clearTimeout(typingTimer);typingTimer=0;
    if(reveal)typingCharacters.forEach(char=>char.classList.add('typed'));
    content.querySelectorAll('.typing-caret').forEach(char=>char.classList.remove('typing-caret'));
  }
  function prepareTyping(){
    typingCharacters=[];typingIndex=0;
    content.querySelectorAll('.book-chapter,h3,h4,.book-feature-block p').forEach(node=>{
      const text=node.textContent;node.setAttribute('aria-label',text);node.textContent='';
      for(const letter of text){
        const char=document.createElement('span');char.className='book-type-char';char.textContent=letter;char.setAttribute('aria-hidden','true');node.append(char);typingCharacters.push(char);
      }
    });
  }
  function startTyping(){
    if(!dialog.open||!typingCharacters.length)return;
    function tick(){
      if(!dialog.open)return;
      if(typingIndex)typingCharacters[typingIndex-1].classList.remove('typing-caret');
      const char=typingCharacters[typingIndex++];char.classList.add('typed','typing-caret');
      if(typingIndex<typingCharacters.length)typingTimer=setTimeout(tick,/[，。；！？]/.test(char.textContent)?40:8);
      else typingTimer=0;
    }
    tick();
  }
  function render(typewriter=false) {
    stopTyping();typingCharacters=[];
    content.replaceChildren();
    current.pages[page].forEach((text,i)=>{
      if(i<2){const node=document.createElement(i===1?'h3':'p');node.textContent=text;if(!i)node.className='book-chapter';content.append(node);return;}
      const block=document.createElement('section');block.className='book-feature-block';
      const divider=text.indexOf('｜'),heading=document.createElement('h4'),body=document.createElement('p');
      heading.textContent=text.slice(0,divider);body.textContent=text.slice(divider+1);
      block.append(heading,body);content.append(block);
    });
    const plan=videoPlans[currentKey][page];
    const videoCard=document.createElement('section');videoCard.className='terminal-video-card';
    const media=document.createElement('div');media.className='terminal-video-placeholder';
    media.innerHTML='<span class="terminal-video-symbol" aria-hidden="true">▣</span><span>DEMO VIDEO</span><small>演示视频 · 即将加入</small>';
    const caption=document.createElement('h4');caption.textContent=plan[1];
    const explanation=document.createElement('p');explanation.textContent=plan[3];
    videoCard.append(media,caption,explanation);content.append(videoCard);
    const tabs=dialog.querySelector('.terminal-tabs');tabs.replaceChildren();
    videoPlans[currentKey].forEach((entry,index)=>{
      const button=document.createElement('button');button.type='button';button.textContent=entry[0];
      button.setAttribute('aria-pressed',String(page===index));button.onclick=()=>switchModule(index);
      tabs.append(button);
    });
    if(typewriter&&!reduced.matches)prepareTyping();
    content.scrollTop = 0;
    saveReading();
  }
  let terrainFrame = 0, terrainPixels = [], lastTerrain = 0;
  function terrain() {
    const canvas = dialog.querySelector('canvas');
    canvas.width = 240; canvas.height = 150;
    terrainPixels = [];
    let seed = 17; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 85; i++) terrainPixels.push({x:Math.floor(rand()*240),y:Math.floor(rand()*85),size:1,color:i%3?'#7c899a':'#eee7ce',phase:rand()*7,speed:.5+rand(),alpha:.9});
    for (let x = 0; x < 240; x += 2) {
      const top = Math.floor(91 + Math.sin(x*.025)*7 + Math.sin(x*.09)*3);
      for (let y = top; y < 150; y += 2) terrainPixels.push({x,y,size:2,color:rand()>.78?current.color:rand()>.5?'#303a49':'#212936',phase:rand()*7,speed:.4+rand()*.8,alpha:Math.min(1,.4+(y-top)/100)});
    }
    paintTerrain(0);
  }
  function paintTerrain(time) {
    if(dialog.classList.contains('terminal-desktop')){paintBookText(time);paintCloseRim(time);return;}
    if(dialog.classList.contains('direct-terminal')){
      paintBookText(time);paintLaptop(time);paintUnlock(time);paintSpaceWallpaper(time);paintPasswordRim(time);paintCloseRim(time);return;
    }
    const ctx = dialog.querySelector('.landing-terrain').getContext('2d');
    ctx.globalAlpha=1;ctx.fillStyle='#070a10';ctx.fillRect(0,0,240,150);
    for (const p of terrainPixels) {
      ctx.globalAlpha=p.alpha*(reduced.matches?1:.16+.84*Math.pow(.5+.5*Math.sin(time*.001*p.speed*1.5+p.phase),.8));
      ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size);
    }
    // Meteors stay in the sky behind the journal and scenery.
    if(!reduced.matches&&dialog.classList.contains('landed')){
      const cycle=Math.floor(time/11000),age=(time%11000)/1000;
      if(age>2&&age<3.8){
        const progress=(age-2)/1.8,startX=95+pixelNoise(cycle+801)*140;
        const x=startX-progress*110,y=5+progress*58;
        const fade=Math.sin(progress*Math.PI)*.75;
        for(let tail=18;tail>=0;tail--){
          ctx.globalAlpha=fade*(1-tail/20);
          ctx.fillStyle=tail<3?'#d3dce2':'#798d9d';
          ctx.fillRect(Math.round(x+tail*1.5),Math.round(y-tail*.8),tail<2?2:1,1);
        }
      }
    }
    ctx.globalAlpha=1;

    paintShip(time);
    paintBookText(time);
    paintLaptop(time);
    paintCampfire(time);
    paintUnlock(time);
    paintSpaceWallpaper(time);
    paintPasswordRim(time);
    paintCloseRim(time);
  }
  // RODWAN's six original 36x48 frames retain their transparent background.
  const campfireSheet = new Image();
  campfireSheet.onload = () => { if (dialog.open) paintCampfire(0); };
  campfireSheet.src = 'assets/rodwan-campfire-sheet.png';
  function paintCampfire(time) {
    if (!campfireSheet.complete || !campfireSheet.naturalWidth) return;
    const ctx = dialog.querySelector('.journal-campfire').getContext('2d');
    const frame = reduced.matches ? 0 : Math.floor(time / 120) % 6;
    ctx.clearRect(0, 0, 36, 48);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(campfireSheet, frame * 36, 0, 36, 48, 0, 0, 36, 48);
  }
  function animateTerrain(time) {
    terrainFrame=0;
    if (!dialog.open || document.hidden || reduced.matches) return;
    if(time-lastTerrain>80){paintTerrain(time);lastTerrain=time;}
    terrainFrame=requestAnimationFrame(animateTerrain);
  }
  function resumeTerrain(){cancelAnimationFrame(terrainFrame);terrainFrame=0;if(dialog.open&&!document.hidden&&!reduced.matches)terrainFrame=requestAnimationFrame(animateTerrain);else if(dialog.open)paintTerrain(0);}
  document.addEventListener('visibilitychange',resumeTerrain);
  reduced.addEventListener('change',resumeTerrain);
  let sceneTransitionBusy=false;
  async function transitionTerminal(returning=false){
    if(sceneTransitionBusy)return;
    sceneTransitionBusy=true;dialog.classList.add('terminal-scene-transition');laptop.inert=true;
    const animations=[];
    const beam=document.createElement('div');beam.className='terminal-power-beam';beam.setAttribute('aria-hidden','true');dialog.append(beam);
    try{
      if(!reduced.matches){
        const duration=returning?900:1150,options={duration,easing:'linear',fill:'both'};
        const opening=[
          {clipPath:'inset(50% 0 50% 0)',filter:'brightness(1)'},
          {clipPath:'inset(49.85% 0 49.85% 0)',filter:'brightness(1.6)',offset:.48},
          {clipPath:'inset(43% 0 43% 0)',filter:'brightness(1.25)',offset:.62},
          {clipPath:'inset(10% 0 10% 0)',filter:'brightness(1.05)',offset:.82},
          {clipPath:'inset(0% 0 0% 0)',filter:'brightness(1)',offset:.9},
          {clipPath:'inset(0% 0 0% 0)',filter:'brightness(1)'}
        ];
        animations.push(laptop.animate(returning?opening.map(frame=>({...frame,offset:1-(frame.offset??(frame===opening[0]?0:1))})).reverse():opening,options));
        // Full-width pixel band: discrete vertical jumps, never horizontal growth.
        const beamFrames=[
          {opacity:1,transform:'translateY(0px)',offset:0},
          {opacity:.8,transform:'translateY(-12px)',offset:.08},
          {opacity:1,transform:'translateY(8px)',offset:.16},
          {opacity:.65,transform:'translateY(-4px)',offset:.24},
          {opacity:1,transform:'translateY(16px)',offset:.32},
          {opacity:.85,transform:'translateY(-8px)',offset:.4},
          {opacity:1,transform:'translateY(0px)',offset:.48},
          {opacity:.7,transform:'translateY(4px)',offset:.6},
          {opacity:0,transform:'translateY(0px)',offset:.7},
          {opacity:0,transform:'translateY(0px)',offset:1}
        ];
        const beamMotion=returning?beamFrames.map(frame=>({...frame,offset:1-frame.offset})).reverse():beamFrames;
        if(returning)beamMotion[beamMotion.length-1].opacity=0;
        animations.push(beam.animate(beamMotion,{...options,easing:'steps(1,end)'}));
        animations.push(dialog.animate(returning?
          [{backgroundColor:'#000',opacity:1},{backgroundColor:'#000',opacity:1,offset:.9},{backgroundColor:'#000',opacity:0}]:
          [{backgroundColor:'#000'},{backgroundColor:'#000',offset:.9},{backgroundColor:'#080b10'}],options));
        try{await Promise.all(animations.map(animation=>animation.finished));}catch{}
      }
    }finally{
      beam.remove();
      if(returning)finishReturn();
      dialog.classList.remove('terminal-scene-transition');animations.forEach(animation=>animation.cancel());
      laptop.inert=false;sceneTransitionBusy=false;
    }
  }
  function open(link, saved) {
    const key = new URL(link.href).pathname.split('/').pop();
    if (!data[key] || dialog.open) return;
    current = data[key]; currentKey=key; page = Number.isInteger(saved?.page)?Math.max(0,Math.min(current.pages.length-1,saved.page)):0; opener = link;
    const emblem = dialog.querySelector('.book-emblem');
    emblem.replaceChildren();
    if (key === 'nlp-learning-agent.html') {
      const icon = document.createElement('img');
      icon.src = 'assets/learning-loop-pixel.svg';
      icon.alt = '学习闭环：学习、练习、反馈、再学习';
      icon.width = 192; icon.height = 192;
      emblem.removeAttribute('aria-hidden');
      emblem.append(icon);
    } else {
      emblem.setAttribute('aria-hidden', 'true');
      emblem.textContent = '✦';
    }
    dialog.style.setProperty('--mission-color', current.color);
    dialog.querySelector('h2').textContent = current.name;
    const demo=dialog.querySelector('.book-demo');
    demo.href=current.demo;
    demo.setAttribute('aria-label',`打开 ${current.name} Demo（新标签页）`);
    dialog.classList.toggle('reading-restored',Boolean(saved));
    let unlocked=false;try{unlocked=Boolean(saved)&&sessionStorage.getItem('cosmos-terminal-unlocked')===key;}catch{}
    clearTimeout(loginTimer);loginInput.value='';loginId.dataset.typed='Dr.Island';welcome.dataset.typed='WELCOME BACK';unlockButton.disabled=true;setLocked(!unlocked);
    const musicPanel=musicPlayer?.querySelector('.music-panel');if(musicPanel)musicPanel.hidden=true;
    render(); terrain(); dialog.classList.remove('landed','ship-return-hover','ship-return-focus'); if(musicPlayer)musicDock.append(musicPlayer); dialog.showModal(); placeShipReturn(); placeCampTable(); resumeTerrain();
    (unlocked?dialog.querySelector('.terminal-relock'):dialog.querySelector('.journal-return-control')).focus();
    dialog.classList.add('landed');
    if(saved){if(!unlocked)beginLogin();}
    else transitionTerminal().then(()=>{if(dialog.open&&!unlocked)beginLogin();});
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('.landing-details, .project-actions a.card-link');
    if (!link || !data[new URL(link.href).pathname.split('/').pop()]) return;
    event.preventDefault(); event.stopPropagation(); open(link);
  }, true);
  function finishReturn() { zoomAnimation?.cancel();zoomAnimation=null;unlockBusy=false;laptop.style.transformOrigin='';dialog.classList.remove('terminal-entering');clearTimeout(loginTimer);loginInput.value='';stopTyping();try{sessionStorage.removeItem(readingKey);}catch{} clearTimeout(timer); cancelAnimationFrame(terrainFrame); terrainFrame=0; dialog.close(); if(musicPlayer&&musicAnchor.parentNode)musicAnchor.after(musicPlayer); (opener?.isConnected?opener:document.querySelector('.landing-details'))?.focus({preventScroll:true}); }
  let returnBusy=false;
  const returnHud=document.createElement('div');returnHud.className='return-flight-hud';returnHud.hidden=true;returnHud.setAttribute('role','status');returnHud.innerHTML='<strong>ASCENDING</strong><span>RETURNING TO SHIP</span>';dialog.append(returnHud);
  async function close(){
    if(returnBusy||sceneTransitionBusy||!dialog.open)return;
    if(dialog.classList.contains('direct-terminal')){
      returnBusy=true;clearTimeout(loginTimer);zoomAnimation?.cancel();zoomAnimation=null;unlockBusy=false;
      laptop.style.transformOrigin='';dialog.classList.remove('terminal-entering');
      if(dialog.classList.contains('terminal-desktop')){stopTyping();setLocked(true);resumeTerrain();}
      try{await transitionTerminal(true);}finally{returnBusy=false;}
      return;
    }
    returnBusy=true;clearTimeout(timer);clearTimeout(loginTimer);zoomAnimation?.cancel();zoomAnimation=null;unlockBusy=false;
    laptop.style.transformOrigin='';dialog.classList.remove('terminal-entering','ship-return-hover','ship-return-focus');
    // Restore the exterior before ascending if Escape was used from the desktop.
    if(dialog.classList.contains('terminal-desktop')){setLocked(true);resumeTerrain();}
    dialog.classList.add('returning-to-ship');returnHud.hidden=false;
    const flightAnimations=[];
    if(!reduced.matches){
      const duration=2200,easing='cubic-bezier(.55,0,.8,.4)';
      const ground=dialog.querySelector('.landing-terrain');
      // Exact spatial reverse of surface-descent: pull away from the ground.
      flightAnimations.push(ground.animate([{transform:'scale(1.15)',opacity:.65},{transform:'scale(.65) translateY(40%)',opacity:.3}],{duration,easing,fill:'forwards'}));
      const ratio=.65/1.15,pivotX=innerWidth*.5,pivotY=innerHeight*.85;
      for(const element of [laptop,campTable,returnShip,dialog.querySelector('.journal-campfire')]){
        const rect=element.getBoundingClientRect(),dx=(rect.left+rect.width/2-pivotX)*(ratio-1),dy=(rect.top+rect.height/2-pivotY)*(ratio-1)+innerHeight*.26;
        flightAnimations.push(element.animate([{translate:'0px 0px',scale:1,transformOrigin:'center center'},{translate:`${dx}px ${dy}px`,scale:ratio,transformOrigin:'center center'}],{duration,easing,fill:'forwards'}));
      }
      flightAnimations.push(returnHud.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1}],{duration,fill:'forwards'}));
      try{await Promise.all(flightAnimations.map(animation=>animation.finished));}catch{}
    }
    finishReturn();flightAnimations.forEach(animation=>animation.cancel());dialog.classList.remove('returning-to-ship');returnHud.hidden=true;returnBusy=false;
  }
  dialog.querySelector('.journal-return-control').onclick = close;
  function switchModule(index){
    if(laptop.classList.contains('terminal-is-locked')||!dialog.open||index===page||index<0||index>=current.pages.length)return;
    stopTyping(true);page=index;render(true);startTyping();
  }
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  dialog.addEventListener('keydown',event=>{
    event.stopPropagation();
    if(event.target.closest('a,button,video,input,textarea'))return;
    if(event.key==='ArrowRight'){event.preventDefault();switchModule(page+1);}
    if(event.key==='ArrowLeft'){event.preventDefault();switchModule(page-1);}
  });
  try {
    const saved=JSON.parse(sessionStorage.getItem(readingKey));
    if(saved&&data[saved.project]){
      const link=document.createElement('a');link.href=saved.project;open(link,saved);
    }
  } catch {}
})();
