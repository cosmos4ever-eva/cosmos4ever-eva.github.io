(() => {
  const hero = document.querySelector('.hero');
  const surface = document.querySelector('.touch-surface');
  const hint = document.querySelector('.touch-hint');
  if (!hero || !surface) return;
  surface.addEventListener('click', () => {
    const visible = hero.classList.toggle('verse-visible');
    surface.setAttribute('aria-expanded', String(visible));
    surface.querySelector('.sr-only').textContent = visible ? '轻触，回到宇航员画面' : '轻触，显示诗句';
    hint.firstChild.textContent = visible ? '再轻触，回到静谧' : '轻触此刻，让文字浮现';
  });
})();
