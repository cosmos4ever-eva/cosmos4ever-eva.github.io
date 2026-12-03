(() => {
  const button = document.getElementById('campfire-toggle');
  const volume = document.getElementById('campfire-volume');
  const status = document.getElementById('campfire-status');
  if (!button || !volume) return;
  let context, master, loaded, sources = [], wanted = false, revision = 0;
  function paint(label) {
    button.textContent = label || (wanted ? '♫ SOUND ON' : '♫ SOUND OFF');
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
      gain(Number(volume.value) / 100, 1.2);
      paint(); status.textContent = '正在播放营火与木吉他';
    } catch {
      if (token !== revision) return;
      wanted = false; gain(0); paint('♫ 点击重试');
      status.textContent = '声音加载失败，请点击重试';
    }
  });
  volume.addEventListener('input', () => gain(wanted ? Number(volume.value) / 100 : 0, .1));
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
})();
