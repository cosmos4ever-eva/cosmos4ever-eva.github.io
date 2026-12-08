(() => {
  const pages = [...document.querySelectorAll('.overview-page')];
  const names = ['个人介绍','NLP 学习助手','FitMind','关于我'];
  const prev = document.querySelector('#page-prev'), next = document.querySelector('#page-next');
  let active = 0, lastTurn = 0, wheel = 0, lastWheel = 0;
  document.body.classList.add('paged');
  function show(index, updateURL = true) {
    active = Math.max(0, Math.min(pages.length - 1, index));
    pages.forEach((page,i) => {page.hidden = i !== active;});
    prev.disabled = active === 0; next.disabled = active === pages.length - 1;
    document.querySelector('#page-status').textContent = `${names[active]} · ${active+1} / ${pages.length}`;
    if(updateURL) history.replaceState(null,'','#'+pages[active].id);
    lastTurn = performance.now(); wheel = 0;
  }
  function fromHash() {
    const hash = location.hash.slice(1);
    const index = pages.findIndex(page => page.id === hash || page.querySelector('[id="'+CSS.escape(hash)+'"]'));
    show(hash === 'projects' ? 1 : Math.max(0,index),false);
  }
  prev.addEventListener('click',()=>show(active-1));
  next.addEventListener('click',()=>show(active+1));
  window.addEventListener('hashchange',fromHash);
  document.addEventListener('wheel',e=>{
    if(e.ctrlKey || Math.abs(e.deltaX)>Math.abs(e.deltaY) || e.target.closest('.feature-tabs'))return;
    const page = pages[active], down = e.deltaY>0;
    const canScroll = down ? page.scrollTop+page.clientHeight<page.scrollHeight-2 : page.scrollTop>2;
    if(canScroll){wheel=0;return;}
    e.preventDefault();
    const now=performance.now();
    if(now-lastTurn<900)return;
    if(now-lastWheel>220 || Math.sign(wheel)!==Math.sign(e.deltaY))wheel=0;
    lastWheel=now;wheel+=e.deltaY;
    if(Math.abs(wheel)>=65)show(active+(down?1:-1));
  },{passive:false});
  document.addEventListener('keydown',e=>{
    if(e.target.closest('button,a,input,textarea,select'))return;
    if(e.key==='PageDown' || e.key==='PageUp'){e.preventDefault();show(active+(e.key==='PageDown'?1:-1));}
  });
  fromHash();
})();
