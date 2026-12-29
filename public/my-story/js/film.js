// Plays the film frame by frame. Each clip is a folder of numbered pictures in film/.
// To add the next part, add its folder and one line to CLIPS.
// focus: [place in the clip 0..1, where Mariam stands across the picture 0..1], so narrow screens keep her in view.
const CLIPS = [
  { dir: 'film/1/', frames: 73, focus: [[0, 0.5], [0.12, 0.43], [0.42, 0.43], [0.55, 0.5], [0.7, 0.48], [0.8, 0.4], [1, 0.36]] },
];

const FRAMES = [];
for (const c of CLIPS) for (let i = 0; i < c.frames; i++) FRAMES.push({ url: c.dir + String(i).padStart(3, '0') + '.webp', x: focusAt(c.focus, i / (c.frames - 1)) });

function focusAt(points, p) {
  let i = 1;
  while (i < points.length - 1 && points[i][0] < p) i++;
  const [a, xa] = points[i - 1], [b, xb] = points[i];
  return xa + (xb - xa) * Math.max(0, Math.min(1, (p - a) / (b - a)));
}

window.mountFilm = function (canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const blobs = new Array(FRAMES.length), bitmaps = new Map(), decoding = new Set();
  const KEEP = 26; // pictures kept ready on each side of the current one
  let at = 0, tilt = [0, 0], disposed = false;
  const film = { last: FRAMES.length - 1, changed: true, onProgress: null };

  async function load(i) {
    for (let tries = 0; ; tries++) {
      try {
        const r = await fetch(FRAMES[i].url);
        if (!r.ok) throw new Error('load');
        blobs[i] = await r.blob();
        return decode(i);
      } catch (e) { if (tries >= 2) throw new Error('load'); }
    }
  }
  async function decode(i) {
    if (!blobs[i] || bitmaps.has(i) || decoding.has(i) || Math.abs(i - at) > KEEP) return;
    decoding.add(i);
    try {
      const b = await createImageBitmap(blobs[i]);
      if (disposed || Math.abs(i - at) > KEEP + 4) b.close(); else { bitmaps.set(i, b); film.changed = true; }
    } finally { decoding.delete(i); }
  }

  film.loaded = (async () => {
    await load(0);
    film.resize();
    let next = 1, done = 1;
    const worker = async () => { while (next < FRAMES.length) { const i = next++; await load(i); done++; if (film.onProgress) film.onProgress(done / FRAMES.length); } };
    await Promise.all(Array.from({ length: 8 }, worker));
  })();

  film.seek = (position, tx, ty) => {
    at = Math.max(0, Math.min(film.last, position)); tilt = [tx, ty];
    const c = Math.round(at);
    for (const [i, b] of bitmaps) if (Math.abs(i - c) > KEEP + 4) { b.close(); bitmaps.delete(i); }
    for (let d = 0; d <= KEEP; d++) { if (c + d <= film.last) decode(c + d); if (c - d >= 0) decode(c - d); }
  };

  function nearest(i) {
    for (let d = 0; d < FRAMES.length; d++) { if (bitmaps.has(i - d)) return i - d; if (bitmaps.has(i + d)) return i + d; }
    return -1;
  }
  function paint(i, alpha) {
    const b = bitmaps.get(i), W = canvas.width, H = canvas.height;
    const s = Math.max(W / b.width, H / b.height) * 1.025, w = b.width * s, h = b.height * s;
    const mx = W * 0.01, my = H * 0.01;
    const x = Math.min(0, Math.max(W - w, W / 2 - w * FRAMES[i].x)), y = (H - h) * 0.22;
    ctx.globalAlpha = alpha;
    ctx.drawImage(b, Math.min(0, Math.max(W - w, x + tilt[0] * mx)), Math.min(0, Math.max(H - h, y + tilt[1] * my)), w, h);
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
  film.dispose = () => { disposed = true; for (const b of bitmaps.values()) b.close(); };
  return film;
};
