import { SPECIALI } from './menu.js';
// Contenuti di partenza. Appena l'archivio del gestionale risponde, comandano le serate salvate lì.
// Serate vere, prese dal sito del locale e dal programma fisso della settimana. brani: suono (chiave di SUONI in musica.js), nome e testo facoltativi.
const tre = (k) => [0, 1, 2].map((i) => ({ suono: k + '-' + i }));
export const SERATE = [
  { id: 'jam', data: '2026-12-22', titolo: 'Open Jam', info: 'Musicisti e strumenti si incontrano sul palco. Improvvisazione, nessuna serata uguale all’altra.', img: 'img/open-jam.webp', palco: 'live', luce: '#ff5a1f', luce2: '#7a1cff', tipo: 'Open mic, live', turni: [['21:00', 'Serata']] },
  { id: 'dj', data: '2026-12-23', titolo: 'Apericena e DJ set', info: 'Apericena con le selezioni dei DJ del momento, dalle 19:30 a mezzanotte.', palco: 'dj', luce: '#2a5bff', luce2: '#ff2fa8', tipo: 'DJ set', turni: [['19:30', 'Apericena']] },
  { id: 'natale', data: '2026-12-24', titolo: 'Christmas Dinner Show', info: 'I Bogarts rileggono in acustico i grandi classici del soul, del blues e del pop. Menù di Natale.', img: 'img/christmas-dinner-show.webp', palco: 'live', luce: '#ff2a2a', luce2: '#ff9a2a', tipo: 'Live, soul e pop', turni: [['20:00', 'Cena e show']], speciale: SPECIALI.natale },
  { id: 'blues', data: '2026-12-26', titolo: 'Jazz & Blues', info: 'Musica dal vivo a pochi passi dal tuo tavolo, con cena e cocktail.', palco: 'live', luce: '#9bd62a', luce2: '#0fae8a', tipo: 'Live', turni: [['20:30', 'Cena e show'], ['22:30', 'Solo show']] },
  { id: 'capodanno', data: '2026-12-31', titolo: 'Midnight Desire', info: 'Capodanno con Love Beats e Serena Benvenuti. Menù carne 130 €, menù pesce 160 €.', img: 'img/midnight-desire.webp', palco: 'dj', luce: '#ffb52a', luce2: '#ff3d6e', tipo: 'Capodanno, live', turni: [['21:30', 'Cenone e live']], speciale: SPECIALI.capodanno },
  { id: 'sulene', data: '2027-02-12', titolo: 'Sulene Fleming', info: 'Soul Sessions: una delle voci più potenti del soul e funk britannico, con la sua band.', img: 'img/sulene-fleming.webp', palco: 'live', luce: '#ff3fb4', luce2: '#ff8a1f', tipo: 'Live, funk e soul', artista: 'https://open.spotify.com/artist/3uxncxTcNDur2IAVfHy7Wt', turni: [['20:30', 'Cena e show'], ['22:30', 'Solo show']] },
].map((s) => ({ stato: 'online', piena: false, brani: tre(s.id), ...s }));
export const LOCALE = { telefono: '328 557 9608', minima: '15', nota: 'Abbigliamento curato.', tavoli: {}, coniglio: { attivo: true, sconto: '10%', ogni: 3, giorni: 60 } };
export const ZONE = { palco: 'Sotto il palco', sala: 'In sala', prive: 'Nel privé', bancone: 'Al bancone' };
// Pianta di prova: [id, zona, posti min, posti max, x, z] in metri, palco verso z negativo.
// Da sostituire con la pianta vera del locale.
export const TAVOLI = [
  ['P1', 'palco', 1, 2, -3.5, -2.3], ['P2', 'palco', 1, 2, -1.25, -1.9], ['P3', 'palco', 1, 2, 1.25, -1.9], ['P4', 'palco', 1, 2, 3.5, -2.3],
  ['S1', 'sala', 2, 4, -4.5, .1], ['S2', 'sala', 2, 4, -2.25, .4], ['S3', 'sala', 2, 4, 0, .55], ['S4', 'sala', 2, 4, 2.25, .4], ['S5', 'sala', 2, 4, 4.5, .1],
  ['S6', 'sala', 2, 4, -2.8, 2.65], ['S7', 'sala', 2, 4, 0, 2.85], ['S8', 'sala', 2, 4, 2.8, 2.65],
  ['V1', 'prive', 5, 8, -5.6, 2.7], ['V2', 'prive', 5, 8, 5.6, 2.7],
  ['B1', 'bancone', 1, 2, -3.3, 5.1], ['B2', 'bancone', 1, 2, -1.1, 5.1], ['B3', 'bancone', 1, 2, 1.1, 5.1], ['B4', 'bancone', 1, 2, 3.3, 5.1],
].map(([id, zona, min, max, x, z]) => ({ id, zona, min, max, x, z }));
// Prenotazioni di esempio: servono a vedere il gestionale pieno. Si tolgono con un tocco dalla pagina Locale.
const OCC = { jam: ['P2', 'S4', 'B1'], dj: ['B2', 'B3', 'S7'], natale: ['P1', 'P3', 'S2', 'S3', 'S8', 'V1'], blues: ['P2', 'P4', 'S3', 'S6', 'B2'], capodanno: ['P1', 'P2', 'P4', 'S1', 'S3', 'S5', 'S7', 'V2', 'B3'], sulene: ['P3', 'S2'] };
const NOMI = ['Giulia', 'Matteo', 'Sara', 'Lorenzo', 'Chiara', 'Niccolò', 'Elena', 'Tommaso', 'Irene', 'Dario'], NOTE = ['', 'Compleanno', '', 'Un seggiolone', '', '', 'Una persona celiaca', ''];
let k = 0;
export const ESEMPI = Object.entries(OCC).flatMap(([id, l]) => l.map((t) => { const s = SERATE.find((x) => x.id === id), z = TAVOLI.find((x) => x.id === t), i = k++;
  return { id: 'esempio-' + i, serata: id, data: s.data, ora: s.turni[0][0], tavolo: t, persone: Math.max(z.min, z.max - i % 2), nome: NOMI[i % NOMI.length] + ' (esempio)', tel: '000 000 00' + String(i).padStart(2, '0'), note: NOTE[i % NOTE.length], piatti: [], stato: 'confermata', origine: i % 3 ? 'sito' : 'staff', creata: '2026-12-21T18:00:00.000Z', esempio: true }; }));
