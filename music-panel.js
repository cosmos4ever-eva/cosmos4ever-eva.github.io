(() => {
  const toggle=document.getElementById('campfire-toggle'),host=toggle?.closest('.campfire-player');
  if(!host||host.querySelector('.music-panel'))return;
  const panel=document.createElement('section');panel.className='music-panel';panel.hidden=true;panel.setAttribute('aria-label','Cosmos radio player');
  panel.innerHTML=`<header><button type="button" class="music-panel-close" aria-label="关闭播放器">×</button><span class="music-title-lines"></span><strong>COSMOS RADIO</strong></header><div class="music-spectrum" aria-hidden="true"></div><div class="music-channel">CHANNEL / CAMPFIRE</div><div class="music-track"><span class="music-state"></span><div class="music-track-heading"><strong>SMALL FIRE & GUITAR</strong><button type="button" class="music-play"></button></div><span>Acoustic guitar · Campfire ambience</span></div>`;
  const grain=document.createElement('canvas');grain.className='music-grain';grain.width=320;grain.height=18;grain.setAttribute('aria-hidden','true');
  const grainInk=grain.getContext('2d');
  // Stable irregular stippling, denser toward the lower edge.
  for(let y=0;y<18;y+=4)for(let x=0;x<320;x+=5){const seed=Math.sin(x*12.9898+y*78.233)*43758.5453,noise=seed-Math.floor(seed);if(noise<.05+y/18*.3){grainInk.fillStyle=noise<.12?'#fff':'#aaa';const size=x%3===0?3:2;grainInk.fillRect(x,y,size,size);}}
  panel.append(grain);
  host.append(panel);
  const bars=panel.querySelector('.music-spectrum');
  for(let i=0;i<48;i++){const bar=document.createElement('i');bar.style.cssText=`--level:${22+(i*37%73)}%;--speed:${.45+(i*17%80)/100}s;--delay:${-(i*.17)}s`;bars.append(bar);}
  const play=panel.querySelector('.music-play'),state=panel.querySelector('.music-state');let timer;
  function sync(){const playing=toggle.dataset.state==='on';panel.dataset.playing=String(playing);play.textContent=playing?'Ⅱ  PAUSE':'▶  PLAY';play.setAttribute('aria-label',playing?'暂停背景音乐':'播放背景音乐');state.textContent=playing?'NOW PLAYING':toggle.dataset.state==='loading'?'LOADING…':toggle.dataset.state==='error'?'CLICK PLAY TO RETRY':'PAUSED';}
  function open(){clearTimeout(timer);panel.hidden=false;const r=host.getBoundingClientRect();panel.style.left=`${Math.min(0,window.innerWidth-r.left-Math.min(340,window.innerWidth-24)-12)}px`;sync();}
  function close(){clearTimeout(timer);panel.hidden=true;}
  host.addEventListener('pointerenter',open);host.addEventListener('pointerleave',()=>{timer=setTimeout(close,220);});
  host.addEventListener('focusin',open);host.addEventListener('focusout',e=>{if(!host.contains(e.relatedTarget))close();});
  host.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();toggle.focus();close();}});
  panel.querySelector('.music-panel-close').addEventListener('click',()=>{toggle.focus();close();});
  play.addEventListener('click',()=>{toggle.click();sync();});
  toggle.addEventListener('click',open);
  new MutationObserver(sync).observe(toggle,{attributes:true,attributeFilter:['data-state']});sync();
})();
