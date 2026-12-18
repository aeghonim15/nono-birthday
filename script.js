/* ======= edit here ======= */
const CONFIG = {
  title: "Happy Birthday, Nardine",
  bday: "Another year older, somehow even more irresistible",
  intro: "(Yes, I noticed. Hard not to.) 😏",
  wishes: [
    "May this year treat you like the queen you are: roses and everything you’ve been craving 🌹",
    "May your smile keep causing trouble. It’s my favorite kind 😉",
    "Every dream you chase catches up with you, and every door you knock on opens ✨",
    "Save me a slice of cake… 😏🔥"
  ],
  fromLine: "From Badabedo, to the most beautiful girl",
  finalLine: "Happy birthday, gorgeous 💋",
  candles: 4
};
/* ========================== */

const $ = id => document.getElementById(id);
const R = (a, b) => a + Math.random() * (b - a);
const show = id => { document.querySelectorAll('section').forEach(s => s.classList.remove('on')); $(id).classList.add('on'); scrollTo(0, 0); };

$('title').textContent = CONFIG.title;
$('intro').textContent = CONFIG.intro;
$('bday').textContent = CONFIG.bday;
$('fromLine').textContent = CONFIG.fromLine;
$('finalLine').textContent = CONFIG.finalLine;
/* one wish at a time: every tap on "Want more?" brings the next one */
let wi = 0;
function showWish(first) {
  const d = document.createElement('div');
  d.className = 'wish'; d.style.setProperty('--i', first ? 0 : -1.5); d.textContent = CONFIG.wishes[wi];
  $('wishes').innerHTML = ''; $('wishes').appendChild(d);
}
showWish(true);

/* stickers: [content, left, top, size, rotation, delay] */
function stickers(id, list) {
  list.forEach(([c, l, t, s, r, d]) => {
    const e = document.createElement('div');
    e.className = 'stk' + (/[A-Za-z]/.test(c) ? ' pill' : '');
    e.textContent = c; e.setAttribute('aria-hidden', 'true');
    e.style.cssText = `left:${l};top:${t};--s:${s}px;--r:${r}deg;--d:${d}s`;
    $(id).appendChild(e);
  });
}
stickers('gate', [
  ['🌹', '5%', '4%', 70, -12, .1], ['Hey you 😏', '33%', '3%', 30, 5, .25], ['💋', '78%', '5%', 62, 14, .4],
  ['🍷', '2%', '36%', 54, 10, .55], ['🔥', '82%', '38%', 54, -10, .7],
  ['🥂', '5%', '80%', 70, 12, .85], ['Just for you', '33%', '86%', 30, -6, 1], ['🖤', '78%', '80%', 64, -14, 1.15]
]);
stickers('msg', [['🌹', '3%', '16px', 56, -12, .2], ['💋', '80%', '20px', 56, 12, .4], ['🍷', '2%', '360px', 48, 10, 1.2], ['🔥', '84%', '520px', 48, -10, 1.4]]);

/* floating hearts in the background */
const HE = ['🌹', '💋', '❤️', '🖤', '✨', '🔥'];
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setInterval(() => {
  const s = document.createElement('span');
  s.className = 'fh'; s.textContent = HE[Math.floor(R(0, HE.length))];
  s.style.cssText = `left:${R(0, 100)}%;font-size:${R(14, 36)}px;animation-duration:${R(6, 12)}s;--dx:${R(-50, 50)}px`;
  $('hearts').appendChild(s); s.addEventListener('animationend', () => s.remove());
}, 450);

/* particles on canvas */
const cv = $('conf'), cx = cv.getContext('2d'), dpr = devicePixelRatio || 1;
let P = [], run = false, W = 0, H = 0;
const fit = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
addEventListener('resize', fit); fit();
const kick = () => { if (!run) { run = true; requestAnimationFrame(tick); } };
const pal = ['#e11d48', '#f5c26b', '#ffffff', '#ff6b8b', '#b8860b'];

function conf(x, y, n, vx, vy) {
  for (let i = 0; i < n; i++) P.push({ k: 0, x, y, vx: R(...vx), vy: R(...vy), s: R(6, 13), r: R(0, 6), vr: R(-.4, .4), c: pal[i % 5] });
  kick();
}
function em(o) {
  for (let i = 0; i < o.n; i++) {
    const add = () => { P.push({ k: 1, e: o.e[i % o.e.length], x: R(...o.x), y: R(...o.y), vx: R(...o.vx), vy: R(...o.vy), g: o.g || 0, s: R(...o.s), sw: o.sw || 0, t: R(0, 99) }); kick(); };
    o.over ? setTimeout(add, R(0, o.over)) : add();
  }
}
function tick() {
  cx.clearRect(0, 0, W, H);
  cx.textAlign = 'center'; cx.textBaseline = 'middle';
  P = P.filter(p => p.y < H + 90 && p.y > -140 && p.x > -120 && p.x < W + 120 && (p.k !== 2 || p.l > 0));
  P.forEach(p => {
    if (p.k === 2) {
      p.vy += .05; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.l--;
      cx.globalAlpha = Math.max(p.l / p.m, 0); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.6, 0, 6.283); cx.fill(); cx.globalAlpha = 1;
    } else if (p.k === 3) {
      p.t++; p.x += p.vx + Math.sin(p.t / 14) * 1.2; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.strokeStyle = p.c; cx.lineWidth = p.w; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(-p.len / 2, 0); cx.quadraticCurveTo(0, Math.sin(p.t / 9) * 16, p.len / 2, 0); cx.stroke(); cx.restore();
    } else if (p.k) {
      p.vy += p.g; p.x += p.vx + Math.sin(p.t++ / 18) * p.sw; p.y += p.vy;
      cx.font = p.s + 'px sans-serif'; cx.fillText(p.e, p.x, p.y);
    } else {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore();
    }
  });
  if (P.length) requestAnimationFrame(tick); else run = false;
}

function finale() {
  conf(0, H * .85, 90, [5, 17], [-24, -12]);
  conf(W, H * .85, 90, [-17, -5], [-24, -12]);
  conf(W / 2, H * .4, 80, [-9, 9], [-16, -4]);
  em({ e: ['🌹', '💋', '✨', '❤️'], n: 36, x: [W / 2 - 20, W / 2 + 20], y: [H * .4, H * .4], vx: [-10, 10], vy: [-15, -3], g: .3, s: [22, 40] });
  em({ e: ['🍾', '🥂', '🎈'], n: 14, x: [0, W], y: [H + 50, H + 50], vx: [-.5, .5], vy: [-4.5, -2.5], s: [40, 64], sw: .8, over: 2500 });
  em({ e: ['🌹', '🌹', '❤️', '💋', '🖤'], n: 50, x: [0, W], y: [-40, -40], vx: [-1, 1], vy: [1, 3], g: .02, s: [18, 34], sw: 1, over: 5000 });
}

/* gate -> cake */
$('open').onclick = () => {
  $('gate').classList.add('opening');
  em({ e: ['🌹', '💋', '🔥', '❤️', '✨'], n: 44, x: [W / 2 - 20, W / 2 + 20], y: [H * .4, H * .4], vx: [-10, 10], vy: [-15, -3], g: .3, s: [20, 38] });
  setTimeout(() => show('cake'), 900);
};

/* candles */
const NS = 'http://www.w3.org/2000/svg', cols = ['#ff4f8b', '#ffe45c', '#5ce1c6', '#fff7fb'];
let remaining = CONFIG.candles;
const label = () => $('left').textContent = remaining ? 'Tap each candle to blow it out, nice and slow 💨 (' + remaining + ' left)' : '';
for (let i = 0; i < CONFIG.candles; i++) {
  const x = 160 + (i - (CONFIG.candles - 1) / 2) * 42;
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'candle'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Candle ' + (i + 1));
  g.innerHTML =
    `<rect x="${x - 20}" y="40" width="40" height="92" fill="transparent"/>` +
    `<rect x="${x - 5}" y="82" width="10" height="48" rx="3" fill="${cols[i % 4]}"/>` +
    `<path class="flame" d="M${x} 52c9 12 10 20 0 26-10-6-9-14 0-26z" fill="#ffb02e"/>` +
    `<path class="flame" d="M${x} 62c4 6 5 10 0 13-5-3-4-7 0-13z" fill="#fff3a0"/>` +
    `<path class="smoke" d="M${x} 70q-6-8 0-14t0-12" stroke="#cfc3e0" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const out = () => {
    if (g.classList.contains('out')) return;
    g.classList.add('out'); remaining--; label();
    const b = g.getBoundingClientRect(), px = b.left + b.width / 2, py = b.top + b.height * .25;
    em({ e: ['✨', '🔥', '💫'], n: 10, x: [px, px], y: [py, py], vx: [-4, 4], vy: [-7, -1], g: .18, s: [14, 26] });
    if (!remaining) setTimeout(() => { show('msg'); finale(); }, 900);
  };
  g.addEventListener('click', out);
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); out(); } });
  $('candles').appendChild(g);
}
label();

/* the greedy page: red ribbons fall */
const reds = ['#e11d48', '#b5123a', '#ff2d55', '#8f0f2e'];
function ribbons() {
  for (let i = 0; i < 110; i++) setTimeout(() => {
    P.push({ k: 3, x: R(0, W), y: -60, vx: R(-.6, .6), vy: R(1.6, 3.6), len: R(40, 80), w: R(4, 7), r: R(0, 6.28), vr: R(-.05, .05), t: R(0, 99), c: reds[i % 4] });
    kick();
  }, R(0, 7000));
}
$('again').onclick = () => {
  if (wi < CONFIG.wishes.length - 1) {
    wi++; showWish(false);
    if (wi === CONFIG.wishes.length - 1) $('sign').classList.add('show');
    const b = $('again').getBoundingClientRect(), bx = b.left + b.width / 2;
    em({ e: ['🌹', '💋', '✨', '🔥'], n: 14, x: [bx - 10, bx + 10], y: [b.top, b.top], vx: [-6, 6], vy: [-11, -4], g: .25, s: [18, 30] });
  } else { show('kiss'); ribbons(); }
};
