// Anteprime dei 7 video: ogni ripresa è [immagine, x, y, zoom iniziale, zoom finale, millisecondi, scritta]. Senza immagine è uno stacco nero.
const EP = [
  { n: 'Chi è?', s: '#3a2208', x: '#ffb065', d: 'Una strada vuota, un lampione, una figura ferma. A ogni taglio è più vicina. Poi una porta si apre per un secondo soltanto.', c: 'la strada, il colore della luce dietro la porta.',
    r: [['post/f6', 49, 45, 1, 1.12, 2000, 'Qualcuno vi sta aspettando'], ['post/f6', 49, 40, 1.8, 1.9, 800], ['img/cappotto', 49, 27, 2.3, 2.5, 800], ['post/f2', 50, 48, 1, 1.18, 1100], ['post/f12', 48, 45, 1, 1.25, 1500], [0, 0, 0, 0, 0, 1500, '']],
    p: ['Strada di notte, lui è fermo in fondo e guarda in camera.', 'Due tagli: è davanti all’obiettivo, gli occhi si accendono.', 'Si gira, la camera lo segue fino a via Volturno.', 'La porta si apre: un secondo di luce e musica. Buio, solo il logo.'] },
  { n: 'Il posto riservato', s: '#2c0c5e', x: '#c39bff', d: 'La sala è piena, un tavolo è libero. Le luci si abbassano un istante: quando tornano, lui è seduto e il calice è già mezzo vuoto.', c: 'la data sul biglietto, il drink, il tavolo.',
    r: [['post/f7', 52, 61, 2.5, 2.8, 1900, 'Questo tavolo è riservato'], [0, 0, 0, 0, 0, 450], ['post/f7', 50, 40, 1, 1.1, 1600], ['post/f11', 52, 60, 1.5, 1.7, 1100], ['post/f7', 52, 61, 1.6, 3.4, 1500], [0, 0, 0, 0, 0, 1600, '31\u00a0dicembre.\nIl tuo tavolo']],
    p: ['Un calice e un biglietto nero su un tavolo libero.', 'Le luci si abbassano per un istante.', 'Il coniglio è seduto, il calice è mezzo vuoto.', 'Fa scivolare il biglietto verso la camera: c’è una data.'] },
  { n: 'Il palco', s: '#5a240c', x: '#ff8455', d: 'Attraversa la città con la custodia di uno strumento. Sale sul palco, la apre: è vuota. Il posto è per qualcun altro.', c: 'chi suona e lo strumento. All’Open Jam sale il pubblico, a un concerto l’artista.',
    r: [['img/bomber', 50, 40, 1, 1.15, 1800, 'Stasera il palco è suo. O tuo'], ['post/f1', 25, 43, 2, 2.3, 900], ['post/f1', 58, 38, 2, 1.9, 800], ['post/f9', 60, 40, 1, 1.15, 1700], ['post/f1', 45, 45, 1.25, 1, 1300], [0, 0, 0, 0, 0, 1600, 'Open Jam\nOre 21:00']],
    p: ['Cammina di notte con la custodia sulle spalle.', 'Sul palco la apre: è vuota.', 'Si volta e indica una persona del pubblico.', 'Parte la musica vera. Lui ascolta, immobile, dalla prima fila.'] },
  { n: 'Due ore dopo', s: '#5c0a14', x: '#ff9d7a', d: 'Una candela, un piatto, nessun movimento. Il tempo corre intorno a lui finché la sala diventa una pista. E allora si alza.', c: 'il menù della sera, la musica, il finale.',
    r: [['post/f5', 50, 50, 1, 1.04, 2000, 'Stesso posto. Un’altra notte'], ['post/f5', 50, 30, 2.7, 2.8, 700], ['post/f5', 22, 62, 3, 3.1, 220], ['post/f11', 52, 58, 2, 2.1, 220], ['post/f8', 20, 40, 2.4, 2.5, 220], ['post/f3', 85, 70, 2.4, 2.5, 220], ['post/f8', 50, 35, 1, 1.2, 1700], [0, 0, 0, 0, 0, 1500, 'Il seguito è dal vivo']],
    p: ['Inquadratura fissa: lui a tavola, la candela accesa.', 'Piatti, brindisi e luci accelerano. Lui resta fermo.', 'Sul colpo della musica la sala è una pista.', 'Si alza. Il video si ferma lì.'] },
  { n: 'Il piatto coperto', s: '#4a0710', x: '#ffb065', d: 'Una cloche in fondo a una lunga tavola. La cucina passa in dettagli strettissimi, sempre più veloci. Si alza, e lo schermo è nero.', c: 'il piatto speciale o il menù dell’evento.',
    r: [['post/f5', 50, 72, 2, 2.3, 1900, 'Non è sul menù'], ['post/f7', 36, 68, 2.8, 3, 600], ['post/f5', 78, 62, 3, 3.2, 450], ['post/f11', 50, 85, 2.6, 2.8, 350], ['post/f5', 50, 30, 3, 3.1, 300], ['post/f5', 50, 72, 2.2, 4.2, 1300], [0, 0, 0, 0, 0, 1500, 'Si scopre a tavola']],
    p: ['Guanti neri appoggiano la cloche.', 'Dettagli veri: la lama, il fuoco, il vapore, il sale.', 'I tagli accelerano a tempo di musica.', 'La cloche si alza. Nero, prima di vedere il piatto.'] },
  { n: 'La porta', s: '#43204f', x: '#ff9fd2', d: 'Fuori è silenzio. Da una porta socchiusa filtra una luce colorata: la gente passa e non si ferma. Una persona sì.', c: 'cosa c’è sul biglietto: un buono, un tavolo, l’anteprima di una serata.',
    r: [['post/f12', 50, 50, 1, 1.06, 2000, 'Non tutti la notano'], ['post/f6', 82, 58, 2.2, 2.3, 700], ['post/f6', 18, 56, 2.2, 2.3, 700], ['post/f12', 48, 34, 2.4, 2.7, 1300], ['post/f7', 52, 61, 2, 2.6, 1200], [0, 0, 0, 0, 0, 1500, 'Cercalo sul sito']],
    p: ['Una porta nera, una luce che filtra.', 'Le persone passano. Una si ferma.', 'Lui le apre senza una parola e lascia un biglietto nero.', 'Sul biglietto: cercalo sul sito. Lì c’è un buono nascosto.'] },
];
const NOTTI = [
  ['Open Jam', '#5a240c', '#ff8455', 'f1', 'Open Jam\nMartedì, 21:00'], ['DJ set', '#0f2580', '#ff4fb4', 'f3', 'Apericena e DJ set\nMercoledì\u00a023, 19:30'],
  ['Christmas Dinner', '#6a0b15', '#ffb065', 'f5', 'Christmas Dinner Show\n24\u00a0dicembre, 20:00'], ['Jazz & Blues', '#0a4c4e', '#b9f04a', 'f9', 'Jazz & Blues\nSabato\u00a026, 20:30'], ['Midnight Desire', '#4d3a12', '#f5c652', 'f10', 'Midnight Desire\n31\u00a0dicembre, 21:30'],
];
const notte = ([, , , f, t]) => [['post/f2', 50, 48, 1.1, 1.2, 1500, 'Stasera è di questo colore'], [`post/${f}`, 50, 35, 2.2, 2.3, 420], [`post/${f}`, 50, 75, 2.2, 2.3, 420], [`post/${f}`, 50, 45, 1.25, 1, 2000], [0, 0, 0, 0, 0, 1900, t]];
EP.push({ n: 'Il colore della sera', s: NOTTI[1][1], x: NOTTI[1][2], d: 'Buio, due occhi rossi, uno schiocco di dita: la sala prende il colore della serata. È il modello che torna ogni settimana. Scegli un evento e guarda il video cambiare.', c: 'colore, abito, artista, orario, scritte e finale.', r: notte(NOTTI[1]), scelta: 1,
  p: ['Buio. Si accendono solo gli occhi.', 'Schiocca le dita: la sala cambia colore.', 'Tre tagli a tempo: palco, bicchiere, mani in alto.', 'Alza la locandina davanti alla maschera: riempie lo schermo.'] });

const fermi = matchMedia('(prefers-reduced-motion:reduce)').matches, stretto = (v, a, b) => Math.min(b, Math.max(a, v));
// Porta il punto x,y della foto (4:5) al centro dello schermo 9:16, senza uscire dai bordi.
const posa = (x, y, z) => { const u = (x - 14.85) / .703; return `translate(${stretto(50 - u * z, 100 - 100 * z, 0)}%,${stretto(50 - y * z, 100 - 100 * z, 0)}%) scale(${z})`; };
function schermo(b, riprese) {
  let i = -1, timer, moto, inizio, resta, vivo = false, stop = fermi; const r = riprese;
  b.innerHTML = `<div class="tacche">${r.map(() => '<i></i>').join('')}</div>` + r.map((x) => (x[0] ? `<img src="${x[0]}.webp" alt="" loading="lazy">` : '<img alt="" hidden>')).join('') + '<img class="sg" src="img/logo.png" alt=""><strong></strong>';
  const im = [...b.querySelectorAll(':scope > img:not(.sg)')], tk = [...b.querySelectorAll('.tacche i')], st = b.querySelector('strong');
  const mostra = (k) => {
    i = k % r.length; const [f, x, y, z0, z1, ms, t] = r[i];
    im.forEach((e, j) => e.classList.toggle('ora', j === i && !!f)); tk.forEach((e, j) => { e.className = j < i ? 'fatta' : j === i ? 'va' : ''; }); tk[i].style.setProperty('--d', ms + 'ms');
    b.classList.toggle('buio', !f && t !== undefined); st.textContent = t || (i === 1 && f && r[0][6] && ms < 900 ? r[0][6] : '');
    moto = f ? im[i].animate([{ transform: posa(x, y, z0) }, { transform: posa(x, y, z1) }], { duration: ms, fill: 'forwards', easing: 'cubic-bezier(.3,0,.4,1)' }) : null;
    resta = ms; parti();
  };
  const parti = () => { clearTimeout(timer); b.classList.toggle('fermo', stop); b.style.setProperty('--st', stop || !vivo ? 'paused' : 'running'); if (stop || !vivo) { moto?.pause(); return; } moto?.play(); inizio = performance.now(); timer = setTimeout(() => mostra(i + 1), resta); };
  const blocca = () => { if (inizio && !stop && vivo) resta = Math.max(60, resta - (performance.now() - inizio)); };
  b.onclick = () => { blocca(); stop = !stop; b.setAttribute('aria-label', stop ? 'Riprendi anteprima' : 'Ferma anteprima'); parti(); };
  mostra(0);
  return { vedi: (v) => { if (v === vivo) return; blocca(); vivo = v; parti(); }, via: () => clearTimeout(timer), vivo: () => vivo };
}
const casa = document.getElementById('episodi'), apparati = new Map();
casa.innerHTML = EP.map((e) => `<article class="ep" style="--s:${e.s};--x:${e.x}"><button class="schermo" aria-label="Ferma anteprima"></button><div class="dice"><h3>${e.n}</h3><p class="dico">${e.d}</p>${e.scelta ? `<div class="scegli" role="group" aria-label="Scegli un evento">${NOTTI.map((n, i) => `<button data-i="${i}" aria-pressed="${i === 1}">${n[0]}</button>`).join('')}</div>` : ''}<p class="dico cambia"><b>Cambia con l’evento:</b> ${e.c}</p><details><summary>Le scene</summary><ol>${e.p.map((x) => `<li>${x}</li>`).join('')}</ol></details></div></article>`).join('');
const guarda = new IntersectionObserver((l) => l.forEach((x) => apparati.get(x.target)?.vedi(x.isIntersecting)), { threshold: .45 });
[...casa.children].forEach((a, i) => { const b = a.querySelector('.schermo'); apparati.set(b, schermo(b, EP[i].r)); guarda.observe(b); });
for (const b of casa.querySelectorAll('.scegli button')) b.onclick = () => {
  const n = NOTTI[+b.dataset.i], a = b.closest('.ep'), v = a.querySelector('.schermo'), prima = apparati.get(v), era = prima.vivo(); prima.via();
  a.style.setProperty('--s', n[1]); a.style.setProperty('--x', n[2]); for (const x of b.parentElement.children) x.setAttribute('aria-pressed', x === b);
  const s = schermo(v, notte(n)); apparati.set(v, s); s.vedi(era);
};
const COP = ['f6', 'f7', 'f1', 'f8', 'f5', 'f12', 'f3', 'f10'];
document.getElementById('nastro').innerHTML = COP.map((f, i) => `<li class="${i % 2 ? 'ven' : 'mar'}"><img src="post/${f}.webp" alt="" loading="lazy"><div>${i % 2 ? 'Venerdì' : 'Martedì'}<b>${EP[i]?.n || 'La serata nuova'}</b></div></li>`).join('');
