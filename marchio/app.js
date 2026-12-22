const $ = (i) => document.getElementById(i);
const KIT = {
  notte: ['Notte', 'Ogni serata ha la sua luce. Il coniglio resta nero, il colore dietro cambia: chi scorre capisce che serata è prima di leggere.', 'nero viola', 'viola profondo', 'arancio della sera'],
  muschio: ['Muschio', 'La parete del locale diventa la firma. Verde vero che sfuma nel nero, scritte bianche, un solo tocco lime.', 'nero', 'muschio', 'lime'],
  lacca: ['Lacca', 'Tutto nasce dalla maschera: nero su nero, riflessi, e il rosso degli occhi usato pochissimo.', 'nero', 'grafite', 'rosso occhi'],
};
const VIDEO = [
  ['Chi è?', 'QUALCUNO VI STA ASPETTANDO', '15 s', 'Strada vuota, di notte. In fondo, sotto un lampione, una figura con la maschera è ferma e guarda in camera.', ['Taglio: è più vicino. Taglio: è davanti all’obiettivo e gli occhi rossi si accendono.', 'Si gira e cammina. La camera lo segue fino a via Volturno.', 'Apre la porta: un secondo di luce e di musica, poi si chiude. Buio.'], 'Nessuna spiegazione. Solo il logo.', 'La strada, il colore della luce dietro la porta.'],
  ['Il posto riservato', 'QUESTO TAVOLO È RISERVATO', '20 s', 'Sala piena, un solo tavolo libero. Qualcuno appoggia un calice e un biglietto nero.', ['Le luci si abbassano per un istante.', 'Quando tornano, il coniglio è seduto. Il calice è già mezzo vuoto.', 'Fa scivolare il biglietto verso la camera: c’è scritta una data.'], 'La data della serata e il tavolo da prenotare.', 'La data sul biglietto, il drink, il tavolo.'],
  ['Il palco', 'STASERA IL PALCO È SUO. O TUO', '25 s', 'Il coniglio attraversa la città con la custodia di uno strumento.', ['Sale sul palco, apre la custodia: è vuota.', 'Si volta e indica una persona del pubblico.', 'Parte la musica vera. Lui ascolta dalla prima fila, immobile.'], 'Nome della serata e ora.', 'Chi suona, lo strumento, il genere. Per l’Open Jam sale il pubblico, per un concerto l’artista.'],
  ['Due ore dopo', 'STESSO POSTO. UN’ALTRA NOTTE', '15 s', 'Inquadratura fissa: il coniglio a tavola, la candela accesa, nessun movimento.', ['Il tempo accelera intorno a lui: piatti, brindisi, luci. Lui resta fermo.', 'Sul colpo della musica la sala è diventata una pista.', 'Si alza. Il video si ferma lì.'], 'Il seguito si vede dal vivo.', 'Il menù della sera, la musica, il finale.'],
  ['Il piatto coperto', 'NON È SUL MENÙ', '20 s', 'Guanti neri appoggiano una cloche in fondo a una lunga tavola.', ['Dettagli veri della cucina, strettissimi: la lama, il fuoco, il vapore, il sale.', 'I tagli vanno sempre più veloci, a tempo di musica.', 'La cloche si alza. Nero, prima di vedere il piatto.'], 'Si scopre solo a tavola.', 'Il piatto speciale o il menù dell’evento.'],
  ['La porta', 'NON TUTTI LA NOTANO', '12 s', 'Una porta nera, socchiusa. Fuori silenzio, da dentro filtra una luce colorata.', ['Le persone passano e non si fermano. Una sì.', 'Il coniglio le apre, senza una parola, e lascia un biglietto nero.', 'Sul biglietto: cercalo sul sito.'], 'Il buono nascosto sul sito, per chi lo trova.', 'Cosa c’è sul biglietto: buono, tavolo, anteprima di una serata.'],
  ['Il colore della sera', 'STASERA È DI QUESTO COLORE', '12 s', 'Buio. Due occhi rossi. Il coniglio schiocca le dita e la sala prende il colore della serata.', ['Tre tagli a tempo: palco, bicchiere, mani in alto.', 'Alza la locandina davanti alla maschera: riempie lo schermo.'], 'Nome della serata, ora e tavolo.', 'Tutto: colore, locandina, artista, orario. È il modello per ogni evento.'],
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
if ($('griglia')) {
$('griglia').innerHTML = POST.map(([alt], i) => `<button class="post" data-i="${i}"><img src="post/p${i + 1}.jpg" alt="${alt}" loading="lazy"></button>`).join('');
$('griglia').onclick = (e) => { const b = e.target.closest('.post'); if (!b) return; const i = +b.dataset.i; $('g-foto').src = `post/p${i + 1}.jpg`; $('g-foto').alt = POST[i][0]; $('g-testo').textContent = POST[i][1]; $('grande').showModal(); };
$('g-chiudi').onclick = () => $('grande').close();
$('grande').onclick = (e) => { if (e.target === $('grande')) $('grande').close(); };
}
if ($('lista')) $('lista').innerHTML = VIDEO.map(([n, t, d, uno, poi, fine, cambia], i) => `<li><div class="v-quadro"><img src="post/f${[6, 7, 1, 8, 5, 12, 2][i]}.jpg" alt="" loading="lazy"><strong>${t}</strong></div><div><h3>${n}</h3><p class="durata">${d}</p><p><b>Primi 3 secondi.</b> ${uno}</p><ul>${poi.map((x) => `<li>${x}</li>`).join('')}</ul><p class="chiude"><b>Chiude con:</b> ${fine}</p><p class="cambia"><b>Si adatta:</b> ${cambia}</p></div></li>`).join('');
function kit(k) {
  document.documentElement.dataset.kit = k; const x = KIT[k];
  $('k-nome').textContent = x[0]; $('k-dico').textContent = x[1]; [2, 3, 4].forEach((i) => { $('c' + (i - 1)).textContent = x[i]; });
  for (const b of $('scelta').children) b.setAttribute('aria-pressed', b.dataset.k === k);
}
if ($('scelta')) { for (const b of $('scelta').children) b.onclick = () => kit(b.dataset.k); kit('notte'); }
