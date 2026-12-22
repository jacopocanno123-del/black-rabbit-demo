const $ = (i) => document.getElementById(i);
const KIT = {
  notte: ['Notte', 'Ogni serata ha la sua luce. Il coniglio resta nero, il colore dietro cambia: chi scorre capisce che serata è prima di leggere.', 'nero viola', 'viola profondo', 'arancio della sera'],
  muschio: ['Muschio', 'La parete del locale diventa la firma. Verde vero che sfuma nel nero, scritte bianche, un solo tocco lime.', 'nero', 'muschio', 'lime'],
  lacca: ['Lacca', 'Tutto nasce dalla maschera: nero su nero, riflessi, e il rosso degli occhi usato pochissimo.', 'nero', 'grafite', 'rosso occhi'],
};
const POST = [
  ['Il coniglio porge il microfono: Il palco è tuo', 'Sai suonare? Sali. Sai solo ascoltare? Meglio ancora.\n\nMartedì 22 dicembre c’è l’Open Jam: musicisti che non si conoscono, un palco, zero scaletta. Dalle 21:00 al Black Rabbit, via Volturno 10/12, Sesto Fiorentino.\n\nTagga chi canta sempre in macchina.'],
  ['Occhi rossi della maschera in primo piano', 'Ti ho visto.'],
  ['Il coniglio alla consolle: Stasera decide il DJ', 'Mercoledì si comincia presto e non si guarda l’ora.\n\nApericena e DJ set, 23 dicembre, dalle 19:30 a mezzanotte.\n\nPrendi il tavolo: 328 557 9608.'],
  ['Il coniglio esce dalla parete di muschio: Entra', 'La porta è in via Volturno 10/12, a Sesto Fiorentino. Il resto lo scopri dentro.\n\nSalva il post per la prossima sera libera.'],
  ['Il coniglio a capotavola: La cena è servita', 'La vigilia con il palco davanti.\n\nChristmas Dinner Show: i Bogarts rileggono in acustico soul, blues e pop, con il menù di Natale. 24 dicembre, ore 20:00.\n\nPrenota al 328 557 9608.'],
  ['Il coniglio fermo tra i passanti: Tu lo seguiresti?', 'Sesto Fiorentino, di notte. Tutti camminano, lui no.\n\nTu lo seguiresti? Rispondi nei commenti.'],
  ['Il coniglio mostra un biglietto: Il tuo tavolo', 'Vicino al palco o in disparte?\n\nScrivici in privato la sera e quanti siete.'],
  ['Il coniglio balla: Cena. Poi si balla', 'Arrivi per cena. Ti alzi per ballare.\n\nMandalo a chi dice sempre «resto solo un’ora».'],
  ['Il coniglio guarda il concerto: Dal vivo. Da vicino', 'La musica a pochi passi dal tavolo.\n\nJazz & Blues, sabato 26 dicembre. Cena e show alle 20:30, solo show alle 22:30.\n\nPrenota al 328 557 9608.'],
  ['Il coniglio tra i coriandoli: Mezzanotte qui', 'L’ultima notte dell’anno ha già un nome: Midnight Desire.\n\nLove Beats e Serena Benvenuti dal vivo. 31 dicembre, dalle 21:30. Menù carne 130 €, menù pesce 160 €.\n\nPrenota al 328 557 9608.'],
  ['Il coniglio dietro un cocktail', 'Uno solo, avevi detto.'],
  ['Il coniglio sulla porta: Che notte vuoi?', 'Jam, DJ set, live, cena e show. Ogni sera una luce diversa.\n\nChe notte vuoi? Scrivila nei commenti.'],
];
$('griglia').innerHTML = POST.map(([alt], i) => `<button class="post" data-i="${i}"><img src="post/p${i + 1}.jpg" alt="${alt}" loading="lazy"></button>`).join('');
$('griglia').onclick = (e) => { const b = e.target.closest('.post'); if (!b) return; const i = +b.dataset.i; $('g-foto').src = `post/p${i + 1}.jpg`; $('g-foto').alt = POST[i][0]; $('g-testo').textContent = POST[i][1]; $('grande').showModal(); };
$('g-chiudi').onclick = () => $('grande').close();
$('grande').onclick = (e) => { if (e.target === $('grande')) $('grande').close(); };
function kit(k) {
  document.documentElement.dataset.kit = k; const x = KIT[k];
  $('k-dico').textContent = x[1];
  for (const b of $('scelta').children) b.setAttribute('aria-pressed', b.dataset.k === k);
}
for (const b of $('scelta').children) b.onclick = () => kit(b.dataset.k); kit('notte');
