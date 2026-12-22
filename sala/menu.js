// Menù del locale. Cena, burger e pinse: blackrabbitclub.it/menu (letto il 22/12/2026).
// Dolci, cocktail e vini: scheda TheFork del locale, aggiornata il 6/11/2026. Menù delle feste: locandine sul sito.
// Ogni piatto: [nome, prezzo, descrizione].
const bun = 'Bun nero al carbone vegetale, con patatine fritte.';
export const CARTE = [
  { id: 'cena', nome: 'Cena', gruppi: [
    ['Antipasti', [
      ['Tagliere di salumi e formaggi', '28', 'Per due. Prosciutto crudo, salame toscano, finocchiona IGP, guanciale al brandy e cannella, pecorino di Pienza, pecorino di grotta stagionato 120 giorni, crostini di fegatino.'],
      ['Tartare di manzo e i suoi condimenti', '22', 'Fiori di cappero, acciughe di Cetara, scalogno tritato, senape e crema di tuorlo.'],
      ['Dadolata di tonno', '25', 'Su acqua di mozzarella di bufala al cocco, gel al lime e cialda di pane.'],
      ['Sformatino di topinambur', '20', 'Fonduta di pecorino, crema di topinambur e pane al rosmarino.']]],
    ['Primi', [
      ['Pacchero, pomodorini del Piennolo e stracciatella pugliese', '22'],
      ['Tortello mugellano', '17', 'Cacio, pepe e battuta di manzo.'],
      ['Risotto', '24', 'Ragù di polpo, fiori di cappero e stracciatella.'],
      ['Gnocco di patate', '20', 'Burro di alpeggio, nocciole tostate e pane alla salvia.'],
      ['Tagliolino al tartufo', '32']]],
    ['Secondi', [
      ['Tagliata di manzo', '27', 'Servita con patate arrosto.'],
      ['Ossobuco di cervo', '28', 'Su crema di sedano rapa e chutney di frutti rossi.'],
      ['Tataki di tonno', '30', 'Su crema di topinambur, mayo al lime e sesamo nero.'],
      ['Carré di maialino CBT', '25', 'Su salsa di mela verde e chimichurri al cavolo nero.']]],
    ['Le nostre carni', [
      ['Lombata Toscanaccia, a km 0', '75/kg'], ['Lombata di Angus irlandese', '70/kg'], ['Lombata di Rubia Galega', '90/kg']]],
    ['Contorni', [['Patate arrosto', '8'], ['Insalata mista', '8'], ['Purè al tartufo', '8'], ['Fagioli all’uccelletto', '8']]]] },
  { id: 'burger', nome: 'Burger', nota: bun, gruppi: [['', [
    ['Black Rabbit Burger', '23', 'Hamburger di Angus irlandese, lardo di Patanegra e cheddar.'],
    ['Tartare Burger', '24', 'Tartare di manzo, stracciatella, misticanza e nocciole.'],
    ['Jazz Burger', '26', 'Pulled pork cotto 8 ore, hamburger di Angus irlandese, cheddar e cipolle caramellate.'],
    ['Black Cheese Burger', '23', 'Hamburger di Angus, pomodoro, cheddar e insalata.'],
    ['Romanaccio Black Burger', '24', 'Hamburger di Angus, cacio e pepe e cipolle caramellate.'],
    ['Hamburger classico', '22', 'Hamburger di Angus, pomodoro e insalata.'],
    ['Burger vegetale', '22', 'Burger vegetale, stracciatella e nocciole.']]]] },
  { id: 'pinse', nome: 'Pinse', nota: 'Solo a pranzo.', gruppi: [['', [
    ['Marinara', '8', 'Pomodoro, aglio, origano, basilico, olio EVO.'],
    ['Margherita', '10', 'Pomodoro, fiordilatte, grana, basilico, olio EVO.'],
    ['Cosacca', '11', 'Pomodoro, pecorino romano, basilico, olio EVO.'],
    ['Cotto e funghi', '12', 'Pomodoro, fior di latte, champignon, cotto alla brace, basilico, olio EVO.'],
    ['Diavola', '13', 'Pomodoro, salame piccante, fior di latte.'],
    ['Napoli', '13', 'Pomodoro, fiordilatte, capperi, acciughe di Cetara, origano, basilico, olio EVO.'],
    ['Contadina', '13', 'Fior di latte, champignon, salsiccia, fonduta di pecorino romano, basilico, olio EVO.'],
    ['Maialona', '14', 'Salsiccia, prosciutto cotto, pomodoro, würstel, fior di latte, olio EVO.'],
    ['Salsiccia e cipolle', '14', 'Provola, salsiccia, friarielli, ’nduja, grana, olio EVO.'],
    ['Bufala', '16', 'Pomodoro, bufala DOP, grana, basilico, olio EVO.'],
    ['Bufala al crudo', '16', 'Pomodoro, bufala DOP, crudo, basilico, olio EVO.'],
    ['Pep gialla', '16', 'Pomodoro, provola, grana, basilico, olio EVO, pepe nero.'],
    ['Capricciosa', '16', 'Pomodoro, fiordilatte, cotto alla brace, salame Napoli, champignon, carciofi, olive nere, basilico, olio EVO.'],
    ['4 formaggi', '16', 'Selezione di formaggi, confetture, olio EVO.'],
    ['Domenica', '16', 'Salsiccia, provola, patate arrosto, grana, basilico, olio EVO.'],
    ['La Mortazza', '16', 'Fior di latte, mortadella, provolone piccante, pesto di pistacchio.']]]] },
  { id: 'bar', nome: 'Dolci e cocktail', gruppi: [
    ['Dolci', [['Tiramisù', '7'], ['Cheesecake al cioccolato', '7'], ['Cheesecake alla fragola', '7'], ['Tortino al cioccolato con cuore al pistacchio', '7'], ['Profiterole', '7']]],
    ['Cocktail', [
      ['Cocktail', '10', 'Negroni, Negroni sbagliato, Americano, Moscow Mule, Gin Tonic, Gin Lemon, Vodka Tonic, Vodka Lemon, Cuba, Cubano, whisky e cola, Spritz Campari o Aperol, Hugo.'],
      ['Cocktail analcolico', '7']]]] },
  { id: 'vini', nome: 'Vini', gruppi: [
    ['Al calice', [['Chianti Classico', '8'], ['Greppirosso', '7'], ['Rosato', '7'], ['Vermentino', '7']]],
    ['Champagne', [['Vintage 2018', '150'], ['Gran Réserve', '100'], ['Tradition', '90'], ['Rosé', '90']]],
    ['Bollicine', [['Trento DOC Cuvée 20, Pedrotti', '40'], ['Crémant de Bourgogne, Domaine Massard', '32'], ['Alta Langa Albaré, Ghergina', '28'], ['Prosecco Valdobbiadene, Col Sandago', '25']]],
    ['Bianchi', [['Petit Chablis Vieilles Vignes, Domaine Jean Dupuis', '46'], ['Pinot Bianco Vom Stein, Castelfeder', '32'], ['Viognier Vior, I Greppi', '32'], ['Falanghina Campo della Luna, Passo delle Tortore', '28'], ['Vermentino Litorale, Val delle Rose', '22']]],
    ['Rosato', [['Oltremare, I Greppi', '26']]],
    ['Rossi', [['Brunello di Montalcino DOCG, Aminta', '80'], ['Barolo DOCG, Cascina Ghergina', '70'], ['Bolgheri DOC Greppicante, I Greppi', '35'], ['Chianti Classico Ribaldoni, Villa Rosa', '30'], ['Pinot Nero, Castelfeder', '30'], ['Greppirosso IGT, I Greppi', '22']]]] },
];
// Menù speciali, legati a una serata: [nome del menù, portate, prezzo].
export const SPECIALI = {
  natale: { nome: 'Vigilia', nota: 'Solo giovedì 24 dicembre, con il Christmas Dinner Show.', gruppi: [
    ['Menù carne', [['Carpaccio marinato di Black Angus', '', 'Cialde di grana al tartufo e nocciole.'], ['Polpette di lesso', '', 'Su carrettiera piccante e salsa verde.'], ['Tortellini in brodo', ''], ['Guancia di vitello brasata al vino rosso', '', 'Su purè di patate mantecato.'], ['Pandoro', '', 'Con crema al mascarpone e vin santo.']], '80'],
    ['Menù pesce', [['Baccalà mantecato', '', 'Su focaccia al nero di seppia e gel di pomodoro arrosto.'], ['Tartare di tonno', '', 'Con guacamole e petali di cipolla all’agro.'], ['Scrigni agli scampi', '', 'Con bisque di crostacei, stracciatella ed erba cipollina.'], ['Polpo piastrato', '', 'Su crema di broccoli e pancetta croccante, con patate arrosto.'], ['Pandoro', '', 'Con crema al mascarpone e vin santo.']], '100']] },
  capodanno: { nome: 'Capodanno', nota: 'Solo giovedì 31 dicembre. Prosecco di benvenuto, 3 cocktail, acqua e caffè inclusi.', gruppi: [
    ['Menù carne', [['Tagliere di salumi e formaggi', '', 'Jamón ibérico, lardo di pata negra, salame al parmigiano e tartufo, finocchiona di San Gimignano IGP, carpaccio di petto d’anatra, tartare di manzo, pecorino di Pienza, pecorino di grotta e composte.'], ['Maccheroncini al torchio al ragù d’anatra', '', 'Con crumble croccante al rosmarino e arancia.'], ['Tagliata di wagyu', '', 'Con la sua demi-glace e germogli di porro.'], ['Cotechino piastrato', '', 'Su crema di lenticchie, con patate arrosto.'], ['Semifreddo al torrone', '']], '130'],
    ['Menù pesce', [['Gran crudo', '', 'Ostrica, sashimi di tonno, tartare di ricciola, scampi e gamberi rossi.'], ['Paccheri alla trabaccolara', '', 'Con pane croccante alla salvia e clorofilla di prezzemolo.'], ['Filetto di ricciola', '', 'Su crema di piselli e menta, con mandorle tostate e patate arrosto.'], ['Semifreddo al torrone', '']], '160']] },
};
