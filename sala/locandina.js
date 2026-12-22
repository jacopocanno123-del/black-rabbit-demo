// Locandina automatica, nei colori della serata, quando non ne è stata caricata una.
const logo = new Image(), occhi = new Image(); logo.src = 'img/logo.png'; occhi.src = 'img/occhi.png';
export const pronta = Promise.all([logo.decode().catch(() => { }), occhi.decode().catch(() => { }), document.fonts.load('800 100px Archivo'), document.fonts.load('600 30px Archivo')]);
const fatte = {};
export function manifesto(n) {
  if (fatte[n.chiave]) return fatte[n.chiave];
  const c = document.createElement('canvas'); c.width = 800; c.height = 1000; const g = c.getContext('2d'), f = (p) => `800 ${p}px Archivo`, titolo = n.titolo || 'Nuova serata';
  g.fillStyle = n.luce; g.fillRect(0, 0, 800, 1000);
  const alo = (x, y, r, col) => { const a = g.createRadialGradient(x, y, 0, x, y, r); a.addColorStop(0, col); a.addColorStop(1, col + '00'); g.fillStyle = a; g.fillRect(0, 0, 800, 1000); };
  alo(720, 180, 720, n.luce2); alo(60, 980, 640, '#08080a'); alo(400, 420, 330, '#ffffff');
  if (logo.naturalWidth) { g.drawImage(logo, 246, 70, 308, 581); if (occhi.naturalWidth) { g.shadowColor = '#ff2a1a'; g.shadowBlur = 26; g.drawImage(occhi, 246, 70, 308, 581); g.shadowBlur = 0; } }
  g.fillStyle = '#fff'; g.fontStretch = 'expanded';
  const righe = []; let r = '', dim = 104; g.font = f(dim);
  while (dim > 30 && Math.max(...titolo.split(' ').map((p) => g.measureText(p).width)) > 700) g.font = f(dim -= 4);
  for (const p of titolo.split(' ')) { if (r && g.measureText(r + ' ' + p).width > 710) { righe.push(r); r = p; } else r = r ? r + ' ' + p : p; } righe.push(r);
  righe.forEach((t, i) => g.fillText(t, 44, 890 - (righe.length - 1 - i) * dim * .92));
  g.font = '600 32px Archivo'; g.fillText(`${n.sett} ${n.g} ${n.mese}`, 48, 950); g.textAlign = 'right'; g.fillText('dalle ' + n.turni[0][0], 752, 950);
  return fatte[n.chiave] = c;
}
export const locandina = (n) => n.img || manifesto(n).toDataURL('image/jpeg', .85);
// Se una locandina caricata non si apre, si mostra quella automatica.
export function mostra(img, n) { img.onerror = () => { img.onerror = null; img.src = manifesto(n).toDataURL('image/jpeg', .85); }; img.src = locandina(n); }
