(() => {
  const hero = document.querySelector('.hero'), surface = document.querySelector('.touch-surface');
  const heading = document.querySelector('.hero-verse'), hint = document.querySelector('.touch-hint');
  if (!hero || !surface || !heading) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas'); canvas.className = 'verse-canvas';
  canvas.setAttribute('aria-hidden','true'); canvas.hidden = true; hero.append(canvas);
  const ctx = canvas.getContext('2d');
  let visible = false, frame = 0, revision = 0, atlas = null, pieces = [], width = 0, height = 0, ratio = 1, timer;
  const fontReady = document.fonts ? Promise.race([document.fonts.load('100px "Motto Script"'), new Promise(resolve => setTimeout(resolve,4000))]) : Promise.resolve();
  function prepare() {
    const bounds = hero.getBoundingClientRect(); width = bounds.width; height = bounds.height;
    ratio = Math.min(window.devicePixelRatio || 1, 1.25, 1600 / width);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    atlas = document.createElement('canvas'); atlas.width = canvas.width; atlas.height = canvas.height;
    const ink = atlas.getContext('2d', {willReadFrequently:true}); ink.scale(ratio,ratio);
    ink.fillStyle = '#efefed'; ink.textAlign = 'center'; ink.textBaseline = 'alphabetic';
    for (const span of heading.querySelectorAll('span')) {
      const style = getComputedStyle(span), rect = span.getBoundingClientRect();
      ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      if ('letterSpacing' in ink) ink.letterSpacing = style.letterSpacing;
      const metrics = ink.measureText(span.textContent);
      const ascent = metrics.fontBoundingBoxAscent ?? parseFloat(style.fontSize) * .8;
      const descent = metrics.fontBoundingBoxDescent ?? parseFloat(style.fontSize) * .2;
      const baseline = rect.top - bounds.top + (rect.height-ascent-descent)/2 + ascent;
      ink.fillText(span.textContent, rect.left-bounds.left+rect.width/2, baseline);
    }
    const pixels = ink.getImageData(0,0,atlas.width,atlas.height).data;
    // Photon-inspired exposure: fine grain precedes the letters, then clears.
    // Sample only ink, cap the grain count, and keep a single canvas.
    pieces = [];
    const step = Math.max(2, Math.ceil(Math.sqrt(atlas.width * atlas.height / 55000)));
    for(let y=0;y<atlas.height;y+=step) for(let x=0;x<atlas.width;x+=step) {
      if(pixels[(y*atlas.width+x)*4+3] < 35) continue;
      const seed = ((x * 73 + y * 151) % 997) / 997;
      pieces.push({x,y,seed,delay:x/atlas.width*1450+(y>atlas.height*.55?650:0)});
    }
  }
  function finish() {
    cancelAnimationFrame(frame); frame=0;
    if(!ctx || !atlas) return;
    ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(atlas,0,0);
  }
  async function reveal(animate = true) {
    const current=++revision; cancelAnimationFrame(frame); heading.classList.remove('verse-fallback');
    await fontReady; if(current!==revision || !visible) return;
    if(!ctx || reduced.matches){canvas.hidden=true;heading.classList.add('verse-fallback');return;}
    try {
      prepare(); canvas.hidden=false;
      if(!animate){finish();return;}
      const start=performance.now(); let last=0;
      const draw=now=>{
        if(current!==revision || !visible) return;
        if(now-start>=4200){finish();return;}
        // Cap animation to 30 fps; the exposure and grain share one canvas and one text atlas.
        if(now-last<32){frame=requestAnimationFrame(draw);return;} last=now;
        ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
        const elapsed=now-start;
        // Narrow strips keep the connected script intact as exposure crosses it.
        const strip=4, split=Math.round(canvas.height*.55);
        for(let row=0;row<2;row++) for(let x=0;x<canvas.width;x+=strip){
          const t=Math.max(0,Math.min(1,(elapsed-x/canvas.width*1450-row*650-300)/1600));
          if(!t)continue;
          ctx.globalAlpha=t*t*(3-2*t);
          const y=row?split:0,h=row?canvas.height-split:split;
          ctx.drawImage(atlas,x,y,Math.min(strip,canvas.width-x),h,x,y,Math.min(strip,canvas.width-x),h);
        }
        ctx.fillStyle='#f5f5f2';
        for(const p of pieces){
          const t=(elapsed-p.delay)/2000;
          if(t<=0||t>=1)continue;
          const noise=(Math.sin(p.seed*920+Math.floor(elapsed/140)*17.13)+1)/2;
          const envelope=Math.min(1,t*5)*(1-t);
          ctx.globalAlpha=noise*envelope*.65;
          const spread=(1-t)*9*ratio;
          ctx.fillRect(p.x+Math.cos(p.seed*60)*spread,p.y+Math.sin(p.seed*60)*spread,ratio,ratio);
        }
        ctx.globalAlpha=1;
        frame=requestAnimationFrame(draw);
      };frame=requestAnimationFrame(draw);
    } catch {canvas.hidden=true;heading.classList.add('verse-fallback');}
  }
  surface.addEventListener('click',()=>{
    visible=!visible;surface.setAttribute('aria-expanded',String(visible));
    surface.querySelector('.sr-only').textContent=visible?'轻触，隐藏诗句':'轻触，让光点显影成诗句';
    hint.firstChild.textContent=visible?'再轻触，让文字归于静谧':'轻触此刻，让文字浮现';
    if(visible)reveal();else{revision++;cancelAnimationFrame(frame);canvas.hidden=true;heading.classList.remove('verse-fallback');}
  });
  window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(visible)reveal(false);},150);});
  reduced.addEventListener('change',()=>{if(visible)reveal(false);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden && visible)finish();});
})();
