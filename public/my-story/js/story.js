const root = document.querySelector('[data-scroll]');
const contact = root.querySelector('.contact');
const wait = root.querySelector('[data-wait]');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const captions = [...root.querySelectorAll('[data-cap]')];
const rise = [...root.querySelectorAll('[data-rise]')];

function updateCaptions() {
  const t = video.currentTime;
  for (const el of captions) {
    const opacity = Math.max(0, Math.min(1, (t - el.dataset.from) * 4, (el.dataset.to - t) * 4));
    el.style.opacity = opacity;
    el.style.visibility = opacity ? 'visible' : 'hidden';
  }
}

function scrollFilm() {
  if (!Number.isFinite(video.duration)) return;
  const view = root.clientHeight;
  const max = contact.offsetTop - view;
  const cover = Math.max(0, Math.min(1, (root.scrollTop - max) / view));
  for (const el of rise) el.style.transform = calm.matches ? '' : 'translateY(' + (1-cover)*el.dataset.rise*view + 'px)';
  video.style.transform = calm.matches ? '' : 'translateY(' + (-14*cover) + '%) scale(' + (1+.06*cover) + ')';

  // Give the wall extra scroll distance and hold all eight cards for inspection.
  const pos = Math.max(0, Math.min(1, root.scrollTop / max)) * (video.duration + 15);
  const t = pos < 27 ? pos : pos < 39 ? 27 + (pos-27)/3 : pos < 46 ? 31 : pos-15;
  const target = Math.min(t, video.duration - .02);
  if (!video.seeking && Math.abs(video.currentTime-target) > .015) video.currentTime = target;
}
function ready() {
  wait.hidden = true;
  wait.style.display = 'none';
  updateCaptions();
  scrollFilm();
}
video.addEventListener('loadeddata', ready);
video.addEventListener('seeked', () => { updateCaptions(); scrollFilm(); });
root.addEventListener('scroll', scrollFilm, {passive:true});
new ResizeObserver(scrollFilm).observe(root);
if (video.readyState >= 2) ready();

// Some mobile browsers defer loadeddata until the first user gesture.
const start = wait.querySelector('button');
start.onclick = () => {
  if (video.error || video.networkState === video.NETWORK_NO_SOURCE) video.load();
  video.play().then(() => {
    video.pause();
    ready();
  }).catch(() => { start.textContent = 'Retry My Story'; });
};
video.addEventListener('error', () => {
  wait.style.display = 'grid';
  start.textContent = 'Retry My Story';
});
