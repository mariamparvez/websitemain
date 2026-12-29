const DIR = 'film-4/'; // rename the folder whenever its pictures change, so browsers never mix old and new
// Plays the film picture by picture. film.json lists the pictures: [file number, second in the film, shot number, may scrolling stop here].
// FOCUS: [second, where Mariam is across the picture 0..1], so tall phone screens keep her in view.
const FOCUS = [[0, .5], [.33, .43], [1, .43], [1.33, .5], [1.67, .5], [2, .45], [2.6, .42], [2.67, .3], [3, .42], [3.33, .43], [3.67, .48], [4, .55], [4.2, .55], [4.33, .56], [4.67, .55], [5, .48], [5.33, .5], [5.67, .45], [6, .4], [6.33, .6], [6.67, .68], [6.95, .3], [7.12, .3], [7.33, .45], [7.5, .45], [7.58, .6], [7.8, .52], [8, .32], [8.33, .4], [8.4, .55], [9, .4], [9.33, .42], [9.67, .42], [10, .4], [10.33, .5], [10.67, .48], [11, .45], [11.33, .5], [12.33, .5], [12.67, .65], [13, .5], [13.33, .45], [13.67, .55], [14, .42], [14.33, .4], [14.67, .5], [15, .5], [15.33, .5], [15.67, .5], [16, .55], [16.33, .6], [16.8, .6], [17, .5], [17.33, .64], [17.8, .64], [18, .45], [18.33, .4], [19, .35], [19.33, .45], [20, .45], [21, .45], [21.33, .5], [21.67, .52], [22, .5], [22.33, .42], [23, .42], [23.4, .42], [24, .5], [24.67, .5], [25, .55], [25.33, .5], [25.67, .4], [26, .55], [26.33, .74], [26.5, .74], [26.66, .74], [27, .45], [27.3, .45]];

function focusAt(t) {
  let i = 1;
  while (i < FOCUS.length - 1 && FOCUS[i][0] < t) i++;
  const [a, xa] = FOCUS[i - 1], [b, xb] = FOCUS[i];
  return xa + (xb - xa) * Math.max(0, Math.min(1, (t - a) / (b - a)));
}

window.mountFilm = function (canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const small = Math.min(screen.width, screen.height) < 600 || (navigator.connection && navigator.connection.saveData);
  const KEEP = small ? 14 : 30;   // pictures kept ready around the current one
  const START = small ? 24 : 48;  // pictures needed before the story begins
  let frames = [], blobs = [], loading = [], bitmaps = new Map(), decoding = new Set();
  let at = 0, speed = 0, step = 1, active = 0, got = 0, begin, fail;
  const FADE = 380; // when the shot changes, one picture melts into the next in this many ms, however slowly you scroll
  const before = document.createElement('canvas'), beforeCtx = before.getContext('2d', { alpha: false });
  let shown = -1, fadeFrom = 0;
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
    prepare();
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

  const reach = () => KEEP * step;
  async function decode(i) {
    decoding.add(i);
    try {
      const b = await createImageBitmap(blobs[i]);
      if (Math.abs(i - at) > reach() + 8) b.close(); else { bitmaps.set(i, b); film.changed = true; }
    } catch (e) { /* tried again on the next pass */ } finally { decoding.delete(i); prepare(); }
  }
  // Get pictures ready in the order they will be needed, mostly in the direction of travel.
  // When someone scrolls fast, only every 2nd, 4th or 8th picture is used, evenly, so nothing stalls.
  function prepare() {
    const dir = speed < 0 ? -1 : 1, base = Math.round(at / step) * step;
    const want = (i) => i >= 0 && i < frames.length && blobs[i] && !bitmaps.has(i) && !decoding.has(i);
    for (let d = 0; d < KEEP && decoding.size < 6; d++) {
      const ahead = base + dir * d * step, behind = base - dir * Math.ceil(d / 3) * step;
      if (want(ahead)) decode(ahead);
      if (decoding.size < 6 && want(behind)) decode(behind);
    }
  }

  film.loaded = (async () => {
    const r = await fetch(DIR + 'film.json');
    if (!r.ok) throw new Error('load');
    const all = (await r.json()).pictures.map(([n, t, shot, rest]) => ({ t, shot, rest, x: focusAt(t), url: DIR +  String(n).padStart(4, '0') + '.webp' }));
    frames = small ? all.filter((f, i) => i % 2 === 0 || !f.rest || i === all.length - 1 || f.shot !== all[i - 1].shot) : all;
    const raw = frames.map((f) => f.x);
    frames.forEach((f, i) => { let sum = 0, w = 0; for (let k = -4; k <= 4; k++) if (raw[i + k] !== undefined && frames[i + k].shot === f.shot) { const g = Math.exp(-k * k / 8); sum += raw[i + k] * g; w += g; } f.x = sum / w; });
    film.last = frames.length - 1;
    // Scroll distance: one step per picture where scrolling may stop; a whole camera move takes only MOVE steps, because it plays itself.
    const MOVE = small ? 2 : 3;
    let u = 0;
    for (let i = 0; i < frames.length; i++) {
      if (frames[i].rest) { frames[i].u = u++; continue; }
      let e = i; while (!frames[e].rest) e++;
      for (let k = i; k < e; k++) frames[k].u = u + MOVE * (k - i) / (e - i);
      u += MOVE; i = e - 1;
    }
    film.steps = frames[film.last].u;
    const ready = new Promise((ok, no) => { begin = ok; fail = no; });
    pump();
    return ready;
  })();

  film.indexAt = (t) => { let i = 0; while (i < film.last && frames[i].t < t) i++; return i; };

  // The picture for a scroll distance. Inside a camera move, the answer is the end of the move in the direction of travel.
  film.pictureAt = (steps, forward) => {
    let lo = 0, hi = film.last;
    while (lo < hi) { const m = (lo + hi) >> 1; if (frames[m].u < steps) lo = m + 1; else hi = m; }
    if (frames[lo].rest && (lo === 0 || frames[lo - 1].rest)) return lo ? lo - Math.min(1, Math.max(0, frames[lo].u - steps)) : 0;
    if (forward) { while (!frames[lo].rest) lo++; return lo; }
    if (frames[lo].rest && frames[lo].u <= steps + 0.001) return lo;
    lo--; while (!frames[lo].rest) lo--; return lo;
  };

  // position: where in the film we are. perSecond: how fast we are moving, in pictures.
  film.seek = (position, perSecond) => {
    at = Math.max(0, Math.min(film.last, position)); speed = perSecond;
    const v = Math.abs(perSecond), next = v > 240 ? 8 : v > 120 ? 4 : v > 60 ? 2 : 1;
    if (next > step || v < 40 * step / 2) step = next;
    for (const [i, b] of bitmaps) if (Math.abs(i - at) > reach() + 8) { b.close(); bitmaps.delete(i); }
    prepare();
  };

  function nearest(p, up) { // closest ready picture at or below p (or at or above it)
    for (let d = 0; d <= reach() + 8; d++) { const i = up ? Math.ceil(p) + d : Math.floor(p) - d; if (bitmaps.has(i)) return i; }
    return -1;
  }
  function paint(i, alpha) {
    const b = bitmaps.get(i), W = canvas.width, H = canvas.height;
    const s = Math.max(W / b.width, H / b.height), w = b.width * s, h = b.height * s;
    const x = W < H ? W / 2 - w * frames[i].x : (W - w) / 2; // only tall screens follow Mariam sideways
    ctx.globalAlpha = alpha;
    ctx.drawImage(b, Math.min(0, Math.max(W - w, x)), (H - h) * 0.2, w, h);
  }
  film.render = (now) => {
    film.changed = false;
    let a = nearest(at, false), b = nearest(at, true);
    if (a < 0 && b < 0) return;
    if (a < 0) a = b; if (b < 0) b = a;
    let f = a === b ? 0 : (at - a) / (b - a);
    if (frames[a].shot !== frames[b].shot) { if (f > 0.5) a = b; b = a; f = 0; } // never mix two shots by position
    if (!frames[a].rest || !frames[b].rest) { if (f > 0.5) a = b; b = a; f = 0; } // camera moves play as the video's own frames
    const shot = frames[a].shot;
    if (shown !== -1 && shot !== shown && before.width) {
      beforeCtx.drawImage(canvas, 0, 0); fadeFrom = now;
    }
    shown = shot;
    paint(a, 1);
    if (f > 0.02) paint(b, f);
    const p = (now - fadeFrom) / FADE;
    if (fadeFrom && p < 1) { ctx.globalAlpha = 1 - p * p * (3 - 2 * p); ctx.drawImage(before, 0, 0); film.changed = true; }
    ctx.globalAlpha = 1;
  };
  film.resize = () => {
    const r = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * r); canvas.height = Math.round(canvas.clientHeight * r);
    before.width = canvas.width; before.height = canvas.height; fadeFrom = 0;
    ctx.imageSmoothingQuality = 'high'; film.changed = true;
  };
  return film;
};
