// Gestionale dello staff: prenotazioni, serate, menù, dati del locale. Scrive nello stesso archivio che legge il sito.
import { A, ascolta, vesti, vestiColori, occupati, prenota, metti, togli, salvaLocale, caricaImmagine, nuovoId, oggi, sposta, tiene, collegamento } from './archivio.js';
import { TAVOLI, ZONE } from './dati.js';
import { SUONI } from './musica.js';
import { mostra } from './locandina.js';
const G = document.getElementById('gestionale'), copia = (x) => JSON.parse(JSON.stringify(x));
// Crea un elemento: attributi, eventi (on...), figli. I testi entrano sempre come testo.
function h(tag, p = {}, ...figli) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(p)) { if (v == null || v === false) continue; if (k.startsWith('on')) e[k] = v; else if (k === 'value' || k === 'checked') e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  e.append(...figli.flat(Infinity).filter((f) => f != null && f !== false)); return e;
}
const g = Object.assign({ vista: 'prenotazioni', notte: null, ora: null, modo: 'elenco', aperte: ['Contatti e regole'], cerca: '', passate: false, serata: null, carta: null, loc: null, prima: '' }, self.claude?.hot?.data?.staff);
export const ricorda = () => ({ ...g });
let sito = null, corpo, barra, piede, stato;
const STATI = { confermata: 'Confermata', arrivata: 'Arrivata', assente: 'Non venuta', annullata: 'Annullata' };
const persone = (n) => n === 1 ? '1 persona' : n + ' persone', somma = (l) => l.reduce((t, p) => t + (+p.persone || 0), 0);
const inOrdine = () => [...A.serate].sort((a, b) => (a.data + a.turni?.[0]?.[0]).localeCompare(b.data + b.turni?.[0]?.[0]));
const breve = (n) => `${n.sett.slice(0, 3)} ${n.g} ${n.mese.slice(0, 3)}`;
const aperto = () => g.serata || g.carta || g.loc, cambiato = () => aperto() && JSON.stringify(aperto()) !== g.prima;
// Ora di partenza di ogni turno: se lo staff la cambia, le prenotazioni seguono.
const radici = new WeakMap(), segnaOre = () => g.serata?.turni.forEach((t) => radici.set(t, t[0]));

// Avvisi e conferme (niente finestre del browser).
let spegni; function avviso(t, male) { stato.textContent = t; stato.classList.toggle('male', !!male); stato.classList.add('su'); clearTimeout(spegni); spegni = setTimeout(() => stato.classList.remove('su'), male ? 7000 : 3200); }
async function fai(b, f, ok) { if (b) b.disabled = true; try { await f(); if (ok) avviso(ok); return true; } catch (e) { avviso(e.message, true); return false; } finally { if (b) b.disabled = false; } }
// Pulsante che chiede conferma al secondo tocco.
function sicuro(testo, domanda, f) { let t; const b = h('button', { type: 'button', class: 'g-lieve', onclick: () => { if (b.dataset.si) { clearTimeout(t); return f(b); } b.dataset.si = 1; b.textContent = domanda; t = setTimeout(() => { delete b.dataset.si; b.textContent = testo; }, 4000); } }, testo); return b; }
function dialogo(titolo, ...figli) { const d = h('dialog', { class: 'g-dia', 'aria-label': titolo }, h('div', { class: 'g-capo' }, h('h3', {}, titolo), h('button', { type: 'button', class: 'g-lieve', onclick: () => d.close() }, 'Chiudi')), ...figli); scurisci(d, tono()); d.onclose = () => d.remove(); d.onclick = (e) => { if (e.target === d) d.close(); }; G.append(d); d.showModal(); return d; }
// Se ci sono modifiche non salvate si chiede prima di uscire.
function esci(f) { if (!cambiato()) return f(); const d = dialogo('Hai modifiche non salvate', h('div', { class: 'g-riga' }, h('button', { class: 'g-ok', onclick: async () => { d.close(); if (await salva()) f(); } }, 'Salva e continua'), h('button', { class: 'g-lieve', onclick: () => { d.close(); f(); } }, 'Esci senza salvare'))); }
const tono = () => vesti(g.serata || A.serate.find((s) => s.id === g.notte) || inOrdine()[0] || { data: '' });
// Nel gestionale il fondo è sempre nero (70), i pannelli sono grafite con un'ombra della serata (20), l'accento della serata sta solo su azioni e scelte (10).
const scurisci = (el, v) => vestiColori(el, { fondo: '#08080a', secondo: `color-mix(in srgb, ${v.secondo} 8%, #1b1a1d)`, accento: v.accento });
const colora = () => scurisci(G, tono());
const ICONE = { prenotazioni: 'M5 6h14v14H5zM5 10.5h14M9 3.5V8M15 3.5V8', serate: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z', menu: 'M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18M17 21v-7h-2.5V7c0-2.5 1.2-4 2.5-4z', locale: 'M4 9l1.5-5h13L20 9M5 9v11h14V9M4 9h16M10 20v-6h4v6', apri: 'M9 5l7 7-7 7', su: 'M12 19V5M6 11l6-6 6 6', fatto: 'M5 12.5l4.5 4.5L19 7.5' };
const icona = (k) => { const t = document.createElement('template'); t.innerHTML = `<svg class="g-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONE[k]}"/></svg>`; return t.content.firstChild; };

let n = 0;
function campo(testo, valore, su, p = {}) {
  const id = 'g' + ++n, { tag = 'input', aiuto, ...altro } = p;
  return h('div', { class: 'g-campo' }, h('label', { for: id }, testo), h(tag, { id, value: valore ?? '', oninput: (e) => { su(e.target.value); tocca(); }, ...altro }), aiuto && h('small', {}, aiuto));
}
// Campo per un link: dice subito se va bene e permette di provarlo.
function campoLink(testo, valore, su, segnaposto) {
  const nota = h('small', { class: 'g-link' }), vedi = (v) => { const l = collegamento(v); nota.replaceChildren(l ? h('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.nome === 'il link' ? 'Prova il link' : `Prova il link su ${l.nome}`) : v?.trim() ? 'Il link deve iniziare con https://' : ''); };
  const c = campo(testo, valore, (v) => { su(v.trim()); vedi(v); }, { type: 'url', placeholder: segnaposto }); vedi(valore); c.append(nota); return c;
}
function ridisegna() { const y = corpo.scrollTop; disegna(); corpo.scrollTop = y; }
const scelta = (testo, attivo, su, p = {}) => h('button', { type: 'button', 'aria-pressed': String(!!attivo), class: 'g-scelta', onclick: su, ...p }, testo);

// Struttura.
const VISTE = [['prenotazioni', 'Prenotazioni'], ['serate', 'Serate'], ['menu', 'Menù'], ['locale', 'Locale']];
export function apri(s) {
  sito = s; G.hidden = false; dietro(true);
  if (!corpo) {
    G.append(h('header', { class: 'g-testa' }, h('span', { class: 'g-logo' }, h('img', { src: 'img/logo.png', alt: '' }), h('img', { src: 'img/occhi.png', alt: '', class: 'occhi' })),
      barra = h('nav', { 'aria-label': 'Gestionale' }, VISTE.map(([k, t]) => h('button', { 'data-v': k, onclick: () => esci(() => vai(k)) }, icona(k), t))),
      h('button', { class: 'g-lieve', onclick: () => esci(() => { const id = g.serata?.id || g.notte; g.serata = g.carta = g.loc = null; sito.chiudi(id); }) }, 'Vedi il sito')),
      corpo = h('div', { class: 'g-corpo' }), piede = h('div', { class: 'g-piede', hidden: true }), stato = h('p', { class: 'g-stato', role: 'status' }));
    ascolta(() => { if (!G.hidden) novita(); }); addEventListener('suono', () => { if (!G.hidden) suoni(); });
  }
  if (!A.serate.some((x) => x.id === g.notte)) g.notte = (inOrdine().find((x) => x.data >= oggi()) || inOrdine()[0])?.id;
  disegna();
}
// Con il gestionale aperto il sito sotto non si raggiunge da tastiera né con il lettore di schermo.
function dietro(si) { for (const e of document.body.children) if (e !== G && e.tagName !== 'SCRIPT') e.inert = si; }
export function via() { G.hidden = true; dietro(false); if (sito.musica.notte?.startsWith('suono:')) sito.musica.ferma(); }
function vai(v) { g.vista = v; g.serata = g.carta = g.loc = null; g.prima = ''; disegna(); corpo.scrollTop = 0; corpo.querySelector('h2')?.focus({ preventScroll: true }); }
function disegna() {
  colora(); for (const b of barra.children) b.toggleAttribute('aria-current', b.dataset.v === g.vista);
  corpo.replaceChildren(...[collegato(), ...({ prenotazioni, serate: g.serata ? editor : serate, menu: g.carta ? editorCarta : menu, locale })[g.vista]()].filter(Boolean)); tocca();
}
function collegato() {
  const t = A.stato === 'prova' ? 'È una prova: tocca pure tutto, niente viene salvato.' : A.stato === 'errore' ? 'Ho perso il collegamento con l’archivio. Ricarica la pagina per riprovare.' : A.stato === 'attesa' ? (A.lento ? 'L’archivio non risponde ancora. Quello che vedi può non essere aggiornato.' : 'Mi collego all’archivio…') : '';
  return t && h('p', { class: 'g-avviso' }, t);
}
// Dati nuovi dall'archivio: gli elenchi si ridisegnano, i moduli aperti no.
function novita() { if (g.serata || g.carta) return; if (g.loc) { if (corpo.contains(document.activeElement) && document.activeElement.matches('input,select,textarea')) return; if (!cambiato()) g.loc = null; } const y = corpo.scrollTop, c = document.activeElement?.id === 'g-cerca' && document.activeElement.selectionStart; disegna(); corpo.scrollTop = y; if (typeof c === 'number') { const i = document.getElementById('g-cerca'); i?.focus(); i?.setSelectionRange(c, c); } }
function tocca() {
  const m = !!aperto(); piede.hidden = !m || (!!g.loc && !cambiato()); G.classList.toggle('g-modifica', !!(g.serata || g.carta)); if (!m) return; anteprima();
  const s = g.serata, bozza = s && s.stato !== 'online', c = cambiato();
  piede.replaceChildren(...[h('span', {}, c ? 'Modifiche non salvate' : bozza ? 'Bozza salvata, non è sul sito' : 'Tutto salvato'),
    bozza && h('button', { class: 'g-lieve', disabled: !c, onclick: (e) => salva(e.target) }, 'Salva bozza'),
    h('button', { class: 'g-ok', disabled: !c && !bozza, onclick: async (e) => { if (!bozza) return salva(e.target); s.stato = 'online'; if (!await salva(e.target)) { s.stato = 'bozza'; tocca(); } } }, bozza ? 'Metti sul sito' : 'Salva sul sito')].filter(Boolean));
}
const vuoto = (p) => !String(p[0] || '').trim() && !String(p[1] || '').trim() && !String(p[2] || '').trim();
const vive = (id) => A.prenotazioni.filter((p) => p.serata === id && tiene(p));
// Cosa manca prima di salvare, detto in chiaro.
function manca() {
  const s = g.serata, c = g.carta, l = g.loc;
  if (s) {
    if (!s.titolo.trim()) return 'Scrivi il nome della serata.'; if (!/^\d{4}-\d\d-\d\d$/.test(s.data)) return 'Scegli la data della serata.';
    const ore = s.turni.map((t) => t[0]); if (ore.some((o) => !/^\d\d:\d\d$/.test(o))) return 'Scrivi l’ora di ogni turno.'; if (new Set(ore).size < ore.length) return 'Due turni hanno la stessa ora: cambiane una.'; if (s.turni.some((t) => !t[1].trim())) return 'Dai un nome a ogni turno, per esempio Cena e show.';
    const tolta = [...new Set(vive(s.id).map((p) => p.ora))].find((o) => A.serate.find((x) => x.id === s.id)?.turni.some((t) => t[0] === o) && !s.turni.some((t) => radici.get(t) === o)); if (tolta) return `Alle ${tolta} ci sono già prenotazioni: spostale o annullale prima di togliere il turno.`;
    if ([s.artista, ...s.brani.map((b) => b.link)].some((u) => u && !collegamento(u))) return 'C’è un link che non va: deve iniziare con https://';
    if (s.speciale?.gruppi.some((r) => !r[0].trim() || !/\d/.test(r[2]))) return 'Nel menù speciale manca un nome o un prezzo.'; if (s.speciale?.gruppi.some((r) => r[1].every(vuoto))) return 'Nel menù speciale scrivi almeno una portata.';
  }
  if (c) { if (!c.nome.trim()) return 'Scrivi il nome della carta.'; if (c.gruppi.some((r) => r[1].some((p) => !vuoto(p) && !p[0].trim()))) return 'C’è un piatto senza nome.'; if (c.gruppi.every((r) => r[1].every(vuoto))) return 'Scrivi almeno un piatto.'; }
  if (l) { if (l.telefono.replace(/\D/g, '').length < 8) return 'Controlla il numero di telefono.'; const t = TAVOLI.find((x) => { const y = l.tavoli[x.id]; return y && !(y.min >= 1 && y.max >= y.min); }); if (t) return `Tavolo ${t.id}: controlla i posti, il primo numero non può superare il secondo.`; if (l.coniglio.attivo && !l.coniglio.sconto) return 'Scrivi lo sconto del coniglio, per esempio 10%.'; }
  return '';
}
async function salva(b) {
  const s = g.serata, c = g.carta, che = manca(); if (che) { avviso(che, true); if (g.loc) { const q = corpo.querySelector(`[data-sez="${/Tavolo/.test(che) ? 'Tavoli' : /coniglio/.test(che) ? 'Il coniglio nero' : 'Contatti e regole'}"]`); q.open = true; q.scrollIntoView({ block: 'start' }); } if (s) corpo.querySelector(`[data-sez="${/speciale/.test(che) ? 'Menù della serata' : /turn|ora di/.test(che) ? 'Orari' : /link/.test(che) && (!s.artista || collegamento(s.artista)) ? 'Ascolta la serata: le 3 tracce' : 'La serata'}"]`)?.scrollIntoView({ block: 'start' }); return false; }
  const ora = JSON.stringify(aperto()), x = JSON.parse(ora), nuovo = !g.prima;
  if (c) x.gruppi = x.gruppi.map((r) => [r[0], r[1].filter((p) => !vuoto(p))]).filter((r) => r[1].length); if (x.speciale) x.speciale.gruppi = x.speciale.gruppi.map((r) => [r[0], r[1].filter((p) => !vuoto(p)), r[2]]);
  const segue = s ? vive(s.id).map((p) => [p, s.turni.find((t) => radici.get(t) === p.ora)?.[0] || p.ora]).filter(([p, o]) => o !== p.ora || p.data !== s.data) : [];
  const ok = await fai(b, async () => { if (g.loc) return salvaLocale(x); await metti(s ? 'serate' : 'menu', x.id, x); for (const [p, o] of segue) await metti('prenotazioni', p.id, { ...p, ora: o, data: s.data }); },
    s ? (s.stato !== 'online' ? 'Bozza salvata. Sul sito non si vede.' : s.data < oggi() ? 'Salvato, ma la data è passata: sul sito non si vede.' : 'Salvato. È già sul sito.') : 'Salvato. Il sito è aggiornato.');
  if (ok) { g.prima = ora; if (s) { g.notte = s.id; segnaOre(); } } if (ok && (s || (c && nuovo))) ridisegna(); else tocca(); return ok;
}

// PRENOTAZIONI
function striscia() {
  const l = inOrdine().filter((s) => s.data >= oggi() || s.id === g.notte).map(vesti);
  return h('div', { class: 'g-notti', role: 'group', 'aria-label': 'Serate' }, l.map((x) => { const c = somma(A.prenotazioni.filter((p) => p.serata === x.id && tiene(p))); const b = h('button', { 'aria-pressed': String(x.id === g.notte), onclick: () => { g.notte = x.id; g.ora = null; disegna(); } }, h('b', {}, String(x.g)), h('span', {}, x.titolo, h('br'), `${x.sett.slice(0, 3)} ${x.mese.slice(0, 3)}, ${c} coperti`)); b.style.setProperty('--c', x.accento); return b; }));
}
function prenotazioni() {
  const s = A.serate.find((x) => x.id === g.notte); if (!s) return [h('h2', { tabindex: -1 }, 'Nessuna serata'), h('p', {}, 'Crea la prima serata e le prenotazioni compariranno qui.'), h('button', { class: 'g-ok', onclick: () => vai('serate') }, 'Vai alle serate')];
  const v = vesti(s), ore = v.turni.map((t) => t[0]); for (const o of new Set(A.prenotazioni.filter((p) => p.serata === s.id && tiene(p)).map((p) => p.ora))) if (!ore.includes(o)) { ore.push(o); v.turni = [...v.turni, [o, 'Vecchio orario']]; } if (!ore.includes(g.ora)) g.ora = ore[0];
  const tutte = A.prenotazioni.filter((p) => p.serata === s.id && p.ora === g.ora), vive = tutte.filter(tiene), arr = vive.filter((p) => p.stato === 'arrivata'), presi = occupati(s.id, g.ora), liberi = TAVOLI.filter((t) => !t.fuori && !presi.has(t.id));
  const q = g.cerca.toLowerCase().trim(), l = tutte.filter((p) => !q || (p.nome + ' ' + p.tel + ' ' + p.tavolo).toLowerCase().includes(q)).sort((a, b) => tiene(b) - tiene(a) || a.tavolo.localeCompare(b.tavolo));
  const cifra = (n, t) => h('div', {}, h('b', {}, String(n)), h('span', {}, t));
  return [striscia(), h('div', { class: 'g-titolo' }, h('div', {}, h('h2', { tabindex: -1 }, v.titolo), h('p', {}, `${v.sett} ${v.g} ${v.mese}`)), h('button', { class: 'g-ok', onclick: () => scheda() }, 'Nuova prenotazione')),
  ore.length > 1 && h('div', { class: 'g-riga', role: 'group', 'aria-label': 'Turno' }, v.turni.map(([o, t]) => scelta(`${t} ${o}`, o === g.ora, () => { g.ora = o; disegna(); }))),
  h('div', { class: 'g-cifre' }, cifra(somma(vive), 'coperti'), cifra(vive.length, vive.length === 1 ? 'tavolo prenotato' : 'tavoli prenotati'), cifra(liberi.length, liberi.length === 1 ? 'tavolo libero' : 'tavoli liberi'), cifra(somma(arr), 'già arrivati')),
  h('div', { class: 'g-modo', role: 'group', 'aria-label': 'Come vederle' }, [['elenco', 'Elenco'], ['pianta', 'Pianta dei tavoli']].map(([k, t]) => h('button', { type: 'button', 'aria-pressed': String(g.modo === k), onclick: () => { g.modo = k; ridisegna(); } }, t))),
  h('div', { class: 'g-due', 'data-modo': g.modo },
    h('section', { class: 'g-lista' }, h('div', { class: 'g-campo g-cerca' }, h('label', { for: 'g-cerca' }, 'Cerca per nome, telefono o tavolo'), h('input', { id: 'g-cerca', type: 'search', value: g.cerca, oninput: (e) => { g.cerca = e.target.value; novita(); } })),
      l.length ? h('ul', {}, l.map((p) => h('li', { class: tiene(p) ? '' : 'spenta' }, h('button', { class: 'g-pren', onclick: () => scheda(p) }, h('b', { class: 'g-tav' }, p.tavolo), h('span', {}, h('strong', {}, p.nome), h('small', {}, [persone(p.persone), p.tel, p.note].filter(Boolean).join(', ')), p.piatti?.length ? h('small', {}, 'Vuole provare: ' + p.piatti.join(', ')) : null, p.buono ? h('small', { class: 'g-sconto' }, `Buono ${p.sconto}, codice ${p.buono}`) : null)),
        tiene(p) ? h('button', { class: 'g-scelta', 'aria-pressed': String(p.stato === 'arrivata'), onclick: (e) => { const y = p.stato === 'arrivata' ? 'confermata' : 'arrivata'; fai(e.currentTarget, async () => { await metti('prenotazioni', p.id, { ...p, stato: y }); await buonoSegue(p, y); }); } }, p.stato === 'arrivata' ? [icona('fatto'), 'Arrivata'] : 'Segna arrivo') : h('span', { class: 'g-nota' }, STATI[p.stato])))) : h('p', { class: 'g-nota' }, q ? 'Nessuna prenotazione con questo nome.' : 'Ancora nessuna prenotazione per questo turno.')),
    h('section', { class: 'g-pianta' }, h('ul', { class: 'g-legenda' }, [['', 'Libero'], ['preso', 'Prenotato'], ['dentro', 'Arrivati']].map(([k, t]) => h('li', {}, h('i', { class: k }), t))), h('div', { class: 'g-sala' }, h('p', { class: 'g-palco' }, 'Palco'), TAVOLI.map((t) => { const p = vive.find((x) => x.tavolo === t.id); const b = h('button', { class: p ? (p.stato === 'arrivata' ? 'preso dentro' : 'preso') : t.fuori ? 'fuori' : '', disabled: t.fuori && !p, 'aria-label': `Tavolo ${t.id}, ${p ? p.nome + ', ' + persone(p.persone) : t.fuori ? 'fuori servizio' : 'libero, fino a ' + t.max + ' posti'}`, onclick: () => scheda(p, t.id) }, h('b', {}, t.id), h('span', {}, p ? String(p.persone) : 'fino a ' + t.max)); b.style.left = (t.x + 6.6) / 13.2 * 100 + '%'; b.style.top = 19 + (t.z + 2.3) / 7.4 * 67 + '%'; return b; })), h('p', { class: 'g-nota' }, 'Tocca un tavolo libero per prenotarlo, uno prenotato per aprirlo.')))];
}
// Il buono del coniglio segue la prenotazione: usato se arrivano, di nuovo libero se annullano.
async function buonoSegue(p, come) { const b = p?.buono && A.buoni.find((x) => x.id === p.buono), k = { arrivata: 'usato', confermata: 'prenotato' }[come] || 'libero'; if (b && b.stato !== k) await metti('buoni', b.id, { ...b, stato: k }); }
function scheda(p, tavolo) {
  let s = vesti(A.serate.find((x) => x.id === g.notte)), x = p ? copia(p) : { serata: s.id, data: s.data, ora: g.ora, tavolo: tavolo || '', persone: 2, nome: '', tel: '', note: '', piatti: [], stato: 'confermata', origine: 'staff', creata: new Date().toISOString() };
  const err = h('p', { class: 'g-err', role: 'alert' }), quale = h('div'), quando = h('div', { class: 'g-riga', role: 'group', 'aria-label': 'Turno' }), chiama = h('small', { class: 'g-link' }), id = p?.id;
  const turni = () => { if (!s.turni.some(([o]) => o === x.ora) && !(p && p.serata === s.id && p.ora === x.ora)) x.ora = s.turni[0][0]; quando.replaceChildren(...(s.turni.length > 1 ? s.turni.map(([o, t]) => scelta(`${t} ${o}`, o === x.ora, () => { x.ora = o; turni(); tavoli(); })) : [])); };
  const tel = () => { const n = x.tel.replace(/[^\d+]/g, ''); chiama.replaceChildren(n.length > 7 ? h('a', { href: 'tel:' + n }, 'Chiama') : ''); };
  const tavoli = () => { const presi = occupati(s.id, x.ora); if (p && tiene(p) && p.serata === s.id && p.ora === x.ora) presi.delete(p.tavolo); const l = TAVOLI.filter((t) => t.id === x.tavolo || (!t.fuori && !presi.has(t.id) && x.persone <= t.max)); if (x.tavolo && presi.has(x.tavolo)) x.tavolo = '';
    quale.replaceChildren(h('div', { class: 'g-campo' }, h('label', { for: 'g-qt' }, 'Tavolo'), h('select', { id: 'g-qt', onchange: (e) => { x.tavolo = e.target.value; } }, h('option', { value: '' }, 'Scegli un tavolo'), l.filter((t) => !presi.has(t.id)).map((t) => h('option', { value: t.id, selected: t.id === x.tavolo }, `${t.id}, ${ZONE[t.zona].toLowerCase()}, fino a ${t.max}`))))); };
  turni(); tavoli(); tel(); const nt = campo('Telefono', x.tel, (v) => { x.tel = v; tel(); }, { type: 'tel', autocomplete: 'off' }); nt.append(chiama);
  const serate = inOrdine().filter((y) => y.data >= oggi() || y.id === s.id).map(vesti);
  const d = dialogo(p ? 'Prenotazione' : 'Nuova prenotazione', h('form', { onsubmit: async (e) => {
    e.preventDefault(); x.nome = x.nome.trim(); x.tel = x.tel.trim(); err.textContent = x.nome.length < 2 ? 'Scrivi il nome.' : !x.tavolo ? 'Scegli il tavolo.' : !(x.persone >= 1) ? 'Scrivi quante persone sono.' : ''; if (err.textContent) return;
    const b = e.target.querySelector('[type=submit]'); b.disabled = true; try { await prenota(x, id); if (p) await buonoSegue(p, x.stato); g.notte = x.serata; g.ora = x.ora; d.close(); disegna(); avviso(p ? 'Prenotazione aggiornata.' : `Tavolo ${x.tavolo} prenotato per ${x.nome}.`); } catch (z) { err.textContent = z.message; b.disabled = false; } } },
    h('div', { class: 'g-campo' }, h('label', { for: 'g-qs' }, 'Serata'), h('select', { id: 'g-qs', onchange: (e) => { s = serate.find((y) => y.id === e.target.value); x.serata = s.id; x.data = s.data; turni(); tavoli(); } }, serate.map((y) => h('option', { value: y.id, selected: y.id === s.id }, `${breve(y)}, ${y.titolo}`)))), quando,
    campo('Nome e cognome', x.nome, (v) => { x.nome = v; }, { autocomplete: 'off' }), h('div', { class: 'g-coppia' }, nt, campo('Persone', x.persone, (v) => { x.persone = +v; tavoli(); }, { type: 'number', min: 1, max: 20, inputmode: 'numeric' })), quale,
    campo('Note (allergie, compleanni, richieste)', x.note, (v) => { x.note = v; }, { tag: 'textarea', rows: 2 }), x.piatti?.length ? h('p', { class: 'g-nota' }, 'Vuole provare: ' + x.piatti.join(', ')) : null,
    p && h('div', { class: 'g-riga', role: 'group', 'aria-label': 'Stato' }, Object.entries(STATI).map(([k, t]) => scelta(t, k === x.stato, (e) => { x.stato = k; for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); }))),
    err, h('div', { class: 'g-riga' }, h('button', { class: 'g-ok', type: 'submit' }, p ? 'Salva' : 'Prenota'), p && sicuro('Elimina', 'Tocca ancora per eliminare', (b) => fai(b, async () => { await togli('prenotazioni', id); await buonoSegue(p); d.close(); }, 'Prenotazione eliminata.')))));
}

// SERATE
function serate() {
  const l = inOrdine().filter((s) => g.passate ? s.data < oggi() : s.data >= oggi()); if (g.passate) l.reverse();
  return [h('div', { class: 'g-titolo' }, h('div', {}, h('h2', { tabindex: -1 }, 'Serate'), h('p', {}, 'Tocca una serata per modificarla.')), h('button', { class: 'g-ok', onclick: () => modifica(nuova()) }, 'Nuova serata')),
  h('div', { class: 'g-riga', role: 'group', 'aria-label': 'Periodo' }, scelta('In arrivo', !g.passate, () => { g.passate = false; disegna(); }), scelta('Passate', g.passate, () => { g.passate = true; disegna(); })),
  l.length ? h('div', { class: 'g-muro' }, l.map((s) => { const v = vesti(s), i = h('img', { alt: '', loading: 'lazy' }), c = somma(A.prenotazioni.filter((p) => p.serata === s.id && tiene(p))); mostra(i, v); const b = h('button', { onclick: () => modifica(s) }, h('span', { class: 'g-foto' }, i), h('span', { class: 'g-chi' }, h('b', {}, v.titolo), h('span', {}, `${breve(v)}, ${v.turni[0][0]}`), h('span', {}, `${c} coperti. ${s.stato !== 'online' ? 'Bozza, non è sul sito' : s.piena ? 'Al completo' : 'Sul sito'}`)), icona('apri')); return b; })) : h('p', { class: 'g-nota' }, g.passate ? 'Nessuna serata passata.' : 'Nessuna serata in arrivo. Creane una nuova.')];
}
const nuova = () => ({ id: nuovoId('serata'), data: oggi(), titolo: '', info: '', tipo: '', palco: 'live', luce: '#2a5bff', luce2: '#ff2fa8', img: '', turni: [['20:30', 'Cena e show']], brani: [0, 1, 2].map((i) => ({ suono: 'dj-' + i })), stato: 'bozza', piena: false });
function modifica(s, giaSalvata = true) { g.serata = copia(s); g.prima = giaSalvata && A.serate.some((x) => x.id === s.id) ? JSON.stringify(g.serata) : ''; g.vista = 'serate'; segnaOre(); disegna(); corpo.scrollTop = 0; }
const TINTE = [['#ff5a1f', '#7a1cff'], ['#2a5bff', '#ff2fa8'], ['#ff2a2a', '#ff9a2a'], ['#9bd62a', '#0fae8a'], ['#ffb52a', '#ff3d6e'], ['#ff3fb4', '#ff8a1f'], ['#19d3e6', '#3a2bff'], ['#b56bff', '#1f6bff']];
const sezione = (t, ...f) => h('section', { class: 'g-sez', 'data-sez': t }, h('h3', {}, t), ...f);
// Sezione che si apre e si chiude, con sotto al titolo cosa contiene.
const piega = (t, cosa, ...f) => h('details', { class: 'g-piega', 'data-sez': t, open: g.aperte.includes(t), ontoggle: (e) => { g.aperte = g.aperte.filter((x) => x !== t); if (e.target.open) g.aperte.push(t); } }, h('summary', {}, h('span', {}, h('h3', {}, t), h('small', {}, cosa)), icona('apri')), h('div', { class: 'g-sez' }, ...f));
let vetrina = null;
function editor() {
  const s = g.serata, ri = (nodo, f) => { nodo.replaceWith(f()); tocca(); };
  // Locandina
  const locandina = () => { const file = h('input', { type: 'file', accept: 'image/*', id: 'g-file', class: 'solo-voce', onchange: (e) => carica(e.target.files[0]) }), img = h('img', { alt: 'Locandina' }), z = h('label', { for: 'g-file', class: 'g-carica' }, img, h('span', {}, s.img ? 'Tocca per cambiare locandina' : 'Tocca per caricare la locandina')); mostra(img, vesti(s));
    z.ondragover = (e) => { e.preventDefault(); z.classList.add('sopra'); }; z.ondragleave = () => z.classList.remove('sopra'); z.ondrop = (e) => { e.preventDefault(); z.classList.remove('sopra'); carica(e.dataTransfer.files[0]); };
    const q = sezione('Locandina', file, z, h('p', { class: 'g-nota' }, 'È la stessa che appare sullo schermo del palco e sul biglietto. Senza file la disegna il sito con nome, data e colori.'), s.img && h('button', { type: 'button', class: 'g-lieve', onclick: () => { s.img = ''; ri(q, locandina); } }, 'Usa quella automatica'));
    async function carica(f) { if (!f) return; z.classList.add('carica'); await fai(null, async () => { const { blob, tinte } = await prepara(f); s.img = await caricaImmagine(blob); if (tinte) [s.luce, s.luce2] = tinte; }, 'Locandina pronta. I colori della serata sono presi da lì.') ; if (g.serata !== s) return; ri(q, locandina); const c = corpo.querySelector('#g-colori'); if (c) ri(c, colori); }
    return q; };
  // Colori
  const colori = () => { const q = sezione('Colori della serata', h('div', { class: 'g-tinte' }, TINTE.map(([a, b]) => { const x = h('button', { type: 'button', 'aria-pressed': String(a === s.luce && b === s.luce2), 'aria-label': `Accento ${a}, secondario ${b}`, onclick: () => { s.luce = a; s.luce2 = b; ri(q, colori); } }); x.style.background = `linear-gradient(135deg,${a} 50%,${b} 50%)`; return x; })),
    h('div', { class: 'g-coppia' }, ...[['Accento e luci', 'luce'], ['Secondario', 'luce2']].map(([t, k]) => campo(t, s[k], (v) => { s[k] = v; }, { type: 'color' }))), h('div', { class: 'g-regola', 'aria-label': 'Proporzioni dei colori: 70 fondo, 20 secondario, 10 accento' }, h('span', {}, '70 fondo'), h('span', {}, '20'), h('span', {}, '10'))); q.id = 'g-colori'; return q; };
  // Turni
  const turni = () => { const q = sezione('Orari', s.turni.map((t, i) => h('div', { class: 'g-turno' }, campo('Ora', t[0], (v) => { t[0] = v; }, { type: 'time' }), campo('Nome del turno', t[1], (v) => { t[1] = v; }), s.turni.length > 1 && h('button', { type: 'button', class: 'g-lieve', onclick: () => { s.turni.splice(i, 1); ri(q, turni); } }, 'Togli'))), s.turni.length < 4 && h('button', { type: 'button', class: 'g-lieve', onclick: () => { const u = s.turni.map((t) => t[0]).sort().at(-1), l = ['22:30', '23:30'].find((o) => o > u) || ['21:30', '20:30', '19:30', '18:30'].find((o) => !s.turni.some((t) => t[0] === o)); s.turni.push([l, 'Solo show']); ri(q, turni); } }, 'Aggiungi un turno')); return q; };
  // Tre tracce
  const tracce = () => { while (s.brani.length < 3) s.brani.push({ suono: 'dj-' + s.brani.length }); const q = sezione('Ascolta la serata: le 3 tracce', h('p', { class: 'g-nota' }, 'Sul sito si sente il genere che scegli qui: premi il tondo per ascoltarlo. Il link a Spotify o YouTube non cambia il suono, aggiunge sotto la traccia il pulsante per aprire il brano intero.'), s.brani.slice(0, 3).map((b, i) => { const base = SUONI[b.suono] || SUONI['dj-0'];
    return h('div', { class: 'g-traccia' }, h('div', { class: 'g-play' }, h('button', { type: 'button', class: 'tondo play', 'data-suono': b.suono, 'aria-label': `Ascolta ${base.n}`, onclick: () => { const k = 'suono:' + b.suono; sito.musica.notte === k ? sito.musica.pausa() : sito.musica.suona(k); } }), h('div', { class: 'g-campo' }, h('label', { for: 'g-s' + i }, `Traccia ${i + 1}: che genere si sente`), h('select', { id: 'g-s' + i, onchange: (e) => { b.suono = e.target.value; b.nome = ''; b.testo = ''; if (sito.musica.notte?.startsWith('suono:')) sito.musica.ferma(); ri(q, tracce); } }, Object.entries(SUONI).map(([k, x]) => h('option', { value: k, selected: k === b.suono }, x.n))))),
      campo('Nome sul sito', b.nome || base.n, (v) => { b.nome = v; }, { maxlength: 40 }), campo('Descrizione', b.testo || base.d, (v) => { b.testo = v; }, { tag: 'textarea', rows: 2, maxlength: 140 }), campoLink('Link al brano (facoltativo)', b.link, (v) => { b.link = v; }, 'https://open.spotify.com/…')); })); setTimeout(suoni); return q; };
  // Menù
  const cibo = () => { const tutte = A.menu.map((m) => m.id), si = s.carte || tutte, q = sezione('Menù della serata', h('p', { class: 'g-nota' }, si.length || s.speciale ? 'In bianco le carte che si vedono in questa serata. Tocca per aggiungerle o toglierle.' : 'Nessuna carta scelta: il sito le mostra tutte.'), h('div', { class: 'g-riga' }, A.menu.map((m) => scelta(m.nome, si.includes(m.id), () => { const x = si.includes(m.id) ? si.filter((k) => k !== m.id) : [...si, m.id]; s.carte = tutte.every((k) => x.includes(k)) ? null : x; ri(q, cibo); }))),
    s.speciale ? [campo('Nome del menù speciale', s.speciale.nome, (v) => { s.speciale.nome = v; }), campo('Nota', s.speciale.nota, (v) => { s.speciale.nota = v; }), s.speciale.gruppi.map((r, i) => h('div', { class: 'g-traccia' }, h('div', { class: 'g-coppia' }, campo('Menù', r[0], (v) => { r[0] = v; }), campo('Prezzo in €', r[2], (v) => { r[2] = v.replace(/[^\d.,]/g, ''); }, { inputmode: 'decimal' })), r[1].map((p, j) => h('div', { class: 'g-piatto' }, campo('Portata', p[0], (v) => { p[0] = v; }), campo('Descrizione', p[2], (v) => { p[2] = v; }), h('button', { type: 'button', class: 'g-lieve', 'aria-label': 'Togli ' + p[0], onclick: () => { r[1].splice(j, 1); ri(q, cibo); } }, 'Togli'))), h('div', { class: 'g-riga' }, h('button', { type: 'button', class: 'g-lieve', onclick: () => { r[1].push(['', '', '']); ri(q, cibo); } }, 'Aggiungi portata'), h('button', { type: 'button', class: 'g-lieve', onclick: () => { s.speciale.gruppi.splice(i, 1); if (!s.speciale.gruppi.length) s.speciale = null; ri(q, cibo); } }, 'Togli questo menù')))), h('button', { type: 'button', class: 'g-lieve', onclick: () => { s.speciale.gruppi.push(['Nuovo menù', [['', '', '']], '']); ri(q, cibo); } }, 'Aggiungi un altro menù fisso')]
      : h('button', { type: 'button', class: 'g-lieve', onclick: () => { s.speciale = { nome: s.titolo || 'Menù speciale', nota: '', gruppi: [['Menù carne', [['', '', '']], ''], ['Menù pesce', [['', '', '']], '']] }; ri(q, cibo); } }, 'Crea un menù speciale a prezzo fisso')); return q; };
  const online = () => { const q = h('div', { class: 'g-stato-serata' }, h('div', { class: 'g-riga', role: 'group', 'aria-label': 'Pubblicazione' }, scelta('Sul sito', s.stato === 'online', () => { s.stato = 'online'; ri(q, online); }), scelta('Bozza', s.stato !== 'online', () => { s.stato = 'bozza'; ri(q, online); }), h('i', {}), scelta(s.piena ? 'Al completo' : 'Segna al completo', s.piena, () => { s.piena = !s.piena; ri(q, online); })),
    h('p', { class: 'g-nota' }, s.stato !== 'online' ? 'Bozza: la vedi solo tu.' : s.piena ? 'Si vede sul sito, ma non si può più prenotare.' : 'Si vede sul sito e si può prenotare.')); return q; };
  const palco = () => { const q = h('div', { class: 'g-riga', role: 'group', 'aria-label': 'Sul palco' }, scelta('Musica dal vivo', s.palco !== 'dj', () => { s.palco = 'live'; ri(q, palco); }), scelta('DJ in console', s.palco === 'dj', () => { s.palco = 'dj'; ri(q, palco); })); return q; };
  vetrina = h('aside', { class: 'g-vetrina', 'aria-label': 'Anteprima' }); const esiste = !!g.prima;
  return [h('div', { class: 'g-titolo' }, h('div', {}, h('button', { type: 'button', class: 'g-lieve', onclick: () => esci(() => vai('serate')) }, '← Tutte le serate'), h('h2', { tabindex: -1 }, esiste ? 'Modifica la serata' : 'Nuova serata')), online()),
  h('nav', { class: 'g-salti', 'aria-label': 'Vai a' }, [['Locandina', 'Locandina'], ['Nome e data', 'La serata'], ['Colori', 'Colori della serata'], ['Orari', 'Orari'], ['Musica', 'Ascolta la serata: le 3 tracce'], ['Menù', 'Menù della serata'], esiste && ['Duplica o elimina', 'Altro']].filter(Boolean).map(([t, k]) => h('button', { type: 'button', onclick: () => corpo.querySelector(`[data-sez="${k}"]`).scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }, t))),
  h('div', { class: 'g-lavoro' }, h('form', { onsubmit: (e) => e.preventDefault() }, locandina(),
    sezione('La serata', campo('Nome', s.titolo, (v) => { s.titolo = v; }, { maxlength: 60, placeholder: 'Midnight Desire' }), h('div', { class: 'g-coppia' }, campo('Data', s.data, (v) => { s.data = v; }, { type: 'date' }), campo('Genere', s.tipo, (v) => { s.tipo = v; }, { maxlength: 40, placeholder: 'DJ set' })), campo('Descrizione', s.info, (v) => { s.info = v; }, { tag: 'textarea', rows: 3, maxlength: 220 }), palco(), campoLink('Link all’artista (facoltativo)', s.artista, (v) => { s.artista = v; }, 'https://open.spotify.com/…')),
    colori(), turni(), tracce(), cibo(),
    esiste && sezione('Altro', h('div', { class: 'g-riga' }, h('button', { type: 'button', class: 'g-lieve', onclick: () => esci(() => { g.notte = s.id; g.ora = null; vai('prenotazioni'); }) }, 'Vedi le prenotazioni'), h('button', { type: 'button', class: 'g-lieve', onclick: () => esci(() => { const o = cambiato() ? A.serate.find((x) => x.id === s.id) : s, c = { ...copia(o), id: nuovoId(o.titolo), data: sposta(o.data, 7), stato: 'bozza', piena: false }; modifica(c); avviso('Copia pronta per la settimana dopo. Controlla e salva.'); }) }, 'Duplica alla settimana dopo'), sicuro('Elimina serata', 'Tocca ancora per eliminare', async (b) => { const c = A.prenotazioni.filter((p) => p.serata === s.id && tiene(p)).length; if (c) return avviso(c === 1 ? 'C’è una prenotazione: annullala prima di eliminare la serata.' : `Ci sono ${c} prenotazioni: annullale prima di eliminare la serata.`, true); if (await fai(b, () => togli('serate', s.id), 'Serata eliminata.')) vai('serate'); })))), vetrina)];
}
function anteprima() {
  colora(); if (!g.serata || !vetrina) return; const v = vesti(g.serata), i = h('img', { alt: '' }); mostra(i, v); for (const e of [vetrina, corpo.querySelector('.g-regola')]) if (e) vestiColori(e, v);
  vetrina.replaceChildren(h('p', { class: 'g-nota' }, 'Come si vede sul sito'), h('div', { class: 'g-scena' }, i, h('span', { class: 'g-quando' }, [v.tipo, v.sett && `${v.sett} ${v.g} ${v.mese}`].filter(Boolean).join('. ')), h('b', {}, v.titolo || 'Nome della serata'), h('p', {}, v.info), h('span', { class: 'g-finto' }, v.piena ? 'Serata al completo' : 'Scegli il tavolo'), h('ol', {}, v.suoni.map((x) => h('li', {}, x.n)))));
}
function suoni() { const m = sito?.musica; for (const b of corpo.querySelectorAll('[data-suono]')) { const va = m?.notte === 'suono:' + b.dataset.suono && !m.fermo; b.className = 'tondo ' + (va ? 'pausa' : 'play'); } }
// Alleggerisce la locandina e ne ricava i due colori più presenti e vivi.
async function prepara(f) {
  if (!f.type.startsWith('image/')) throw new Error('Scegli un’immagine: JPG, PNG o WebP.'); let b; try { b = await createImageBitmap(f); } catch { throw new Error('Non riesco ad aprire questa immagine. Prova a salvarla in JPG.'); }
  const k = Math.min(1, 1500 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  const p = document.createElement('canvas'); p.width = p.height = 48; const x = p.getContext('2d'); x.drawImage(b, 0, 0, 48, 48); const d = x.getImageData(0, 0, 48, 48).data, peso = new Array(24).fill(0);
  for (let i = 0; i < d.length; i += 4) { const [r, v, u] = [d[i], d[i + 1], d[i + 2]], M = Math.max(r, v, u), D = M - Math.min(r, v, u); if (d[i + 3] < 128 || M < 50 || D / M < .3) continue; const t = M === r ? ((v - u) / D + 6) % 6 : M === v ? (u - r) / D + 2 : (r - v) / D + 4; peso[Math.floor(t * 4) % 24] += D / M * M / 255; }
  const primo = peso.indexOf(Math.max(...peso)), lontano = peso.map((v, i) => { const q = Math.min(Math.abs(i - primo), 24 - Math.abs(i - primo)); return q < 3 ? 0 : v; }), sec = Math.max(...lontano) > peso[primo] * .04 ? lontano.indexOf(Math.max(...lontano)) : (primo + 20) % 24;
  const hex = (i) => { x.fillStyle = `hsl(${i * 15 + 7} 92% 56%)`; return x.fillStyle; }, blob = await new Promise((r) => c.toBlob(r, 'image/webp', .86)); return { blob, tinte: peso[primo] > 8 ? [hex(primo), hex(sec)] : null };
}

// MENÙ
function menu() {
  return [h('div', { class: 'g-titolo' }, h('div', {}, h('h2', { tabindex: -1 }, 'Menù'), h('p', {}, 'Tocca una carta per cambiare piatti e prezzi. I menù speciali si trovano nella loro serata.')), h('button', { class: 'g-ok', onclick: () => { g.carta = { id: nuovoId('carta'), ordine: Math.max(0, ...A.menu.map((m) => m.ordine)) + 1, nome: '', nota: '', gruppi: [['', [['', '', '']]]] }; g.prima = ''; disegna(); } }, 'Nuova carta')),
  h('ul', { class: 'g-carte' }, A.menu.map((m, i) => { const p = m.gruppi.flatMap((x) => x[1]), f = p.filter((x) => x[3]).length; return h('li', {}, h('button', { onclick: () => { g.carta = copia(m); g.prima = JSON.stringify(g.carta); disegna(); corpo.scrollTop = 0; } }, h('b', {}, m.nome), h('span', {}, `${p.length} voci${f ? `, ${f} finite` : ''}`), icona('apri')), i > 0 && h('button', { class: 'g-scelta', 'aria-label': `Sposta su ${m.nome}`, onclick: (e) => fai(e.currentTarget, async () => { const l = [...A.menu]; l.splice(i, 1); l.splice(i - 1, 0, m); for (const [k, y] of l.entries()) if (y.ordine !== k) await metti('menu', y.id, { ...y, ordine: k }); }, 'Ordine aggiornato sul sito.') }, icona('su'))); }))];
}
function editorCarta() {
  const m = g.carta, tavola = h('div'), esiste = !!g.prima;
  const righe = () => { tavola.replaceChildren(...m.gruppi.map((r, i) => h('section', { class: 'g-sez' }, campo('Sezione', r[0], (v) => { r[0] = v; }, { placeholder: 'Antipasti' }), r[1].map((p, j) => h('div', { class: 'g-piatto g-prezzato' + (p[3] ? ' finito' : '') }, campo('Piatto', p[0], (v) => { p[0] = v; }), campo('Prezzo in €', p[1], (v) => { p[1] = v.replace(/€/g, '').trim(); }, { placeholder: '18' }), campo('Descrizione', p[2], (v) => { p[2] = v; }), h('div', { class: 'g-riga' }, scelta(p[3] ? 'Finito, nascosto' : 'Segna finito', p[3], () => { p[3] = p[3] ? 0 : 1; righe(); }), h('button', { type: 'button', class: 'g-lieve', 'aria-label': 'Togli ' + p[0], onclick: () => { r[1].splice(j, 1); righe(); } }, 'Togli')))), h('div', { class: 'g-riga' }, h('button', { type: 'button', class: 'g-lieve', onclick: () => { r[1].push(['', '', '']); righe(); } }, 'Aggiungi un piatto'), m.gruppi.length > 1 && sicuro('Togli la sezione', 'Tocca ancora per togliere', () => { m.gruppi.splice(i, 1); righe(); }))))); tocca(); };
  righe();
  return [h('div', { class: 'g-titolo' }, h('div', {}, h('button', { class: 'g-lieve', onclick: () => esci(() => vai('menu')) }, '← Tutte le carte'), h('h2', { tabindex: -1 }, m.nome || 'Nuova carta')), esiste && h('div', { class: 'g-riga' }, sicuro('Elimina carta', 'Tocca ancora per eliminare', async (b) => { if (await fai(b, () => togli('menu', m.id), 'Carta eliminata.')) vai('menu'); }))),
  h('form', { class: 'g-stretto', onsubmit: (e) => e.preventDefault() }, h('div', { class: 'g-coppia' }, campo('Nome della carta', m.nome, (v) => { m.nome = v; }), campo('Nota in alto (facoltativa)', m.nota, (v) => { m.nota = v; })), tavola, h('button', { type: 'button', class: 'g-lieve', onclick: () => { m.gruppi.push(['', [['', '', '']]]); righe(); } }, 'Aggiungi una sezione'))];
}

// CONIGLIO
function coniglio(l) {
  const c = l.coniglio, B = [...A.buoni].sort((a, b) => b.preso.localeCompare(a.preso)), nomi = { libero: 'Da usare', prenotato: 'In una prenotazione', usato: 'Usato' };
  return piega('Il coniglio nero', `${c.attivo ? 'Attivo' : 'Spento'}, sconto ${c.sconto || 'da scrivere'}`, h('p', { class: 'g-nota' }, 'Attraversa lo schermo una volta sola per visita, tra 9 e 35 secondi dopo l’ingresso in sala. Chi lo tocca vince un buono valido dal giorno dopo. Chi ha già un buono non lo rivede.'), h('div', { class: 'g-riga' }, scelta(c.attivo ? 'Attivo' : 'Spento', c.attivo, () => { c.attivo = !c.attivo; ridisegna(); }), h('button', { type: 'button', class: 'g-lieve', onclick: () => esci(() => { g.loc = null; sito.coniglio(); }) }, 'Fallo passare adesso')),
    h('div', { class: 'g-tre' }, campo('Sconto', c.sconto, (v) => { c.sconto = v.trim(); }, { maxlength: 12, placeholder: '10%' }), campo('Passa in 1 visita su', c.ogni, (v) => { c.ogni = Math.max(1, +v || 1); }, { type: 'number', min: 1, max: 100 }), campo('Giorni di validità', c.giorni, (v) => { c.giorni = Math.max(1, +v || 60); }, { type: 'number', min: 1, max: 365 })),
    B.length ? h('ul', { class: 'g-carte g-buoni' }, B.map((b) => h('li', {}, h('strong', {}, b.id), h('span', {}, `${b.sconto}, scade il ${b.scade.split('-').reverse().slice(0, 2).join('/')}`), h('span', {}, nomi[b.stato]), b.stato !== 'usato' && h('button', { type: 'button', class: 'g-scelta', onclick: (e) => fai(e.target, () => metti('buoni', b.id, { ...b, stato: 'usato' }), 'Buono segnato come usato.') }, 'Segna usato')))) : h('p', { class: 'g-nota' }, 'Nessuno ha ancora preso il coniglio.'));
}

// LOCALE
function locale() {
  if (!g.loc) { g.loc = copia(A.locale); g.loc.tavoli ||= {}; g.loc.coniglio ||= { attivo: true, sconto: '10%', ogni: 3, giorni: 60 }; g.prima = JSON.stringify(g.loc); } const l = g.loc, es = A.prenotazioni.filter((p) => p.esempio);
  return [h('div', { class: 'g-titolo' }, h('div', {}, h('h2', { tabindex: -1 }, 'Locale'), h('p', {}, 'Tocca una voce per aprirla. Quando cambi qualcosa, in basso compare il pulsante per salvare.'))),
  h('form', { class: 'g-stretto', onsubmit: (e) => e.preventDefault() }, piega('Contatti e regole', 'Telefono, consumazione minima, nota sul biglietto', h('div', { class: 'g-coppia' }, campo('Telefono e WhatsApp', l.telefono, (v) => { l.telefono = v; }, { type: 'tel' }), campo('Consumazione minima in €', l.minima, (v) => { l.minima = v; }, { inputmode: 'numeric' })), campo('Nota sul biglietto', l.nota, (v) => { l.nota = v; })),
    piega('Tavoli', `${TAVOLI.length} tavoli, posti e fuori servizio`, h('p', { class: 'g-nota' }, 'La pianta è di esempio. Intanto puoi cambiare i posti, minimo e massimo, e mettere un tavolo fuori servizio.'), h('ul', { class: 'g-tavoli' }, TAVOLI.map((t) => { const y = l.tavoli[t.id] || t, x = () => l.tavoli[t.id] ||= { min: t.min, max: t.max, fuori: !!t.fuori }; return h('li', {}, h('b', { class: 'g-tav' }, t.id), campo('Min', y.min, (v) => { x().min = +v; }, { type: 'number', min: 1, max: 20 }), campo('Max', y.max, (v) => { x().max = +v; }, { type: 'number', min: 1, max: 20 }), scelta('Fuori servizio', y.fuori, () => { const z = x(); z.fuori = !z.fuori; ridisegna(); })); }))),
    coniglio(l),
    es.length > 0 && piega('Dati di prova', `${es.length} prenotazioni di esempio`, h('p', { class: 'g-nota' }, `Ci sono ${es.length} prenotazioni di esempio, per vedere il gestionale pieno.`), sicuro('Togli gli esempi', 'Tocca ancora per toglierli', (b) => fai(b, async () => { for (const p of es) await togli('prenotazioni', p.id); }, 'Esempi tolti.'))))];
}
