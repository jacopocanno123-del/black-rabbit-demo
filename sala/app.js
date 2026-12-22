import { ZONE, TAVOLI } from './dati.js';
import { A, ascolta, pubbliche, occupati, prenota, vestiColori, vesti, collegamento } from './archivio.js';
import { creaLettore, SUONI } from './musica.js';
import { pronta, mostra } from './locandina.js';
import { aspetta, corri, buono, mio, spendi } from './coniglio.js';
const $ = (i) => document.getElementById(i);
const el = (tag, cls, testo) => { const e = document.createElement(tag); if (cls) e.className = cls; if (testo) e.textContent = testo; return e; };
let NOTTI = pubbliche();
const st = Object.assign({ passo: 'entra', notte: NOTTI[0]?.id, persone: 2, turno: 0, tavolo: null, fatto: false, piatti: {}, nome: '', tel: '' }, window.claude?.hot?.data?.sito);
let staff = null; // modulo del gestionale, caricato solo quando serve
window.claude?.hot?.snapshot(() => ({ sito: { ...st, nome: $('nome').value, tel: $('tel').value }, staff: staff?.ricorda() }));
await pronta;

let sala = null;
try { sala = (await import('./sala.js')).creaSala($('sala')); } catch (e) { console.warn('3D non disponibile, uso la pianta', e); document.body.classList.add('piatta'); }

const VUOTA = vesti({ id: '', titolo: 'Le prossime serate arrivano presto', data: '', info: '', tipo: '', brani: [] });
const notte = () => NOTTI.find((n) => n.id === st.notte) || NOTTI[0] || VUOTA, tav = () => TAVOLI.find((t) => t.id === st.tavolo);
const ora = () => (notte().turni[st.turno] || notte().turni[0])[0], presi = () => occupati(notte().id, ora());
const libero = (t, p = presi()) => !notte().piena && !t.fuori && !p.has(t.id) && st.persone >= t.min && st.persone <= t.max;
const persone = (n) => n === 1 ? '1 persona' : n + ' persone';

function elenco() {
  $('notti').replaceChildren(...NOTTI.map((n) => { const b = el('button'), s = el('span', '', n.titolo); b.dataset.id = n.id; s.append(el('br'), n.piena ? 'Al completo' : `${n.sett.slice(0, 3)} ${n.mese.slice(0, 3)}`); b.append(el('b', '', String(n.g)), s); b.style.setProperty('--c', n.accento); b.setAttribute('aria-label', `${n.sett} ${n.g} ${n.mese}, ${n.titolo}`); b.onclick = () => scegli(n.id); return b; }));
}
elenco();
for (const t of TAVOLI) { const b = document.createElement('button'); b.textContent = t.id; b.onclick = () => { st.tavolo = t.id; vai('vista'); }; $('mappa').append(b); t.b = b; }

// Musica della serata.
// Le chiavi 'suono:...' sono gli ascolti di prova del gestionale.
const musica = creaLettore(suonando, (k) => k?.startsWith('suono:') ? [SUONI[k.slice(6)]] : NOTTI.find((n) => n.id === k)?.suoni || []);
const ONDE = '<span class="onde" aria-hidden="true"><b></b><b></b><b></b></span>';
const apri2 = (l, testo) => { const a = el('a', '', testo); a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; return a; };
function suonando() {
  { const b = $('m-suono'), va = !!musica?.notte && !musica.fermo; b.hidden = !NOTTI.find((n) => n.id === st.notte)?.suoni.length; b.className = 'tondo ' + (va ? 'pausa' : 'play'); b.setAttribute('aria-label', va ? 'Ferma la musica' : 'Ascolta la serata'); }
  dispatchEvent(new Event('suono')); const on = !!musica.notte && musica.notte === st.notte; $('stop').hidden = !musica.notte; $('lettore').hidden = !on; $('s-info').hidden = on;
  document.body.classList.toggle('ascolto', on); $('stop').classList.toggle('fermo', musica.fermo);
  if (!on) return;
  const k = notte().suoni, a = collegamento(notte().artista); $('s-artista').replaceChildren(...(a ? [' ', apri2(a, a.nome === 'il link' ? 'Vai alla pagina dell’artista' : `Ascolta l’artista su ${a.nome}`)] : []));
  // Una riga per brano: il tondo a sinistra dice sempre cosa succede se la tocchi.
  const fuoco = $('brani').contains(document.activeElement);
  $('brani').replaceChildren(...k.map((x, i) => {
    const li = document.createElement('li'), b = document.createElement('button'), qui = i === musica.brano, va = qui && !musica.fermo;
    const nome = el('span', 'nome'), stato = el('span', 'stato'), tondo = el('em', 'tondo ' + (va ? 'pausa' : 'play')); tondo.setAttribute('aria-hidden', 'true'); nome.append(el('b', '', x.n), el('small', '', x.d));
    if (va) stato.innerHTML = ONDE + '<span class="dico">In ascolto</span>'; else stato.textContent = qui ? 'In pausa' : 'Ascolta'; b.append(tondo, nome, stato, el('i'));
    b.setAttribute('aria-label', `${va ? 'Metti in pausa' : qui ? 'Riprendi' : 'Ascolta'} ${x.n}. ${x.d}`);
    if (qui) b.setAttribute('aria-current', 'true');
    b.onclick = () => qui ? musica.pausa() : musica.suona(st.notte, i); li.append(b); if (x.link) li.append(apri2(x.link, x.link.nome === 'il link' ? 'Apri il brano intero' : 'Brano intero su ' + x.link.nome)); return li;
  }));
  if (fuoco) $('brani').querySelector('[aria-current]').focus({ preventScroll: true });
}
const batti = () => { if (musica.notte) { const f = $('brani').querySelector('[aria-current] i'); if (f) f.style.transform = `scaleX(${musica.avanza()})`; } return musica.colpo(); };
$('ascolta').onclick = () => { musica.suona(st.notte); $('brani').querySelector('[aria-current]').focus({ preventScroll: true }); };
$('chiudi-musica').onclick = () => { musica.ferma(); $('ascolta').focus({ preventScroll: true }); };
$('stop').onclick = () => { musica.ferma(); document.querySelector('header [data-menu]').focus(); };

// Menù: si apre sulla serata scelta. Si toccano i piatti che si vogliono provare e finiscono sul biglietto.
// Le carte del locale, più i menù speciali legati a una serata.
const speciale = (n) => n.speciale?.gruppi?.length ? { id: 's:' + n.id, festa: n.id, ...n.speciale } : null;
const cifra = (p) => +String(p).replace(',', '.') || 0, euro = (p) => !p ? '' : p.includes('/') ? p.replace('/', ' €/') : p + ' €';
const segna = (b, voce) => { const c = voce.carta + '|' + voce.nome; const su = () => { const on = c in st.piatti; b.setAttribute('aria-pressed', on); const t = b.querySelector('.dillo'); if (t) t.textContent = on ? 'Scelto' : 'Scegli questo menù'; };
  b.onclick = () => { if (c in st.piatti) delete st.piatti[c]; else { if (voce.fisso) for (const k in st.piatti) if (st.piatti[k].fisso) delete st.piatti[k]; st.piatti[c] = voce; } $('m-carta').querySelectorAll('[data-segna]').forEach((x) => x.su()); conto(); }; b.dataset.segna = ''; b.su = su; su(); };
function conto() {
  const l = Object.values(st.piatti), kg = l.some((v) => v.p.includes('/')), tot = l.reduce((t, v) => t + (v.p.includes('/') ? 0 : cifra(v.p)), 0);
  $('m-conto').replaceChildren(...(l.length ? [el('b', '', l.length === 1 ? '1 scelta' : l.length + ' scelte'), ' ', document.createTextNode([tot > 0 && String(+tot.toFixed(2)).replace('.', ',') + ' €', kg && 'carne al peso'].filter(Boolean).join(' più '))] : [document.createTextNode(speciale(notte()) ? 'Scegli il menù che preferisci.' : 'Tocca i piatti che vuoi provare.')]));
  $('m-tavolo').textContent = st.tavolo ? 'Vai al biglietto' : 'Scegli il tavolo';
  $('b-piatti').hidden = !l.length; $('b-piatti').replaceChildren(el('b', '', 'Vorresti provare'), ' ', document.createTextNode(l.map((v) => v.nome).join(', ')));
}
function voci() {
  // Il cenone compare per primo nella sua serata e sparisce nelle altre.
  const dentro = st.passo !== 'entra', suo = speciale(notte()), ok = notte().carte, mie = dentro ? [...(suo ? [suo] : []), ...A.menu.filter((m) => !ok || ok.includes(m.id))] : [...A.menu, ...NOTTI.map(speciale).filter(Boolean)];
  if (!mie.length) mie.push(...A.menu); $('menu').carte = mie;
  $('m-voci').replaceChildren(...mie.map((m) => { const b = el('button', '', m.nome); b.dataset.id = m.id; b.onclick = () => apri(m.id); return b; }));
  const n = notte(); $('m-titolo').textContent = dentro ? 'Menù della serata' : 'Menù'; $('m-serata').textContent = dentro ? `${n.titolo}, ${n.sett.toLowerCase()} ${n.g} ${n.mese}` : ''; return mie[0].id;
}
function apri(id) {
  const m = $('menu').carte.find((x) => x.id === id), festa = m.festa;
  for (const b of $('m-voci').children) b.setAttribute('aria-pressed', b.dataset.id === id);
  $('m-voci').querySelector('[aria-pressed=true]').scrollIntoView({ inline: 'center', block: 'nearest' });
  const c = $('m-carta'); c.scrollTop = 0; c.replaceChildren(); if (m.nota) c.append(el('p', 'm-nota', m.nota));
  const corpo = el('div', festa ? 'm-feste' : 'm-gruppi'); c.append(corpo);
  $('m-salti').replaceChildren(); $('m-salti').hidden = festa || m.gruppi.length < 3;
  for (const [nome, tutti, prezzo] of m.gruppi) {
    const piatti = tutti.filter((x) => x[0]?.trim() && !(x[3] && !festa)); if (!piatti.length) continue;
    const g = el('section'); corpo.append(g);
    if (nome) { const h = el('h3', '', nome); g.append(h); const s = el('button', '', nome); s.onclick = () => c.scrollTo({ top: g.offsetTop - corpo.offsetTop + (m.nota ? corpo.offsetTop - c.offsetTop : 0), behavior: calmo ? 'auto' : 'smooth' }); $('m-salti').append(s); }
    if (festa) {
      g.append(el('p', 'm-prezzo', prezzo + ' €')); const ol = el('ol');
      for (const [n, , d] of piatti) { const li = el('li'); li.append(el('strong', '', n)); if (d) li.append(el('p', '', d)); ol.append(li); }
      const b = el('button', 'm-scegli'); b.append(el('span', 'dillo')); segna(b, { carta: id, nome: `${nome}, ${m.nome}`, p: prezzo, fisso: true }); g.append(ol, b); continue;
    }
    const ul = el('ul');
    for (const [n, p, d] of piatti) { const li = el('li'), b = el('button', 'piatto'), t = el('span', 'p-testo'); t.append(el('strong', '', n)); if (d) t.append(el('small', '', d)); const v = el('span', 'p-segno'); v.setAttribute('aria-hidden', 'true'); b.append(t, el('span', 'p-prezzo', euro(p)), v); segna(b, { carta: id, nome: n, p }); li.append(b); ul.append(li); }
    g.append(ul);
  }
  c.append(el('p', 'nota', 'Allergie o intolleranze? Dillo allo staff quando prenoti: ' + A.locale.telefono + '.')); conto(); evidenzia();
}
const evidenzia = () => { const c = $('m-carta'), g = [...c.querySelectorAll('.m-gruppi section')], cima = c.getBoundingClientRect().top + 90, fine = c.scrollTop + c.clientHeight >= c.scrollHeight - 4;
  let i = g.findLastIndex((x) => x.getBoundingClientRect().top <= cima); if (i < 0) i = 0; if (fine && c.scrollTop > 0) i = g.length - 1;
  [...$('m-salti').children].forEach((b, j) => { const on = i === j; if (on && b.getAttribute('aria-current') !== 'true') $('m-salti').scrollTo({ left: b.offsetLeft - 60 }); b.setAttribute('aria-current', on); }); };
$('m-carta').addEventListener('scroll', evidenzia, { passive: true });
for (const b of document.querySelectorAll('[data-menu]')) b.onclick = () => { const primo = voci(); $('menu').showModal(); apri(primo); $('m-titolo').focus(); };
// Accanto a Chiudi: mette in pausa la musica o la fa ripartire senza uscire dal menù.
$('m-suono').onclick = () => musica.notte === st.notte ? musica.pausa() : musica.suona(st.notte);
$('m-chiudi').onclick = () => $('menu').close();
$('m-tavolo').onclick = () => { $('menu').close(); vai(st.tavolo ? 'biglietto' : 'tavolo'); };

function scegli(id) {
  st.notte = id; st.turno = 0; for (const k in st.piatti) if (st.piatti[k].fisso && st.piatti[k].carta !== 's:' + id) delete st.piatti[k]; if (st.tavolo && !libero(tav())) st.tavolo = null;
  sala?.serata(notte()); disegna(); if (musica.fermo) musica.ferma(); else if (musica.notte) musica.suona(id);
  $('notti').querySelector('[aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: calmo ? 'auto' : 'smooth' });
}
function disegna() {
  const n = notte(), quando = `${n.sett} ${n.g} ${n.mese}`, t = tav();
  vestiColori(document.documentElement, n); $('s-quando').textContent = `${n.tipo}. ${quando}, dalle ${n.turni[0][0]}`; $('s-titolo').textContent = n.titolo; $('s-info').textContent = n.info; suonando();
  for (const b of $('notti').children) b.setAttribute('aria-pressed', b.dataset.id === n.id);
  { const i = NOTTI.findIndex((x) => x.id === n.id), d = NOTTI[i + 1]; $('avanti').classList.toggle('fine', !d); $('avanti').disabled = !d; $('avanti').setAttribute('aria-label', d ? `Serata successiva: ${d.titolo}, ${d.sett} ${d.g} ${d.mese}` : 'Nessun’altra serata'); }
  $('ascolta').hidden = !n.suoni.length; $('vai-tavolo').textContent = n.piena ? 'Serata al completo' : 'Scegli il tavolo'; $('vai-tavolo').disabled = !!n.piena;
  const presa = presi(), ok = TAVOLI.filter((x) => libero(x, presa));
  $('t-info').textContent = `${n.titolo}, ${quando}. ${!ok.length ? 'Nessun tavolo libero' : ok.length === 1 ? 'Un tavolo libero' : ok.length + ' tavoli liberi'} per ${persone(st.persone)}${ok.length ? ': toccane uno e guarda il palco da lì.' : ', prova un altro turno o un’altra serata.'}` + (st.persone === 8 ? ' Siete più di 8? Scrivici su WhatsApp al ' + A.locale.telefono + '.' : '');
  $('quanti').textContent = persone(st.persone); $('meno').disabled = st.persone < 2; $('piu').disabled = st.persone > 7;
  $('turni').replaceChildren(...n.turni.map(([o, l], i) => { const b = document.createElement('button'); b.textContent = `${l} ${o}`; b.setAttribute('aria-pressed', i === st.turno); b.onclick = () => { st.turno = i; if (st.tavolo && !libero(tav())) st.tavolo = null; disegna(); }; return b; }));
  for (const x of TAVOLI) { const l = libero(x, presa), occ = presa.has(x.id) || x.fuori; x.b.disabled = !l; const d = occ ? 'Occupato' : l ? `${ZONE[x.zona]}, fino a ${x.max} posti` : `Da ${x.min} a ${x.max} persone`; x.b.dataset.d = d; x.b.setAttribute('aria-label', `Tavolo ${x.id}, ${d}`); }
  sala?.liberi(new Set(ok.map((x) => x.id)));
  if (t) {
    $('v-zona').textContent = ZONE[t.zona]; $('v-titolo').textContent = 'Tavolo ' + t.id; $('v-info').textContent = `Questa è la vista dal tuo posto per ${n.titolo}, ${quando.toLowerCase()}.`;
    $('b-titolo').textContent = n.titolo; $('b-quando').textContent = quando; $('b-tavolo').textContent = t.id; $('b-persone').textContent = st.persone; $('b-ora').textContent = ora();
    if ($('b-loc').dataset.id !== n.chiave) { mostra($('b-loc'), n); $('b-loc').dataset.id = n.chiave; $('b-loc').alt = 'Locandina di ' + n.titolo; }
  }
  const bu = buono(n.data); $('b-buono').hidden = !bu || st.fatto; if (bu) $('b-buono').lastElementChild.textContent = `Usa il buono del coniglio: ${bu.sconto} di sconto`;
  conto(); $('campi').hidden = st.fatto; $('fatto').hidden = !st.fatto;
}
function vai(p, fuoco = true) {
  if (!NOTTI.length) p = 'entra';
  if ((p === 'vista' || p === 'biglietto') && !tav()) p = 'tavolo';
  st.passo = p; document.body.dataset.step = p; disegna();
  for (const s of document.querySelectorAll('main section')) s.hidden = s.id !== 'p-' + p;
  const cor = p === 'vista' ? 'tavolo' : p;
  for (const b of document.querySelectorAll('nav button')) { b.toggleAttribute('aria-current', b.dataset.go === cor); if (b.dataset.go === 'biglietto') b.disabled = !tav(); }
  sala?.vai(p === 'biglietto' ? 'vista' : p, tav());
  if (p === 'biglietto') { const c = document.querySelector('dl'); $('biglietto').style.setProperty('--tacca', c.offsetTop + c.offsetHeight - $('biglietto').offsetTop + 'px'); }
  if (p !== 'entra') aspetta(quieto, testi);
  if (fuoco) document.querySelector(`#p-${p} h2`)?.focus({ preventScroll: true });
  if (p === 'vista') $('voce').textContent = `Vista dal tavolo ${st.tavolo}`;
}
// Intro viva: il coniglio segue piano il dito o il mouse e le luci dietro prendono, una dopo l'altra, i colori delle serate.
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
{
  const m = $('scena'); let x = -.9, y = .1, mx = 0, my = 0, visto = -9e9, n = 0;
  if (!calmo) {
    // La frase cambia piano finché qualcuno resta a guardare.
    const frasi = ['Sei in ritardo.', 'Ti ha già visto.', 'Paura del buio?'], h = $('sfida');
    setInterval(() => { if (st.passo !== 'entra' || document.hidden || document.body.classList.contains('dentro')) return; h.classList.add('via'); setTimeout(() => { h.textContent = frasi[++n % frasi.length]; h.classList.remove('via'); }, 750); }, 6500);
    addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; visto = performance.now(); }, { passive: true });
    const segui = (t) => { if (st.passo === 'entra' && !document.hidden) { const l = t - visto > 2500; x += ((l ? Math.sin(t / 2600) * .75 : mx) - x) * .035; y += ((l ? Math.sin(t / 1900) * .3 : my) - y) * .035; m.style.setProperty('--x', x.toFixed(3)); m.style.setProperty('--y', y.toFixed(3)); } requestAnimationFrame(segui); };
    requestAnimationFrame(segui);
  }
}
const cambia = (d) => { const l = TAVOLI.filter((x) => libero(x)), i = l.findIndex((t) => t.id === st.tavolo); st.tavolo = l[(i + d + l.length) % l.length].id; vai('vista', false); };
const quanti = (d) => { st.persone += d; if (st.tavolo && !libero(tav())) st.tavolo = null; vai('tavolo', false); };

// Si entra dagli occhi: il coniglio viene addosso allo schermo, si passa in mezzo allo sguardo e si apre la sala.
$('entra').onclick = async () => {
  if (calmo || document.body.classList.contains('dentro')) return vai('serata');
  document.body.classList.add('dentro');
  const f = $('figura'), ora = getComputedStyle(f).transform, w = f.offsetWidth, alto = f.offsetHeight, z = Math.min(innerWidth * .62, innerHeight * .9) / (w * .214);
  const su = `translate(${innerWidth / 2 - f.offsetLeft - w * .5145}px,${innerHeight * .46 - f.offsetTop - alto * .342}px)`;
  document.body.style.setProperty('--buio', '1.4s');
  const passi = [{ transform: ora }, { transform: `${su} scale(${z})`, offset: .42, easing: 'linear' }, { transform: `${su} scale(${z * 1.1})`, offset: .64, easing: 'cubic-bezier(.6,0,.9,.35)' }, { transform: `${su} scale(${z * 7})` }];
  const va = f.animate(passi, { duration: 1850, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' });
  try { await va.finished; } catch { }
  vai('serata'); document.body.classList.remove('dentro', 'primo'); va.cancel();
  $('buio').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease-out' });
}; $('casa').onclick = () => vai('entra'); $('vai-tavolo').onclick = () => vai('tavolo');
$('avanti').onclick = () => { const d = NOTTI[NOTTI.findIndex((n) => n.id === st.notte) + 1]; if (d) scegli(d.id); };
$('meno').onclick = () => quanti(-1); $('piu').onclick = () => quanti(1);
$('prima').onclick = () => cambia(-1); $('dopo').onclick = () => cambia(1); $('altri').onclick = () => vai('tavolo'); $('tieni').onclick = () => { st.fatto = false; vai('biglietto'); };
for (const b of document.querySelectorAll('nav button')) b.onclick = () => vai(b.dataset.go);
// Quando lo staff cambia qualcosa, il sito si aggiorna da solo.
ascolta(() => {
  const n0 = notte().chiave, giu = musica.notte; NOTTI = pubbliche(); elenco(); if (!NOTTI.some((n) => n.id === st.notte)) { st.notte = NOTTI[0]?.id; st.tavolo = null; }
  if (giu && !giu.startsWith('suono:') && !NOTTI.find((n) => n.id === giu)?.suoni.length) musica.ferma(); if (st.turno >= notte().turni.length) st.turno = 0;
  if (!st.fatto && st.tavolo && !libero(tav())) st.tavolo = null; if (notte().chiave !== n0) sala?.serata(notte());
  testi(); const via = (st.passo === 'vista' || st.passo === 'biglietto') && !st.tavolo; via || (!NOTTI.length && st.passo !== 'entra') ? vai('tavolo', false) : disegna();
});
// Il coniglio passa solo quando non copre niente di aperto.
function quieto() { return !document.hidden && !document.querySelector('dialog[open]') && !document.body.classList.contains('staff') && ['serata', 'tavolo', 'vista'].includes(st.passo) && $('lettore').hidden; }
function testi() {
  const bu = mio(); $('bentornato').hidden = !bu; if (bu) $('bentornato').textContent = `Hai preso il coniglio: ${bu.sconto} di sconto per la prossima serata.`;
  const t = A.locale.telefono, a = $('telefono'); a.textContent = t; a.href = 'tel:+39' + t.replace(/\D/g, ''); $('entra').hidden = !NOTTI.length; $('attesa').hidden = !!NOTTI.length;
  $('minima').textContent = [+A.locale.minima ? `Nelle serate con spettacolo la consumazione minima è di ${A.locale.minima} € a persona.` : '', A.locale.nota].filter(Boolean).join(' ');
}
testi();
// Gestionale: stessa pagina, si apre sopra il sito con #gestionale.
async function gestisci(si) {
  if (si) { staff ||= await import('./gestionale.js'); staff.apri({ musica, coniglio: () => { gestisci(false); try { location.hash = ''; } catch { } vai('serata'); setTimeout(() => corri(testi), 900); }, chiudi: (id) => { try { if (location.hash) location.hash = ''; } catch { } gestisci(false); if (id && NOTTI.some((n) => n.id === id)) { scegli(id); vai('serata'); setTimeout(() => $('notti').querySelector('[aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' }), 700); } } }); }
  document.body.classList.toggle('staff', !!si); for (const x of document.querySelectorAll('body>header,body>main,#mappa')) x.inert = !!si; if (!si) { staff?.via(); sala?.sveglia(); }
}
$('area').onclick = () => { try { location.hash = 'gestionale'; } catch { } gestisci(true); };
addEventListener('hashchange', () => gestisci(location.hash === '#gestionale'));
$('ancora').onclick = () => { st.fatto = false; st.piatti = {}; st.tavolo = null; $('biglietto').reset(); vai('serata'); };
$('biglietto').onsubmit = async (e) => {
  e.preventDefault(); const nome = $('nome').value.trim(), tel = $('tel').value.replace(/\D/g, '');
  const err = nome.length < 3 ? ['Scrivi nome e cognome.', 'nome'] : tel.length < 8 ? ['Scrivi un numero di telefono valido.', 'tel'] : null;
  $('errore').textContent = err ? err[0] : ''; if (err) return $(err[1]).focus();
  const bu = $('usa-buono').checked && buono(notte().data), n = notte(), invia = $('biglietto').querySelector('[type=submit]'); if (invia.disabled) return; invia.disabled = true;
  try { const id = await prenota({ ...(bu ? { buono: bu.codice, sconto: bu.sconto } : {}), serata: n.id, data: n.data, ora: ora(), tavolo: st.tavolo, persone: st.persone, nome, tel: $('tel').value.trim(), note: '', piatti: Object.values(st.piatti).map((v) => v.nome), stato: 'confermata', origine: 'sito', creata: new Date().toISOString() }); if (bu) spendi(bu, id); }
  catch (x) { $('errore').textContent = x.message; return; } finally { invia.disabled = false; }
  st.fatto = true; $('f-nota').textContent = A.stato === 'prova' ? 'È una prova: l’archivio non è collegato e la prenotazione sparisce quando chiudi la pagina.' : 'È un prototipo: la prenotazione è arrivata nel gestionale di prova, non ancora al locale.'; $('f-testo').textContent = `Ci vediamo ${n.sett.toLowerCase()} ${n.g}, ${nome.split(' ')[0]}. Il tavolo ${st.tavolo} è tuo.`; disegna(); $('f-testo').tabIndex = -1; $('f-testo').focus();
};
addEventListener('keydown', (e) => {
  if (document.body.classList.contains('staff') || /INPUT/.test(e.target.tagName) || $('menu').open) return; const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (d && st.passo === 'vista') cambia(d);
  if (d && st.passo === 'serata') scegli(NOTTI[(NOTTI.findIndex((n) => n.id === st.notte) + d + NOTTI.length) % NOTTI.length].id);
  if (e.key === 'Escape' && (st.passo === 'vista' || st.passo === 'biglietto')) vai('tavolo');
});
const posa = () => { if (st.passo !== 'tavolo') return; for (const t of TAVOLI) { const [x, y] = sala ? sala.proietta(t) : [(t.x + 7) / 14 * innerWidth, 90 + (t.z + 3) / 9 * (innerHeight - 330)]; t.b.style.transform = `translate(${x}px,${y}px)`; } };
if (sala) sala.ogniFrame(() => { posa(); return batti(); }); else { addEventListener('resize', posa); }
$('nome').value = st.nome; $('tel').value = st.tel;
sala?.serata(notte()); vai(st.passo, false); if (location.hash === '#gestionale') gestisci(true);
if (!sala) new MutationObserver(posa).observe(document.body, { attributes: true, attributeFilter: ['data-step'] });

if (!sala || matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(batti, 250);
