// LA PETITE GARDIENNE — fiction originale. Phare des Trois-Soupirs, une nuit de tempête.
//
// SYNOPSIS DE BOUCLE (48 s de scène, ≈ 77 s à l'écran avec TL.slow = 1,6)
//  0.0 –  5.9  livre fermé, couverture, introduction, la double page se dresse (bookShots)
//  5.6 – 14.6  construction : la mer se lève rang par rang (cartes découpées, comme au théâtre de papier), le rocher
//              s'empile, la tour tombe tronçon par tronçon, l'escalier s'enroule autour, la lanterne se coiffe ; la maison
//              se plie ; la jetée se pose ; le bateau s'assemble au large ; gardien, fille et chien se lèvent
// 14.6 – 16.2  SITUATION : le phare brille. Un éclair : la lampe s'éteint
// 16.2 – 21.8  PÉRIPÉTIE : la petite, en ciré jaune, court dans l'escalier avec sa lanterne ; son père descend à la
//              jetée avec le chien ; le bateau dérive droit sur l'écueil
// 21.8 – 24.4  elle rallume : le faisceau jaillit, balaie la mer et tombe sur l'écueil, sous l'étrave
// 24.4 – 31.0  CHUTE : le bateau contourne l'écueil, le gardien lance l'amarre, on hale, le bateau est à quai ; tout le
//              monde lève les bras ; la petite répond du haut de la galerie
// 31.0 – 34.0  la page se relève ; 33.6 – 41 page de fin ; 41 – 44 gravure ; 44.4 – 47 le livre se referme
//
// MICRO-ÉVÉNEMENTS : le chien qui suit son maître et aboie ; un phoque qui observe derrière l'écueil ; la bouée à cloche ; la
// lessive oubliée qui claque ; deux goélands contre le vent ; gerbes d'écume ; éclairs ; la fumée couchée par le vent ; la
// girouette affolée ; le fanal du bateau qui balance.
// Références visuelles : phares-tours à bandes rouges et blanches, escalier extérieur inventé (pour voir la montée) ;
// petits chalutiers de bois à timonerie arrière ; mer en rangs de cartes découpées des théâtres de papier.
import {
  THREE, TL, timeline, LOOK, scene, world, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track, aPart,
  paperMat, glowMat, shade, jitter, flatPiece, cardPiece, uvScale, shapeOf, shapeXZ, rect, circle, blob, G, group, onUpdate, dropIn, popUp, blockers, hillLayers,
  popupBook, groundPiece, groundAt, solSous, foldHouse, grassTuft, scatter, skyTheatre, hangOnSky, paperSmoke, bake, patches, litter, rod, foilMat, crumpleGeo, tornPiece,
  origamiBird, puppet, posePuppet, actor, piedsPoses, liveRope, relief, run, bookShots,
} from 'diorama';
import meta from './diorama.json' with { type: 'json' };
import { nappe, rangDeMer, gerbe, pluie, graveTempete, graveMatin, emblemePhare } from './briques.js';

timeline({ press: [31, 34] });
seed(20250117);
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;
const T = { off: 15.7, montee: 16.3, haut: 21.3, on: 21.9, veille: 22.6, vire: 23.0, jet: 26.3, prise: 26.9, quai: 28.6, joie: 28.9 };

popupBook({
  title: meta.titre, subtitle: meta.sousTitre,
  intro: 'Une nuit de tempête, la foudre éteint le phare. Au large, un bateau file droit sur les récifs. Qui rallumera la lampe ?',
  cloth: meta.livre.toile, gold: meta.livre.or, ground: '#5d7f8c', emblem: emblemePhare, frontispiece: graveTempete,
  fin: {
    title: 'Fin',
    text: `Au matin, la mer est redevenue toute plate, comme si de rien n’était. Le patron et son mousse ont bu trois bols de soupe, puis ils ont dormi jusqu’à midi.

Le gardien a écrit dans son registre : « Vent de tempête. Lampe éteinte par la foudre, rallumée par ma fille. »

Elle a ajouté dessous, au crayon : « Papa a lancé la corde du premier coup. »`,
    caption: 'Le lendemain, à la jetée des Trois-Soupirs.',
    illustration: graveMatin,
  },
});

// ---------------------------------------------------------------- la mer, collée sur la page
const ovale = (rx, rz, cz, p = 3.2, n = 150, k = .012) => { const L = []; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), -1 / p) * (1 + k * Math.sin(a * 7 + 1) + k * .7 * Math.sin(a * 13)); L.push([c * rx * q, cz + s * rz * q]); } return L; };
const MER = { rx: 5.55, rz: 3.7, cz: -.3 };
groundPiece({ pts: ovale(MER.rx, MER.rz, MER.cz), color: '#1f4a5e', second: { pts: ovale(MER.rx - .14, MER.rz - .14, MER.cz), color: '#2a6076' } });

// ---------------------------------------------------------------- le rocher : couches de carton déchirées
const PLAT = G + 6 * .05, IX = -2.1, IZ = -.3;
const contour = (rx, rz, sd, k) => { const L = []; for (let i = 0; i < 64; i++) { const a = i / 64 * PI * 2, c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.pow(Math.abs(c), 2.8) + Math.pow(Math.abs(s), 2.8), -1 / 2.8), cote = Math.abs(Math.atan2(Math.sin(a - .5), Math.cos(a - .5))) < .45 ? .2 : 1, j = 1 + k * cote * (.55 * Math.sin(a * 5 + sd) + .45 * Math.sin(a * 11 + sd * 2.1) + .5 * (((i * 37 + sd * 13) % 17) / 17 - .5)); L.push([IX + c * rx * q * j, IZ + s * rz * q * j]); } return L; };
const ROC = ['#3d444d', '#4a525b', '#434b52', '#555c62', '#4d565a', '#64705a'];
for (let i = 0; i < 6; i++) {
  const pts = contour(1.2 + (5 - i) * .112, 1.05 + (5 - i) * .1, 2 + i * .55, .045), m = tornPiece(pts, ROC[i], .049, { fringe: i === 5 ? '#c9cfae' : '#aeb6b9', w: .004 });
  m.position.y = G + i * .05; world.add(m); hillLayers.push({ pts, top: G + (i + 1) * .05 - .0007 }); dropIn(m, 6.2 + i * .16, .6, .8, .05);
}
blockers.push({ x: IX, z: IZ, r: .01 });
const surRoc = (x, z) => groundAt(x, z) > PLAT - .004;

// ---------------------------------------------------------------- l'escalier du rocher et la jetée de pierre
const JZ0 = .14, JZ1 = .46, JT = .172, JX0 = -.16, JX1 = 1.22;
const boite = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const pierres = group(); pierres.userData.encastre = true;
for (let j = 0; j < 8; j++) {
  const x0 = -1.0 + j * .105, top = PLAT - (PLAT - JT) * (j + 1) / 9, m = flatPiece(shapeXZ(boite(x0, JZ0 + .02, x0 + .1055, JZ1 - .02)), jitter('#8b8f8c', .06), top - G - .001);
  m.position.y = G + .001; pierres.add(m); hillLayers.push({ pts: boite(x0, JZ0 + .02, x0 + .1055, JZ1 - .02), top });
}
bake(pierres); dropIn(pierres, 8.2, .6, .7, .03);
const jetee = group(); jetee.userData.encastre = true;
for (let k = 0; k < 3; k++) {                      // trois assises de blocs, chacune un peu en retrait
  const h = .045, y = G + .001 + k * h, e = (2 - k) * .008, nb = 9;
  for (let i = 0; i < nb; i++) { const l = (JX1 - JX0) / nb, x0 = JX0 + i * l + (k % 2 && i ? .03 : 0), x1 = JX0 + (i + 1) * l + (k % 2 && i < nb - 1 ? .03 : 0); const m = flatPiece(shapeXZ(boite(x0 + .001 - (i ? 0 : 0), JZ0 - e, x1 - .001 + (i === nb - 1 ? e : 0), JZ1 + e)), jitter(k === 0 ? '#59625d' : '#7d827f', .07), h - .0008); m.position.y = y; jetee.add(m); }
}
{ const y = G + .001 + 3 * .045, n = 12, l = (JX1 - JX0 + .02) / n; for (let i = 0; i < n; i++) for (const [a, b] of [[JZ0 - .012, .3], [.3, JZ1 + .012]]) { const m = flatPiece(shapeXZ(boite(JX0 + i * l + .001, a + .001, JX0 + (i + 1) * l - .001, b - .001)), jitter('#a3a69f', .07), JT - y); m.position.y = y; jetee.add(m); } }
const BITTES = [[.34, .425], [1.0, .425]];
for (const [x, z] of BITTES) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.011, .015, .036, 14), paperMat('#2b2d31')); c.position.set(x, JT + .017, z); jetee.add(c); const d = new THREE.Mesh(new THREE.CylinderGeometry(.018, .016, .009, 16), paperMat('#34373c')); d.position.set(x, JT + .038, z); jetee.add(d); }
bake(jetee); dropIn(jetee, 8.7, .7, .9, .04);
hillLayers.push({ pts: boite(JX0, JZ0 - .012, JX1 + .02, JZ1 + .012), top: JT });
// ce qui sert au port, rangé contre le bord du fond : casiers à homards, glène de cordage, caisses
function casier(x, z, rot, t0) {
  const g = group(); g.position.set(x, JT, z); g.rotation.y = rot; const c = '#b98a55';
  g.add(flatPiece(rect(-.045, -.026, .045, .026), '#8a6238', .005));
  for (const px of [-.043, 0, .043]) { let p = null; for (let k = 0; k <= 8; k++) { const a = PI * k / 8, q = [px, .005 + .042 * Math.sin(a), .025 * Math.cos(a)]; if (p) rod(g, p, q, .002, c, { segs: 5 }); p = q; } }
  for (let k = 0; k <= 8; k++) { const a = PI * k / 8; rod(g, [-.045, .006 + .042 * Math.sin(a), .026 * Math.cos(a)], [.045, .006 + .042 * Math.sin(a), .026 * Math.cos(a)], .0011, '#d9b27c', { segs: 4 }); }
  for (let k = 1; k < 9; k++) rod(g, [-.045 + k * .01, .008, .0265], [-.045 + k * .01, .036, .018], .0006, '#4f7a6a', { segs: 4 });
  bake(g); dropIn(g, t0, .5, .5, .03);
}
casier(.16, .2, .1, 10.6); casier(.29, .2, -.15, 10.75);
{ // glène : corde lovée
  const g = group(); g.position.set(.52, JT, .2); for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.TorusGeometry(.03 - k * .002, .0042, 7, 26), paperMat(k % 2 ? '#cdb483' : '#bfa371')); m.rotation.x = PI / 2; m.position.y = .004 + k * .0072; m.castShadow = true; g.add(m); } bake(g); dropIn(g, 10.9, .5, .5, .03);
}
// le feu du bout de la jetée : potence et fanal
const fanal = group(); fanal.position.set(1.15, JT, .19);
rod(fanal, [0, 0, 0], [0, .27, 0], .006, '#3a3f45'); rod(fanal, [0, .262, 0], [-.06, .262, 0], .004, '#3a3f45'); rod(fanal, [0, .21, 0], [-.042, .262, 0], .003, '#3a3f45');
for (let k = 0; k < 2; k++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.016 - k * .005, .018 - k * .005, .01, 12), paperMat('#4a5057')); d.position.y = .005 + k * .01; fanal.add(d); }
bake(fanal);
{ const l = group(fanal); l.position.set(-.054, .26, 0); lanterne(l, .9); onUpdate(t => l.rotation.z = .16 * osc(step12(t), 4.2) - .1); }
dropIn(fanal, 11.0, .6, .7, .02);
// une lanterne de papier : cage en laiton, verre chaud, chapeau ; origine = l'anneau du haut
function lanterne(g, s = 1, mat = glowMat('#ffb54a')) {
  const q = group(g); q.scale.setScalar(s);
  rod(q, [0, 0, 0], [0, -.008, 0], .0012, '#c79a45', { metal: true }); const c = new THREE.Mesh(new THREE.ConeGeometry(.013, .01, 10), paperMat('#b3472f')); c.position.y = -.012; q.add(c);
  const v = new THREE.Mesh(new THREE.CylinderGeometry(.0085, .0085, .022, 12), mat); v.position.y = -.028; v.userData.noShadow = true; q.add(v);
  for (let k = 0; k < 5; k++) { const a = k * 1.2566; rod(q, [Math.cos(a) * .0105, -.016, Math.sin(a) * .0105], [Math.cos(a) * .0105, -.041, Math.sin(a) * .0105], .0009, '#c79a45', { metal: true, segs: 5 }); }
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.013, .013, .004, 12), paperMat('#b3472f')); b.position.y = -.041; q.add(b); return q;
}

// ---------------------------------------------------------------- la houle : une seule fonction pour les cartes et pour le bateau
const calme = t => 1 - .38 * smooth(prog(t, 25, 29.5));
function houle(x, z, ts) {
  const loin = clamp((Math.hypot((x - IX) / 1.55, (z - IZ) / 1.3) - 1) / .7), port = clamp(1 - Math.hypot((x - .5) / 1.5, (z - .55) / .75)), A = (.075 + .085 * loin) * (1 - .55 * port) * calme(ts);
  const a = 2 * PI * (x / 1.15 + cyc(ts, 24)) + z * 2.3 + .7 * Math.sin(z * 5.1), b = 2 * PI * (x / .52 - cyc(ts, 15)) + z * 4.7, c = Math.pow(.5 + .5 * Math.cos(a), 1.7), d = .5 + .5 * Math.sin(b);
  return [G + .052 + A * (c + .3 * d), clamp(c * 1.25 - .28) * (.6 + .4 * d) * (.35 + .65 * A / .16), -.045 * c * c * A / .16];
}
// le bateau : trajet, cap, flottaison
const LB = .47, pont = .088, TIRANT = .046;
const routeB = track([[12, [4.25, .78]], [15, [4.12, .78]], [T.vire, [3.08, .74]], [24.6, [2.55, 1.32]], [26.2, [1.5, 1.38]], [27.6, [.86, .86]], [T.quai, [.62, .665]]], x => x);
const posB = t => { let x = 0, z = 0; for (let k = -6; k <= 6; k++) { const q = routeB(t + k * .09); x += q[0]; z += q[1]; } return [x / 13, z / 13]; };
function etatB(t) {
  const [x, z] = posB(t), a = posB(t - .25), b = posB(t + .25), ts = step12(t), vx = (a[0] - b[0]) / .5, vz = (b[1] - a[1]) / .5, al = Math.atan2(vz, Math.max(.22, vx)) * .8;
  const c = Math.cos(al), s = Math.sin(al), H = d => houle(x - c * d, z + s * d, ts)[0], hb = (H(.34) + H(.2)) / 2, hs = (H(-.34) + H(-.2)) / 2, hm = (hb + hs + H(0)) / 3;
  const tang = clamp(Math.atan((hb - hs) / .54) * .75, -.17, .17), roulis = (.1 * osc(ts, 2.6) + .04 * osc(ts, 4.3)) * calme(t) * (1 - .55 * smooth(prog(t, 27, T.quai)));
  return { x, z, cap: -PI + al, al, tang, roulis, y: Math.max(hm - TIRANT, G + .006 + .36 * Math.abs(Math.sin(tang))) };
}
const demiL = u => .148 * (u < .55 ? lerp(.74, 1, Math.sin(Math.min(1, u / .5) * PI / 2)) : Math.sqrt(Math.max(0, 1 - Math.pow((u - .55) / .45, 2.3))));
let cacheB = { ts: -1 };
const hautMer = (x, z, ts) => {
  const h = houle(x, z, ts);
  if (ts > 12.4 && z > .1 && z < 1.9) {      // la mer s'ouvre autour de la coque : aucune carte ne passe par-dessus le pont
    if (cacheB.ts !== ts) cacheB = { ts, ...etatB(ts) };
    const dx = x - cacheB.x, dz = z - cacheB.z, c = Math.cos(cacheB.al), s = Math.sin(cacheB.al), lx = -dx * c + dz * s, lz = dx * s + dz * c, u = lx / .95 + .5;
    if (u > -.05 && u < 1.05) { const w = demiL(clamp(u)) + .035, k = 1 - smooth(clamp((Math.abs(lz) - w) / .05)); if (k > 0) { h[0] = lerp(h[0], Math.min(h[0], cacheB.y + .052 + lx * Math.sin(cacheB.tang)), k); h[1] = lerp(h[1], .3, k); h[2] *= 1 - k; } }
  }
  return h;
};
const BLEUS = ['#1d3c5a', '#22486a', '#1f5268', '#2b6079', '#25566f', '#336f84'];
{
  const zs = []; for (let z = -3.78; z < 3.2; z += .205) zs.push(z + R(-.02, .02));
  zs.forEach((z, i) => {
    const q = Math.pow(Math.max(0, 1 - Math.pow(Math.abs((z - MER.cz) / (MER.rz - .1)), 3.2)), 1 / 3.2) * (MER.rx - .16), libre = x => groundAt(x, z) < G + .01;
    let a = null; const f = i / zs.length, col = shade(BLEUS[(i * 5) % 6], .82 + .42 * f);
    for (let x = -q; x <= q + .001; x += .04) { const l = libre(x) && x + .04 <= q; if (l && a === null) a = x; if (!l && a !== null) { if (x - a > .3) rangDeMer(a + .012, x - .052, z, col, 6.6 + f * 2.6 + R(0, .12), hautMer); a = null; } }
  });
}
// au fond des creux : papiers bleus déchirés et dentelle d'écume
patches(60, [-5.2, 5.2, -3.6, 3.1], ['#2f6a80', '#245468', '#3a7a8c', '#1f4a60', '#7fa9b4'], 6.6, { size: [.1, .3], accept: (x, z) => Math.abs(x) < 5.1 && groundAt(x, z) < G + .01 });

// ---------------------------------------------------------------- ciel d'orage, lune entre deux nuages, côte lointaine
skyTheatre({ t0: 7.6, skyGlow: .3, sky: ['#101d3a', '#1b2f55', '#31507a', '#5b7d9c', '#94a9ac'], ranges: ['#2c4460', '#1f3550'], rangeH: [.3, .62], sun: { color: '#f3e7bd', rays: null, pos: [2.1, 2.75] }, clouds: 7, cloudCol: ['#4d5f80', '#6d80a0'], stars: 46 });
// deux éclairs en papier doré, collés à la page du ciel
const ECLAIRS = [[-3.35, 2.95, 15.55, 1.05, .12], [2.2, 2.6, 19.3, .8, -.1], [.35, 3.0, 23.9, .75, .1]];
const coup = (t, a) => Math.max(prog(t, a - .04, a) * (1 - prog(t, a + .06, a + .16)), prog(t, a + .2, a + .24) * (1 - prog(t, a + .3, a + .75)));
for (const [x, y, a, s, r] of ECLAIRS) {
  const g = group(); g.position.set(x, y, -3.75); g.rotation.z = r; Object.assign(g.userData, { onPanel: true, noContact: true });
  const f = [[0, .55], [-.17, .02], [-.03, .05], [-.2, -.42], [-.06, -.36], [-.14, -.95], [.13, -.25], [.0, -.29], [.13, .12], [-.01, .1], [.16, .55]].map(p => p.map(v => v * s));
  g.add(cardPiece(shapeOf(f), '#fff1b0', .012, paperMat('#fff1b0', { emissive: new THREE.Color('#ffe98a'), emissiveIntensity: .75 }))); onUpdate(t => { g.visible = coup(t, a) > .02; });
}
const flash = t => Math.max(...ECLAIRS.map(e => coup(t, e[2])));

// ---------------------------------------------------------------- le phare
const TX = -1.95, TZ = -.72, HT = 1.4, RB = .3, RH = .2, rT = h => lerp(RB, RH, h / HT), YG = PLAT + HT;
const polar = (a, r) => [TX + Math.cos(a) * r, TZ + Math.sin(a) * r];
const tour = group(); tour.position.set(TX, PLAT, TZ); tour.userData.encastre = true; blockers.push({ x: TX, z: TZ, r: .5 });
const BANDES = ['#ece7da', '#b93a2b', '#ece7da', '#b93a2b', '#ece7da'], NF = 16;
BANDES.forEach((col, i) => {
  const g = group(tour), h = HT / 5 - (i === 4 ? .018 : 0); g.position.y = i * HT / 5; const r0 = rT(i * HT / 5), r1 = rT((i + 1) * HT / 5);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h - .001, NF, 1), paperMat(col, { flatShading: true })); c.position.y = h / 2; c.castShadow = c.receiveShadow = true; g.add(c);
  const pente = Math.atan2(r0 - r1, h);
  for (let j = 0; j < 7; j++) for (let k = 0; k < NF; k++) {      // appareil de pierres : pavés de papier collés, en quinconce
    if (R() < .38) continue; const y = (j + .5) * h / 7, a = (k + .5) / NF * PI * 2, rr = lerp(r0, r1, y / h) * Math.cos(PI / NF), w = 2 * rr * Math.tan(PI / NF), l = w * R(.4, .62), off = (j % 2 ? 1 : -1) * w * R(.05, .17);
    const m = new THREE.Mesh(new THREE.BoxGeometry(l, h / 7 - .005, .0032), paperMat(shade(col, pick([.9, .95, 1.04, .86, .99])))), q = new THREE.Group(); q.rotation.y = PI / 2 - a; m.position.set(off, y, rr + .0006); m.rotation.x = -pente; m.castShadow = m.receiveShadow = true; q.add(m); g.add(q);
  }
  const an = new THREE.Mesh(new THREE.CylinderGeometry(r1 + .006, r1 + .008, .012, NF * 2), paperMat(shade(col, .8))); an.position.y = h - .006; g.add(an);
  bake(g); dropIn(g, 8.1 + i * .32, .6, 1.0, .06);
});
// sur une facette de la tour : fenêtre cintrée éclairée, ou porte
function ouverture(a, y, w, h, t0, porte) {
  const g = group(tour), r = rT(y + h / 2) * Math.cos(PI / NF); g.position.set(Math.cos(a) * r, y, Math.sin(a) * r); g.rotation.y = PI / 2 - a; const q = group(g); q.rotation.x = -Math.atan2(RB - RH, HT);
  const arc = (l, k) => { const s = new THREE.Shape(); s.moveTo(-l, 0); s.lineTo(l, 0); s.lineTo(l, k); s.absarc(0, k, l, 0, PI); s.lineTo(-l, 0); return s; };
  uvScale(4); const cadre = cardPiece(arc(w + .009, h), '#6c5a48', .008); cadre.position.set(0, -.006, .006); q.add(cadre);
  if (porte) { const p = cardPiece(arc(w, h), '#1f5a5c', .006); p.position.z = .011; q.add(p); for (const x of [-.4, 0, .4]) { const l = cardPiece(rect(x * w - .0008, .004, x * w + .0008, h + .01), '#133c3e', .001); l.position.z = .0146; q.add(l); } for (const yy of [.25, .8]) { const l = cardPiece(rect(-w, yy * h - .004, w * .5, yy * h + .004), '#2b2d31', .0015); l.position.z = .0149; q.add(l); } const b = new THREE.Mesh(new THREE.SphereGeometry(.004, 8, 6), paperMat('#d4ad55')); b.position.set(w * .62, h * .5, .016); q.add(b); }
  else { const v = cardPiece(arc(w, h), '#000', .004, glowMat('#ffb350')); v.position.z = .0112; q.add(v); rod(q, [0, 0, .0145], [0, h + w, .0145], .0016, '#6c5a48'); rod(q, [-w, h * .6, .0145], [w, h * .6, .0145], .0016, '#6c5a48'); const s = cardPiece(rect(-w - .013, -.012, w + .013, -.003), '#8d8577', .02); s.position.z = .008; q.add(s); }
  uvScale(1); bake(g); popIn(g, t0);
}
function popIn(g, t0, d = .5) { onUpdate(t => { const p = life(t, t0, t0 + d); g.visible = p > 0; g.scale.setScalar(Math.max(.01, spring(p))); }); }
const facette = d => (Math.round((d * PI / 180) / (2 * PI / NF) - .5) + .5) * 2 * PI / NF;
ouverture(facette(57), .004, .034, .105, 10.2, true);
ouverture(facette(80), .60, .021, .05, 10.3); ouverture(facette(35), .87, .019, .046, 10.4); ouverture(facette(100), 1.12, .018, .042, 10.5); ouverture(facette(-10), .5, .02, .048, 10.45);

// l'escalier extérieur : 46 marches en colimaçon, console sous chacune, montants et filin
const A0 = 125 * PI / 180, SW = 300 * PI / 180, NM = 46, LM = .112, hM = k => (k + 1) * HT / NM;
const volees = Array.from({ length: 6 }, () => group(tour)); uvScale(3);
const lacet = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
let avant = null;
for (let k = 0; k < NM; k++) {
  const g = volees[Math.floor(k * 6 / NM)], a1 = A0 - k * SW / NM, a2 = a1 - SW / NM * 1.12, h = hM(k), ri = rT(h) - .012, ro = rT(h) + LM;
  const m = flatPiece(shapeXZ([lacet(a1, ri), lacet(a1, ro), lacet((a1 + a2) / 2, ro + .001), lacet(a2, ro), lacet(a2, ri)]), jitter('#a58358', .05), .011); m.position.y = h - .011; g.add(m);
  const am = (a1 + a2) / 2; if (k % 2 === 0) { const [cx, cz] = lacet(am, rT(h) - .006), [ex, ez] = lacet(am, ro - .012); rod(g, [cx, h - .06 > 0 ? h - .06 : .002, cz], [ex, h - .011, ez], .0032, '#6e5233'); }
  if (k % 3 === 0 || k === NM - 1) { const [px, pz] = lacet(am, ro - .006); rod(g, [px, h - .003, pz], [px, h + .085, pz], .0026, '#6e5233'); const p = [px, h + .08, pz]; if (avant) { rod(g, avant, p, .0016, '#d8c49a', { segs: 5 }); rod(g, [avant[0], avant[1] - .035, avant[2]], [p[0], p[1] - .035, p[2]], .0012, '#d8c49a', { segs: 5 }); } avant = p; }
}
uvScale(1); volees.forEach((g, i) => { bake(g); dropIn(g, 9.6 + i * .16, .5, .5, .03); });

// la galerie (ouverte là où l'escalier débouche), sa balustrade, la chambre de la lampe et sa coupole
const GA0 = A0 - SW, GAP = 52 * PI / 180, RG = .35;      // l'escalier arrive à GA0 ; le vide s'étend de GA0 à GA0 + GAP
const galerie = group(tour); galerie.position.y = HT;
{
  const o = [], n = 60; for (let i = 0; i <= n; i++) o.push(lacet(GA0 - i / n * (2 * PI - GAP), RG)); for (let i = n; i >= 0; i--) o.push(lacet(GA0 - i / n * (2 * PI - GAP), .12));
  const sol = flatPiece(shapeXZ(o), '#8b6b45', .014); sol.position.y = -.0142; galerie.add(sol);
  for (let i = 0; i < 40; i++) { const a = GA0 - (i + .5) / 40 * (2 * PI - GAP), [x0, z0] = lacet(a, .15), [x1, z1] = lacet(a, RG - .004); rod(galerie, [x0, .0002, z0], [x1, .0002, z1], .0009, '#5f4629', { segs: 4 }); }
  let pr = null; const m = 26; for (let i = 0; i <= m; i++) { const a = GA0 - .03 - i / m * (2 * PI - GAP - .06), [x, z] = lacet(a, RG - .01); rod(galerie, [x, 0, z], [x, .078, z], .0021, '#20262d'); const [cx, cz] = lacet(a, rT(HT)), [dx, dz] = lacet(a, RG - .03); if (i % 2 === 0) rod(galerie, [cx, -.075, cz], [dx, -.013, dz], .004, '#4c5359'); if (pr) for (const y of [.078, .05, .026]) rod(galerie, [pr[0], y, pr[1]], [x, y, z], y > .07 ? .0026 : .0012, '#20262d', { segs: 6 }); pr = [x, z]; }
  { const a = GA0 + GAP, [x0, z0] = lacet(a, .2), [x1, z1] = lacet(a, RG - .01); rod(galerie, [x0, 0, z0], [x0, .078, z0], .0021, '#20262d'); for (const y of [.078, .04]) rod(galerie, [x0, y, z0], [x1, y, z1], .0018, '#20262d'); }
  bake(galerie); dropIn(galerie, 10.7, .6, .7, .04);
}
const lampe = group(tour); lampe.position.y = HT; const RL = .125, HL = .22;
{
  const base = new THREE.Mesh(new THREE.CylinderGeometry(RL, RL, .05, 24), paperMat('#ece7da')); base.position.y = .025; const lis = new THREE.Mesh(new THREE.CylinderGeometry(RL + .006, RL + .006, .008, 24), paperMat('#20262d')); lis.position.y = .054; lampe.add(base, lis);
  for (let k = 0; k < 12; k++) { const a = k / 12 * PI * 2, b = (k + 1) / 12 * PI * 2, [x, z] = lacet(a, RL - .004), [x2, z2] = lacet(b, RL - .004), d = k % 2 ? 1 : 0; rod(lampe, [x, .05, z], [x, HL, z], .0028, '#20262d'); rod(lampe, [x, d ? .058 : HL - .004, z], [x2, d ? HL - .004 : .058, z2], .0013, '#20262d', { segs: 5 }); }
  const coupole = nappe((u, v) => { const a = u * PI * 2, w = v * PI / 2, r = (RL + .022) * Math.cos(w * .98), y = HL + .11 * Math.sin(w); return [Math.cos(a) * r, y, -Math.sin(a) * r]; }, 32, 10, .005, '#b93a2b'); lampe.add(coupole);
  for (let k = 0; k < 16; k++) { const a = k / 16 * PI * 2; let p = null; for (let j = 0; j <= 6; j++) { const w = j / 6 * PI / 2 * .96, r = (RL + .025) * Math.cos(w), q = [Math.cos(a) * r, HL + .1125 * Math.sin(w), Math.sin(a) * r]; if (p) rod(lampe, p, q, .0016, '#8d2a1f', { segs: 5 }); p = q; } }
  const co = new THREE.Mesh(new THREE.CylinderGeometry(RL + .028, RL + .024, .01, 32), paperMat('#20262d')); co.position.y = HL; lampe.add(co);
  const bo = new THREE.Mesh(new THREE.SphereGeometry(.017, 14, 10), paperMat('#d9b45f')); bo.position.y = HL + .12; lampe.add(bo); rod(lampe, [0, HL + .12, 0], [0, HL + .25, 0], .0024, '#20262d');
  bake(lampe);
}
dropIn(lampe, 11.3, .7, .9, .03);
const girouette = group(lampe); girouette.position.y = HL + .185;
girouette.add(cardPiece(shapeOf([[-.05, -.004], [.03, -.004], [.03, -.014], [.055, 0], [.03, .014], [.03, .004], [-.02, .004], [-.05, .02]]), '#d9b45f', .004)); onUpdate(t => { girouette.rotation.y = .5 * osc(step12(t), 3.7) + .3 * osc(step12(t), 7.1, 1); });
// l'optique : anneaux de verre taillé, qui s'allument et s'éteignent
const allume = t => (t < T.off ? 1 - smooth(prog(t, T.off - .02, T.off + .08)) : prog(t, T.on, T.on + .12) * (1 - .55 * prog(t, T.on + .15, T.on + .25) * (1 - prog(t, T.on + .3, T.on + .42)))) * life(t, 12.6, 13);
const verre = new THREE.MeshStandardMaterial({ color: '#8f8a6c', emissive: new THREE.Color('#ffd88a'), emissiveIntensity: 0, roughness: .35 }), optique = group(lampe);
for (let k = 0; k < 11; k++) { const y = .066 + k * .0133, r = .036 + .032 * Math.sin((k + .5) / 11 * PI), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r + .004, .011, 24), verre); m.position.y = y; m.userData.noShadow = true; optique.add(m); }
onUpdate(t => { verre.emissiveIntensity = .06 + 1.7 * allume(t); });

// le faisceau : deux lames de papier calque et un cône léger, qui tournent avec l'optique
const YL = YG + .14, ECUEIL = [2.1, .62], cible = t => { const [x, z] = posB(t), k = smooth(prog(t, T.vire + .8, T.vire + 2.4)); return [lerp(ECUEIL[0] + .15, x, k), lerp(ECUEIL[1] + .1, z, k)]; };
const faisceau = group(); Object.assign(faisceau.userData, { noContact: true, noZCheck: true }); faisceau.position.set(TX, YL, TZ);
const LF = 4.7, voile = o => { const m = new THREE.MeshBasicMaterial({ color: '#ffdf9a', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, fog: false, blending: THREE.AdditiveBlending }); m.userData.o = o; return m; };
const VOILES = [voile(.11), voile(.13)];
{
  const deg = (g) => { const p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const k = Math.pow(clamp(1 - p.getX(i) / LF), 1.1); c.push(k, k, k); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; };
  VOILES.forEach(m => m.vertexColors = true);
  for (const k of [1, .55]) { const c = new THREE.CylinderGeometry(.34 * k, .03, LF, 40, 24, true); c.rotateZ(-PI / 2); c.translate(LF / 2, 0, 0); const m = new THREE.Mesh(deg(c), VOILES[0]); m.userData.noShadow = true; m.renderOrder = 5; faisceau.add(m); }
}
const pinceau = new THREE.SpotLight('#ffd890', 0, 0, .1, .7, 0); scene.add(pinceau, pinceau.target); pinceau.position.set(TX, YL, TZ);
const brasier = new THREE.PointLight('#ffc060', 0, 1.6, 1.6); scene.add(brasier); brasier.position.set(TX + .05, YL + .03, TZ + .3);
const vise = t => {      // avant : le phare balaie le large ; après : le faisceau part de la gauche, balaie la mer et trouve l'écueil
  const [cx, cz] = cible(t), a = Math.atan2(cz - TZ, cx - TX), d = Math.hypot(cx - TX, cz - TZ);
  if (t < 18) { const b = lerp(1.5, -.35, prog(t, 13, T.off)); return [b, 4.2]; }
  const k = easeInOut(prog(t, T.on + .2, T.veille + 1.2)); return [lerp(1.35, a, k), lerp(4.4, d, k)];
};
onUpdate(t => {
  const f = allume(t) * (1 - smooth(prog(t, TL.press[0] - .6, TL.press[0]))), [a, d] = vise(t); faisceau.visible = f > .01;
  faisceau.rotation.set(0, -a, 0); faisceau.children.forEach(m => { m.rotation.z = -Math.atan2(YL - .1, d); }); VOILES.forEach(m => m.opacity = m.userData.o * f);
  pinceau.intensity = 5.5 * f; pinceau.target.position.set(TX + Math.cos(a) * d, .1, TZ + Math.sin(a) * d); brasier.intensity = .3 * f; pinceau.target.updateMatrixWorld();
});

// ---------------------------------------------------------------- la maison du gardien, la lessive, l'herbe rase
const maison = foldHouse({ x: -2.86, z: .12, w: .44, d: .36, h: .2, rh: .15, wall: '#e6dcc4', roof: '#3f5a78', rot: .32, t0: 10.2, door: '#b93a2b' });
paperSmoke(() => maison.chimneyTop(), { t0: 12.6, count: 7, rise: .26, size: .026, color: '#aab4c2', cycles: 13, drift: [-.6, .05] });
{ // la façade, collée une fois les murs pliés : porte à planches, fenêtres à volets, seuil, banc et tonneau à eau de pluie
  const g = new THREE.Group(); maison.g.add(g); g.position.set(0, .004, .18 + .0035); uvScale(4);
  const carte = (x0, y0, x1, y1, c, z, e = .002, m) => { const q = cardPiece(rect(x0, y0, x1, y1), c, e, m); q.position.z = z; g.add(q); return q; };
  for (const [a, b] of [[-.041, -.031], [.031, .041]]) carte(a, 0, b, .1, '#8d8577', .003, .006); carte(-.047, .094, .047, .107, '#8d8577', .004, .008);
  for (let k = -2; k <= 2; k++) carte(k * .0118 - .0052, .002, k * .0118 + .0052, .093, jitter('#a93626', .04), .0026, .0022); for (const y of [.024, .07]) carte(-.028, y - .003, .018, y + .003, '#23262b', .0044, .0014);
  const b = new THREE.Mesh(new THREE.SphereGeometry(.0032, 8, 6), paperMat('#d9b45f')); b.position.set(.022, .046, .0055); g.add(b);
  for (const s of [-1, 1]) { const x = s * .125; carte(x - .03, .062, x + .03, .13, '#6c5a48', .0018, .003); carte(x - .025, .067, x + .025, .125, '#000', .0036, .002, glowMat('#ffb350')); carte(x - .0012, .067, x + .0012, .125, '#6c5a48', .0052, .0014); carte(x - .025, .095, x + .025, .0974, '#6c5a48', .0052, .0014); carte(x - .036, .054, x + .036, .0615, '#8d8577', .006, .012);
    for (const q of [-1, 1]) { const xv = x + q * .0455; carte(xv - .0135, .06, xv + .0135, .132, '#3f6f8c', .0022, .003); for (let k = 0; k < 6; k++) carte(xv - .0105, .067 + k * .0105, xv + .0105, .0735 + k * .0105, '#2f566e', .0042, .0012); } }
  for (let k = 0; k < 26; k++) { const x = R(-.2, .2), y = R(.01, .2), l = R(.008, .018); if (Math.abs(x) < .055 + l || (Math.abs(Math.abs(x) - .125) < .064 + l && y > .035 && y < .145)) continue; carte(x - l, y - .005, x + l, y + .005, shade('#d3c7ad', R(.86, 1.05)), .0014, .0024); }      // moellons qui affleurent sous l'enduit
  const se = flatPiece(rect(-.05, -.034, .05, 0), '#9a9d97', .008); se.position.y = -.004; g.add(se);
  for (const x of [.1, .165]) { const q = cardPiece(rect(-.013, -.004, .013, .034), '#7a5c3c', .006); q.rotation.y = PI / 2; q.position.set(x, 0, .026); g.add(q); } const as = flatPiece(rect(-.047, -.014, .047, .014), '#94704a', .005); as.position.set(.1325, .034, .026); g.add(as);
  { const pr = [[.0001, 0], [.022, 0], [.027, .02], [.027, .036], [.022, .056], [.019, .056], [.019, .05], [.0001, .05]].map(q => new THREE.Vector2(...q)), t = new THREE.Mesh(new THREE.LatheGeometry(pr, 18), paperMat('#86603e', { flatShading: true })); t.position.set(-.15, -.004, .034); t.castShadow = t.receiveShadow = true; g.add(t); for (const y of [.01, .042]) { const c = new THREE.Mesh(new THREE.TorusGeometry(.0268, .0014, 6, 24), paperMat('#2c2f34')); c.rotation.x = PI / 2; c.position.set(-.15, y, .034); g.add(c); } }
  uvScale(1); bake(g); onUpdate(t => { const p = life(t, 12.1, 12.7); g.visible = p > 0; g.scale.z = Math.max(.02, spring(p)); });
}
{ // la corde à linge : deux piquets, un filin, trois pièces oubliées qui claquent
  const g = group(), A = [-3.02, -.42], B = [-2.62, -.86], ya = groundAt(...A), yb = groundAt(...B), P = [];
  for (const [[x, z], y] of [[A, ya], [B, yb]]) rod(g, [x, y - .004, z], [x, y + .2, z], .0045, '#7a5c3c'); rod(g, [A[0], ya + .19, A[1]], [B[0], yb + .19, B[1]], .0013, '#e4d8b8', { segs: 5 });
  const fixe = bake(g), rot = Math.atan2(-(B[1] - A[1]), B[0] - A[0]); uvScale(4);
  [['#c9d8e0', [[-.045, 0], [.045, 0], [.05, -.1], [-.043, -.1]]], ['#c2503c', [[-.03, 0], [.03, 0], [.05, -.03], [.036, -.045], [.028, -.036], [.028, -.09], [-.028, -.09], [-.028, -.036], [-.036, -.045], [-.05, -.03]]], ['#e2b84c', [[-.012, 0], [.012, 0], [.012, -.045], [.034, -.055], [.03, -.068], [-.012, -.065]]]].forEach(([c, f], i) => {
    const u = [.24, .54, .8][i], h = group(g); h.position.set(lerp(A[0], B[0], u), ya + .19, lerp(A[1], B[1], u)); h.rotation.y = rot; const q = group(h); q.add(cardPiece(shapeOf(f), c, .0025)); P.push([q, i]);
  }); uvScale(1);
  onUpdate(t => P.forEach(([q, i]) => { const ts = step12(t); q.rotation.x = -.75 + .4 * osc(ts, 6.3, i * 1.9) + .16 * osc(ts, 11, i); })); popIn2(g, 11.6);
  blockers.push({ x: -2.82, z: -.64, r: .28 });
}
// le chemin de dalles, du seuil de la maison à l'escalier du rocher et à la porte de la tour
aPart(() => {
  const D = []; for (const [L, n] of [[[[-2.62, .42], [-2.1, .4], [-1.6, .34], [-1.08, .3]], 15], [[[-1.66, .24], [-1.7, 0], [-1.76, -.3]], 5]]) { const c = new THREE.CatmullRomCurve3(L.map(p => V(p[0], 0, p[1]))); for (let i = 0; i < n; i++) { const q = c.getPointAt((i + .5) / n); D.push([q.x + R(-.008, .008), q.z + (i % 2 ? .034 : -.03) * (L.length > 3 ? 1 : .6)]); } }
  D.forEach(([x, z], i) => { const loc = blob(0, 0, R(.045, .056), R(.028, .036), 18, .9), m = tornPiece(loc, jitter('#8e938e', .06), .005, { fringe: '#c9ccc6', w: .002 }), y = groundAt(x, z), a = R(-.3, .3), c = Math.cos(a), n = Math.sin(a); m.position.set(x, y + .0003, z); m.rotation.y = a; world.add(m); dropIn(m, 9.3 + i * .05, .4, .4, .02); hillLayers.push({ pts: loc.map(([u, v]) => [x + u * c + v * n, z - u * n + v * c]), top: y + .0056 }); });
}, 31);
function popIn2(g, t0) { onUpdate(t => { const p = life(t, t0, t0 + .6); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); }); }
const herbe = (x, z) => surRoc(x, z) && [[.05, 0], [-.05, 0], [0, .05], [0, -.05]].every(([a, b]) => surRoc(x + a, z + b));
aPart(() => {
  patches(9, [-3.2, -1.0, -1.3, .7], ['#6f7f55', '#5a6c48', '#7c8a5e'], 8.0, { size: [.06, .13], accept: herbe });
  scatter(120, [-3.3, -.9, -1.35, .75], (x, z) => grassTuft(x, z, 10.8 + R(0, 1.4), { color: pick(['#7d8f58', '#66794a', '#91a067', '#a7a56c']), h: R(.03, .065), w: R(.04, .07) }), { minDist: .1, accept: (x, z) => herbe(x, z) && Math.hypot(x + 2.86, z - .12) > .36 && !(z > -.62 && z < .56 && x > -2.6 && x < -.9) });
  litter(70, [-3.7, -.4, -1.75, 1.2], 9.4, { colors: ['#7b8488', '#5d666c', '#98a0a0', '#444c54'], size: [.01, .026], accept: (x, z) => { const y = groundAt(x, z); return y > G + .03 && y < PLAT - .01 && !(z > .08 && z < .52 && x > -1.1) && [[.03, 0], [-.03, 0], [0, .03], [0, -.03]].every(([a, b]) => groundAt(x + a, z + b) === y); } });
}, 77);

// ---------------------------------------------------------------- l'écueil : aiguilles de carton froissé, et le phoque qui observe
const PIC = ['#343a43', '#434b54', '#2c323a', '#525b62'];
function aiguille(x, z, r, h, t0, sd) {      // roche en facettes : anneaux irréguliers qui se resserrent
  const n = 9, k = 5, P = [], pts = [];
  for (let j = 0; j <= k; j++) for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + j * .22 + sd, v = j / k, q = r * Math.pow(1 - v, .75) * (1 + .22 * Math.sin(i * 2.4 + sd * 3 + j)) + .008; pts.push(V(Math.cos(a) * q + v * v * r * .35, h * v * (1 + .05 * Math.sin(i * 3 + j)), Math.sin(a) * q)); }
  const tri = (a, b, c) => { for (const p of [a, b, c]) P.push(p.x, p.y, p.z); };
  for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const a = pts[j * n + i], b = pts[j * n + (i + 1) % n], c = pts[(j + 1) * n + i], d = pts[(j + 1) * n + (i + 1) % n]; tri(a, c, b); tri(b, c, d); }
  const top = V(r * .35, h * 1.04, 0), fond = V(0, 0, 0); for (let i = 0; i < n; i++) { tri(pts[k * n + i], top, pts[k * n + (i + 1) % n]); tri(pts[i], pts[(i + 1) % n], fond); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const uv = []; for (let i = 0; i < P.length; i += 3) uv.push(P[i] * 1.5, P[i + 1] * 1.5 + P[i + 2]); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, paperMat(PIC[Math.floor(sd) % 4], { flatShading: true })); m.castShadow = m.receiveShadow = true; m.position.set(x, groundAt(x, z), z); m.userData.encastre = true; world.add(m); dropIn(m, t0, .6, .8, .04); return m;
}
[[0, 0, .15, .42], [.17, .07, .11, .28], [-.13, .08, .1, .24], [.05, -.15, .12, .3], [.24, -.1, .08, .17], [-.2, -.08, .07, .15]].forEach(([a, b, r, h], i) => aiguille(ECUEIL[0] + a, ECUEIL[1] + b, r, h, 9.0 + i * .1, i + 1.3));
[[3.5, -1.5, .16, .36], [3.7, -1.42, .1, .22], [-4.4, 1.6, .15, .3], [-4.25, 1.75, .1, .18], [.6, -2.4, .13, .28], [.78, -2.36, .09, .16]].forEach(([x, z, r, h], i) => aiguille(x, z, r, h, 9.3 + i * .1, i * 1.7 + 2.2));
{ // le phoque : tête ronde, museau, moustaches, deux yeux
  const g = group(), q = group(g); g.position.set(2.66, G + .001, .21); const c = '#8c97a0';
  const corps = nappe((u, v) => { const a = u * PI * 2, s = Math.sin(v * PI * .5), r = .052 * (1 - .32 * s) * Math.sqrt(1 - Math.pow(s, 6)); return [Math.cos(a) * r, .16 * s, -Math.sin(a) * r]; }, 24, 16, .003, c); q.add(corps);
  const tete = new THREE.Mesh(new THREE.SphereGeometry(.043, 22, 16), paperMat(c)); tete.scale.set(1.1, .95, 1); tete.position.set(-.012, .158, 0); q.add(tete);
  const mus = new THREE.Mesh(new THREE.SphereGeometry(.022, 16, 12), paperMat('#b9c1c4')); mus.scale.set(1, .8, 1.25); mus.position.set(-.05, .147, 0); q.add(mus);
  const nez = new THREE.Mesh(new THREE.SphereGeometry(.007, 10, 8), paperMat('#1c1e22')); nez.position.set(-.071, .153, 0); q.add(nez);
  for (const s of [1, -1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(.0085, 12, 10), paperMat('#14161a', { roughness: .3 })); o.position.set(-.043, .172, s * .023); q.add(o); const e = new THREE.Mesh(new THREE.SphereGeometry(.0024, 6, 5), paperMat('#ffffff')); e.position.set(-.05, .1755, s * .024); q.add(e); for (let k = 0; k < 3; k++) rod(q, [-.058, .146 - k * .004, s * .016], [-.066, .15 - k * .009, s * .056], .0007, '#e9ecec', { segs: 4 }); }
  for (let k = 0; k < 14; k++) { const a = R(0, 6), y = R(.02, .12), m = new THREE.Mesh(new THREE.SphereGeometry(R(.003, .007), 8, 6), paperMat('#69737c')); m.scale.set(1, 1, .4); m.position.set(Math.cos(a) * .046 * (1 - y), y, Math.sin(a) * .046 * (1 - y)); q.add(m); }
  bake(q); g.rotation.y = .15; onUpdate(t => { const p = life(t, 13.2, 13.9), ts = step12(t); g.visible = p > 0; q.position.y = .0028 + .0024 * osc(ts, 1.6); q.scale.y = Math.max(.01, spring(p)); q.rotation.y = .5 * osc(ts, .6); });
  var phoque = g;
}
// la bouée à cloche, qui roule dans la houle
const bouee = group(); {
  const q = group(bouee), f = new THREE.Mesh(new THREE.CylinderGeometry(.06, .042, .05, 20), paperMat('#c23f2a')); f.position.y = .025; q.add(f); const l = new THREE.Mesh(new THREE.CylinderGeometry(.0612, .0612, .009, 20), paperMat('#f0e8d6')); l.position.y = .042; q.add(l);
  for (let k = 0; k < 4; k++) { const a = k * PI / 2; rod(q, [Math.cos(a) * .045, .05, Math.sin(a) * .045], [Math.cos(a) * .014, .165, Math.sin(a) * .014], .003, '#c23f2a'); } for (const [y, r] of [[.09, .034], [.13, .023]]) { const o = new THREE.Mesh(new THREE.TorusGeometry(r, .0018, 6, 20), paperMat('#f0e8d6')); o.rotation.x = PI / 2; o.position.y = y; q.add(o); }
  const cl = new THREE.Mesh(new THREE.CylinderGeometry(.006, .017, .024, 14), paperMat('#d9b45f')); cl.position.y = .1; q.add(cl); rod(q, [0, .112, 0], [0, .166, 0], .0014, '#3a3f45'); const fe = new THREE.Mesh(new THREE.SphereGeometry(.011, 12, 9), glowMat('#ff6a3a')); fe.position.y = .176; q.add(fe); bake(q);
  onUpdate(t => { const p = life(t, 11.8, 12.4), ts = step12(t), h = houle(1.35, 2.25, ts)[0]; bouee.visible = p > 0; bouee.position.set(1.35, Math.max(G + .012, h - .035), 2.25); q.scale.setScalar(Math.max(.01, spring(p))); q.rotation.set(.13 * osc(ts, 3.3), 0, .2 * osc(ts, 2.7, 1)); });
}

// ---------------------------------------------------------------- le bateau de pêche « Marie-Louise » (avant = +x)
const bateau = group(), coque = group(bateau);
const xu = u => -.475 + .95 * u, quille = u => .05 * Math.pow(clamp((u - .7) / .3), 2) + .012 * Math.pow(clamp(1 - u / .25), 2), liston = u => .128 + .075 * Math.pow(clamp((u - .3) / .7), 2) + .018 * Math.pow(clamp(1 - u / .4), 2);
const section = (u, w, s, d = 0) => { const y0 = quille(u), b = demiL(u); return [xu(u) + .045 * Math.pow(u, 5) * w, lerp(y0, liston(u), w), s * (b * Math.pow(w, .5) * (.86 + .14 * w) + d)]; };
const BORD = ['#6d2a22', '#7d3126', '#1f6b72', '#24787f', '#1f6b72', '#24787f', '#f0e6cf'];
const AMARRE = section(.84, 1, 1).map((v, k) => v + [0, .014, 0][k]);
for (const s of [1, -1]) BORD.forEach((c, k) => coque.add(nappe((u, v) => section(u, (k + v) / BORD.length, s, .0042 * (1 - v) + .001), 44, 3, .0038, c)));
{
  uvScale(4); const tab = []; for (let k = -10; k <= 10; k++) { const w = Math.abs(k) / 10, p = section(0, w, Math.sign(k) || 1); tab.push([p[2], p[1]]); } const ar = cardPiece(shapeOf(tab), '#24787f', .008); ar.rotation.y = PI / 2; ar.position.x = xu(0) + .002; coque.add(ar);
  const lar = (u, y) => { const w = clamp((y - quille(u)) / (liston(u) - quille(u))); return section(u, w, 1)[2]; }, P = [], us = []; for (let i = 0; i <= 40; i++) us.push(.004 + .975 * i / 40); us.forEach(u => P.push([xu(u), lar(u, pont) - .001])); [...us].reverse().forEach(u => P.push([xu(u), -lar(u, pont) + .001]));
  const po = flatPiece(shapeXZ(P), '#b98f5c', .006); po.position.y = pont - .006; coque.add(po);
  for (let z = -.12; z <= .121; z += .02) { let a = null, b = null; for (const u of us) if (lar(u, pont) > Math.abs(z) + .008) { a ??= u; b = u; } if (a !== null) rod(coque, [xu(a), pont, z], [xu(b), pont, z], .0009, '#7c5a34', { segs: 4 }); }
  for (const s of [1, -1]) { const tube = (f, r, c) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => V(...f(i / 29)))), 60, r, 6), paperMat(c)); m.castShadow = true; coque.add(m); }; tube(u => section(u, 1, s, .001), .0052, '#c9502f'); tube(u => section(u, 5.95 / 7, s, .004), .0026, '#f0e6cf'); for (let k = 1; k < 12; k++) { const u = k / 12.6, a = section(u, clamp((pont - quille(u)) / (liston(u) - quille(u))), s, -.004), b = section(u, .98, s, -.004); rod(coque, a, b, .003, '#8a6238', { segs: 6 }); } }
  { const st = Array.from({ length: 12 }, (_, i) => V(...section(1, i / 11, 1)).setZ(0)); st.unshift(V(xu(.7), quille(.7), 0)); st.push(V(.525, .225, 0)); const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(st), 40, .0065, 7), paperMat('#c9502f')); m.castShadow = true; coque.add(m); }
  // timonerie : quatre murs, fenêtres allumées, toit débordant, cheminée, bouée couronne
  const TX0 = -.33, TX1 = -.15, TW = .072, TH = .165, gm = glowMat('#ffc468'), mur = (w, x, z, ry, fen) => { const g = group(coque); g.position.set(x, pont, z); g.rotation.y = ry; g.add(cardPiece(rect(-w, 0, w, TH), '#f0e6cf', .006)); const bas = cardPiece(rect(-w, 0, w, .06), '#c9502f', .002); bas.position.z = .0038; g.add(bas); for (let k = -3; k <= 3; k++) { const l = cardPiece(rect(k * w / 3.6 - .0006, .002, k * w / 3.6 + .0006, .058), '#8e3520', .0008); l.position.z = .0051; g.add(l); } for (const [a, b] of fen) { const c = cardPiece(rect(a - .004, .086, b + .004, .146), '#7c5a34', .003); c.position.z = .0042; g.add(c); const v = cardPiece(rect(a, .09, b, .142), '#000', .002, gm); v.position.z = .006; g.add(v); } };
  mur(TW, TX1, 0, PI / 2, [[-.056, -.006], [.006, .056]]); mur(TW, TX0, 0, -PI / 2, [[-.02, .02]]); mur(.09, (TX0 + TX1) / 2, TW, 0, [[-.07, -.012], [.012, .07]]); mur(.09, (TX0 + TX1) / 2, -TW, PI, [[-.07, -.012], [.012, .07]]);
  const toit = nappe((u, v) => [lerp(TX0 - .025, TX1 + .04, u), pont + TH + .012 - .016 * Math.pow(2 * v - 1, 2), lerp(TW + .022, -TW - .022, v)], 4, 12, .007, '#2b3f52'); coque.add(toit);
  const chem = new THREE.Mesh(new THREE.CylinderGeometry(.018, .02, .1, 18), paperMat('#2b3f52')); chem.position.set(-.385, pont + .05, .02); coque.add(chem); const cb = new THREE.Mesh(new THREE.CylinderGeometry(.0193, .0197, .022, 18), paperMat('#c9502f')); cb.position.set(-.385, pont + .075, .02); coque.add(cb);
  const bc = new THREE.Mesh(new THREE.TorusGeometry(.022, .0062, 8, 24), paperMat('#f0e6cf')); bc.position.set(-.24, pont + .036, -TW - .009); coque.add(bc); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.TorusGeometry(.022, .0068, 8, 6, .5), paperMat('#c9502f')); b.position.copy(bc.position); b.rotation.z = k * PI / 2; coque.add(b); }
  // mât, bôme, haubans, treuil, filet, caisses à poisson, flotteurs, ancre
  rod(coque, [.17, pont, 0], [.17, .56, 0], .0068, '#a87c4a'); rod(coque, [.165, .2, 0], [-.12, .31, 0], .0045, '#a87c4a'); rod(coque, [-.118, .31, 0], [.17, .54, 0], .0011, '#3a3f45', { segs: 5 });
  for (const s of [1, -1]) { rod(coque, [.17, .52, 0], section(.76, 1, s), .0012, '#3a3f45', { segs: 5 }); rod(coque, [.17, .52, 0], section(.6, 1, s), .0012, '#3a3f45', { segs: 5 }); } rod(coque, [.17, .54, 0], [.52, .215, 0], .0012, '#3a3f45', { segs: 5 }); rod(coque, [.17, .54, 0], [-.3, pont + TH + .008, 0], .0011, '#3a3f45', { segs: 5 });
  for (let k = 0; k < 3; k++) { const f = cardPiece(shapeOf([[0, 0], [.045, -.012], [0, -.03]]), ['#e2b84c', '#c9502f', '#f0e6cf'][k], .0018); f.position.set(.23 + k * .085, .484 - k * .079, 0); f.rotation.z = -.75; coque.add(f); }
  { const n = aPart(() => { const g = new THREE.Group(); for (let k = 0; k < 9; k++) { const m = new THREE.Mesh(crumpleGeo(k % 3), paperMat(['#3f7d63', '#4d8f70', '#356b55'][k % 3])); m.scale.set(R(.022, .032), R(.012, .02), R(.02, .028)); m.position.set(R(-.03, .03), .008 + R(0, .014), R(-.03, .03)); m.castShadow = true; g.add(m); } return g; }, 5); n.position.set(-.03, pont, -.055); coque.add(n); for (let k = 0; k < 5; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.0095, 12, 9), paperMat(k % 2 ? '#e2b84c' : '#e0702f')); f.position.set(-.07 + k * .02, pont + .026 + .006 * (k % 2), -.05 - .012 * (k % 3)); coque.add(f); } }
  const caisse = (x, z, y = 0) => { const g = group(coque); g.position.set(x, pont + y, z); g.add(flatPiece(rect(-.028, -.018, .028, .018), '#a9854f', .003)); for (const s of [1, -1]) { const a = cardPiece(rect(-.028, 0, .028, .022), '#cfa566', .003); a.position.z = s * .017; g.add(a); const b = cardPiece(rect(-.017, 0, .017, .022), '#c29757', .003); b.rotation.y = PI / 2; b.position.x = s * .027; g.add(b); } for (let k = 0; k < 7; k++) { const p = cardPiece(shapeOf([[-.013, 0], [-.004, .0045], [.008, .001], [.015, .006], [.015, -.005], [.008, -.001], [-.004, -.0045]]), ['#b9cbd3', '#93aebb', '#d7e2e4'][k % 3], .003); p.rotation.set(-PI / 2, 0, .3 * (k - 3)); p.position.set(-.012 + (k % 4) * .008, .014 + .002 * (k % 3) + .0012 * k, -.01 + .0034 * k); g.add(p); } }; caisse(.02, .07); caisse(.085, .072);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(.013, .013, .05, 16), paperMat('#8a6238')); tr.rotation.x = PI / 2; tr.position.set(.265, pont + .02, 0); coque.add(tr); for (const s of [1, -1]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .004, 18), paperMat('#3a3f45')); d.rotation.x = PI / 2; d.position.set(.265, pont + .02, s * .026); coque.add(d); }
  const bi = new THREE.Mesh(new THREE.CylinderGeometry(.007, .009, .03, 12), paperMat('#3a3f45')); bi.position.set(.35, pont + .014, 0); coque.add(bi);
  { const [x, y, z] = AMARRE; rod(coque, [x - .016, y - .001, z], [x + .016, y - .001, z], .003, '#3a3f45'); rod(coque, [x, y - .012, z], [x, y, z], .0032, '#3a3f45'); }      // taquet d'amarrage sur le liston, côté jetée
  uvScale(1); bake(coque);
}
const feuMat = group(bateau); feuMat.position.set(.17, .555, 0); { const b = new THREE.Mesh(new THREE.SphereGeometry(.0125, 14, 10), glowMat('#ffe2a0')); b.position.y = .012; feuMat.add(b); const c = new THREE.Mesh(new THREE.ConeGeometry(.014, .012, 12), paperMat('#c9502f')); c.position.y = .028; feuMat.add(c); }
const feuB = group(bateau); feuB.position.set(-.1, .3, 0); lanterne(feuB, .85, glowMat('#ffb54a')); onUpdate(t => { feuB.rotation.z = -etatB(t).tang + .12 * osc(step12(t), 5); });
onUpdate(t => {
  const p = life(t, 11.6, 12.6), s = etatB(t); bateau.visible = p > 0; bateau.position.set(s.x, s.y + 1.1 * (1 - easeOut(p)), s.z); bateau.rotation.set(0, s.cap, 0); bateau.rotateZ(s.tang + .2 * (1 - easeOut(p))); bateau.rotateX(s.roulis);
});
// l'eau qui porte la coque : une pièce déchirée à large liseré d'écume, qui suit le bateau entre les rangs de vagues
{
  const P = []; for (let k = 0; k <= 60; k++) { const u = k / 60; P.push([xu(u) * 1.06, demiL(u) + .026 + .008 * Math.sin(u * 31)]); } for (let k = 60; k >= 0; k--) { const u = k / 60; P.push([xu(u) * 1.06, -demiL(u) - .026 - .008 * Math.sin(u * 27)]); }
  const g = group(), m = tornPiece(P, '#255a73', .0025, { fringe: '#dfe9ec', w: .011 }); g.add(m); g.traverse(o => { o.userData.liquide = true; });
  onUpdate(t => { const p = life(t, 12.5, 12.9), s = etatB(t); g.visible = p > 0; g.position.set(s.x, s.y + .043, s.z); g.rotation.set(0, s.cap, 0); g.rotateZ(s.tang * .8); g.scale.setScalar(Math.max(.01, easeOut(p))); });
}
paperSmoke(t => bateau.localToWorld(V(-.385, .2, .02)), { t0: 13.4, count: 6, rise: .22, size: .017, color: '#7f8996', cycles: 17, drift: [.42, 0], on: t => 1 - prog(t, 28.5, 29.5) });

// ---------------------------------------------------------------- les personnages
const suroit = { hat: 'feutre', hatColor: '#f4b91f' };
// la petite : ciré jaune, tresses, bottes rouges — la seule tache jaune vif de la page
const fille = puppet({ body: '#f4b91f', body2: '#e8a912', legs: '#2f4a63', shoes: '#b5352a', hair: '#9a4a22', skin: '#f0caa6', age: 'enfant', coiffure: 'tresse', expression: 'attentif', dress: true, revers: false, shirt: '#f4b91f', echarpe: '#c9402f', scale: .74, graine: 11, ...suroit });
const falot = new THREE.Group(); falot.position.set(0, -.049, 0); lanterne(falot, .95); fille.arms[1].add(falot);
// son chemin : le plateau, les 46 marches, puis le tour de la galerie
const CH = []; {
  const add = (x, z, y, zone, k = 0) => { const p = CH.at(-1); CH.push({ x, z, y, zone, k, l: p ? p.l + Math.hypot(x - p.x, z - p.z) : 0 }); };
  const c = new THREE.CatmullRomCurve3([[-2.36, .42], [-2.42, .1], [-2.42, -.22], [-2.33, -.4], [-2.2, -.42]].map(p => V(p[0], 0, p[1]))); for (let i = 0; i <= 40; i++) { const p = c.getPointAt(i / 40); add(p.x, p.z, null, 'sol'); }
  for (let i = 0; i <= 460; i++) { const u = i / 460, a = A0 - .02 - u * (SW - .02), h = u * HT; add(...polar(a, rT(h) + .058), null, 'marche'); }
  for (let i = 1; i <= 120; i++) add(...polar(GA0 - i / 120 * (GA0 + 2 * PI - .62), lerp(rT(HT) + .058, .245, smooth(clamp(i / 25)))), YG, 'galerie');
}
const marcheA = (x, z) => { const a = Math.atan2(z - TZ, x - TX), r = Math.hypot(x - TX, z - TZ); let d = A0 - a; while (d < -.35) d += 2 * PI; const k = Math.floor(d / (SW / NM)); return d < 0 || r > .43 || k >= NM + 3 ? -1 : PLAT + hM(Math.min(NM - 1, k)); };
const LCH = CH.at(-1).l, surCH = l => { let a = 0, b = CH.length - 1; while (b - a > 1) { const m = (a + b) >> 1; CH[m].l <= l ? a = m : b = m; } const p = CH[a], q = CH[b], k = clamp((l - p.l) / Math.max(1e-6, q.l - p.l)); return { x: lerp(p.x, q.x, k), z: lerp(p.z, q.z, k), zone: k > .5 ? q.zone : p.zone }; };
const lFille = t => { let s = 0; for (let k = -4; k <= 4; k++) s += prog(t + k * .05, T.montee, T.haut); return LCH * s / 9; };
const solF = (l) => { const p = surCH(clamp(l, 0, LCH)); return p.zone === 'galerie' ? YG : p.zone === 'marche' ? Math.max(marcheA(p.x, p.z), groundAt(p.x, p.z)) : groundAt(p.x, p.z); };
let zoneF = 'sol';
world.add(fille.g);
onUpdate(t => {
  const a = life(t, 13.4, 14.0), l = lFille(t), p = surCH(l), q = surCH(Math.min(LCH, l + .03)), r = surCH(Math.max(0, l - .03)), v = (lFille(t + .05) - lFille(t - .05)) / .1; fille.g.visible = a > 0; if (!fille.g.visible) return; zoneF = p.zone;
  let y = 0; for (let k = -3; k <= 3; k++) y += solF(l + k * .012) / 7; y = Math.max(y, solF(l), v > .02 ? Math.max(solF(l + .014), solF(l + .028)) : 0);
  let cap = -Math.atan2(q.z - r.z, q.x - r.x);
  const tourne = (b, k) => { cap += (((b - cap + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI) * k; };
  if (t < T.montee + .3) tourne(-Math.atan2(.35, 1), 1 - smooth(prog(t, T.montee - .15, T.montee + .2)));
  if (t > T.haut - .3) { const b = posB(t); tourne(-Math.atan2(b[1] - p.z, b[0] - p.x), smooth(prog(t, T.haut - .2, T.haut + .3))); }
  fille.g.position.set(p.x, y, p.z); fille.g.rotation.y = cap; fille.g.scale.y = Math.max(.01, spring(a, 5, 12)) * fille.s;
  fille.parcours = l; fille.vitesse = v; fille.foulee = .45;
  posePuppet(fille, t, v > .35 ? 'run' : v > .02 ? 'walk' : t > T.joie && t < 30.6 ? 'cheer' : t > T.on - .4 && t < T.on + .5 ? 'carry' : t > T.veille && t < 26 ? 'wave' : 'idle', 1.2);
  if (v > .02) { fille.arms[1].rotation.z = .85 + .1 * osc(step12(t), 7); }      // la lanterne reste levée devant elle
  falot.rotation.z = -fille.arms[1].rotation.z - fille.body.rotation.z + .16 * osc(step12(t), 6.2);
});
piedsPoses(fille, (x, z, s) => zoneF === 'galerie' ? YG : Math.max(marcheA(x, z), solSous(x, z, s)));
const lueurF = new THREE.PointLight('#ffd9a4', 0, .75, 1.7); scene.add(lueurF); const _l = V(0, 0, 0);
onUpdate(t => { fille.g.updateWorldMatrix(true, true); falot.getWorldPosition(_l); lueurF.position.set(_l.x + .02, _l.y - .01, _l.z + .05); lueurF.intensity = .055 * life(t, 13.8, 14.2) * (1 - prog(t, 30.4, 31)); });

// le gardien : caban marine, casquette, barbe blanche, écharpe rouge
const gardien = puppet({ body: '#2a4468', body2: '#24395a', legs: '#33363f', shoes: '#1f1a18', hair: '#d9d8d2', beard: '#e6e4dc', skin: '#e2b48e', age: 'vieux', corpulence: 1.16, hat: 'cap', hatColor: '#1c2b42', buttons: '#d9b45f', echarpe: '#b5402f', expression: 'severe', scale: 1.06, graine: 4 });
const PG = [.62, .345];
actor(gardien, [[0, [-2.14, .4]], [16.5, [-2.14, .4]], [18.0, [-1.2, .3]], [22.2, PG]], 13.2, {
  face: t => t < T.off + .4 ? [-1.4, 2.4] : t > 29.9 ? [TX, TZ] : posB(t), ph: .6,      // une fois le bateau à quai, il se retourne vers sa fille
  pose: (t, m) => m !== 'idle' ? m : t > T.off && t < 16.6 ? 'point' : t > 22.4 && t < T.jet - .5 ? 'wave' : t >= T.jet - .5 && t < T.jet - .12 ? 'salute' : t >= T.jet - .12 && t < T.prise ? 'point' : t >= T.prise && t < T.quai ? 'push' : t > T.joie && t < 29.8 ? 'cheer' : t >= 30 && t < 31 ? 'wave' : null,
}); piedsPoses(gardien);
// le chien
const chien = puppet({ body: '#b9793f', legs: '#8a5529' }, 'dog');
actor(chien, [[0, [-1.86, .52]], [16.9, [-1.86, .52]], [18.4, [-1.2, .34]], [22.6, [.4, .32]]], 13.6, { face: posB, pose: (t, m) => m, ph: 2 }); piedsPoses(chien);
// à bord : le patron et son mousse
const surPont = { parent: bateau, yAt: () => pont + .0012 };
const patron = puppet({ body: '#5d7a4b', body2: '#4f6a40', legs: '#4a3b30', hair: '#4a2f1f', beard: '#5b3a26', hat: 'cap', hatColor: '#a8452f', skin: '#d9a57e', corpulence: 1.12, tablier: '#d8c9a4', expression: 'surpris', scale: .98, graine: 8 });
actor(patron, [[0, [.105, .015]]], 13.3, { ...surPont, face: () => [2, 0], ph: 3.1, pose: t => t > T.prise - .3 && t < T.quai ? 'push' : t > T.joie && t < 30.6 ? 'cheer' : t > 24 ? 'idle' : 'carry' });
const mousse = puppet({ body: '#e9e2d2', body2: '#6f8fb5', legs: '#2f3b52', hair: '#d8a24a', skin: '#efc49e', coiffure: 'boucle', echarpe: '#4f86a8', expression: 'surpris', scale: .88, corpulence: .97, graine: 21 });
actor(mousse, [[0, [-.085, .045]]], 13.45, { ...surPont, face: t => t < T.on ? [.2, 1] : [.4, -1], ph: 5, pose: t => t > T.joie - .2 && t < 30.6 ? 'cheer' : t > 17 && t < 28.7 ? 'wave' : 'idle' });

// ---------------------------------------------------------------- l'amarre : lovée dans la main, lancée, puis tendue et halée
const NC = 14, brins = Array.from({ length: NC }, () => liveRope(world, { r: .0026, color: '#e6d3a2' })); brins.forEach(b => { b.mesh.userData.fil = true; b.mesh.name = 'amarre'; });
onUpdate(t => {
  const on = t > T.jet - .1 && t < TL.press[1]; brins.forEach(b => b.mesh.visible = on); if (!on) return;
  bateau.updateWorldMatrix(true, false); gardien.g.updateWorldMatrix(true, true);
  const main = gardien.arms[1].localToWorld(V(0, -.046, 0)), bitte = V(BITTES[0][0], JT + .03, BITTES[0][1] + .018), k = smooth(prog(t, T.quai, T.quai + .3));
  const A = main.lerp(bitte, k), but = bateau.localToWorld(V(...AMARRE)), u = prog(t, T.jet, T.prise), B = A.clone().lerp(but, u); B.y += .34 * 4 * u * (1 - u) * (1 - u * .4);
  const mou = lerp(.1, .012, smooth(prog(t, T.prise, T.prise + .7))) * Math.sin(Math.max(.15, u) * PI / 2), P = i => { const v = i / NC, q = A.clone().lerp(B, v); q.y += (u < 1 ? .1 * u * Math.sin(v * PI) * (1 - u) * 2 : 0) - mou * 4 * v * (1 - v) * (1 - k * .5) * (u < 1 ? .3 : 1) + .012 * Math.sin(v * 9 + step12(t) * 20) * (1 - u); return q.toArray(); };
  let a = P(0); for (let i = 0; i < NC; i++) { const b = P(i + 1); brins[i].set(a, b); a = b; }
});

// ---------------------------------------------------------------- goélands contre le vent, embruns, pluie
[[-1.1, 2.25, -.5, 1, 0], [-2.9, 1.95, -.2, -1, 2]].forEach(([cx, y, cz, n, ph], i) => {
  const b = origamiBird(i ? '#e4e8e8' : '#f6f2ea', 1.05); world.add(b.g);
  onUpdate(t => { const p = life(t, 12.6 + i * .3, 13.8 + i * .3), a = cyc(t, 5 * n) * 2 * PI + ph; b.g.visible = p > 0; b.g.position.set(cx + .3 * Math.cos(a) + 2.4 * (1 - easeOut(p)), y + .1 * Math.sin(2 * a), cz + .2 * Math.sin(a)); b.g.rotation.set(.2 * Math.sin(a), .25 * Math.sin(a), .12 + .1 * Math.cos(a)); b.flap(t, ph, 9 + i); });
});
const embrun = { t0: 13.6, force: t => (1 - prog(t, 30.3, 31)) * calme(t) };
gerbe(ECUEIL[0] - .1, G + .1, ECUEIL[1] + .2, { ...embrun, n: 17, h: .4, l: .26, nb: 22 }); gerbe(ECUEIL[0] + .25, G + .1, ECUEIL[1] - .1, { ...embrun, n: 13, ph: .4, h: .34, l: .2 });
gerbe(1.36, G + .06, .3, { ...embrun, n: 15, ph: .2, h: .26, l: .16 }); gerbe(-1.7, G + .06, 1.28, { ...embrun, n: 14, ph: .6, h: .34, l: .3, nb: 22 }); gerbe(-3.75, G + .06, .5, { ...embrun, n: 16, ph: .1, h: .38, l: .24, nb: 20 }); gerbe(-.75, G + .05, .85, { ...embrun, n: 12, ph: .8, h: .26, l: .2 }); gerbe(3.5, G + .08, -1.3, { ...embrun, n: 15, ph: .5, h: .36, l: .2 });
pluie(420, 13.4, 30.0, [-5, 5.4, -3.4, 2.9], t => 1 - .7 * smooth(prog(t, 26, 29.5)));

// ---------------------------------------------------------------- pièces pour « L'envers du décor »
tour.userData.coulisses = { nom: 'Le phare des Trois-Soupirs', note: 'Cinq tronçons à seize pans, quarante-six marches collées une à une.' };
bateau.userData.coulisses = { nom: 'La Marie-Louise', note: 'Sept bordés cintrés de chaque côté, filet froissé, fanal qui balance.', t: 29 };
fille.g.userData.coulisses = { nom: 'La petite gardienne', note: 'Ciré jaune, suroît, tresses et lanterne.', t: 14.4 };
gardien.g.userData.coulisses = { nom: 'Le gardien', note: 'Caban marine et barbe blanche.', t: 14.4 };
phoque.userData.coulisses = { nom: 'Le phoque curieux', note: 'Il n’a rien manqué de la nuit.' };
bouee.userData.coulisses = { nom: 'La bouée à cloche', note: 'Elle sonne toute seule quand la houle se lève.' };

// ---------------------------------------------------------------- lumière : clair de lune froid, lampes chaudes
Object.assign(LOOK, { key: '#b9cdf0', keyDir: [5.5, 6.2, 4.6], hemi: '#7f9fd0', rim: '#9fc0ff', bg: '#0b0e14', keyI: 2.9, hemiI: .62, rimI: 1.5, glow: 1.5 });
const look = t => { const f = flash(t); return { keyI: LOOK.keyI * (1 + 1.1 * f), hemiI: LOOK.hemiI * (1 + 1.2 * f) }; };

const livre = bookShots();
run({
  title: meta.titre, subtitle: meta.sousTitre, look,
  shots: [
    ...livre.opening,
    { t: [6.4, 9.4], from: livre.opening.at(-1).to, to: [[-.2, 3.4, 7.6], [-.3, .7, -.9]] },               // la mer se lève rang par rang
    { t: [9.4, 12.2], from: [[-.5, 1.35, 2.9], [-1.95, .95, -.6]], to: [[-.75, 1.75, 2.75], [-1.95, 1.2, -.6]] },   // la tour, l'escalier, la lampe
    { t: [12.2, 14.4], from: [[3.8, 1.0, 3.5], [3.1, .3, .5]], to: [[3.6, .9, 3.2], [3.1, .3, .5]] },    // le bateau, l'écueil
    { t: [14.4, 16.5], from: [[1.1, 1.35, 5.3], [.5, .8, -.6]], to: [[1.0, 1.25, 4.9], [.5, .85, -.6]] },   // ensemble : l'éclair, la lampe s'éteint
    { t: [16.5, 18.6], from: [[-2.2, .52, .95], [-2.25, .44, -.4]], to: [[-1.85, .85, .9], [-1.95, .68, -.5]] },   // elle grimpe
    { t: [18.6, 20.6], from: [[3.35, .5, 2.95], [2.6, .28, .6]], to: [[3.15, .42, 2.7], [2.45, .27, .6]] },   // au ras des vagues : le bateau court vers l'écueil
    { t: [20.6, 22.5], from: [[-1.7, 2.06, .5], [-1.85, 1.88, -.55]], to: [[-1.68, 2.02, .38], [-1.84, 1.88, -.55]] },   // la galerie : elle rallume
    { t: [22.5, 24.6], from: [[.75, 1.9, 5.6], [.75, .74, 0]], to: [[.75, 1.75, 5.2], [.75, .72, 0]] },   // le faisceau balaie la mer
    { t: [24.6, 26.2], from: [[3.35, .62, 2.6], [1.6, .36, .8]], to: [[3.05, .56, 2.4], [1.3, .36, .8]] },   // contrechamp : le bateau vire, le père fait signe, le phare au fond
    { t: [26.2, 28.4], from: [[1.2, .62, 2.3], [1.0, .25, .65]], to: [[.75, .54, 2.0], [.65, .25, .5]] },   // l'amarre
    { t: [28.4, 29.8], from: [[.62, .56, 1.6], [.6, .25, .5]], to: [[.63, .52, 1.42], [.61, .25, .5]] },   // tout le monde lève les bras
    { t: [29.8, 31.3], from: [[.15, 1.3, 4.1], [-.5, .8, -.3]], to: [[.2, 1.5, 4.6], [-.45, .8, -.3]] },   // plan large
    { t: [31.3, 33.6], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    ...livre.ending,
  ],
});
