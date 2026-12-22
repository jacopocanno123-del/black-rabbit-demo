// La sala in 3D: palco, muschio, cantina, bancone e tavoli, tutto costruito in codice.
import * as T from 'three';
import { TAVOLI } from './dati.js';
import { manifesto } from './locandina.js';

const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = (x, y, z) => new T.Vector3(x, y, z);

function tela(w, h, disegna) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  disegna(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function creaSala(canvas) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.4;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const scena = new T.Scene(); scena.background = new T.Color(0x161618); scena.fog = new T.Fog(0x161618, 26, 52);
  const cam = new T.PerspectiveCamera(42, 1, .1, 60);

  // Pezzi ripetuti: una sola draw call per ogni forma.
  const lotti = [];
  const lotto = (geo, mat, ombra) => { const l = { geo, mat, m: [], ombra }; lotti.push(l); return l; };
  const o = new T.Object3D();
  const metti = (l, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) => { o.rotation.order = 'YXZ'; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.set(sx, sy, sz); o.updateMatrix(); l.m.push(o.matrix.clone()); };
  const M = (color, roughness = .8, metalness = 0, extra = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const mesh = (geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); scena.add(m); return m; };

  const ottone = M(0xc99b4d, .32, .55, { emissive: 0x3a2508 });
  const nero = M(0x0d0d10, .45, .2), marmo = M(0x1b1b20, .18, .25), velluto = M(0xcdbfae, .95), blu = M(0x1c43b8, .8, 0, { emissive: 0x04103a });
  const cubo = new T.BoxGeometry(1, 1, 1), cil = new T.CylinderGeometry(1, 1, 1, 20);

  // Pavimento in legno
  const legno = tela(1024, 1024, (g, w, h) => {
    for (let i = 0; i < 16; i++) for (let j = -1; j < 4; j++) {
      const l = 20 + Math.random() * 11, y = j * 300 + (i * 137) % 300;
      g.fillStyle = `hsl(${22 + Math.random() * 6} 42% ${l}%)`; g.fillRect(i * 64, y, 63, 299);
      g.globalAlpha = .16; g.fillStyle = '#120804';
      for (let k = 0; k < 9; k++) g.fillRect(i * 64 + Math.random() * 62, y, 1 + Math.random() * 2, 299);
      g.globalAlpha = 1;
    }
  });
  legno.wrapS = legno.wrapT = T.RepeatWrapping; legno.repeat.set(4, 4);
  const pav = mesh(new T.PlaneGeometry(15.4, 16), new T.MeshStandardMaterial({ map: legno, roughness: .42, metalness: .05 }), 0, 0, .6);
  pav.rotation.x = -Math.PI / 2; pav.receiveShadow = true;

  // Fondo a listelli scuri
  mesh(new T.PlaneGeometry(15.4, 4.8), M(0x0b0b0e), 0, 2.4, -6.98);
  const listelli = lotto(cubo, M(0x1b1b20, .7));
  for (let x = -7.6; x <= 7.6; x += .16) metti(listelli, x, 2.4, -6.93, 0, .075, 4.8, .08);

  // Palco
  const palco = mesh(new T.CylinderGeometry(4.3, 4.3, .36, 64, 1, false, -Math.PI / 2, Math.PI), M(0x111114, .3), 0, .18, -6.9);
  palco.receiveShadow = true;
  const bordo = mesh(new T.TorusGeometry(4.31, .022, 8, 90, Math.PI), new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), 0, .3, -6.9); bordo.rotation.x = Math.PI / 2;

  // Sul palco: batteria per i live, console per i DJ set
  const tamburo = M(0x16161b, .25, .4), piatto = M(0xd8b26a, .3, .6), asta = M(0x9b9ba2, .35, .7);
  const live = new T.Group(), dj = new T.Group(); scena.add(live, dj);
  const s = (G, geo, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz); m.castShadow = true; G.add(m); };
  const neon = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), palla = new T.SphereGeometry(1, 20, 14);
  live.position.x = -.4; dj.scale.setScalar(.75); dj.position.set(0, .09, -1.19);
  s(live, cil, tamburo, 2.35, .72, -5.3, .36, .42, .36, Math.PI / 2); s(live, cil, neon, 2.35, .72, -5.08, .33, .01, .33, Math.PI / 2);
  s(live, cil, tamburo, 2.02, 1.12, -5.32, .19, .24, .19, .25); s(live, cil, tamburo, 2.62, 1.12, -5.32, .19, .24, .19, .25);
  s(live, cil, tamburo, 3.02, .8, -5.25, .25, .36, .25); s(live, cil, tamburo, 1.66, .86, -5.12, .21, .15, .21);
  for (const [x, y] of [[1.45, 1.42], [3.2, 1.5]]) { s(live, cil, piatto, x, y, -5.45, .31, .012, .31, .22, 0, x > 2 ? -.2 : .2); s(live, cil, asta, x, y / 2 + .17, -5.45, .012, y - .36, .012); }
  for (const x of [-1.9, .3]) { s(live, cil, asta, x, .98, -4.1, .012, 1.24, .012); s(live, cil, asta, x, .37, -4.1, .14, .02, .14); s(live, palla, nero, x, 1.64, -4.1, .045, .07, .045); }
  s(dj, cubo, nero, 0, .86, -4.75, 2.5, 1, .7); s(dj, cubo, M(0x222228, .3, .4), 0, 1.39, -4.75, 2.6, .06, .8);
  for (let i = 0; i < 5; i++) s(dj, cubo, neon, 0, .5 + i * .18, -4.39, 2.3 - i * .1, .025, .02);
  for (const x of [-.75, .75]) { s(dj, cil, tamburo, x, 1.45, -4.75, .26, .05, .26); s(dj, cil, neon, x, 1.48, -4.75, .06, .02, .06); } s(dj, cubo, tamburo, 0, 1.46, -4.75, .5, .08, .5);
  for (const x of [-4.9, 4.9]) for (const y of [.75, 1.75]) { const c = new T.Group(); c.add(new T.Mesh(cubo, nero)); c.position.set(x, y, -5.9); c.scale.set(.9, .96, .8); scena.add(c); const con = mesh(new T.CylinderGeometry(.3, .3, .02, 32), M(0x2a2a30, .5), x, y, -5.49); con.rotation.x = Math.PI / 2; }

  // Led wall animato: due colori che si muovono, diversi per ogni serata
  const uni = { t: { value: 0 }, a: { value: new T.Color(0x2a5bff) }, b: { value: new T.Color(0xff2fa8) }, k: { value: 0 } };
  const wall = new T.ShaderMaterial({
    uniforms: uni, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform float t,k;uniform vec3 a,b;
    void main(){vec2 p=u*vec2(3.1,1.);vec2 q=floor(p*70.)/70.;
    float f=sin(q.x*2.1+t*.5+sin(q.y*3.2-t*.35)*1.5)+sin(q.y*3.8-t*.42+sin(q.x*1.7+t*.28)*1.7);
    float m=smoothstep(-1.7,1.7,f);vec3 c=mix(a,b,m)*(.25+.95*smoothstep(-.1,1.5,abs(f)));
    vec2 g=fract(p*70.)-.5;c*=.6+.55*smoothstep(.62,.2,length(g));gl_FragColor=vec4(c*k,1.);
    #include <colorspace_fragment>
    }` });
  mesh(new T.PlaneGeometry(11.6, 3.75), wall, 0, 2.32, -6.86);
  const quadro = new T.Group(); quadro.position.set(0, 2.62, -6.5); scena.add(quadro);
  const mLoc = new T.MeshBasicMaterial({ toneMapped: false, color: 0x000000 });
  const foglio = new T.Mesh(new T.PlaneGeometry(1, 1), mLoc); foglio.position.z = .035;
  const cornice = new T.Mesh(cubo, new T.MeshBasicMaterial({ color: 0x08080a })); quadro.add(cornice, foglio);
  const alone = tela(256, 256, (g) => { const a = g.createRadialGradient(128, 128, 0, 128, 128, 128); a.addColorStop(0, 'rgba(255,255,255,1)'); a.addColorStop(.25, 'rgba(255,255,255,.42)'); a.addColorStop(.6, 'rgba(255,255,255,.09)'); a.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = a; g.fillRect(0, 0, 256, 256); });
  const luceMat = (color, opacity) => new T.MeshBasicMaterial({ map: alone, color, opacity, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false });

  // Fasci di luce dalle teste mobili
  const sfuma = tela(4, 256, (g) => { const a = g.createLinearGradient(0, 0, 0, 256); a.addColorStop(0, '#fff'); a.addColorStop(.35, '#555'); a.addColorStop(1, '#000'); g.fillStyle = a; g.fillRect(0, 0, 4, 256); });
  const fasci = []; const geoF = new T.CylinderGeometry(.03, .5, 7, 24, 1, true); geoF.translate(0, -3.5, 0);
  for (let i = 0; i < 8; i++) { const m = new T.Mesh(geoF, new T.MeshBasicMaterial({ map: sfuma, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, opacity: .3, fog: false })); m.position.set(-4.9 + i * 1.4, 4.7, -5.9); scena.add(m); fasci.push(m); }

  // Parete di muschio con il loro coniglio
  const mus = tela(512, 512, (g, w, h) => { g.fillStyle = '#4f6a17'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `hsl(${70 + Math.random() * 20} 62% ${16 + Math.random() * 34}%)`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 5, 0, 7); g.fill(); } });
  const pannello = mesh(new T.PlaneGeometry(4.2, 3.6), new T.MeshStandardMaterial({ map: mus, roughness: 1, emissive: 0xffffff, emissiveMap: mus, emissiveIntensity: .38 }), -7.62, 2, -.6); pannello.rotation.y = Math.PI / 2;
  const car = new T.TextureLoader();
  const logo = car.load('img/logo.png'); logo.colorSpace = T.SRGBColorSpace;
  const con = mesh(new T.PlaneGeometry(1.35, 2.55), new T.MeshBasicMaterial({ map: logo, transparent: true }), -7.56, 2.05, -.6); con.rotation.y = Math.PI / 2;
  mesh(new T.PlaneGeometry(16, 4.8), M(0x131317), -7.7, 2.4, .6).rotation.y = Math.PI / 2;

  // Cantina retroilluminata a destra
  mesh(new T.PlaneGeometry(16, 4.8), M(0x131317), 7.7, 2.4, .6).rotation.y = -Math.PI / 2;
  const caldo = tela(256, 256, (g, w, h) => { const a = g.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#ffdf9e'); a.addColorStop(.5, '#d98c34'); a.addColorStop(1, '#6b3410'); g.fillStyle = a; g.fillRect(0, 0, w, h); });
  const vet = mesh(new T.PlaneGeometry(6.4, 2.9), new T.MeshBasicMaterial({ map: caldo, color: 0xa08a70 }), 7.62, 1.75, -.6); vet.rotation.y = -Math.PI / 2;
  const mont = lotto(cubo, M(0x3a2414, .6)), bott = lotto(new T.CylinderGeometry(.045, .05, .3, 8), M(0x0b1d12, .25, .1)), collo = lotto(new T.CylinderGeometry(.016, .022, .13, 6), M(0x0b1d12, .25, .1));
  for (let i = 0; i <= 5; i++) metti(mont, 7.52, 1.75, -3.8 + i * 1.28, 0, .2, 2.95, .07);
  for (let j = 0; j <= 5; j++) { metti(mont, 7.52, .3 + j * .58, -.6, 0, .2, .035, 6.4); if (j < 5) for (let k = 0; k < 38; k++) if (k % 8 !== 0) { const z = -3.7 + k * .168; metti(bott, 7.5, .47 + j * .58, z); metti(collo, 7.5, .68 + j * .58, z); } }

  // Edera in alto
  const foglia = lotto(new T.PlaneGeometry(.17, .11), M(0x5d8a2c, .9, 0, { side: T.DoubleSide, emissive: 0x14240a }));
  for (let i = 0; i < 1500; i++) { const d = i % 2 ? 1 : -1; metti(foglia, d * (7.35 - Math.random() * .35), 3.95 - Math.random() ** 2 * (d < 0 ? .5 : .8), -4.2 + Math.random() * 7.2, Math.random() * 6, 1, 1, 1, Math.random() * 6); }

  // Bancone con pannelli luminosi
  mesh(new T.BoxGeometry(9.6, .08, .8), marmo, 0, 1.14, 6.3);
  mesh(new T.BoxGeometry(9.4, 1.1, .55), nero, 0, .55, 6.35);
  const onice = tela(128, 256, (g, w, h) => { g.fillStyle = '#ffdc9c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${190 + Math.random() * 60},${120 + Math.random() * 60},60,.1)`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 14, 0, 7); g.fill(); } });
  const pan = lotto(new T.PlaneGeometry(.7, .92), new T.MeshBasicMaterial({ map: onice, color: 0xe0c49a }));
  for (let i = 0; i < 12; i++) metti(pan, -4.35 + i * .79, .55, 6.06, Math.PI);

  // Lampade ad anello
  const anelloMat = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const anello = lotto(new T.TorusGeometry(.62, .028, 8, 60), anelloMat), filo = lotto(cubo, nero);
  [[-3.4, -.2], [0, 1.4], [3.4, -.2], [-3.4, 4], [3.4, 4]].forEach(([x, z]) => { metti(anello, x, 3.35, z, 0, 1, 1, 1, Math.PI / 2); metti(filo, x + .6, 4, z, 0, .008, 1.3, .008); metti(filo, x - .6, 4, z, 0, .008, 1.3, .008); });

  // Tavoli e sedie
  const piano = lotto(cubo, marmo, 1), tondo = lotto(cil, marmo, 1), gamba = lotto(cil, nero), base = lotto(cubo, nero), seduta = lotto(new T.CylinderGeometry(.24, .22, .09, 18), velluto, 1), sedutaB = lotto(new T.CylinderGeometry(.21, .19, .09, 18), blu, 1);
  const geoS = new T.CylinderGeometry(.27, .24, .32, 18, 1, true, -Math.PI * .5, Math.PI);
  const schien = lotto(geoS, M(0xcdbfae, .95, 0, { side: T.DoubleSide }), 1), schienB = lotto(geoS, M(0x1c43b8, .8, 0, { side: T.DoubleSide, emissive: 0x04103a }), 1);
  const zampa = lotto(new T.CylinderGeometry(.011, .011, 1, 6), ottone), giro = lotto(new T.TorusGeometry(.262, .012, 6, 24, Math.PI), ottone);
  const lampB = lotto(new T.CylinderGeometry(.02, .055, .2, 12), nero), lampT = lotto(new T.CylinderGeometry(.05, .075, .1, 16), new T.MeshBasicMaterial({ color: 0xffd896 }));
  const vetro = lotto(new T.CylinderGeometry(.036, .022, .085, 12, 1, true), new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .32, roughness: .05, side: T.DoubleSide, depthWrite: false })), stelo = lotto(new T.CylinderGeometry(.004, .004, .09, 5), new T.MeshBasicMaterial({ color: 0x9a8f7c }));
  // ang: direzione verso cui guarda chi è seduto (0 = verso il palco)
  const sedia = (x, z, ang, bar) => {
    const h = bar ? .74 : .46;
    metti(bar ? sedutaB : seduta, x, h, z);
    metti(bar ? schienB : schien, x, h + .2, z, ang);
    metti(giro, x, h + .36, z, ang, 1, 1, 1, Math.PI / 2);
    for (const [a, b] of [[-.16, -.16], [.16, -.16], [-.16, .16], [.16, .16]]) metti(zampa, x + a, h / 2, z + b, 0, 1, h, 1);
  };
  const calice = (x, y, z) => { metti(vetro, x, y + .13, z); metti(stelo, x, y + .045, z); };
  const chiazze = {};
  for (const t of TAVOLI) {
    const { x, z, zona } = t; let y = .75;
    if (zona === 'palco') { metti(tondo, x, y, z, 0, .37, .035, .37); metti(gamba, x, y / 2, z, 0, .035, y, .035); metti(gamba, x, .012, z, 0, .22, .024, .22); sedia(x - .6, z + .12, -.5); sedia(x + .6, z + .12, .5); calice(x - .19, y, z + .07); calice(x + .19, y, z + .07); }
    else if (zona === 'sala') { metti(piano, x, y, z, 0, .82, .04, .9); metti(gamba, x, y / 2, z, 0, .045, y, .045); metti(base, x, .015, z, 0, .5, .03, .5); for (const d of [-.24, .26]) { sedia(x - .68, z + d, -Math.PI / 2); sedia(x + .68, z + d, Math.PI / 2); calice(x - .24, y, z + d); calice(x + .24, y, z + d); } }
    else if (zona === 'prive') { metti(piano, x, y, z, 0, .9, .045, 2.3); for (const d of [-.75, .75]) { metti(gamba, x, y / 2, z + d, 0, .045, y, .045); metti(base, x, .015, z + d, 0, .5, .03, .5); } for (const d of [-.84, -.28, .28, .84]) { sedia(x - .72, z + d, -Math.PI / 2); sedia(x + .72, z + d, Math.PI / 2); calice(x - .27, y, z + d); calice(x + .27, y, z + d); } }
    else { y = 1.05; metti(tondo, x, y, z, 0, .34, .035, .34); metti(gamba, x, y / 2, z, 0, .03, y, .03); metti(gamba, x, .012, z, 0, .2, .024, .2); sedia(x - .55, z + .1, -.4, 1); sedia(x + .55, z + .1, .4, 1); calice(x - .17, y, z + .05); calice(x + .17, y, z + .05); }
    t.y = y;
    metti(lampB, x, y + .11, z - .08); metti(lampT, x, y + .25, z - .08);
    const q = zona === 'prive' ? 3.2 : 2.1;
    const m = mesh(new T.PlaneGeometry(q, q), luceMat(0xffb35c, .34), x, y + .03, z); m.rotation.x = -Math.PI / 2; chiazze[t.id] = m.material;
    const sp = new T.Sprite(new T.SpriteMaterial({ map: alone, color: 0xffc070, opacity: .6, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); sp.position.set(x, y + .25, z - .08); sp.scale.setScalar(.55); scena.add(sp); t.sp = sp.material;
  }
  for (const l of lotti) { const im = new T.InstancedMesh(l.geo, l.mat, l.m.length); l.m.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = !!l.ombra; im.receiveShadow = !!l.ombra; im.frustumCulled = false; scena.add(im); l.im = im; }

  // Luci
  const cielo = new T.HemisphereLight(0xffe9d6, 0x2a2a34, 1.35); scena.add(cielo);
  const faro = new T.SpotLight(0xffd9a8, 120, 16, .62, .6, 1.6); faro.position.set(0, 5.4, .4); faro.target.position.set(0, .9, -5.6); faro.castShadow = true; faro.shadow.mapSize.set(1024, 1024); faro.shadow.bias = -.002; scena.add(faro, faro.target);
  const tinta = new T.PointLight(0xff9a4a, 26, 11, 1.7); tinta.position.set(-3.4, 2.8, -4.4); scena.add(tinta);
  const tinta2 = new T.PointLight(0xff2fa8, 26, 13, 1.6); tinta2.position.set(3.4, 2.8, -4.4); scena.add(tinta2);
  const bar = new T.PointLight(0xffc27a, 16, 7, 1.7); bar.position.set(0, .9, 5.4); scena.add(bar);
  const verde = new T.PointLight(0xa9c25a, 12, 6, 1.7); verde.position.set(-6.4, 2.4, -.6); scena.add(verde);
  const vino = new T.PointLight(0xffa850, 14, 6, 1.7); vino.position.set(6.4, 2, -.6); scena.add(vino);
  const sel = new T.PointLight(0xffc27a, 0, 3.4, 1.6); scena.add(sel);

  // Camera: ogni vista ha posizione, punto guardato e apertura.
  let w = 1, h = 1; const stretto = () => w / h < .85;
  const viste = {
    entra: () => ({ p: V(0, 1.7, 4.6), g: V(0, 2, -6), f: 46, l: .16 }),
    serata: () => stretto() ? { p: V(0, 1.75, 2.6), g: V(0, .35, -6.5), f: 50, l: 1 } : { p: V(-.9, 1.62, .9), g: V(-1.75, 1.72, -6.5), f: 42, l: 1 },
    tavolo: () => { const a = w / h, basso = !stretto() && h < 740; const k = stretto() ? Math.min(2.3, 1.06 / a) : Math.max(basso ? 1.25 : 1.05, 1.58 / a); return { p: V(0, 9.8 * k, 8.4 * k + .6), g: V(0, 0, stretto() ? 2.6 : basso ? 3.2 : 2.1), f: 44, l: 1 }; },
    vista: (t) => { const lungo = t.zona === 'prive' ? 1.55 : t.zona === 'sala' ? 1.02 : .78; const p = V(t.x * .97, t.zona === 'bancone' ? 1.52 : 1.24, t.z + lungo); return { p, g: V(stretto() ? 0 : -.5, stretto() ? 1.15 : 1.42, -6.5), f: stretto() ? 62 : 48, l: .92 }; },
  };
  let vista = viste.entra(), da = null, t0 = 0, dur = 0, luce = fermo ? 1 : 0, nome = 'entra', arg;
  const pos = vista.p.clone(), gua = vista.g.clone(); cam.fov = vista.f;
  const ease = (x) => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  function vai(n, a, subito) {
    nome = n; arg = a; anello.im.visible = filo.im.visible = n !== 'tavolo'; fasci.forEach((m) => { m.visible = n !== 'tavolo'; }); vista = viste[n](a);
    da = { p: pos.clone(), g: gua.clone(), f: cam.fov }; t0 = performance.now(); dur = fermo || subito ? 0 : 1900;
    if (n === 'vista') { sel.position.set(a.x, a.y + .5, a.z); sel.intensity = 5; } else sel.intensity = 0;
    sveglia();
  }

  // Cambio locandina: il quadro fa mezzo giro e torna con quella nuova.
  let giroT = 0, prossima = null; r.shadowMap.autoUpdate = false; const cache = {};
  const bianco = new T.Color(0xffffff), caldoC = new T.Color(0xffb35c);
  function mostra(tex, n) {
    const im = tex.image, a = im.width / im.height, H = Math.min(3.15, 2.55 / a), W = H * a;
    foglio.scale.set(W, H, 1); cornice.scale.set(W + .07, H + .07, .05); mLoc.map = tex; mLoc.color.set(0xffffff); mLoc.needsUpdate = true;
    tinta.color.set(n.luce); tinta2.color.set(n.luce2); uni.a.value.set(n.luce); uni.b.value.set(n.luce2); bordo.material.color.set(n.luce2); neon.color.set(n.luce2).lerp(bianco, .25);
    fasci.forEach((m, i) => m.material.color.set(i % 2 ? n.luce2 : n.luce)); live.visible = n.palco === 'live'; dj.visible = !live.visible; r.shadowMap.needsUpdate = true; anelloMat.color.set(n.luce).lerp(bianco, .55);
    for (const t of TAVOLI) { chiazze[t.id].color.set(n.luce).lerp(caldoC, .45); }
  }
  async function serata(n) {
    const k = n.chiave; if (!cache[k]) cache[k] = (n.img && await car.loadAsync(n.img).then((t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }).catch(() => null)) || (() => { const t = new T.CanvasTexture(manifesto(n)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })();
    prossima = [cache[k], n]; giroT = performance.now();
    if (fermo || !mLoc.map) { mostra(...prossima); prossima = null; giroT = 0; }
    sveglia();
  }
  function liberi(ids) { for (const t of TAVOLI) { const on = ids.has(t.id); chiazze[t.id].opacity = on ? .4 : .05; t.sp.opacity = on ? .65 : .12; } sveglia(); }

  let mx = 0, my = 0, ox = 0, oy = 0;
  if (!fermo && matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { mx = e.clientX / w - .5; my = e.clientY / h - .5; });
  function misura() { w = innerWidth; h = innerHeight; r.setPixelRatio(Math.min(devicePixelRatio, w < 760 ? 1.6 : 1.75)); r.setSize(w, h, false); cam.aspect = w / h; vai(nome, arg, true); }
  const v3 = V(0, 0, 0); let gira = false, suFrame = () => { }, colpo = 0;
  function sveglia() { if (!gira) { gira = true; requestAnimationFrame(passo); } }
  function passo(now) {
    if (document.hidden || document.body.classList.contains('staff')) { gira = false; return; }
    const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = ease(Math.max(0, k));
    if (da) { pos.lerpVectors(da.p, vista.p, e); gua.lerpVectors(da.g, vista.g, e); cam.fov = da.f + (vista.f - da.f) * e; if (k === 1) da = null; }
    luce += (vista.l - luce) * (fermo ? 1 : .035);
    cielo.intensity = .12 + .5 * luce; faro.intensity = 45 * luce; quadro.visible = luce > .2; tinta.intensity = tinta2.intensity = (14 + 34 * luce) * (1 + colpo * .9); uni.k.value = .16 + (nome === 'serata' ? .5 : .62) * luce * (1 + colpo * .55); bar.intensity = 16 * luce; if (!fermo) uni.t.value = now / 1000;
    fasci.forEach((m, i) => { const q = fermo ? i : now / 1000 * .55 + i * .9; m.rotation.z = Math.sin(q) * .5; m.rotation.x = -.5 + Math.cos(q * .7) * .28; m.material.opacity = .2 + .12 * Math.sin(q * 1.6) + colpo * .34; }); verde.intensity = 12 * luce; vino.intensity = 14 * luce; mLoc.color.setScalar(mLoc.map ? Math.max(0, luce - .16) / .84 : 0);
    if (giroT) { const g = Math.min(1, (now - giroT) / 900), a = ease(g); if (prossima && g > .5) { mostra(...prossima); prossima = null; } quadro.rotation.y = g < .5 ? a * Math.PI : (a - 1) * Math.PI; if (g === 1) { giroT = 0; quadro.rotation.y = 0; } }
    ox += (mx - ox) * .05; oy += (my - oy) * .05;
    const amp = nome === 'vista' ? .35 : .5;
    cam.position.set(pos.x + ox * amp, pos.y - oy * amp * .4, pos.z); cam.lookAt(gua); cam.updateProjectionMatrix();
    r.render(scena, cam); const c = suFrame() || 0; if (!fermo) colpo = Math.max(c, colpo * .88);
    if (fermo && !da && !giroT) { gira = false; return; }
    requestAnimationFrame(passo);
  }
  document.addEventListener('visibilitychange', sveglia); addEventListener('resize', misura);
  misura(); sveglia();
  return {
    vai, serata, liberi, sveglia, ogniFrame: (f) => { suFrame = f; },
    proietta: (t) => { v3.set(t.x, t.y + .1, t.z).project(cam); return [(v3.x + 1) / 2 * w, (1 - v3.y) / 2 * h]; },
  };
}
