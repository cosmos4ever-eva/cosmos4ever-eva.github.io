(() => {
  const heading = document.querySelector('.hero-motto');
  const replay = document.querySelector('.motto-replay');
  if (!heading || !replay || !document.fonts || !Element.prototype.animate) return;
  const ns = 'http://www.w3.org/2000/svg';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const element = (name, attrs = {}) => {
    const node = document.createElementNS(ns, name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  };
  let animations = [], fragments, complete, ready = false, running = false;
  const settle = () => {
    for (const animation of animations) animation.cancel();
    animations = []; fragments.style.display = 'none'; complete.style.opacity = '1';
    running = false; replay.disabled = false;
  };
  async function play() {
    if (!ready || running) return;
    if (reduced.matches) { settle(); return; }
    running = true; replay.disabled = true;
    complete.style.opacity = '0'; fragments.style.display = '';
    animations = [...fragments.children].map((shard, i) => {
      const x = Number(shard.dataset.x), y = Number(shard.dataset.y);
      const angle = i * 2.39996;
      const dx = Math.cos(angle) * (45 + (i % 7) * 15);
      const dy = Math.sin(angle) * (35 + (i % 5) * 12);
      shard.style.transformOrigin = `${x}px ${y}px`;
      return shard.animate([
        {transform:`translate(${dx}px, ${dy}px) rotate(${(i % 2 ? 1 : -1) * (10 + i % 24)}deg)`, opacity:0},
        {opacity:.7, offset:.42},
        {transform:'translate(0px, 0px) rotate(0deg)', opacity:1}
      ], {duration:1600, delay:(x / 620) * 360 + (i % 4) * 45, easing:'cubic-bezier(.22,.75,.2,1)', fill:'both'});
    });
    await Promise.allSettled(animations.map(a => a.finished));
    settle();
  }
  async function initialize() {
    // Do not hide readable fallback text while a font is loading or unavailable.
    const loaded = await Promise.race([document.fonts.load('76px "Motto Script"'), new Promise(resolve => setTimeout(() => resolve([]), 5000))]);
    if (!loaded.length) return;
    const svg = element('svg', {viewBox:'0 0 620 240', 'aria-hidden':'true', focusable:'false', class:'motto-svg'});
    const defs = element('defs'), ink = element('g', {id:'motto-ink'});
    for (const [text, y, cls] of [['Do not go gentle',95,''],['into that good night.',194,'motto-second']]) {
      const line = element('text', {x:12, y, class:cls, fill:cls ? '#f5b58d' : '#f1f0e9', style:'font-family: Motto Script, Georgia, serif; font-size:76px; font-weight:400; letter-spacing:0'}); line.textContent = text; ink.append(line);
    }
    defs.append(ink); svg.append(defs);
    fragments = element('g'); complete = element('use', {href:'#motto-ink'});
    const columns = matchMedia('(max-width: 600px)').matches ? 8 : 12, rows = 4;
    let index = 0;
    for (let row=0; row<rows; row++) for (let col=0; col<columns; col++) {
      const x=col*620/columns, y=row*60, right=(col+1)*620/columns, bottom=y+60;
      const triangles = (row+col)%2 ? [[[x,y],[right,y],[x,bottom]],[[right,y],[right,bottom],[x,bottom]]] : [[[x,y],[right,y],[right,bottom]],[[x,y],[right,bottom],[x,bottom]]];
      for (const points of triangles) {
        const id = `motto-shard-${index++}`;
        const clip = element('clipPath', {id, clipPathUnits:'userSpaceOnUse'});
        clip.append(element('polygon', {points:points.map(p=>p.join(',')).join(' ')})); defs.append(clip);
        const moving = element('g'); moving.dataset.x=(x+right)/2; moving.dataset.y=(y+bottom)/2;
        const clipped = element('g', {'clip-path':`url(#${id})`}); clipped.append(element('use', {href:'#motto-ink'})); moving.append(clipped); fragments.append(moving);
      }
    }
    svg.append(fragments,complete); heading.append(svg); heading.classList.add('motto-ready');
    ready = true; replay.hidden = reduced.matches;
    replay.addEventListener('click', play);
    reduced.addEventListener('change', () => {replay.hidden = reduced.matches; if(reduced.matches) settle();});
    await play();
  }
  initialize().catch(() => { heading.classList.remove('motto-ready'); heading.querySelector('svg')?.remove(); replay.hidden = true; });
})();
