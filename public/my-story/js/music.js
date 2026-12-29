// Background music. It starts only when the visitor presses the button, as browsers require.
(() => {
  const button = document.querySelector('[data-music]');
  const START = 0.5, LENGTH = 80, VOLUME = 0.55; // the file repeats its first second, so this loop has no gap
  let ctx, gain, on = false, ready;
  async function setUp() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    gain = ctx.createGain(); gain.gain.value = 0; gain.connect(ctx.destination);
    const r = await fetch('music.mp3');
    if (!r.ok) throw new Error('load');
    const source = ctx.createBufferSource();
    source.buffer = await ctx.decodeAudioData(await r.arrayBuffer());
    source.loop = true; source.loopStart = START; source.loopEnd = START + LENGTH;
    source.connect(gain); source.start(0, START);
  }
  function show() { button.setAttribute('aria-pressed', on); button.querySelector('span').textContent = on ? 'Music on' : 'Play music'; }
  async function set(next) {
    on = next; show();
    try {
      await (ready = ready || setUp());
      if (on) await ctx.resume();
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(on ? VOLUME : 0, ctx.currentTime, on ? 0.9 : 0.25);
    } catch (e) { ready = null; on = false; show(); }
  }
  button.addEventListener('click', () => set(!on));
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : on && ctx.resume(); });
})();
