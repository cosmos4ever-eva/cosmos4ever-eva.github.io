(() => {
  const button = document.getElementById('campfire-toggle');
  const status = document.getElementById('campfire-status');
  if (!button) return;
  let context, master, loaded, sources = [], wanted = false, revision = 0;
  function paint(label) {
    button.dataset.state = label?.includes('LOADING') ? 'loading' : label ? 'error' : wanted ? 'on' : 'off';
    button.title = label?.includes('LOADING') ? '声音加载中…' : label ? '加载失败，点击重试' : wanted ? '关闭营火与木吉他' : '开启营火与木吉他';
    if (label) status.textContent = button.title;
    button.setAttribute('aria-pressed', String(wanted));
    button.setAttribute('aria-label', wanted ? '关闭营火与木吉他背景音' : '播放营火与木吉他背景音');
  }
  function gain(value, seconds = .6) {
    if (!master) return;
    const now = context.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(value, now + seconds);
  }
  async function prepare() {
    const tracks = await Promise.all(['small-fire-guitar', 'campfire'].map(async name => {
      const response = await fetch(`assets/audio/${name}.mp3`);
      if (!response.ok) throw new Error('Audio unavailable');
      return context.decodeAudioData(await response.arrayBuffer());
    }));
    tracks.forEach((buffer, i) => {
      const source = context.createBufferSource(), mix = context.createGain();
      source.buffer = buffer; source.loop = true;
      mix.gain.value = i === 0 ? .85 : .2;
      source.connect(mix).connect(master); source.start(); sources.push(source);
    });
  }
  button.addEventListener('click', async () => {
    wanted = !wanted;
    const token = ++revision;
    paint();
    if (!wanted) { gain(0, .35); return; }
    try {
      if (!context) {
        context = new (window.AudioContext || window.webkitAudioContext)();
        master = context.createGain(); master.gain.value = 0;
        master.connect(context.destination);
      }
      await context.resume();
      if (token !== revision || !wanted) return;
      paint('♫ LOADING…');
      loaded ||= prepare().catch(error => { loaded = null; throw error; });
      await loaded;
      if (token !== revision || !wanted) return;
      if (document.hidden) await context.suspend();
      gain(.35, 1.2);
      paint(); status.textContent = '正在播放营火与木吉他';
    } catch {
      if (token !== revision) return;
      wanted = false; gain(0); paint('♫ 点击重试');
      status.textContent = '声音加载失败，请点击重试';
    }
  });
  document.addEventListener('visibilitychange', async () => {
    if (!context) return;
    try {
      if (document.hidden) await context.suspend();
      else if (wanted) await context.resume();
    } catch { wanted = false; gain(0); paint(); }
  });
  window.addEventListener('pagehide', () => { context?.suspend().catch(() => {}); });
  window.addEventListener('pageshow', () => { if (context && wanted) context.resume().catch(() => { wanted = false; paint(); }); });
  paint();
  // A small pixel Saturn: retain a recognisable core while stirring local blocks.
  const canvas = document.getElementById('sound-planet'), ink = canvas?.getContext('2d');
  if (!ink) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pixels = [], pointer = { x: 32, y: 32, active: false };
  for (let y=20;y<45;y+=2) for (let x=20;x<45;x+=2) {
    if((x-32)**2+(y-32)**2<13**2) pixels.push({x,y,ring:false,seed:((x*17+y*31)%97)/97,dx:0,dy:0});
  }
  for(let i=0;i<92;i++) pixels.push({ring:true,angle:i/92*Math.PI*2,lane:i%2?1:.91,seed:((i*31)%97)/97,dx:0,dy:0});
  let raf=0,last=0,spin=0;
  function draw(now=0) {
    raf=0;
    if(document.hidden)return;
    if(now-last>32||reduced.matches||!last){
      const dt=last?Math.min((now-last)/1000,.08):0;
      const playing=button.dataset.state==='on';
      if(playing&&!reduced.matches)spin=(spin+dt*Math.PI*2/14)%(Math.PI*2);
      last=now;ink.setTransform(2,0,0,2,0,0);ink.clearRect(0,0,64,64);
      const t=reduced.matches?0:now/1000;
      // The ellipse stays fixed; only orbital phase advances. Draw the far
      // half first, the stationary globe next, then the near half of the ring.
      const ordered=pixels.map(p=>{
        if(!p.ring)return {p,x:p.x,y:p.y,layer:1};
        const angle=p.angle+spin,u=Math.cos(angle)*25*p.lane,v=Math.sin(angle)*7*p.lane;
        return {p,x:32+u*.9+v*.44,y:32-u*.44+v*.9,layer:v<0?0:2};
      }).sort((a,b)=>a.layer-b.layer);
      for(const {p,x,y} of ordered){
        const influence=pointer.active&&!reduced.matches?Math.max(0,1-Math.hypot(x-pointer.x,y-pointer.y)/24):0;
        p.dx+=(Math.sin(t*3+p.seed*9)*influence*5-p.dx)*.2;
        p.dy+=(Math.cos(t*2.7+p.seed*8)*influence*5-p.dy)*.2;
        const pulse=reduced.matches?1:.28+.72*(.5+.5*Math.sin(t*(1.3+p.seed)+p.seed*8));
        ink.globalAlpha=pulse*(playing?1:.65);
        ink.fillStyle=button.dataset.state==='error'?'#c99b86':p.ring?(playing?'#fff3dc':'#c3c5ca'):(playing?'#eff2ff':'#9097a3');
        ink.fillRect(Math.round(x+p.dx),Math.round(y+p.dy),1.6,1.6);
      }
    }
    if(!reduced.matches)raf=requestAnimationFrame(draw);
  }
  function start(){if(!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  button.addEventListener('pointermove',e=>{const r=button.getBoundingClientRect();pointer.x=(e.clientX-r.left)/r.width*64;pointer.y=(e.clientY-r.top)/r.height*64;pointer.active=true;start();});
  button.addEventListener('pointerleave',()=>{pointer.active=false;});
  button.addEventListener('blur',()=>{pointer.active=false;});
  button.addEventListener('click',()=>{last=0;start();});
  document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;start();});
  reduced.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;last=0;start();});
  start();
})();
