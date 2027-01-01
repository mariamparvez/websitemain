const video = document.querySelector('.stage video');
const cards = document.querySelector('#cards');
const projects = document.querySelector('#projects');
const popup = document.querySelector('.stage dialog');
const viewer = popup.querySelector('iframe');

// Seconds and positions measured against the 16:9 certificate wall in MAIN 1.
const certificates = [
  [27.9, 'future-learn', 'Digital Skills: User Experience'],
  [28.267, 'complete-web-dev', 'The Complete Web Developer'],
  [28.633, 'code-asylums', 'CodeAsylums Coding Bootcamp'],
  [29.033, 'video-production', 'Video Production Bootcamp'],
  [29.867, 'adobe-premiere-pro', 'Adobe Premiere Pro'],
  [30.233, 'coaching-and-developing-employees', 'Coaching and Developing Employees'],
  [30.567, 'project-management-assessment', 'Project Management Assessment'],
  [30.8, 'essential-new-skills-for-project-management', 'Essential New Skills in Project Management']
];
const buttons = certificates.map(([, name, title], i) => {
  const button = document.createElement('button');
  button.title = title;
  button.setAttribute('aria-label', title);
  button.setAttribute('aria-haspopup', 'dialog');
  button.style.left = (39.9 + 14.75 * (i % 4)) + '%';
  button.style.top = i < 4 ? '12%' : '63%';
  button.onclick = () => {
    popup.setAttribute('aria-label', title);
    popup.querySelector('a').textContent = 'Open PDF ↗';
    viewer.title = title;
    viewer.src = popup.querySelector('a').href = 'certificates/' + name + '-1.pdf';
    popup.showModal();
  };
  cards.append(button);
  return button;
});
popup.onclose = () => viewer.removeAttribute('src');
popup.onclick = e => { if (e.target === popup) popup.close(); };

function syncScene() {
  const t = video.currentTime;
  video.classList.toggle('wall', t >= 26.9 && t < 32.55);
  video.classList.toggle('timeline', t >= 35 && t < 42.95);
  cards.hidden = t < 27.9 || t >= 32.55;
  buttons.forEach((button, i) => button.hidden = t < certificates[i][0]);
  // Track the slow push-in between the two cuts (30 fps, 1280 × 720).
  const frame = Math.floor(t * 30 + 0.001);
  projects.hidden = frame < 1904 || frame >= 2104;
  if (!projects.hidden) {
    const progress = (frame - 1904) / 199;
    projects.style.setProperty('--top', (62 - 6 * progress) / 720 * 100 + '%');
    projects.style.setProperty('--width', (610 + 12 * progress) / 1280 * 100 + '%');
    projects.style.setProperty('--height', (385 + 8 * progress) / 720 * 100 + '%');
  }
  video.classList.toggle('suit', !projects.hidden);
}
video.addEventListener('seeked', syncScene);

const dock = document.querySelector('#saved');
const [courses, portfolio] = dock.querySelectorAll('button');
const collection = document.querySelector('#collection');
const projectLinks = [...projects.querySelectorAll('a')];

for (const link of projectLinks) {
  // These sites deny framing. Preserve their native target=_blank links.
  if (link.hasAttribute('data-external')) continue;
  link.onclick = event => {
    event.preventDefault();
    popup.setAttribute('aria-label', link.textContent);
    const external = popup.querySelector('a');
    external.textContent = 'Open ' + link.textContent + ' ↗';
    external.href = viewer.src = link.href;
    viewer.title = link.textContent;
    popup.showModal();
  };
}

function showCollection(trigger, items) {
  collection.querySelector('strong').textContent = trigger.textContent;
  collection.querySelector('div').replaceChildren(...items.map(item => {
    const row = document.createElement('button');
    row.textContent = item.title || item.textContent;
    row.onclick = () => item.click();
    return row;
  }));
  collection.showModal();
}
courses.onclick = () => showCollection(courses, buttons);
portfolio.onclick = () => showCollection(portfolio, projectLinks);

function collect(button, source) {
  if (!button.hidden) return;
  dock.hidden = button.hidden = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const from = source.getBoundingClientRect();
  const to = button.getBoundingClientRect();
  const x = to.left + to.width / 2, y = to.top + to.height / 2;
  const dx = from.width ? from.left + from.width/2 - x : -innerWidth/3;
  const dy = from.height ? from.top + from.height/2 - y : -innerHeight/2;
  for (let i = 0; i < 32; i++) {
    const star = document.createElement('span');
    star.className = 'spark';
    star.setAttribute('aria-hidden', 'true');
    star.textContent = '✦';
    star.style.cssText = 'left:'+x+'px;top:'+y+'px;font-size:'+(6+Math.random()*15)+'px';
    document.body.append(star);
    const jitter = () => Math.random()*46-23;
    const trail = Array.from({length: 12}, (_, j) => {
      const t = j/11;
      const a = dx*(1-t) - 86*Math.sin(Math.PI*t) + jitter();
      const b = dy*(1-t) + jitter();
      return {transform:'translate('+a+'px,'+b+'px) rotate('+t*180+'deg)', opacity:Math.sin(Math.PI*t)};
    });
    star.animate(trail, {duration:780,delay:i*11,fill:'both'}).onfinish = () => star.remove();
  }
  button.animate([{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'scale(1.08)',color:'#ffd18a'},{opacity:1,transform:'scale(1)'}],
    {delay:600,duration:450,fill:'backwards'});
}
video.addEventListener('seeked', () => {
  if (video.currentTime >= 30.8) collect(courses, buttons[7]);
  if (video.currentTime >= 63.7) collect(portfolio, projects.querySelector('.monitor'));
});
