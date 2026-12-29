class DCLogic { constructor(props) { this.props = props; } }
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.rootRef = (el) => { this.root = el; };
    this.canvasRef = (el) => { this.canvas = el; };
    this.waitRef = (el) => { this.wait = el; };
    this.onScroll = () => { this.dirty = 6; };
    this.t = 0; this.dirty = 6;
  }
  renderVals() {
    return { rootRef: this.rootRef, canvasRef: this.canvasRef, waitRef: this.waitRef, onScroll: this.onScroll, track: (this.props.length ?? 14) * 100 + 'vh' };
  }
  componentDidMount() {
    this.alive = true;
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.start().catch((e) => { if (this.wait) this.wait.textContent = e && e.message === 'load' ? 'The story didn’t load. Refresh the page to try again.' : 'This 3D story needs a browser with WebGL turned on.'; });
  }
  componentWillUnmount() { this.alive = false; if (this.ro) this.ro.disconnect(); if (this.film) this.film.dispose(); }
  async start() {
    for (let i = 0; i < 200 && !(window.mountFilm && window.THREE && window.THREE.GLTFLoader); i++) await new Promise((r) => setTimeout(r, 60));
    const files = ['model/part0.json', 'model/part1.json', 'model/part2.json', 'model/part3.json', 'model/part4.json', 'model/part5.json'], got = [];
    let done = 0;
    await Promise.all(files.map(async (u, i) => { const r = await fetch(u); if (!r.ok) throw new Error('load'); got[i] = await r.json(); done++; if (this.wait) this.wait.textContent = 'Setting up the classroom… ' + Math.round(done / files.length * 100) + '%'; }));
    const data = { glb: got.map((g) => g.p).join(''), walk: got[0].walk };
    if (!this.alive || !this.canvas) return;
    this.film = window.mountFilm(this.canvas, data);
    await this.film.loaded;
    this.caps = [...this.root.querySelectorAll('[data-cap]')].map((el) => ({ el, a: +el.dataset.from, b: +el.dataset.to }));
    this.ro = new ResizeObserver(() => { this.film.resize(); this.dirty = 6; }); this.ro.observe(this.canvas);
    this.wait.style.opacity = '0'; this.wait.style.pointerEvents = 'none';
    let last = 0, clock = 1.5, seen = 0;
    const loop = (now) => {
      if (!this.alive) return;
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const still = this.mq.matches, max = this.root.scrollHeight - this.root.clientHeight, goal = max > 0 ? this.root.scrollTop / max * 100 : 0;
      this.t = still ? goal : this.t + (goal - this.t) * (1 - Math.exp(-dt * 6));
      if (Math.abs(goal - this.t) > 0.01) this.dirty = 6;
      if (!still) clock += dt;
      if (this.dirty <= 0 && (still || now - seen < 40)) return;
      this.dirty--; seen = now;
      this.film.seek(this.t, clock); this.film.render();
      for (const c of this.caps) {
        const o = Math.max(0, Math.min(1, (this.t - c.a) / 2, (c.b - this.t) / 2));
        c.el.style.opacity = o; c.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      }
    };
    requestAnimationFrame(loop);
  }
}
const story = new Component({}), refs = story.renderVals();
document.querySelectorAll('[data-r]').forEach((el) => refs[el.dataset.r](el));
document.querySelector('[data-scroll]').addEventListener('scroll', refs.onScroll, { passive: true });
story.componentDidMount();
