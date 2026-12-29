// Scrolling moves the film forward and back. Captions fade in and out by film frame.
(() => {
  const root = document.querySelector('[data-scroll]'), canvas = root.querySelector('canvas'), wait = root.querySelector('[data-wait]');
  const caps = [...root.querySelectorAll('[data-cap]')].map((el) => ({ el, a: +el.dataset.from, b: +el.dataset.to }));
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const film = window.mountFilm(canvas);
  let at = 0, last = 0, dirty = true, tx = 0, ty = 0, px = 0, py = 0;

  root.addEventListener('scroll', () => { dirty = true; }, { passive: true });
  root.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { px = 1 - 2 * e.clientX / innerWidth; py = 1 - 2 * e.clientY / innerHeight; } }, { passive: true });
  film.onProgress = (p) => { wait.textContent = 'Setting up the classroom… ' + Math.round(p * 100) + '%'; };
  film.loaded.then(() => {
    new ResizeObserver(() => { film.resize(); dirty = true; }).observe(canvas);
    wait.style.opacity = '0'; wait.style.pointerEvents = 'none';
    requestAnimationFrame(loop);
  }).catch(() => { wait.textContent = 'The story didn’t load. Refresh the page to try again.'; });

  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const max = root.scrollHeight - root.clientHeight;
    const goal = max > 0 ? Math.round(root.scrollTop / max * film.last) : 0; // always rest on a whole, sharp picture
    const move = calm.matches ? 0 : 1;
    const before = at + tx + ty;
    at = move ? at + (goal - at) * (1 - Math.exp(-dt * 6)) : goal;
    if (Math.abs(goal - at) < 0.02) at = goal;
    const k = 1 - Math.exp(-dt * 4);
    tx += (px * move - tx) * k; ty += (py * move - ty) * k;
    if (!dirty && !film.changed && Math.abs(at + tx + ty - before) < 0.0005) return;
    dirty = false;
    film.seek(at, tx, ty); film.render();
    for (const c of caps) {
      const o = Math.max(0, Math.min(1, (at - c.a) / 4, (c.b - at) / 4));
      c.el.style.opacity = o; c.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
    }
  }
})();
