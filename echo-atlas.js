document.querySelectorAll('.stage-controls button').forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.target;
    document.querySelectorAll('.shot').forEach((shot) => {
      shot.hidden = shot.dataset.shot !== target;
      shot.classList.toggle('active', shot.dataset.shot === target);
    });
    document.querySelectorAll('.stage-controls button').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
  });
});
