// Scrolling moves the film forward and back. Captions use film seconds.
// Past the end of the film the last picture holds and dims while the rest of the story is told.
(() => {
  const root = document.querySelector('[data-scroll]'), track = root.querySelector('[data-track]'), canvas = root.querySelector('canvas');
  const wait = root.querySelector('[data-wait]'), dim = root.querySelector('[data-dim]');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAIL = 0.2; // share of the scroll given to the words after the film
  const film = window.mountFilm(canvas);
  let caps = [], at = 0, last = 0, dirty = true, tx = 0, ty = 0, px = 0, py = 0, total = 0, tail = 0;

  root.addEventListener('scroll', () => { dirty = true; }, { passive: true });
  root.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { px = 1 - 2 * e.clientX / innerWidth; py = 1 - 2 * e.clientY / innerHeight; } }, { passive: true });
  film.onProgress = (p) => { wait.textContent = 'Setting up the classroom… ' + Math.round(p * 100) + '%'; };
  film.loaded.then(() => {
    total = film.last / (1 - TAIL); tail = total - film.last;
    const place = (v) => v.startsWith('+') ? film.last + tail * +v.slice(1) : +v < 0 ? -99 : film.indexAt(+v);
    caps = [...root.querySelectorAll('[data-cap]')].map((el) => ({ el, a: place(el.dataset.from), b: place(el.dataset.to) }));
    new ResizeObserver(() => { film.resize(); dirty = true; }).observe(canvas);
    wait.style.opacity = '0'; wait.style.visibility = 'hidden';
    requestAnimationFrame(loop);
  }).catch(() => { wait.textContent = 'The story didn’t load. Refresh the page to try again.'; });

  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const max = track.offsetHeight - root.clientHeight;
    const goal = Math.round(Math.min(1, root.scrollTop / max) * total); // always rest on a whole, sharp picture
    const move = calm.matches ? 0 : 1, before = at + tx + ty;
    at = move ? at + (goal - at) * (1 - Math.exp(-dt * 6)) : goal;
    if (Math.abs(goal - at) < 0.02) at = goal;
    const k = 1 - Math.exp(-dt * 4);
    tx += (px * move - tx) * k; ty += (py * move - ty) * k;
    if (!dirty && !film.changed && Math.abs(at + tx + ty - before) < 0.0005) return;
    dirty = false;
    film.seek(at, tx, ty); film.render();
    dim.style.opacity = Math.max(0, Math.min(0.72, (at - film.last) / tail * 6));
    const soft = total / 150;
    for (const c of caps) {
      const o = Math.max(0, Math.min(1, (at - c.a) / soft, (c.b - at) / soft));
      c.el.style.opacity = o; c.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
    }
  }
})();
