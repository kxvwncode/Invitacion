const MUSIC_SRC = "Cancion.mp4"; // ← aquí va el archivo MP4 (por ejemplo "musica.mp4")
const EVENT = new Date(2026, 11, 23, 13, 0);
const $ = id => document.getElementById(id);

// mariposas
const bf = $('bf');
for (let i = 0; i < 12; i++) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');

  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', '#bfly');
  s.appendChild(u);

  const z = 16 + Math.random() * 20;
  s.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${14 + Math.random() * 14}s;animation-delay:${Math.random() * 14}s`;
  bf.appendChild(s);
}

// apertura
const aud = $('aud');
const play = $('play');

if (MUSIC_SRC) aud.src = MUSIC_SRC;

function setPlay(on) {
  play.classList.toggle('on', on);
  play.textContent = on ? '❚❚' : '▶';
}

play.onclick = () => {
  if (!MUSIC_SRC) {
    return;
  }

  aud.paused
    ? aud.play().then(() => setPlay(true)).catch(() => {})
    : (aud.pause(), setPlay(false));
};

$('openBtn').onclick = () => {
  $('gate').classList.add('open');
  document.body.classList.remove('lock');
  window.scrollTo(0, 0);

  if (MUSIC_SRC) aud.play().then(() => setPlay(true)).catch(() => {});

  setTimeout(() => $('gate').style.display = 'none', 1300);
};

// reveal
const io = new IntersectionObserver(
  es => es.forEach(e => {
    e.target.classList.toggle('in', e.isIntersecting);
  }),
  { threshold: .12, rootMargin: '0px 0px -8% 0px' }
);

document.querySelectorAll('.rv').forEach((el, i) => {
  el.classList.add(i % 2 === 0 ? 'motion-left' : 'motion-right');
  el.style.setProperty('--reveal-delay', `${Math.min(i % 4, 3) * 70}ms`);
  io.observe(el);
});

// cuenta regresiva
function tick() {
  let t = Math.max(0, EVENT - new Date());
  $('d').textContent = Math.floor(t / 864e5);
  $('h').textContent = String(Math.floor(t / 36e5) % 24).padStart(2, '0');
  $('m').textContent = String(Math.floor(t / 6e4) % 60).padStart(2, '0');
  $('s').textContent = String(Math.floor(t / 1e3) % 60).padStart(2, '0');
}

tick();
setInterval(tick, 1000);

// calendario
(function () {
  const c = $('cal');
  const y = EVENT.getFullYear();
  const m = EVENT.getMonth();

  ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(x =>
    c.insertAdjacentHTML('beforeend', `<div class="h">${x}</div>`)
  );

  const off = (new Date(y, m, 1).getDay() + 6) % 7;
  const n = new Date(y, m + 1, 0).getDate();

  for (let i = 0; i < off; i++) {
    c.insertAdjacentHTML('beforeend', '<div></div>');
  }

  for (let d = 1; d <= n; d++) {
    c.insertAdjacentHTML('beforeend', `<div class="d${d === EVENT.getDate() ? ' hit' : ''}">${d}</div>`);
  }
})();
