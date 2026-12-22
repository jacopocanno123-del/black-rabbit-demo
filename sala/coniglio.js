// Il coniglio nero: ogni tanto attraversa lo schermo. Chi lo prende ha un buono valido dalla visita successiva.
import { A, metti, oggi, sposta } from './archivio.js';
const CASA = 'br-buono', el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const leggi = () => { try { return JSON.parse(localStorage.getItem(CASA)); } catch { return null; } }, scrivi = (b) => { try { localStorage.setItem(CASA, JSON.stringify(b)); return true; } catch { return false; } };
export const regole = () => ({ attivo: true, sconto: '10%', ogni: 3, giorni: 60, ...A.locale.coniglio });
const data = (s) => new Date(s + 'T12:00').toLocaleDateString('it', { day: 'numeric', month: 'long' });
// Buono spendibile per una serata: dal giorno dopo averlo preso fino alla scadenza.
export const buono = (giorno) => { const b = leggi(); return b && !b.speso && giorno >= b.da && giorno <= b.scade ? b : null; };
export const mio = () => { const b = leggi(); return b && !b.speso && b.scade >= oggi() ? b : null; };
export async function spendi(b, prenotazione) { scrivi({ ...b, speso: true }); try { const { codice, ...r } = b; await metti('buoni', codice, { ...r, prenotazione, stato: 'prenotato' }); } catch (e) { console.warn(e); } }
const FIGURA = `<svg viewBox="0 0 220 130" aria-hidden="true"><g class="corsa"><g class="dietro lontana"><path d="M58 78c-13 6-25 17-38 27-5 4-2 9 4 8 18-3 36-11 47-23z"/></g><g class="davanti lontana"><path d="M142 82c9 8 20 14 33 18 6 2 8-3 4-6-10-8-19-16-26-26z"/></g><path d="M36 72c-9-3-17 1-17 8s9 10 17 6z"/><path d="M34 80c0-26 24-42 52-40 22 2 36 9 54 5 8-9 21-15 34-13 14 2 25 11 27 20 1 6-5 10-13 12-9 2-17 3-22 9-7 9-17 15-31 17-20 3-38 0-56 4-22 5-45 6-45-14z"/><g class="orecchie"><path d="M170 38c-10-10-29-28-52-32-7-1-8 4-3 8 13 11 30 23 46 30z"/><path d="M176 36c-6-12-19-29-38-36-6-2-8 2-5 7 9 14 21 26 34 34z"/></g><g class="dietro"><path d="M72 66c-20-2-34 8-35 22 0 8 4 13 0 16-9 5-19 9-28 15-5 4-2 9 4 8 15-2 32-8 43-17 12-9 25-14 28-26 2-9-3-17-12-18z"/></g><g class="davanti"><path d="M132 76c8 10 20 19 34 26 6 3 10-1 6-6-9-10-15-20-18-32z"/></g><ellipse class="occhio" cx="182" cy="47" rx="4.6" ry="3.4"/></g></svg>`;
let giro = 0, su = null;
export function corri(fatto) {
  if (su) return; const b = el('button'); b.id = 'coniglio'; b.type = 'button'; b.setAttribute('aria-label', 'Prendi il coniglio nero'); b.innerHTML = FIGURA; document.body.append(b); su = b;
  const via = () => { b.remove(); su = null; }, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const corsa = fermo ? null : b.animate([{ transform: 'translateX(-190px)' }, { transform: `translateX(${innerWidth + 40}px)` }], { duration: Math.max(4200, Math.min(7000, innerWidth * 7)), easing: 'linear', fill: 'both' });
  if (corsa) corsa.finished.then(via, () => { }); else setTimeout(via, 8000);
  b.onclick = async () => { corsa?.pause(); b.classList.add('preso'); await new Promise((r) => setTimeout(r, fermo ? 0 : 420)); via(); premio(fatto); };
}
async function premio(fatto) {
  const r = regole(), gia = mio(); let b = gia;
  if (!b) {
    const c = [...crypto.getRandomValues(new Uint8Array(6))].map((x) => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x % 31]).join('');
    b = { codice: 'BR-' + c, sconto: r.sconto, preso: oggi(), da: sposta(oggi(), 1), scade: sposta(oggi(), +r.giorni || 60) };
    try { const { codice, ...x } = b; await metti('buoni', codice, { ...x, stato: 'libero' }); } catch (e) { b = null; }
  }
  const tenuto = b && scrivi(b), d = el('dialog'), chiudi = el('button', 'ok', 'Continua'); d.id = 'premio'; d.setAttribute('aria-labelledby', 'p-tit');
  const img = el('span', 'p-muso'); for (const [s, k] of [['img/logo.png', ''], ['img/occhi.png', 'occhi']]) { const i = el('img', k); i.src = s; i.alt = ''; img.append(i); }
  const t = el('h2', '', !b ? 'Ti è scappato.' : gia ? 'L’hai già preso.' : 'Preso.'); t.id = 'p-tit';
  d.append(img, t); if (b) d.append(el('p', 'p-sconto', b.sconto), el('p', '', `di sconto la prossima volta che torni al Black Rabbit. Vale dal ${data(b.da)} al ${data(b.scade)}.`), el('p', 'p-codice', b.codice), el('p', 'nota', tenuto ? 'Lo trovi già sul biglietto quando prenoti da questo telefono o computer.' : 'Fai uno screenshot: su questo dispositivo non riesco a conservarlo.')); else d.append(el('p', '', 'Non sono riuscito a salvare il buono. Tieni gli occhi aperti, può ripassare.'));
  chiudi.onclick = () => d.close(); d.append(chiudi); d.onclose = () => { d.remove(); fatto?.(); }; d.onclick = (e) => { if (e.target === d) d.close(); }; document.body.append(d); d.showModal();
}
// Sorteggio a ogni ingresso in sala: una visita su "ogni", in un momento qualsiasi. Mai due buoni insieme, mai sopra un pannello aperto.
export function aspetta(libero, fatto) {
  if (giro++ || mio()) return; let e = 0;
  setTimeout(() => { const r = regole(); if (!r.attivo || mio() || Math.random() * (+r.ogni || 1) >= 1) return; const prova = () => { if (mio()) return; if (libero()) return corri(fatto); if (e++ < 60) setTimeout(prova, 3000); }; prova(); }, 9000 + Math.random() * 26000);
}
