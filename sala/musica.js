// Assaggi di genere: tre brani originali per ogni serata, suonati dal browser. Nessun file, nessun diritto da pagare.
// Griglia di 16 passi per battuta (12 nei tempi in 6/8). Basso: R fondamentale, 3, 5, 7, 8 ottava, a = nota che porta al prossimo accordo.
// Melodia: cifre = gradi della scala, punto = pausa, trattino = nota tenuta.
const PENTA_M = [0, 3, 5, 7, 10, 12, 15, 17, 19], BLUES = [0, 3, 5, 6, 7, 10, 12, 15, 17], MAG = [0, 2, 4, 7, 9, 12, 14, 16, 19], DOR = [0, 2, 3, 5, 7, 9, 10, 12, 14];
const FUNK = { bpm: 104, sw: .08, cassa: 'x..x..x...x..x..', rull: '....x..o.o..x..o', hat: 'xxxxxxxxxxxxxxox', basso: 'R..R..8.R.7.8.a.', suono: 'dita', acc: '..x...x..x....x.', tasti: 'chit' };
const SHUF = { cassa: 'x.......x.......', rull: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', sw8: 1, basso: 'R...3...5...6...', suono: 'legno', acc: '......x.......x.', tasti: 'organo' };
const SWING = { cassa: 'o...o...o...o...', rull: '......o.......o.', ride: 'x...x.x.x...x.x.', sw8: 1, basso: 'R...3...5...a...', suono: 'legno', acc: '..x...x.......x.', tasti: 'rhodes' };
const HOUSE = { cassa: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.', aperto: 1, suono: 'synth', tasti: 'rhodes' };
const B12 = (r) => [[r, '7'], [r + 5, '7'], [r, '7'], [r, '7'], [r + 5, '7'], [r + 5, '7'], [r, '7'], [r, '7'], [r + 7, '7'], [r + 5, '7'], [r, '7'], [r + 7, '7']];
const BRANI = {
  jam: [
    { n: 'Funk da jam', d: 'Un giro fisso e chi sale sul palco ci improvvisa sopra.', ...FUNK, tono: 40, giro: [[40, 'm7'], [40, 'm7'], [45, '7'], [40, 'm7']], scala: BLUES, voce: 'sax', mel: ['5.65..3.1.......', '..1.3.5.6---....', '7.65..5.3.......', '6..5.3..1---....'] },
    { n: 'Blues in dodici battute', d: 'Il giro che ogni musicista conosce: si parte e ci si capisce al volo.', ...SHUF, bpm: 112, tono: 45, giro: B12(45), scala: BLUES, voce: 'chit', mel: ['..5.6.7---5.....', '3.5.3.1---......', '................'] },
    { n: 'Swing veloce', d: 'Contrabbasso che cammina, piatto che corre, assoli a turno.', ...SWING, bpm: 176, tono: 43, giro: [[45, 'm7'], [38, '7'], [43, 'M7'], [40, '7']], scala: MAG, voce: 'sax', mel: ['5.6.7.6.5.3.....', '..4.3.2.3---....', '3.4.5.7.6.5.4.3.', '5---....2.3.....'] }],
  dj: [
    { n: 'Deep house', d: 'Cassa morbida e accordi caldi: il suono dell’aperitivo che si allunga.', ...HOUSE, bpm: 121, tono: 45, giro: [[45, 'm7'], [45, 'm7'], [41, 'M7'], [43, '7']], basso: 'R..R....R..5..8.', acc: '...x..x....x..x.', scala: PENTA_M, voce: 'pluck', mel: ['................', '..5..4..3.......', '................', '..3..4..5..7....'] },
    { n: 'Nu disco', d: 'Basso in ottava, chitarra ritmica: qui ci si alza dal tavolo.', ...HOUSE, bpm: 118, tono: 38, giro: [[38, 'm7'], [43, '7'], [36, 'M7'], [41, 'M7']], basso: 'R.8.R.8.R.8.R.8.', acc: 'x..x..x.x..x..x.', tasti: 'chit', scala: PENTA_M, voce: 'archi', mel: ['5-------6-------', '7---6---5-------', '4-------5-------', '3---4---5-------'] },
    { n: 'Afro house', d: 'Percussioni intrecciate e basso profondo, ipnotico.', ...HOUSE, bpm: 120, tono: 41, giro: [[41, 'm7'], [41, 'm7'], [44, 'M7'], [39, '7']], clap: '', perc: 'x..x..x...x.x...', basso: 'R.....R..R....a.', acc: '......x.........', tasti: 'pad', scala: PENTA_M, voce: 'pluck', mel: ['5..6..5.3..5....', '5..6..7.6..5....', '3..5..3.1..3....', '........5..6..7.'] }],
  natale: [
    { n: 'Soul acustico', d: 'Chitarra, contrabbasso e spazzole: i classici del soul, spogliati e vicini.', bpm: 92, sw: .1, tono: 43, giro: [[43, 'M7'], [40, 'm7'], [36, 'M7'], [38, '7']], cassa: 'x.......x.x.....', rull: '....o.......o...', hat: 'x.x.x.x.x.x.x.x.', basso: 'R.....R.5.....a.', suono: 'legno', acc: 'x..x..x.x..x..x.', tasti: 'chit', scala: MAG, voce: 'rhodes', mel: ['3.4.5---4.3.....', '..3.2.1---......', '3.4.5---6.5.....', '4---3---2---....'] },
    { n: 'Rhythm & blues', d: 'Il ritmo che spinge e la risposta dei fiati, da battere le mani.', bpm: 126, tono: 41, giro: [[41, '7'], [41, '7'], [46, '7'], [48, '7']], cassa: 'x.....x.x.......', rull: '....x.......x...', clap: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', sw8: .6, basso: 'R...3...5...6...', suono: 'legno', acc: '..x...x...x...x.', tasti: 'organo', scala: BLUES, voce: 'fiati', mel: ['................', '7..7........6.7.', '................', '7..7..6..5......'] },
    { n: 'Ballata in sei ottavi', d: 'Il lento da ultimo brindisi.', bpm: 62, passi: 12, tono: 36, giro: [[48, 'M7'], [45, 'm7'], [41, 'M7'], [43, '7']], cassa: 'x.....o.....', rull: '......x.....', hat: 'x.x.x.x.x.x.', basso: 'R.....5...a.', suono: 'legno', acc: 'x...x...x...', tasti: 'organo', arp: 1, scala: MAG, voce: 'sax', mel: ['3---4.5-----', '6---5.3-----', '4---5.6---5.', '5-----......'] }],
  blues: [
    { n: 'Shuffle', d: 'Il blues che fa battere il piede, con la chitarra che canta.', ...SHUF, bpm: 118, tono: 40, giro: B12(40), scala: BLUES, voce: 'chit', mel: ['5.5.6.7...6.5...', '..3.5.3.1---....', '................'] },
    { n: 'Jazz da club', d: 'Trio classico: piano elettrico, contrabbasso e spazzole.', ...SWING, bpm: 132, tono: 41, giro: [[43, 'm7'], [36, '7'], [41, 'M7'], [38, '7']], scala: MAG, voce: 'rhodes', mel: ['..5.6.7---6.5...', '3---..2.3.......', '1.2.3.5---4.3...', '2-------........'] },
    { n: 'Slow blues', d: 'Tempo lento, poche note, tutte pesate.', bpm: 58, passi: 12, tono: 45, giro: [[45, 'm7'], [50, 'm7'], [45, 'm7'], [40, '7']], cassa: 'x.....x.....', rull: '...x.....x..', hat: 'xxxxxxxxxxxx', basso: 'R..3..5..a..', suono: 'legno', acc: '..x.....x...', tasti: 'organo', scala: BLUES, voce: 'chit', mel: ['..567---5...', '3.1---......', '..5.67.8---.', '7.5---3.1---'] }],
  capodanno: [
    { n: 'Disco', d: 'Archi, basso in ottava e cassa dritta: la rampa verso mezzanotte.', ...HOUSE, bpm: 120, tono: 45, giro: [[45, 'm7'], [38, 'm7'], [43, '7'], [36, 'M7']], basso: 'R.8.R.8.R.8.R.8.', acc: '..x..x..x.x..x..', tasti: 'chit', scala: PENTA_M, voce: 'archi', mel: ['5---6---7-------', '8---7---6-------', '5---6---7---5---', '6-------........'] },
    { n: 'House da festa', d: 'Accordi di piano e battito pieno, per quando si balla.', ...HOUSE, bpm: 125, tono: 41, giro: [[41, 'm7'], [44, 'M7'], [39, '7'], [46, 'm7']], basso: '..R...R...R...R.', acc: 'x..x..x...x.x...', tasti: 'piano', scala: PENTA_M, voce: 'pluck', mel: ['................', '7.6.5...7.6.5...', '................', '5.6.7...8.7.5...'] },
    { n: 'Pop soul', d: 'Groove morbido da cena, prima che salgano i giri.', bpm: 98, sw: .12, tono: 38, giro: [[38, 'm7'], [43, '7'], [36, 'M7'], [45, 'm7']], cassa: 'x.....xx..x.....', rull: '....x.......x...', hat: 'x.x.x.x.x.x.x.xx', basso: 'R.....R...5..a..', suono: 'dita', acc: 'x.....x.........', tasti: 'rhodes', scala: PENTA_M, voce: 'rhodes', mel: ['..5.6.5---3.....', '..3.5.3---1.....', '..5.6.7---6.5...', '3-------........'] }],
  sulene: [
    { n: 'Funk', d: 'Basso e batteria al centro, fiati che rispondono.', ...FUNK, bpm: 108, tono: 40, giro: [[40, '7'], [40, '7'], [45, '7'], [40, '7']], basso: 'R...R.8..7R.5.a.', scala: BLUES, voce: 'fiati', mel: ['................', '..7.7..6.7......', '................', '5.6.7.7...6.5...'] },
    { n: 'Acid jazz', d: 'La scuola londinese: soul da ballare con accordi da jazz.', bpm: 112, sw: .1, tono: 38, giro: [[38, 'm7'], [43, '7'], [38, 'm7'], [46, 'M7']], cassa: 'x..x..x...x.....', rull: '....x..o....x..o', hat: 'x.xxx.xxx.xxx.xx', basso: 'R..5..7.8..7.5a.', suono: 'dita', acc: '..x..x....x..x..', tasti: 'rhodes', scala: DOR, voce: 'sax', mel: ['5.7.8---7.5.....', '..5.4.3---......', '5.7.8---9.8.7...', '5-------........'] },
    { n: 'Groove lento', d: 'Soul notturno: tutto rallenta e la voce prende la stanza.', bpm: 78, sw: .16, tono: 41, giro: [[46, 'm7'], [39, '7'], [44, 'M7'], [41, 'm7']], cassa: 'x......x..x.....', rull: '....x.......x...', hat: 'x.x.x.x.x.x.x.xx', basso: 'R......R..5...a.', suono: 'dita', acc: 'x......x........', tasti: 'rhodes', scala: PENTA_M, voce: 'sax', mel: ['..5.6---5.3.....', '1.3---..........', '..5.6.7---6.5...', '3-------........'] }],
};
const VOCI = { m7: [3, 7, 10, 14], 7: [4, 9, 10, 14], M7: [4, 7, 11, 14] }, TERZA = { m7: 3, 7: 4, M7: 4 }, SETT = { m7: 10, 7: 10, M7: 11 };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

// Libreria dei suoni: chiave 'jam-0' e così via.
export const SUONI = Object.fromEntries(Object.entries(BRANI).flatMap(([k, l]) => l.map((b, i) => [k + '-' + i, b])));

export function banda(cx, uscita) {
  const mix = cx.createGain(), comp = cx.createDynamicsCompressor(), tetto = cx.createGain(); mix.gain.value = .62;
  comp.threshold.value = -16; comp.ratio.value = 3.5; comp.attack.value = .008; comp.release.value = .16; tetto.gain.value = .8; mix.connect(comp).connect(tetto).connect(uscita);
  const sr = cx.sampleRate, eco = cx.createConvolver(), ir = cx.createBuffer(2, sr * 1.6 | 0, sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; }
  eco.buffer = ir; const ecoG = cx.createGain(); ecoG.gain.value = .5; eco.connect(ecoG).connect(mix);
  const rum = cx.createBuffer(1, sr, sr); { const d = rum.getChannelData(0); for (let i = 0; i < sr; i++) d[i] = Math.random() * 2 - 1; }
  const corde = {};
  // Ogni nota passa da qui: volume con attacco e rilascio, posizione, quota di riverbero.
  const via = (t, v, att, dur, ril, pan = 0, rv = .12) => {
    const g = cx.createGain(), p = cx.createStereoPanner(); p.pan.value = pan; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.setTargetAtTime(0, t + Math.max(att, dur), ril);
    g.connect(p).connect(mix); if (rv) { const s = cx.createGain(); s.gain.value = rv; p.connect(s).connect(eco); } return g;
  };
  const osc = (tipo, f, t, fine, dest, det = 0) => { const o = cx.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, t); o.detune.value = det; o.connect(dest); o.start(t); o.stop(fine); return o; };
  const filtro = (tipo, f, q, dest) => { const b = cx.createBiquadFilter(); b.type = tipo; b.frequency.value = f; b.Q.value = q; b.connect(dest); return b; };
  const soffio = (t, dur, dest) => { const s = cx.createBufferSource(); s.buffer = rum; s.loop = true; s.connect(dest); s.start(t, Math.random() * .8); s.stop(t + dur); };
  const S = {
    cassa(t, v) { const g = via(t, v, .002, .05, .07, 0, 0), o = osc('sine', 150, t, t + .5, g); o.frequency.exponentialRampToValueAtTime(48, t + .09); },
    rull(t, v) { const g = via(t, v * .55, .001, .02, .055, .05, .18); soffio(t, .4, filtro('highpass', 1700, .4, g)); const c = via(t, v * .4, .001, .02, .04, .05, .1); osc('triangle', 195, t, t + .3, c); },
    clap(t, v) { for (const d of [0, .011, .024]) soffio(t + d, .3, filtro('bandpass', 1500, .9, via(t + d, v * .5, .001, .01, d ? .06 : .01, -.05, .25))); },
    hat(t, v, ap) { soffio(t, ap ? .4 : .12, filtro('highpass', 7800, .5, via(t, v * .2, .001, .008, ap ? .07 : .018, .25, .03))); },
    ride(t, v) { soffio(t, .7, filtro('bandpass', 8200, 1.4, via(t, v * .24, .001, .02, .13, .3, .08))); const g = via(t, v * .014, .001, .02, .12, .3, .05); for (const f of [3170, 4610, 5230]) osc('square', f, t, t + .6, g); },
    perc(t, v, i) { const f = i % 3 ? 310 : 215, g = via(t, v * .4, .001, .02, .06, i % 2 ? .45 : -.45, .2), o = osc('sine', f * 1.4, t, t + .4, g); o.frequency.exponentialRampToValueAtTime(f, t + .03); },
    basso(t, m, dur, tipo) {
      const f = hz(m), g = via(t, tipo === 'legno' ? .52 : .4, .006, tipo === 'legno' ? Math.min(dur, .22) : dur * .8, tipo === 'legno' ? .13 : .03, 0, .03), b = filtro('lowpass', 700, tipo === 'synth' ? 4 : 1.2, g), fine = t + dur + .7;
      b.frequency.setValueAtTime(tipo === 'dita' ? 1500 : tipo === 'synth' ? 900 : 950, t); b.frequency.setTargetAtTime(tipo === 'synth' ? 240 : 300, t, .07);
      osc('sine', f, t, fine, g); osc(tipo === 'legno' ? 'triangle' : 'sawtooth', f, t, fine, b);
    },
    rhodes(t, m, dur, v = .13, pan = 0) {
      const f = hz(m), g = via(t, v, .003, Math.min(dur, .15), .12 + dur * .45, pan, .22), fine = t + dur * 2 + 1.4;
      const c = osc('sine', f, t, fine, g), mg = cx.createGain(); mg.gain.setValueAtTime(f * 1.5, t); mg.gain.setTargetAtTime(f * .22, t, .16); osc('sine', f, t, fine, mg); mg.connect(c.frequency);
      const tg = via(t, v * .13, .001, .01, .05, pan, .1); osc('sine', f * 7, t, t + .5, tg);
    },
    piano(t, m, dur) { const f = hz(m), g = via(t, .085, .002, .06, .16, 0, .15), b = filtro('lowpass', 4200, .5, g); b.frequency.setTargetAtTime(1300, t, .1); osc('sawtooth', f, t, t + 1.2, b, -4); osc('triangle', f, t, t + 1.2, b, 4); },
    organo(t, m, dur) { const f = hz(m), g = via(t, .042, .008, dur * .9, .04, -.2, .2); [[1, 1], [2, .7], [3, .4], [4, .22]].forEach(([k, a]) => { const h = cx.createGain(); h.gain.value = a; h.connect(g); osc('sine', f * k, t, t + dur + .4, h); }); },
    pad(t, m, dur) { const f = hz(m), g = via(t, .045, .25, dur, .5, 0, .5), b = filtro('lowpass', 900, .7, g); for (const d of [-9, 8]) osc('sawtooth', f, t, t + dur + 2.5, b, d); },
    // Corda pizzicata (Karplus-Strong), calcolata una volta per nota.
    chit(t, m, dur, v = .3, pan = -.25) {
      if (!corde[m]) { const n = Math.round(sr / hz(m)), b = cx.createBuffer(1, sr * 1.5 | 0, sr), d = b.getChannelData(0); let q = 0; for (let i = 0; i < n; i++) d[i] = q = q * .45 + (Math.random() * 2 - 1) * .55; for (let i = n; i < d.length; i++) d[i] = (d[i - n] + d[Math.max(0, i - n - 1)]) * .4982; corde[m] = b; }
      const s = cx.createBufferSource(); s.buffer = corde[m]; s.playbackRate.value = hz(m) * Math.round(sr / hz(m)) / sr; const g = via(t, v, .001, dur, .05, pan, .16); s.connect(filtro('highpass', 160, .5, g)); s.start(t); s.stop(t + Math.min(1.5, dur + .4));
    },
    sax(t, m, dur, v = .12) {
      const f = hz(m), g = via(t, v, .035, dur * .92, .05, .12, .32), b = filtro('lowpass', 900, 1.6, g), fine = t + dur + .4; b.frequency.setValueAtTime(700, t); b.frequency.linearRampToValueAtTime(2100, t + .07); b.frequency.setTargetAtTime(1500, t + .1, .2);
      const vb = cx.createGain(); vb.gain.setValueAtTime(0, t); vb.gain.linearRampToValueAtTime(dur > .3 ? 16 : 0, t + .35); osc('sine', 5.3, t, fine, vb); for (const [k, d] of [['sawtooth', -3], ['square', 4]]) { const o = osc(k, f * .97, t, fine, b, d); o.frequency.exponentialRampToValueAtTime(f, t + .045); vb.connect(o.detune); }
    },
    fiati(t, m, dur) { for (const [k, p] of [[0, -.3], [-5, .3], [-12, 0]]) { const g = via(t, .06, .015, Math.min(dur, .3), .04, p, .3), b = filtro('lowpass', 1000, 1, g); b.frequency.setValueAtTime(900, t); b.frequency.linearRampToValueAtTime(3200, t + .04); b.frequency.setTargetAtTime(1500, t + .06, .1); osc('sawtooth', hz(m + k), t, t + dur + .4, b, p * 20); } },
    archi(t, m, dur) { for (const k of [0, 12]) { const g = via(t, k ? .022 : .04, .09, dur, .16, k ? .3 : -.3, .45), b = filtro('lowpass', 3400, .5, g); for (const d of [-8, 0, 9]) osc('sawtooth', hz(m + k), t, t + dur + 1, b, d); } },
    pluck(t, m, dur) { const g = via(t, .13, .002, .05, .11, .2, .5), b = filtro('lowpass', 3500, 3, g); b.frequency.setTargetAtTime(500, t, .07); osc('sawtooth', hz(m), t, t + .9, b); osc('square', hz(m), t, t + .9, b, 7); },
  };
  const passi = (k) => k.passi || 16, durata = (k) => k.passi ? 60 / k.bpm / 6 : 60 / k.bpm / 4;
  const piega = (m, a) => { while (m < a) m += 12; while (m >= a + 12) m -= 12; return m; };
  // Mette in coda un passo del brano al tempo t.
  function passo(k, s, t) {
    const P = passi(k), D = durata(k), bat = s / P | 0, i = s % P, on = (r) => r && r[i] !== '.' && r[i] !== undefined ? (r[i] === 'o' ? .38 : 1) : 0;
    if (k.sw8 && i % 4 === 2) t += D * 4 * .165 * k.sw8; if (k.sw && i % 2) t += D * k.sw * 2; t += Math.random() * .004;
    const [fond, tipo] = k.giro[bat % k.giro.length], pross = k.giro[(bat + 1) % k.giro.length][0], entra = bat >= 1, tutto = bat >= 2;
    let v; if ((v = on(k.cassa))) S.cassa(t, .85 * v); if (entra && (v = on(k.rull))) S.rull(t, .75 * v); if (entra && (v = on(k.clap))) S.clap(t, .6 * v);
    if ((v = on(k.hat))) S.hat(t, (i % 4 ? .7 : 1) * v, k.aperto || k.hat[i] === 'o'); if ((v = on(k.ride))) S.ride(t, i % 4 ? .7 : 1); if (on(k.perc)) S.perc(t, .8, i);
    const b = k.basso[i]; if (b !== '.') { let n = i + 1; while (n < P && k.basso[n] === '.') n++; const r = piega(fond, 31), m = b === 'a' ? piega(pross, 31) - 1 : r + { R: 0, 3: TERZA[tipo], 5: 7, 6: 9, 7: SETT[tipo], 8: 12 }[b]; S.basso(t, m, Math.min((n - i) * D, D * 6), k.suono); }
    if (on(k.acc)) { const v4 = VOCI[tipo].map((x) => piega(fond + x, 55)).sort((x, y) => x - y); if (k.arp) S.chit(t, v4[(i / 4 | 0) % 4], .9, .22);
      const dur = k.tasti === 'pad' ? D * 16 : k.tasti === 'organo' ? D * (k.passi ? 4 : 1.6) : k.tasti === 'chit' ? D * (k.suono === 'legno' ? 3 : .9) : D * 3; v4.forEach((m, j) => S[k.tasti](t + (k.tasti === 'chit' ? j * .007 : 0), m, dur, k.tasti === 'chit' ? .15 : .1)); }
    if (tutto) { const r = k.mel[(bat - 2) % k.mel.length], c = r[i]; if (c >= '1' && c <= '9') { let n = i + 1; while (n < P && r[n] === '-') n++; const m = piega(k.tono, 60) + k.scala[c - 1]; S[k.voce](t, m, (n - i) * D * 1.05, k.voce === 'chit' ? .4 : k.voce === 'rhodes' ? .2 : undefined, .1); } }
  }
  return { passo, passi, durata, battute: (k) => { const g = k.giro.length, d = passi(k) * durata(k); return 2 + g * Math.max(1, Math.round(28 / d / g)); }, tetto };
}

// Lettore: suona i brani di una serata uno dopo l'altro, poi ricomincia. elenco(chiave) dice quali sono.
export function creaLettore(cambio, elenco) {
  let cx, an, dati, b, notte = null, fermo = false, i = 0, s = 0, t = 0, timer = 0, inizio = 0;
  const lista = () => elenco(notte);
  function avvia() { const k = lista()[i]; s = 0; t = inizio = cx.currentTime + .08; b.tetto.gain.cancelScheduledValues(0); b.tetto.gain.setValueAtTime(.8, cx.currentTime); clearInterval(timer); timer = setInterval(giro, 40); giro(); cambio(notte, i); return k; }
  function giro() {
    const k = lista()[i], tot = b.battute(k) * b.passi(k);
    if (t < cx.currentTime - .3) { inizio += cx.currentTime + .05 - t; t = cx.currentTime + .05; }
    while (s < tot && t < cx.currentTime + .22) { b.passo(k, s, t); s++; t += b.durata(k); }
    if (s >= tot && cx.currentTime > t + .9) { i = (i + 1) % lista().length; avvia(); }
  }
  // Banda nuova a ogni cambio, così le note già in coda si spengono subito.
  function nuova() { if (b) { const v = b.tetto; v.gain.cancelScheduledValues(0); v.gain.setTargetAtTime(0, cx.currentTime, .05); setTimeout(() => v.disconnect(), 500); } b = banda(cx, an); }
  document.addEventListener('visibilitychange', () => { if (cx && notte && !fermo) document.hidden ? cx.suspend() : cx.resume(); });
  return {
    suona(n, k = 0) { if (!cx) { cx = new (window.AudioContext || window.webkitAudioContext)(); an = cx.createAnalyser(); an.fftSize = 512; an.smoothingTimeConstant = .55; dati = new Uint8Array(an.frequencyBinCount); an.connect(cx.destination); } fermo = false; cx.resume(); notte = n; i = k; nuova(); avvia(); },
    ferma() { if (!notte) return; clearInterval(timer); notte = null; fermo = false; cx.resume(); b.tetto.gain.setTargetAtTime(0, cx.currentTime, .08); cambio(null, 0); },
    // Pausa e ripresa dallo stesso punto.
    pausa() { if (!notte) return; fermo = !fermo; fermo ? cx.suspend() : cx.resume(); cambio(notte, i); },
    get fermo() { return fermo; },
    get notte() { return notte; }, get brano() { return i; },
    avanza() { if (!notte) return 0; const k = lista()[i]; return Math.min(1, Math.max(0, (cx.currentTime - inizio) / (b.battute(k) * b.passi(k) * b.durata(k)))); },
    // Colpo dei bassi, da 0 a 1: muove luci e led della sala.
    colpo() { if (!notte || fermo) return 0; an.getByteFrequencyData(dati); return Math.max(0, (dati[1] + dati[0]) / 510 - .45) / .55; },
  };
}
