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
      const scale = heading.clientWidth / 620;
      const dx = Math.cos(angle) * (65 + (i % 11) * 17) * scale;
      const dy = Math.sin(angle) * (45 + (i % 7) * 15) * scale;
      const depth = ((i % 9) - 4) * 70 * scale;
      const rx = ((i % 7) - 3) * 32, ry = ((i % 9) - 4) * 29;
      const rz = ((i % 5) - 2) * 23;
      shard.style.transformOrigin = '50% 50%';
      return shard.animate([
        {transform:`translate3d(${dx}px, ${dy}px, ${depth}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, opacity:0},
        {transform:`translate3d(${dx*.7}px, ${dy*.7}px, ${depth*.65}px) rotateX(${rx*.65}deg) rotateY(${ry*.65}deg) rotateZ(${rz*.6}deg)`, opacity:.85, offset:.28},
        {transform:'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)', opacity:1}
      ], {duration:3500, delay:(x / 620) * 500 + (i % 7) * 65, easing:'cubic-bezier(.18,.55,.22,1)', fill:'both'});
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
    fragments = document.createElement('span'); fragments.className = 'motto-fragments'; fragments.setAttribute('aria-hidden','true'); complete = element('use', {href:'#motto-ink'});
    const mobile = matchMedia('(max-width: 600px)').matches;
    const columns = mobile ? 16 : 24, rows = mobile ? 6 : 10;
    let index = 0;
    for (let row=0; row<rows; row++) for (let col=0; col<columns; col++) {
      const x=col*620/columns, y=row*240/rows, right=(col+1)*620/columns, bottom=(row+1)*240/rows;
      const triangles = (row+col)%2 ? [[[x,y],[right,y],[x,bottom]],[[right,y],[right,bottom],[x,bottom]]] : [[[x,y],[right,y],[right,bottom]],[[x,y],[right,bottom],[x,bottom]]];
      for (const points of triangles) {
        const id = `motto-shard-${index++}`;
        const clip = element('clipPath', {id, clipPathUnits:'userSpaceOnUse'});
        clip.append(element('polygon', {points:points.map(p=>p.join(',')).join(' ')})); defs.append(clip);
        const moving = document.createElement('span'); moving.className = 'motto-shard'; moving.dataset.x=(x+right)/2; moving.dataset.y=(y+bottom)/2;
        moving.style.left = `${x/620*100}%`; moving.style.top = `${y/240*100}%`; moving.style.width = `${100/columns}%`; moving.style.height = `${100/rows}%`;
        const surface = element('svg', {viewBox:`${x} ${y} ${right-x} ${bottom-y}`, class:'motto-shard-surface', focusable:'false'});
        const clipped = element('g', {'clip-path':`url(#${id})`}); clipped.append(element('use', {href:'#motto-ink'})); surface.append(clipped); moving.append(surface); fragments.append(moving);
      }
    }
    svg.append(complete); heading.append(svg,fragments); heading.classList.add('motto-ready');
    ready = true; replay.hidden = reduced.matches;
    replay.addEventListener('click', play);
    reduced.addEventListener('change', () => {replay.hidden = reduced.matches; if(reduced.matches) settle();});
    await play();
  }
  initialize().catch(() => { heading.classList.remove('motto-ready'); heading.querySelector('svg')?.remove(); fragments?.remove(); replay.hidden = true; });
})();
