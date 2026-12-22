const $ = (i) => document.getElementById(i);
const KIT = {
  notte: ['Notte', 'Ogni serata ha la sua luce. Il coniglio resta nero, il colore dietro cambia: chi scorre capisce che serata è prima di leggere.', 'nero viola', 'viola profondo', 'arancio della sera'],
  muschio: ['Muschio', 'La parete del locale diventa la firma. Verde vero che sfuma nel nero, scritte bianche, un solo tocco lime.', 'nero', 'muschio', 'lime'],
  lacca: ['Lacca', 'Tutto nasce dalla maschera: nero su nero, riflessi, e il rosso degli occhi usato pochissimo.', 'nero', 'grafite', 'rosso occhi'],
};
const VIDEO = [
  ['Chi è?', 'C’È UN CONIGLIO NERO A SESTO FIORENTINO', '15 s', 'Strada vuota, di notte. In fondo, sotto un lampione, qualcuno con la maschera è fermo e guarda in camera.', ['Taglio: è più vicino. Taglio: è davanti all’obiettivo, gli occhi rossi si accendono.', 'Si gira e cammina. La camera lo segue fino a via Volturno.', 'Apre la porta del locale: esplode la musica, la porta si chiude in faccia a chi guarda.'], 'Tu lo avresti seguito?'],
  ['Il posto vuoto', 'QUESTO TAVOLO È PRENOTATO. MA DA CHI?', '20 s', 'Sala piena, un solo tavolo vuoto. Il cameriere appoggia un calice e un biglietto nero.', ['I clienti si voltano. Le luci cambiano colore.', 'Quando la luce torna, il coniglio è seduto e il calice è già mezzo vuoto.', 'Spinge il biglietto verso la camera: c’è scritto il tuo tavolo.'], 'Scegli il tuo tavolo dal sito.'],
  ['Il martedì', 'IL MARTEDÌ SUL PALCO CI SALE CHIUNQUE', '25 s', 'Il coniglio attraversa la città con la custodia di uno strumento sulle spalle.', ['Entra all’Open Jam, sale sul palco, apre la custodia: è vuota.', 'Indica una persona vera del pubblico e le lascia il posto.', 'Quella persona suona davvero. Il coniglio ascolta dalla prima fila.'], 'Open Jam, ogni martedì dalle 21:00.'],
  ['Due facce', 'ORE 20:30. ORE 23:30. STESSO POSTO', '15 s', 'Inquadratura fissa sul coniglio seduto a cena, tovagliolo sulle ginocchia, piatto davanti.', ['Il tempo accelera intorno a lui: piatti, brindisi, luci. Lui resta immobile.', 'Sul colpo della musica la sala è diventata una pista.', 'Per la prima volta si alza, e balla.'], 'Manda il video a chi va a letto presto.'],
  ['In cucina', 'IL CONIGLIO È ENTRATO IN CUCINA', '20 s', 'Una mano in guanto nero passa sul pass e ruba un piatto appena finito.', ['Primi piani veri: il tagliere, la tartare, il pacchero che gira nella padella.', 'Il cuoco si volta: il piatto non c’è più.', 'In sala il coniglio lo appoggia davanti a una coppia, si porta un dito alla bocca e sparisce.'], 'Quale piatto gli faresti rubare?'],
  ['Prendilo', 'SE LO VEDI SUL SITO, HAI 5 SECONDI', '12 s', 'Uno schermo di telefono, qualcuno sta scegliendo la serata. Un coniglio nero attraversa la pagina.', ['Il dito lo manca. Riprova, lo prende: appare il buono.', 'Stacco: la stessa persona entra al locale. Il coniglio, quello vero, la aspetta alla porta.'], 'Entra sul sito e cercalo.'],
  ['Stasera è di questo colore', 'STASERA È DI QUESTO COLORE', '12 s', 'Buio. Due occhi rossi. Il coniglio schiocca le dita e la sala prende il colore della serata.', ['Tre tagli a tempo: palco, bicchiere, mani in alto.', 'Alza la locandina della serata davanti alla maschera: riempie lo schermo.'], 'Nome della serata, ora e pulsante per il tavolo.'],
];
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
$('lista').innerHTML = VIDEO.map(([n, t, d, uno, poi, fine], i) => `<li><div class="v-quadro"><img src="post/f${[6, 7, 1, 8, 5, 12, 2][i]}.jpg" alt="" loading="lazy"><strong>${t}</strong></div><div><h3>${n}</h3><p class="durata">${d}</p><p><b>Primi 3 secondi.</b> ${uno}</p><ul>${poi.map((x) => `<li>${x}</li>`).join('')}</ul><p class="chiude"><b>Chiude con:</b> ${fine}</p></div></li>`).join('');
function kit(k) {
  document.documentElement.dataset.kit = k; const x = KIT[k];
  $('k-nome').textContent = x[0]; $('k-dico').textContent = x[1]; [2, 3, 4].forEach((i) => { $('c' + (i - 1)).textContent = x[i]; });
  for (const b of $('scelta').children) b.setAttribute('aria-pressed', b.dataset.k === k);
}
for (const b of $('scelta').children) b.onclick = () => kit(b.dataset.k);
kit('notte');
