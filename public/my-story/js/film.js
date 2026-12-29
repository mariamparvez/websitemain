// Plays the film picture by picture. film/film.json lists when each picture happens, in seconds.
// FOCUS: [second, where Mariam is across the picture 0..1], so tall phone screens keep her in view.
const FOCUS = [[0, .5], [.33, .43], [1, .43], [1.33, .5], [1.67, .5], [2, .45], [2.6, .42], [2.67, .3], [3, .42], [3.33, .43], [3.67, .48], [4, .55], [4.2, .55], [4.33, .56], [4.67, .55], [5, .48], [5.33, .5], [5.67, .45], [6, .4], [6.33, .6], [6.67, .68], [7, .35], [7.33, .45], [7.6, .62], [7.72, .62], [8, .32], [8.33, .4], [8.4, .55], [9, .4], [9.33, .42], [9.67, .42], [10, .4], [10.33, .5], [10.67, .48], [11, .45], [11.33, .5], [12.33, .5], [12.67, .65], [13, .5], [13.33, .45], [13.67, .55], [14, .42], [14.33, .4], [14.67, .5], [15, .5], [15.33, .5], [15.67, .5], [16, .55], [16.33, .6], [16.8, .6], [17, .5], [17.33, .62], [17.67, .56], [18, .45], [18.33, .4], [19, .35], [19.33, .45], [20, .45], [21, .45], [21.33, .5], [21.67, .52], [22, .5], [22.33, .42], [23, .42], [23.4, .42], [24, .5], [24.67, .5], [25, .55], [25.33, .5], [25.67, .4], [26, .55], [26.33, .74], [26.5, .74], [26.66, .74], [27, .45], [27.3, .45]];

function focusAt(t) {
  let i = 1;
  while (i < FOCUS.length - 1 && FOCUS[i][0] < t) i++;
  const [a, xa] = FOCUS[i - 1], [b, xb] = FOCUS[i];
  return xa + (xb - xa) * Math.max(0, Math.min(1, (t - a) / (b - a)));
}

window.mountFilm = function (canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const small = Math.min(screen.width, screen.height) < 600 || (navigator.connection && navigator.connection.saveData);
  const KEEP = small ? 10 : 24;   // pictures kept ready on each side of the current one
  const START = small ? 24 : 48;  // pictures needed before the story begins
  let frames = [], blobs = [], loading = [], bitmaps = new Map(), decoding = new Set();
  let at = 0, tilt = [0, 0], active = 0, got = 0, begin, fail;
  const film = { last: 0, changed: true, onProgress: null };

  async function fetchPicture(i) {
    loading[i] = true; active++;
    for (let tries = 0; tries < 4 && !blobs[i]; tries++) {
      try {
        const r = await fetch(frames[i].url);
        if (!r.ok) throw new Error('load');
        blobs[i] = await r.blob();
      } catch (e) { await new Promise((r) => setTimeout(r, 500 * (tries + 1))); }
    }
    active--;
    if (!blobs[i]) { if (got < START) fail(new Error('load')); loading[i] = false; return; }
    got++;
    if (got <= START && film.onProgress) film.onProgress(got / START);
    decode(i);
    if (got === START) begin();
    pump();
  }
  // Load what is just ahead of the viewer first, then everything else.
  function pump() {
    const c = Math.round(at);
    for (let d = 0; active < 8 && d < frames.length; d++) {
      if (c + d < frames.length && !loading[c + d]) fetchPicture(c + d);
      const back = c - Math.ceil(d / 3);
      if (active < 8 && back >= 0 && !loading[back]) fetchPicture(back);
    }
  }
  async function decode(i) {
    if (!blobs[i] || bitmaps.has(i) || decoding.has(i) || Math.abs(i - at) > KEEP) return;
    decoding.add(i);
    try {
      const b = await createImageBitmap(blobs[i]);
      if (Math.abs(i - at) > KEEP + 4) b.close(); else { bitmaps.set(i, b); film.changed = true; }
    } finally { decoding.delete(i); }
  }

  film.loaded = (async () => {
    const r = await fetch('film/film.json');
    if (!r.ok) throw new Error('load');
    const all = (await r.json()).times.map((t, i) => ({ t, x: focusAt(t), url: 'film/' + String(i).padStart(4, '0') + '.webp' }));
    frames = small ? all.filter((f, i) => i % 2 === 0 || i === all.length - 1) : all;
    film.last = frames.length - 1;
    film.end = frames[film.last].t;
    const ready = new Promise((ok, no) => { begin = ok; fail = no; });
    pump();
    return ready;
  })();

  film.indexAt = (t) => { let i = 0; while (i < film.last && frames[i].t < t) i++; return i; };

  film.seek = (position, tx, ty) => {
    at = Math.max(0, Math.min(film.last, position)); tilt = [tx, ty];
    const c = Math.round(at);
    for (const [i, b] of bitmaps) if (Math.abs(i - c) > KEEP + 4) { b.close(); bitmaps.delete(i); }
    for (let d = 0; d <= KEEP; d++) { if (c + d <= film.last) decode(c + d); if (c - d >= 0) decode(c - d); }
  };

  function nearest(i) {
    for (let d = 0; d <= KEEP + 5; d++) { if (bitmaps.has(i - d)) return i - d; if (bitmaps.has(i + d)) return i + d; }
    return -1;
  }
  function paint(i, alpha) {
    const b = bitmaps.get(i), W = canvas.width, H = canvas.height;
    const s = Math.max(W / b.width, H / b.height) * 1.02, w = b.width * s, h = b.height * s;
    const x = W / 2 - w * frames[i].x + tilt[0] * W * 0.008, y = (H - h) * 0.2 + tilt[1] * H * 0.008;
    ctx.globalAlpha = alpha;
    ctx.drawImage(b, Math.min(0, Math.max(W - w, x)), Math.min(0, Math.max(H - h, y)), w, h);
  }
  film.render = () => {
    film.changed = false;
    const a = Math.floor(at), f = at - a;
    if (bitmaps.has(a) && (f < 0.02 || bitmaps.has(a + 1))) { paint(a, 1); if (f >= 0.02) paint(a + 1, f); }
    else { const n = nearest(Math.round(at)); if (n >= 0) paint(n, 1); }
    ctx.globalAlpha = 1;
  };
  film.resize = () => {
    const r = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * r); canvas.height = Math.round(canvas.clientHeight * r);
    ctx.imageSmoothingQuality = 'high'; film.changed = true;
  };
  return film;
};
