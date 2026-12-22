// Archivio condiviso da sito e gestionale: serate, menù, prenotazioni, dati del locale.
// Nell'artifact usa il database della pagina; fuori lavora in memoria. Sul sito vero questo file parlerà con Supabase, il resto non cambia.
import { SERATE, TAVOLI, ESEMPI, LOCALE } from './dati.js';
import { CARTE } from './menu.js';
import { SUONI } from './musica.js';
const copia = (x) => JSON.parse(JSON.stringify(x));
const base = () => ({ serate: copia(SERATE), menu: copia(CARTE).map((c, i) => ({ ...c, ordine: i })), prenotazioni: copia(ESEMPI), buoni: [], locale: copia(LOCALE) });
// stato: attesa, pronto, vuoto (archivio mai riempito), prova (niente database), errore
export const A = { ...base(), stato: 'attesa', lento: false };
const orecchie = new Set(); export const ascolta = (f) => { orecchie.add(f); };
const avvisa = () => { TAVOLI.forEach((t) => { const x = A.locale.tavoli?.[t.id] || {}; t.base ||= { min: t.min, max: t.max }; t.min = +x.min || t.base.min; t.max = +x.max || t.base.max; t.fuori = !!x.fuori; }); orecchie.forEach((f) => f()); };

// Date e colori.
const due = (n) => String(n).padStart(2, '0'); export const iso = (d) => `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;
// La demo senza database resta ferma al 22 dicembre 2026: aperta a gennaio mostrerebbe una serata sola.
const FERMA = '2026-12-22';
export const oggi = () => { const v = iso(new Date()); return A.stato === 'prova' && v > FERMA ? FERMA : v; }, giorno = (s) => { const [a, m, g] = String(s).split('-').map(Number); return new Date(a, m - 1, g, 12); };
export const sposta = (s, n) => { const d = giorno(s); d.setDate(d.getDate() + n); return iso(d); };
const HEX = /^#[0-9a-f]{6}$/i, rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const luma = (c) => { const [r, g, b] = c.map((v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
// Dal colore delle luci ricava quello di pulsanti e testi, schiarito finché si legge bene sul nero.
export function chiaro(h) { let c = rgb(h); while (luma(c) < .36) c = c.map((v) => v + (255 - v) * .08 + 1).map((v) => Math.min(255, v)); return '#' + c.map((v) => due(Math.round(v).toString(16))).join(''); }
// Regola 70-20-10 per ogni serata: fondo quasi nero tinto (70), tono profondo della seconda luce (20), accento dalla prima luce (10).
const scuro = (h, l) => { let c = rgb(h); while (luma(c) > l) c = c.map((v) => v * .94); return '#' + c.map((v) => due(Math.round(v).toString(16))).join(''); };
export const tavolozza = (luce, luce2) => ({ fondo: scuro(luce, .0042), secondo: scuro(luce2, .035), accento: chiaro(luce) });
export function vestiColori(el, n) { el.style.setProperty('--fondo', n.fondo); el.style.setProperty('--b', n.secondo); el.style.setProperty('--a', n.accento); }
export function immagine(s) { s = String(s || ''); const a = /^asset:([\w-]+)$/.exec(s); return a ? '/_blob/' + a[1] : /^(img\/[\w.-]+|blob:.+)$/.test(s) ? s : ''; }
export function collegamento(u) { u = String(u || '').trim(); if (!/^https:\/\/[^\s]+$/.test(u)) return null; const h = u.split('/')[2]; return { url: u, nome: /(^|\.)spotify\.com$/.test(h) ? 'Spotify' : /(^|\.)(youtube\.com|youtu\.be)$/.test(h) ? 'YouTube' : 'il link' }; }
const maiu = (s) => s[0].toUpperCase() + s.slice(1);
// Dalla serata salvata a quella che si vede sul sito.
export function vesti(s) {
  const d = giorno(s.data), ok = !isNaN(d), luce = HEX.test(s.luce) ? s.luce : '#2a5bff', luce2 = HEX.test(s.luce2) ? s.luce2 : '#ff2fa8', turni = s.turni?.length ? s.turni : [['20:30', 'Serata']];
  const n = { ...s, g: ok ? d.getDate() : '', sett: ok ? maiu(d.toLocaleDateString('it', { weekday: 'long' })) : '', mese: ok ? d.toLocaleDateString('it', { month: 'long' }) : '', luce, luce2, ...tavolozza(luce, luce2), img: immagine(s.img), turni };
  n.chiave = [s.id, n.img, s.titolo, s.data, turni[0][0], luce, luce2].join('|');
  n.suoni = (s.brani || []).filter((b) => SUONI[b.suono]).map((b) => ({ ...SUONI[b.suono], n: b.nome || SUONI[b.suono].n, d: b.testo || SUONI[b.suono].d, link: collegamento(b.link) }));
  return n;
}
export const pubbliche = () => A.serate.filter((s) => s.stato === 'online' && s.data >= oggi()).sort((a, b) => (a.data + a.turni?.[0]?.[0]).localeCompare(b.data + b.turni?.[0]?.[0])).map(vesti);
export const tiene = (p) => p.stato === 'confermata' || p.stato === 'arrivata';
export const occupati = (serata, ora) => new Set(A.prenotazioni.filter((p) => p.serata === serata && p.ora === ora && tiene(p)).map((p) => p.tavolo));
export const nuovoId = (t) => (String(t || 'serata').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'serata') + '-' + Math.random().toString(36).slice(2, 7);

// Database.
let db = null, file = null;
const via = (e) => ({ quota_exceeded: 'Lo spazio dell’archivio è pieno.', invalid_argument: 'Non hai i permessi per salvare qui.', resource_exhausted: 'Troppe operazioni insieme. Riprova tra un minuto.' })[e?.code] || 'Non riesco a salvare adesso. Controlla la connessione e riprova.';
const prova = async (f) => { try { return await f(); } catch (e) { console.warn(e); throw new Error(via(e)); } };
export async function metti(dove, id, dati) {
  dati = copia(dati); delete dati.id;
  if (A.stato === 'attesa') throw new Error('Mi sto ancora collegando all’archivio. Riprova tra qualche secondo.');
  if (db) { if (A.stato === 'vuoto' && dove !== 'prenotazioni' && dove !== 'buoni') await semina(); return prova(() => db.doc(`${dove}/${id}`).set(dati)); }
  if (dove === 'locale') A.locale = dati; else { const i = A[dove].findIndex((x) => x.id === id); i < 0 ? A[dove].push({ id, ...dati }) : A[dove][i] = { id, ...dati }; } avvisa();
}
export async function togli(dove, id) { if (db) return prova(() => db.doc(`${dove}/${id}`).delete()); A[dove] = A[dove].filter((x) => x.id !== id); avvisa(); }
export const salvaLocale = (d) => metti('locale', 'impostazioni', d);
// Primo riempimento: solo quando lo staff salva qualcosa in un archivio vuoto.
async function semina() { const b = base(); await prova(async () => { for (const k of ['serate', 'menu', 'prenotazioni']) for (const { id, ...x } of b[k]) await db.doc(`${k}/${id}`).set(x); await db.doc('locale/impostazioni').set(b.locale); }); A.stato = 'pronto'; }
export async function caricaImmagine(blob) { if (file) return 'asset:' + (await prova(() => file.upload(blob))).id; if (db) throw new Error('Da qui non puoi caricare file: serve il permesso di modifica.'); return URL.createObjectURL(blob); }
// Prenota un tavolo: chi arriva primo lo tiene fermo pochi secondi, si ricontrolla e si scrive.
export async function prenota(p, id = nuovoId('p')) {
  const preso = (l) => l.some((x) => x.id !== id && x.serata === p.serata && x.ora === p.ora && x.tavolo === p.tavolo && tiene(x)), no = () => new Error(`Il tavolo ${p.tavolo} è appena stato preso. Scegline un altro.`);
  if (db && tiene(p)) {
    const fermo = await prova(() => db.doc(`fermi/${p.serata}~${p.ora}~${p.tavolo}`).acquire({ holder: id, ttlMs: 8000 })); if (!fermo.acquired) throw no();
    const s = await prova(() => db.collection('prenotazioni').where('serata', '==', p.serata).get()); if (preso(s.docs.map((d) => ({ id: d.id, ...d.data() })))) throw no();
  } else if (tiene(p) && preso(A.prenotazioni)) throw no();
  await metti('prenotazioni', id, p); return id;
}
(async () => {
  const c = self.claude; const lento = setTimeout(() => { A.lento = true; avvisa(); }, 10000);
  if (c?.use) [db, file] = await Promise.all(['db', 'assets'].map((k) => c.use(k).catch(() => null)));
  if (!db) { clearTimeout(lento); A.stato = 'prova'; A.lento = false; return avvisa(); }
  const visti = {}, nuovi = {}; let c0;
  const giu = () => {
    if (!visti.locale) return;
    if (!c0) { if (['serate', 'menu', 'prenotazioni'].every((k) => visti[k])) { A.stato = 'vuoto'; A.prenotazioni = [...base().prenotazioni, ...nuovi.prenotazioni]; fine(); } return; }
    A.locale = { ...copia(LOCALE), ...copia(c0) }; for (const k of ['serate', 'menu', 'prenotazioni', 'buoni']) if (visti[k]) A[k] = nuovi[k];
    A.menu.sort((a, b) => a.ordine - b.ordine); if (visti.serate && visti.menu && visti.prenotazioni) { A.stato = 'pronto'; fine(); } else avvisa();
  };
  const fine = () => { clearTimeout(lento); A.lento = false; avvisa(); };
  const rotto = (e) => { console.warn(e); clearTimeout(lento); A.stato = 'errore'; avvisa(); };
  db.doc('locale/impostazioni').onSnapshot((s) => { if (!s.exists && s.metadata.fromCache) return; visti.locale = 1; c0 = s.exists ? s.data() : null; giu(); }, rotto);
  for (const k of ['serate', 'menu', 'prenotazioni', 'buoni']) db.collection(k).onSnapshot((s) => { if (s.empty && s.metadata.fromCache) return; visti[k] = 1; nuovi[k] = s.docs.map((d) => ({ id: d.id, ...copia(d.data()) })); giu(); }, rotto);
})();
