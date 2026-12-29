const DIR = 'film-3/'; // rename the folder whenever its pictures change, so browsers never mix old and new
// Plays the film picture by picture. film.json lists the pictures: [file number, second in the film, shot number].
// FOCUS: for each shot, what a tall phone screen should look at, across the picture 0..1. Several numbers = pan between them.
const FOCUS = [[.47, .5, .54], .44, .36, [.46, .6], .55, .5, .5, .64, .33, .45, .57, .35, .74, .36, .52, .52, .52, .5, [.36, .8], .72, .55, .62, .4, .45, .5, [.33, .36, .4], .5, .52, [.2, .68], .42, .62, .42];

function focusAt(shot, p) {
  const f = [].concat(FOCUS[shot] ?? 0.5), i = p * (f.length - 1), k = Math.min(Math.floor(i), f.length - 1);
  return k + 1 < f.length ? f[k] + (f[k + 1] - f[k]) * (i - k) : f[k];
}

window.mountFilm = function (canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const small = Math.min(screen.width, screen.height) < 600 || (navigator.connection && navigator.connection.saveData);
  const KEEP = small ? 14 : 30;   // pictures kept ready around the current one
  const START = small ? 24 : 48;  // pictures needed before the story begins
  let frames = [], blobs = [], loading = [], bitmaps = new Map(), decoding = new Set();
  let at = 0, speed = 0, step = 1, active = 0, got = 0, begin, fail;
  const FADE = 520; // when the shot changes, one picture melts into the next in this many ms, however slowly you scroll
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
    const all = (await r.json()).pictures.map(([n, t, shot]) => ({ t, shot, url: DIR +  String(n).padStart(4, '0') + '.webp' }));
    frames = small ? all.filter((f, i) => i % 2 === 0 || i === all.length - 1 || f.shot !== all[i - 1].shot) : all;
    const spans = {};
    frames.forEach((f, i) => { (spans[f.shot] = spans[f.shot] || [i, i])[1] = i; });
    frames.forEach((f, i) => { const [a, b] = spans[f.shot]; f.x = focusAt(f.shot, b > a ? (i - a) / (b - a) : 0); });
    film.last = frames.length - 1;
    const ready = new Promise((ok, no) => { begin = ok; fail = no; });
    pump();
    return ready;
  })();

  film.indexAt = (t) => { let i = 0; while (i < film.last && frames[i].t < t) i++; return i; };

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
