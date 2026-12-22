// Lo scorrimento muove le scene: ogni [data-s] riceve --p da 0 a 1, le parole --w quando entrano.
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fra = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const scene = [...document.querySelectorAll('[data-s]')], parole = [...document.querySelectorAll('.parole li')];
for (const p of document.querySelectorAll('.frase p')) p.innerHTML = p.textContent.split(' ').map((x) => `<span>${x}</span>`).join(' ');
const luci = [...document.querySelectorAll('.frase span')];
let attesa = 0;
function muovi() {
  attesa = 0; const H = innerHeight;
  for (const s of scene) {
    const r = s.getBoundingClientRect(); if (r.bottom < -H || r.top > H * 2) continue;
    const p = fra(-r.top, 0, r.height - H); s.style.setProperty('--p', p.toFixed(4));
    if (s.classList.contains('nasce')) { s.style.setProperty('--a', fra(p, .12, .55)); s.style.setProperty('--b', fra(p, .34, .58)); s.style.setProperty('--c', fra(p, .62, .78)); }
    if (s.classList.contains('notti')) [...s.querySelectorAll('.notte')].forEach((n, i, l) => n.style.setProperty('--e', i ? fra(p, (i - .75) / (l.length - .6), i / (l.length - .6)) : 1));
  }
  for (const l of parole) { const r = l.getBoundingClientRect(); l.style.setProperty('--w', calmo ? 1 : fra(H - r.top, H * .08, H * .62)); }
  for (const l of luci) l.classList.toggle('on', calmo || l.getBoundingClientRect().top < H * .66);
}
const chiama = () => { attesa ||= requestAnimationFrame(muovi); };
addEventListener('scroll', chiama, { passive: true }); addEventListener('resize', chiama); muovi();
const vede = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vista'); vede.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
for (const e of document.querySelectorAll('.sale')) vede.observe(e);
for (const b of document.querySelectorAll('.abiti button')) b.onclick = () => { for (const x of b.parentElement.children) x.setAttribute('aria-pressed', x === b); };
