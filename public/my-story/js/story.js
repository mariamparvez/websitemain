// Scrolling moves the film forward and back. Captions use film seconds.
// Past the end of the film the last picture holds and dims while the rest of the story is told.
(() => {
  const root = document.querySelector('[data-scroll]'), contact = root.querySelector('.contact'), canvas = root.querySelector('canvas');
  const wait = root.querySelector('[data-wait]'), dim = root.querySelector('[data-dim]');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rise = [...root.querySelectorAll('[data-rise]')].map((el) => ({ el, far: +el.dataset.rise }));
  const TAIL = 0.3; // share of the scroll given to the words after the film
  const film = window.mountFilm(canvas);
  let caps = [], at = 0, speed = 0, last = 0, still = 0, dirty = true, total = 0, tail = 0, cover = 0, forward = true, lastScroll = 0;

  root.addEventListener('scroll', () => { dirty = true; }, { passive: true });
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
    const view = root.clientHeight, max = contact.offsetTop - view;
    const top = Math.min(1, root.scrollTop / max);
    if (top !== lastScroll) { forward = top > lastScroll; lastScroll = top; }
    const part = top / (1 - TAIL);
    let goal = part <= 1 ? film.pictureAt(part * film.steps, forward) : film.last + (part - 1) * (1 - TAIL) / TAIL * tail;
    still = goal === film.goal ? still + dt : 0; film.goal = goal;
    if (still > 0.12) goal = Math.round(goal); // come to rest on one sharp picture
    const before = at;
    if (calm.matches) { at = Math.round(goal); speed = 0; }
    else { // a soft spring: speeds up and slows down gradually, never overshoots
      const w = 6.5, gap = at - goal, c = speed + w * gap, e = Math.exp(-w * dt);
      at = goal + (gap + c * dt) * e; speed = (speed - w * c * dt) * e;
      if (Math.abs(goal - at) < 0.01 && Math.abs(speed) < 0.05) { at = goal; speed = 0; }
    }
    // The story is over: the form slides up over the last picture, its two halves catching up at different speeds.
    const goalCover = Math.max(0, Math.min(1, (root.scrollTop - max) / view)), was = cover;
    cover = calm.matches ? goalCover : cover + (goalCover - cover) * (1 - Math.exp(-dt * 9));
    if (Math.abs(goalCover - cover) < 0.0005) cover = goalCover;
    if (!dirty && !film.changed && at === before && cover === was) return;
    dirty = false;
    film.seek(at, at > film.last ? 0 : speed); film.render(now);
    dim.style.opacity = Math.max(0, Math.min(0.72, (at - film.last) / tail * 6));
    canvas.style.transform = cover && !calm.matches ? `translateY(${-cover * 14}%) scale(${1 + cover * 0.06})` : '';
    for (const r of rise) r.el.style.transform = cover < 1 && !calm.matches ? `translateY(${(1 - cover) * r.far * view}px)` : '';
    const soft = total / 150;
    for (const c of caps) {
      const o = Math.max(0, Math.min(1, (at - c.a) / soft, (c.b - at) / soft));
      c.el.style.opacity = o; c.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
    }
  }
})();
