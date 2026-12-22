// LE GRAND CANYON — Desert View, rive sud (Arizona), une journée d'été de mousson, aujourd'hui.
//
// DOCUMENTATION ET ICONOGRAPHIE
//  · NPS, « The story of Desert View Watchtower » ; Wikipédia (en), « Desert View Watchtower » : tour de 21 m achevée en
//    1932 par Mary Colter (Fred Harvey Company), maçonnerie en assises sur une base volontairement « en ruine », salle
//    ronde dite Kiva au pied de la tour (au sud), toit de rondins récupérés de l'ancien Grandview Hotel, murs peints par
//    Fred Kabotie.
//    Photographie de la tour (Wikipédia) : fût légèrement conique, pierres beiges et ocre en assises irrégulières, un
//    BANDEAU DE PIERRES PLUS SOMBRES aux deux tiers de la hauteur, de petites fenêtres irrégulières semées sur le fût, une
//    couronne de grandes baies sous le sommet, un couronnement un peu plus large, des éboulis et murets au pied.
//  · NPS, « Geologic Formations » et « Numeric Ages » : du haut en bas, Kaibab (crème, ≈ 270 Ma), Toroweap, Coconino
//    (falaise pâle), Hermit (pente rouge-orangé), groupe Supai (corniches rouges), Redwall (grande falaise rouge),
//    Muav, Bright Angel (pente verdâtre, plateau du Tonto), Tapeats (brun), schiste de Vishnu (noir, ≈ 1,7 Ga).
//  · Photographies Wikimedia Commons du Colorado vu de Desert View : fleuve VERT JADE, plages de sable clair dans les
//    coudes, liseré vert de tamaris, et dans l'est du canyon les PENTES VIOLETTES ARRONDIES du supergroupe (Dox),
//    sous les falaises. Une vue ancienne montre la tour au bord du vide parmi les genévriers.
//  · NPS, « Condor Reintroduction » : 6 jeunes condors relâchés aux Vermilion Cliffs le 12 décembre 1996.
//  · Libertés : le canyon est comprimé (≈ 1/100 en hauteur) ; dans le canyon, radeaux et randonneurs sont à demi-échelle
//    (perspective forcée de décorateur), comme les lointains d'une maquette de théâtre. La rive nord porte des pins
//    (elle est boisée de pins ponderosa), la rive sud des genévriers et des pins pignons.
//
// SYNOPSIS DE BOUCLE (44 s de scène, 70,4 s à l'écran avec TL.slow = 1,6)
//  0.0 –  1.0  le livre fermé, toile terre brûlée, titre doré et médaillon de la tour
//  0.8 –  3.1  la couverture bascule ; la page de titre (carte gravée du canyon autour de Desert View) tourne
//  3.1 –  3.9  on lit l'introduction : la scène qu'on va voir, en une phrase
//  3.9 –  5.9  la double page se dresse : ciel d'aube imprimé ; le fond du canyon (pièce mauve) collé sur la page
//  5.6 – 14.5  CONSTRUCTION
//              5.6   le sable rose du fond se pose
//              6.0   les deux rives montent strate par strate, de bas en haut : Vishnu noir, Dox violet, Tapeats,
//                    Bright Angel vert, Muav, Redwall rouge, trois corniches du Supai, Hermit, Coconino blanc, Toroweap,
//                    Kaibab ; chaque couche tombe en se balançant et se pose, la rive nord un temps après la sud
//              8.0   les buttes (« temples ») s'empilent au milieu ; les collines violettes du Dox tombent près du fleuve
//              8.6   le Colorado se déroule depuis Marble Canyon, au fond à droite, jusqu'au bord gauche, avec son rouleau
//              8.0   le soleil sort de la page du ciel sur sa languette, encore posé derrière la rive nord (aube)
//              9.4   plages, éboulis, collage de terres ; 10.0 les panneaux de la salle Kiva se relèvent en cercle,
//             10.9   le toit de rondins tombe ; 11.0 – 12.6 la tour descend tambour par tambour (huit assises de pierres),
//             12.7   son couronnement ; le parapet de pierre se pose au bord du vide
//             11.0 – 13.0 genévriers et pins se dressent, touffes de sauge et de tamaris
//             13.0   deux radeaux tombent sur le fleuve, le condor plonge du haut du ciel, les visiteurs se lèvent
// 14.5 – 27.0  LE CYCLE D'UNE JOURNÉE (le soleil traverse la page du ciel d'est en ouest, de droite à gauche)
//             14.5   plein matin : la lumière blanchit, les radeaux descendent le fleuve, le condor tourne
//             15.5   un nuage d'orage sort de la page du ciel au-dessus de la rive nord et grossit
//             17.0 – 20.2 la pluie tombe en traits de papier sur la rive nord ; éclairs à 18,3 et 19,3 ; la lumière se
//                    ternit ; l'enfant montre l'orage du doigt
//             20.4   l'orage passe : un arc-en-ciel s'ouvre en éventail de papier (huit lames) à l'est
//             22.0 – 26.5 le couchant : lumière rasante orange venue de l'ouest, le ciel rougit, les fenêtres de la tour
//                    s'allument, le feu de camp des randonneurs fume sur la plage, l'arc-en-ciel se replie (24,6)
//             25.0 – 26.4 le condor vient se poser au sommet d'une butte ; les corbeaux se posent sur le toit de la Kiva
// 27.0 – 30.0  la page du sol se relève contre le ciel en pressant les rives, la tour se couche
// 29.6 – 37.0  on lit la page de fin, debout : « Le saviez-vous ? », trois faits
// 37.0 – 40.0  sa gravure, à plat : la coupe des strates
// 40.4 – 43.0  la couverture revient d'un seul geste → livre fermé (jusqu'à 44, raccord avec t = 0)
//
// MICRO-ÉVÉNEMENTS : le condor (étiquette blanche numérotée sur l'aile), deux corbeaux qui jouent autour de la tour, les
// deux radeaux (rameurs en gilets orange, avirons qui battent) dans les vaguelettes du rapide, le campement sur la plage
// (tente orange, feu au crépuscule), le photographe au trépied, l'enfant qui montre l'orage puis applaudit
// l'arc-en-ciel, le garde forestier au chapeau à quatre bosses, les randonneurs qui longent la rive, l'échelle qui
// sort du toit de la Kiva.
//
// DÉCOUPAGE EN PLANS : voir run({ shots }) en bas du fichier.
import {
  THREE, TL, timeline, LOOK, BOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, mod, life,
  world, G, paperMat, glowMat, shade, jitter, flatPiece, cardPiece, shapeOf, shapeXZ, rect, circle, blob, uvScale,
  group, onUpdate, dropIn, blockers, hillLayers, popupBook, groundPiece, contourHill, groundAt, groundUnder, grassTuft, popTree, scatter,
  ribbon, skyTheatre, paperSmoke, bake, patches, footprints, rod, tornPiece, litter, origamiBird, foldedPeak, makeHinge,
  puppet, actor, posePuppet, rule, run, bookShots,
} from 'diorama';
import meta from './diorama.json' with { type: 'json' };

timeline({});              // chronologie par défaut du livre : 44 s de scène, jouée TL.slow = 1,6 fois plus lentement → 70,4 s
seed(1932);

// ---------------------------------------------------------------- le livre : gravures et emblème
function engraveMap(c, x, y, w, h, ink) {            // carte gravée : le Colorado, les deux rives hachurées, Desert View
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.4;
  const river = v => [x + w * (.95 - .9 * v), y + h * (.2 + .34 * Math.sin(v * 3.0) * (1 - v * .3) + .18 * v)];
  const rimN = v => y + h * (.12 + .05 * Math.sin(v * 9)), rimS = v => y + h * (.8 + .05 * Math.sin(v * 7 + 1) - .14 * Math.exp(-(((v - .62) / .06) ** 2)));
  for (let k = 0; k <= 90; k++) {                    // hachures des falaises, perpendiculaires aux rives
    const v = k / 90, xx = x + w * v;
    const [, ry] = river(1 - v * .98);
    c.beginPath(); c.moveTo(xx, rimN(v)); c.lineTo(xx + 3, rimN(v) + (ry - rimN(v)) * .45); c.stroke();
    c.beginPath(); c.moveTo(xx, rimS(v)); c.lineTo(xx - 3, rimS(v) - (rimS(v) - ry) * .45); c.stroke();
  }
  c.lineWidth = 3; for (const f of [rimN, rimS]) { c.beginPath(); for (let k = 0; k <= 60; k++) { const v = k / 60; k ? c.lineTo(x + w * v, f(v)) : c.moveTo(x + w * v, f(v)); } c.stroke(); }
  c.lineWidth = 7; c.beginPath(); for (let k = 0; k <= 60; k++) { const [px, py] = river(k / 60); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  const sx = x + w * .62, sy = rimS(.62) + 26; c.beginPath();
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 8 : 20; c[k ? 'lineTo' : 'moveTo'](sx + Math.cos(a) * r, sy + Math.sin(a) * r); } c.closePath(); c.fill();
  c.textAlign = 'center'; c.font = 'italic 30px Georgia, serif';
  c.fillText('Desert View', sx, sy + 52); c.fillText('Rive nord', x + w * .3, y + h * .07); c.fillText('Rive sud', x + w * .25, y + h * .95);
  c.font = 'italic 26px Georgia, serif'; c.fillText('Marble Canyon', x + w * .8, y + h * .05);
  c.save(); const [cx, cy] = river(.55); c.translate(cx, cy - 22); c.rotate(-.2); c.fillText('Colorado', 0, 0); c.restore();
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engraveStrata(c, x, y, w, h, ink) {         // coupe des strates sous la tour, en taille-douce
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const bands = [['Kaibab', .07, 0], ['Coconino', .07, 1], ['Hermit', .06, 2], ['Supai', .12, 3], ['Redwall', .12, 1], ['Tonto', .1, 2], ['Vishnu', .14, 4]];
  let yy = y + h * .3, step = 0;
  const xs = [];
  bands.forEach(([name, f, hatch], i) => {
    const bh = h * f, x0 = x + w * (.06 + step);                 // chaque strate recule : profil en gradins
    c.lineWidth = 1.2;
    for (let k = 0; k < bh; k += hatch === 4 ? 3 : hatch === 3 ? 5 : 7) {
      c.beginPath(); c.moveTo(x0, yy + k); c.lineTo(x + w * .64, yy + k + (hatch === 2 ? 2 : 0)); c.stroke();
    }
    if (hatch === 1) for (let k = x0; k < x + w * .64; k += 14) { c.beginPath(); c.moveTo(k, yy); c.lineTo(k, yy + bh); c.stroke(); }
    c.lineWidth = 2.4; c.beginPath(); c.moveTo(x0, yy); c.lineTo(x + w * .64, yy); c.stroke();
    c.font = 'italic 24px Georgia, serif'; c.textAlign = 'left'; c.fillText(name, x + w * .68, yy + bh * .62);
    xs.push(x0); yy += bh; step += i === 4 ? .08 : .045;
  });
  // la tour au bord du plateau et le fleuve au fond
  const tx = x + w * .14, ty = y + h * .3;
  c.lineWidth = 2.2; c.beginPath(); c.moveTo(tx - 17, ty); c.lineTo(tx - 13, ty - h * .2); c.lineTo(tx + 13, ty - h * .2); c.lineTo(tx + 17, ty); c.stroke();
  for (let k = 0; k < 9; k++) { const yk = ty - k * h * .022; c.beginPath(); c.moveTo(tx - 16 + k * .45, yk); c.lineTo(tx + 16 - k * .45, yk); c.stroke(); }
  c.fillRect(tx - 15, ty - h * .2 - 6, 30, 6);
  c.lineWidth = 5; c.beginPath(); c.moveTo(x + w * .45, y + h * .97); c.lineTo(x + w * .64, y + h * .97); c.stroke();
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function emblemTower(c, cx, cy, r, col) {            // la tour de guet dans un médaillon, sur les strates
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .92, 0, Math.PI * 2); c.stroke();
  const b = cy + r * .5;
  c.beginPath(); c.moveTo(cx - r * .2, b); c.lineTo(cx - r * .16, cy - r * .55); c.lineTo(cx + r * .16, cy - r * .55); c.lineTo(cx + r * .2, b); c.closePath(); c.fill();
  for (let k = 0; k < 5; k++) c.fillRect(cx - r * .18 + k * r * .085, cy - r * .64, r * .05, r * .09);
  c.lineWidth = r * .035; for (let k = 0; k < 4; k++) { const yy = b + r * .07 + k * r * .085; c.beginPath(); c.moveTo(cx - r * (.75 - k * .08), yy); c.lineTo(cx + r * (.75 - k * .08), yy); c.stroke(); }
  c.font = `italic ${Math.round(r * .17)}px Georgia, serif`; c.textAlign = 'center'; c.fillText('Desert View', cx, cy - r * .72);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre,
  intro: "De l'aube au couchant, les strates du canyon montent, la tour de guet se dresse au bord du vide et un orage passe sur la rive nord.",
  cloth: meta.livre.toile, gold: meta.livre.or, ground: '#e2b98f', emblem: emblemTower, frontispiece: engraveMap,
  fin: {
    title: 'Le saviez-vous ?',
    text: `Le Grand Canyon s'étire sur 446 kilomètres et plonge jusqu'à 1 857 mètres. Tout au fond, le schiste de Vishnu a environ 1,7 milliard d'années ; le calcaire du Kaibab, qui forme les rebords, n'en a « que » 270 millions.

La tour de guet de Desert View, haute de 21 mètres, fut achevée en 1932. Mary Colter l'a dessinée pour la Fred Harvey Company d'après les tours des Pueblos ancestraux ; l'artiste hopi Fred Kabotie en a peint la salle du bas.

Le dernier condor sauvage d'Arizona avait été vu en 1924. Le 12 décembre 1996, six jeunes condors nés en captivité ont été relâchés aux Vermilion Cliffs, au nord du parc ; ils sont aujourd'hui plus de soixante-dix.`,
    caption: 'Coupe des strates sous Desert View, du calcaire du Kaibab au schiste de Vishnu.',
    illustration: engraveStrata,
  },
});

// ---------------------------------------------------------------- outils
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mixHex = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();
function inPoly(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside; }
  return inside;
}

// ---------------------------------------------------------------- le fond du canyon, collé sur la page
const groundPts = []; for (let i = 0; i < 160; i++) { const a = i / 160 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); groundPts.push([6.0 * Math.sign(c) * Math.pow(Math.abs(c), .2), 4.22 * Math.sign(s) * Math.pow(Math.abs(s), .2)]); }
const SECOND = blob(0, -.55, 5.1, 1.85, 140, .8, 7.1);
groundPiece({ pts: groundPts, color: '#7c4b46', second: { pts: SECOND, color: '#985f4c' }, t0: 5.6 });
// hors de la seconde couche (dessus à G), le fond du canyon n'est qu'à G − 0,008 : ce qui y pousse y est reposé
const onFloor = list => list.forEach(g => { if (Math.abs(g.position.y - G) < 1e-6 && !inPoly(g.position.x, g.position.z, SECOND)) g.position.y = G - .008; });

// ---------------------------------------------------------------- les strates (bas → haut) : couleur du dessus, couleur de la falaise, épaisseur, retrait
const STRATA = [
  ['Vishnu', '#3e3a42', '#4b4652', .05, .03],
  ['Dox', '#7b4b5d', '#8b5868', .04, .12],
  ['Tapeats', '#7a5843', '#89644c', .03, .04],
  ['Bright Angel', '#7f8b69', '#8f9a78', .04, .13],
  ['Muav', '#8e8378', '#9b9084', .025, .02],
  ['Redwall', '#a74e3a', '#b2563f', .085, .03],
  ['Supai', '#a3452f', '#b04d35', .032, .035],
  ['Supai', '#b95e3c', '#c46742', .032, .035],
  ['Supai', '#9a4231', '#a84b37', .032, .035],
  ['Hermit', '#c86d44', '#d27b4d', .04, .07],
  ['Coconino', '#e8dbbb', '#eee2c4', .06, .02],
  ['Toroweap', '#c8a882', '#d1b38d', .035, .03],
  ['Kaibab', '#a39a7f', '#d6cdb5', .055, .03],
];
const cumRec = []; { let c = 0; STRATA.forEach((s, i) => { cumRec[i] = c; c += s[4]; }); }
const baseY = []; { let y = G; STRATA.forEach((s, i) => { baseY[i] = y; y += s[3]; }); }
const TOP = STRATA.length - 1, RIM_Y = baseY[TOP] + STRATA[TOP][3];

// une rive : couches empilées dont le bord côté vide recule en montant (falaises et talus) ; la face arrière est
// coupée droite comme une coupe géologique. side = +1 : rive sud (le vide est vers -z) ; -1 : rive nord.
function rimLayerPts(edge, side, i, x0, x1, back) {
  const cr = cumRec[i], xa = x0 + cr * .8, xb = x1 - cr * .8, rc = .55, pts = [];
  const zAt = x => {
    const bay = STRATA[i][4] > .06 ? .35 * Math.sin(x * 2.3 + i) : .2 * Math.sin(x * 3.1 + i * 2);   // talus plus ou moins profonds
    let z = edge(x) + side * (cr + cumRecBay(i, x)) + side * (.005 * Math.sin(x * 9 + i * 3) + .0025 * Math.sin(x * 41 + i * 7) + .0012 * Math.sin(x * 97 + i));   // découpe à la main
    const d = Math.min(x - xa, xb - x); if (d < rc) z += side * (rc - Math.sqrt(Math.max(0, rc * rc - (rc - d) ** 2)));
    return z;
  };
  for (let x = xa; x <= xb + 1e-6; x += .04) pts.push([x, zAt(x)]);
  pts.push([xb, back], [xa, back]);
  return pts;
}
// retrait supplémentaire des talus (pentes tendres) qui creuse des baies là où la roche est tendre
function cumRecBay(i, x) { let s = 0; for (let k = 0; k < i; k++) if (STRATA[k][4] > .06) s += STRATA[k][4] * .35 * Math.sin(x * 2.3 + k); return s; }
function buildRim(edge, side, x0, x1, back, t0) {
  const layers = [];
  STRATA.forEach(([name, top, cliff, th], i) => {
    const pts = rimLayerPts(edge, side, i, x0, x1, back);
    const pied = i ? 0 : baseY[0] - .002, m = flatPiece(shapeXZ(pts), top, th - .001 + pied, null, { cut: false });   // la première strate descend jusqu'à la page
    m.material[1] = paperMat(cliff);                       // la falaise : la tranche du carton, à la couleur de la roche
    m.position.y = baseY[i] - pied; m.name = `${side > 0 ? 'rive sud' : 'rive nord'} : ${name}`;
    world.add(m);
    hillLayers.push({ pts, top: baseY[i] + th - .001 });
    dropIn(m, t0 + i * .16, .6, .8, .03);
    layers.push(pts);
  });
  return layers;
}
// rive sud : promontoire de Desert View vers x = 2,4
const edgeS = x => 1.15 + .15 * Math.sin(1.1 * x + 1) + .08 * Math.sin(2.7 * x + .3) - .55 * Math.exp(-(((x - 2.4) / .55) ** 2));
const edgeN = x => -2.78 + .16 * Math.sin(1.3 * x + .5) + .09 * Math.sin(2.9 * x) + .3 * Math.exp(-(((x + .8) / .5) ** 2));
const S_BACK = 3.1, N_BACK = -3.95;   // la rive sud est coupée net vers l'avant : sa tranche montre toutes les strates
const southL = buildRim(edgeS, 1, -5.4, 5.4, S_BACK, 6.0);
const northL = buildRim(edgeN, -1, -5.4, 5.4, N_BACK, 6.08);
const southTop = southL[TOP], northTop = northL[TOP];
const topEdgeS = x => edgeS(x) + cumRec[TOP] + cumRecBay(TOP, x);
const onSouthTop = (x, z, m = .1) => inPoly(x, z, southTop) && z > topEdgeS(x) + m && z < S_BACK - .08 && Math.abs(x) < 5.2;
const onNorthTop = (x, z, m = .1) => inPoly(x, z, northTop) && z < edgeN(x) - cumRec[TOP] - cumRecBay(TOP, x) - m && z > N_BACK + .08 && Math.abs(x) < 5.2;
const inCanyon = (x, z, m = .1) => z > edgeN(x) + m && z < edgeS(x) - m;

// étiquettes de musée épinglées sur la tranche de la rive sud : le nom de chaque strate, à l'encre sur papier
{
  const TAGS = [[0, 'Schiste de Vishnu', '≈ 1,7 milliard d’années'], [1, 'Formation Dox', ''], [2, 'Grès de Tapeats', ''], [3, 'Schistes de Bright Angel', ''],
    [5, 'Calcaire Redwall', ''], [7, 'Groupe Supai', ''], [9, 'Schistes de l’Hermit', ''], [10, 'Grès de Coconino', ''], [12, 'Calcaire du Kaibab', '≈ 270 millions d’années']];
  TAGS.forEach(([i, name, age], k) => {
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 84; const c = cv.getContext('2d');
    c.fillStyle = '#f3ecdc'; c.fillRect(0, 0, 640, 84); c.strokeStyle = '#6b5a48'; c.lineWidth = 3; c.strokeRect(5, 5, 630, 74);
    c.fillStyle = '#2f261f'; c.font = 'italic 44px Georgia, serif'; c.textBaseline = 'middle'; c.fillText(name, 26, age ? 32 : 44);
    if (age) { c.font = '26px Georgia, serif'; c.fillText(age, 28, 66); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const th = STRATA[i][3], h = Math.min(.03, th * .82), w = h * 640 / 84;
    const tag = new THREE.Mesh(new THREE.BoxGeometry(w, h, .0012), [paperMat('#efe6d3'), paperMat('#efe6d3'), paperMat('#efe6d3'), paperMat('#efe6d3'), new THREE.MeshStandardMaterial({ map: tex, roughness: .92 }), paperMat('#efe6d3')]);
    const g = group(); g.position.set(-4.62 + (k % 2) * .05 + w / 2, baseY[i] + th / 2, S_BACK + .0016); g.rotation.z = R(-.025, .025); g.add(tag);
    const brad = new THREE.Mesh(new THREE.SphereGeometry(.0042, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd4ad55, metalness: .85, roughness: .3 }));
    brad.rotation.x = Math.PI / 2; brad.position.set(-w / 2 + .008, 0, .0008); g.add(brad);
    const t0 = 8.9 + k * .08;
    onUpdate(t => { const p = life(t, t0, t0 + .4); g.visible = p > 0; g.scale.setScalar(Math.max(.01, spring(p, 5, 12))); });
  });
}

// ---------------------------------------------------------------- les buttes (« temples ») : strates du Bright Angel au Kaibab
function temple(cx, cz, r0, t0, from = 3) {
  blockers.push({ x: cx, z: cz, r: r0 * 1.3 });
  const sd = R(0, 100); let y = G, k = 0;
  for (let i = from; i < STRATA.length; i++) {
    const r = r0 - (cumRec[i] - cumRec[from]) * 1.05; if (r < .07) break;
    const [name, top, cliff, th] = STRATA[i];
    const pts = blob(cx + k * .012, cz - k * .006, r * 1.3, r, 120, .9, sd + k * .3);
    const m = flatPiece(shapeXZ(pts), top, th - .001); m.material[1] = paperMat(cliff); m.position.y = y; m.name = 'butte : ' + name;
    world.add(m); hillLayers.push({ pts, top: y + th - .001 });
    dropIn(m, t0 + k * .12, .55, .7, .04);
    y += th; k++;
  }
  return y;
}
const TEMPLES = [[-2.35, -1.72, .5, 8.0], [.95, -1.62, .4, 8.25], [-4.35, -1.55, .36, 8.4], [3.35, -2.05, .3, 8.55]];
const templeTop = TEMPLES.map(([x, z, r, t]) => temple(x, z, r, t));

// ---------------------------------------------------------------- le Colorado, vert jade, qui se déroule depuis Marble Canyon
// le fleuve et ses vaguelettes sont de l'eau : les radeaux y entrent, elle les porte
const liquide = f => { const n0 = world.children.length, r = f(); world.children.slice(n0).forEach(o => o.userData.liquide = true); return r; };
const river = liquide(() => ribbon([[5.45, -2.32], [4.3, -1.5], [3.05, -.62], [1.6, -.16], [0, -.26], [-1.4, -.72], [-2.85, -.56], [-4.2, -.06], [-5.55, .14]], {
  width: u => .16 + .035 * Math.sin(u * 13), color: '#3d8a7f', t0: 8.6, t1: 10.8, waves: 44, flow: 2, waveCols: ['#8fcbbd', '#e6f2ea'], waveSide: .8,
}));
const riverAt = u => { const q = river.curve.getPointAt(u), tg = river.curve.getTangentAt(u); return { x: q.x, z: q.z, tx: tg.x, tz: tg.z, nx: -tg.z, nz: tg.x }; };

// collines violettes du Dox, arrondies, au pied des falaises (contour en courbes de niveau)
const DOX = ['#7c4a5b', '#8a5562', '#97615f', '#a0695f'];
contourHill(-3.35, .62, .3, 5, DOX, 7.7, { step: .026, torn: true, stretch: 1.5 });
contourHill(4.35, -.35, .26, 5, DOX, 7.85, { step: .026, torn: true, stretch: 1.4 });
contourHill(.15, -1.0, .2, 4, DOX, 7.95, { step: .026, torn: true });
contourHill(-.9, .75, .16, 3, DOX, 8.05, { step: .024, torn: true });

// plages de sable dans les coudes du fleuve (papier déchiré, liseré blanc) et campement de randonneurs
const BEACH = '#e6cfa6';
const beaches = [[.08, -1], [.3, 1], [.5, -1], [.66, 1], [.86, -1]].map(([u, s], i) => {
  const p = riverAt(u), w = .17 + .035 * Math.sin(u * 13), off = w + .1, cx = p.x + p.nx * off * s, cz = p.z + p.nz * off * s;
  const ang = Math.atan2(p.tz, p.tx), rot = blob(0, 0, .22, .085, 60, .9, 40 + i).map(([x, z]) => [cx + x * Math.cos(ang) - z * Math.sin(ang), cz + x * Math.sin(ang) + z * Math.cos(ang)]);
  const sol = Math.max(...rot.map(([x, z]) => groundAt(x, z)));      // le bout de la rive est sur la première couche de papier, 8 mm plus bas
  const m = tornPiece(rot, jitter(BEACH, .04), .005); m.position.y = sol + .0004; world.add(m);
  hillLayers.push({ pts: rot, top: sol + .0054 });
  dropIn(m, 9.3 + i * .12, .45, .5, .05);
  return { cx, cz, ang };
});

// collage de terres du fond : ocres, roses, gris de schiste
patches(48, [-5.3, 5.3, -2.7, 1.4], ['#76744f', '#6a7150', '#8d6443', '#74493f', '#828259', '#9a6646'], 9.4, {   // plateau du Tonto vert-de-gris, terres rouges
  size: [.12, .32], accept: (x, z) => inCanyon(x, z, .35) && river.dist(x, z) > .32 && !beaches.some(b => Math.hypot(x - b.cx, z - b.cz) < .45),
});
// collage du plateau : terre rouge, aiguilles, calcaire nu
patches(26, [-5.2, 5.2, 1.2, 3.05], ['#a8a289', '#958a6e', '#b7b09a', '#9a6550', '#7f8063', '#ada083'], 9.6, { size: [.12, .3], accept: (x, z) => onSouthTop(x, z, .35) && Math.hypot(x - 2.45, z - 1.75) > .75 });
patches(12, [-5.2, 5.2, -3.95, -2.9], ['#c4b393', '#b89f7e', '#a99a78'], 9.7, { size: [.1, .22], accept: (x, z) => onNorthTop(x, z, .3) });

// ---------------------------------------------------------------- la tour de guet de Mary Colter (1932)
const TX = 2.4, TZ = topEdgeS(2.4) + .21, TY = RIM_Y;          // la tour au bout du promontoire, la salle Kiva derrière (au sud)
const KX = 2.47, KZ = TZ + .31, KR = .3, KH = .11;
const TR0 = .125, TR1 = .108, TH = .8, NC = 40, CH = TH / NC;
const towerR = y => lerp(TR0, TR1, y / TH) + (y > TH - 3.2 * CH ? .006 : 0);   // léger évasement du couronnement
blockers.push({ x: TX, z: TZ, r: .2 }, { x: KX, z: KZ, r: KR + .1 });
const STONE = ['#b89a74', '#a88a66', '#c4a882', '#9c7d5c', '#b49270', '#a5805e', '#c9b08c', '#94775a'];
const STONE_DARK = ['#6f5a48', '#7d6450', '#5f4c3d', '#86684f'];
const towerWindows = [];
uvScale(5);
for (let d = 0; d < 8; d++) {
  const dg = group(); dg.position.set(TX, TY, TZ); dg.name = 'tour : tambour ' + (d + 1);
  const y0 = d * 5 * CH, y1 = (d + 1) * 5 * CH;
  // âme du tambour (mortier) : un cylindre ouvert, visible entre les pierres
  const shell = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(towerR(y0) - .002, 0), new THREE.Vector2(towerR(y1 - .0001) - .002, y1 - y0)], 36), paperMat('#7d6c58', { side: THREE.DoubleSide }));
  dg.add(shell);
  for (let c = d * 5; c < d * 5 + 5; c++) {
    const yc = c * CH, r = towerR(yc + CH / 2), circ = 2 * Math.PI * r, band = c >= 24 && c <= 27;
    // moellons de longueurs et de hauteurs inégales ; joints décalés d'une assise à l'autre
    let a0 = R(0, Math.PI * 2), done = 0;
    while (done < circ - .012) {
      const len = Math.min(circ - done, R(.016, .05)), gap = .0022, hh = CH * R(.62, .94), lift = R(-.12, .12) * (CH - hh);
      const a = a0 + (done + len / 2) / r;
      const st = cardPiece(rect(-(len - gap) / 2, 0, (len - gap) / 2, hh), band ? pick(STONE_DARK) : (R() < .08 ? '#a3674a' : pick(STONE)), .003);
      st.position.set(Math.cos(a) * (r + .0016), yc - d * 5 * CH + (CH - hh) / 2 + lift, Math.sin(a) * (r + .0016)); st.rotation.set(0, Math.PI / 2 - a, R(-.05, .05));
      dg.add(st);
      if (c === NC - 1 && R() < .5) {                     // créneaux irréguliers du couronnement
        const cr = cardPiece(rect(-(len - gap) / 2, 0, (len - gap) / 2, CH * R(.6, 1.4)), pick(STONE), .003); cr.position.set(Math.cos(a) * (r + .0016), yc - d * 5 * CH + CH, Math.sin(a) * (r + .0016)); cr.rotation.y = Math.PI / 2 - a; dg.add(cr);
      }
      done += len;
    }
  }
  if (d === 7) {                                          // toit-terrasse de l'observatoire
    const roof = flatPiece(circle(towerR(TH) - .002), '#9a8a72', .008); roof.position.y = 5 * CH - .012; dg.add(roof);
  }
  // le tambour est construit en coordonnées locales du tambour : on le remonte à sa hauteur
  const inner = new THREE.Group(); [...dg.children].forEach(o => inner.add(o)); dg.add(inner);
  // fenêtres : petites et irrégulières sur le fût, grandes baies sous le couronnement
  const wins = [];
  for (let c = d * 5; c < d * 5 + 5; c++) {
    const big = c >= 33 && c <= 36;
    if (big && c === 34) for (let k = 0; k < 8; k++) wins.push({ a: k / 8 * Math.PI * 2 + .2, y: 33 * CH + .004, w: .036, h: 3.6 * CH });
    if (!big && c > 2 && c < 32 && R() < .42) wins.push({ a: R(0, Math.PI * 2), y: c * CH + .002, w: R(.009, .016), h: R(.012, .022) });
  }
  for (const w of wins) {
    const r = towerR(w.y + w.h / 2) + .0042;
    const m = cardPiece(rect(-w.w / 2, 0, w.w / 2, w.h), '#2a2430', .002, glowMat(0xffb060), { cut: false });
    m.position.set(Math.cos(w.a) * r, w.y - y0, Math.sin(w.a) * r); m.rotation.y = Math.PI / 2 - w.a; inner.add(m); towerWindows.push(m);
  }
  inner.position.y = y0;
  bake(inner);
  dropIn(dg, 11.0 + d * .2, .42, .6, .015);
  if (d === 7) dg.userData.coulisses = { nom: 'Le sommet de la tour de guet', note: 'Le dernier tambour : moellons de carton collés un à un, créneaux, et la couronne de baies qui s’allument au couchant.' };
}
uvScale(1);

// salle « Kiva » : panneaux de maçonnerie qui se relèvent en cercle, toit de rondins, échelle qui sort de la trappe
{
  const n = 14, w = 2 * Math.PI * KR / n * 1.02;
  uvScale(4);
  for (let k = 0; k < n; k++) {
    const a = (k + .5) / n * Math.PI * 2, px = KX + Math.cos(a) * KR, pz = KZ + Math.sin(a) * KR;
    if (Math.hypot(px - TX, pz - TZ) < TR0 + .05) continue;          // la tour prend la place de ce pan de mur
    const hinge = makeHinge(world, px, RIM_Y, pz, -Math.cos(a), -Math.sin(a));
    const panel = flatPiece(rect(-w / 2, 0, w / 2, KH), '#a98d6b', .012); hinge.add(panel);
    for (let row = 0; row < 5; row++) for (let s = 0; s < 4; s++) {   // pierres collées sur la face extérieure
      const sw = w / 4 * R(.75, .92), sh = KH / 5 * R(.7, .88);
      const st = flatPiece(rect(-sw / 2, 0, sw / 2, sh), pick(STONE), .003); st.position.set(-w / 2 + (s + .5 + (row % 2) * .12) * w / 4, .0125, -(row * KH / 5 + .002)); hinge.add(st);
    }
    if (k % 4 === 1) { const win = flatPiece(rect(-.014, 0, .014, .026), '#2a2430', .002, glowMat(0xffb060), { cut: false }); win.position.set(0, .016, -.05); hinge.add(win); towerWindows.push(win); }
    bake(hinge);
    const t0 = 10.0 + k * .045;
    onUpdate(t => { const p = life(t, t0, t0 + .55); hinge.parent.visible = p > 0; hinge.rotation.x = Math.PI / 2 * easeInOut(p); });
  }
  // toit : disque de terre battue, rondins (vigas) qui dépassent, trappe et échelle
  const roof = group(); roof.position.set(KX, RIM_Y + KH + .012, KZ);
  roof.add(flatPiece(circle(KR + .012), '#9c8a70', .012));
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + .1; if (Math.hypot(KX + Math.cos(a) * KR - TX, KZ + Math.sin(a) * KR - TZ) < TR0 + .05) continue; rod(roof, [Math.cos(a) * .18, -.006, Math.sin(a) * .18], [Math.cos(a) * (KR + .045), -.006, Math.sin(a) * (KR + .045)], .0045, '#6e5236'); }
  const hatch = flatPiece(rect(-.03, -.03, .03, .03), '#3b3028', .004); hatch.position.set(.08, .012, .06); roof.add(hatch);
  for (const s of [-1, 1]) rod(roof, [.08 + s * .016, .012, .075], [.08 + s * .019, .16, .03], .0022, '#7a5a3c');
  for (let k = 1; k < 6; k++) rod(roof, [.08 - .017, .012 + k * .025, .075 - k * .007], [.08 + .017, .012 + k * .025, .075 - k * .007], .0014, '#7a5a3c');
  // muret du toit-terrasse
  for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; if (Math.hypot(KX + Math.cos(a) * KR - TX, KZ + Math.sin(a) * KR - TZ) < TR0 + .03) continue; const st = cardPiece(rect(-.022, 0, .022, R(.016, .024)), pick(STONE), .006); st.position.set(Math.cos(a) * (KR - .004), .012, Math.sin(a) * (KR - .004)); st.rotation.y = Math.PI / 2 - a; roof.add(st); }
  bake(roof); dropIn(roof, 10.85, .5, .6, .03);
  roof.userData.coulisses = { nom: 'Le toit de la Kiva', note: 'Disque de terre battue, rondins qui dépassent du bord, muret de pierres et l’échelle de bâtonnets qui sort de la trappe.' };
  uvScale(1);
}
// parapet de pierres sèches au bord du vide, éboulis au pied de la tour
{
  const wall = group(); uvScale(5);
  for (let x = 1.45; x < 3.45; x += .042) {
    const z = topEdgeS(x) + .06; if (Math.hypot(x - TX, z - TZ) < TR0 + .07) continue;
    const z2 = topEdgeS(x + .042) + .06, ang = Math.atan2(z2 - z, .042);
    let yy = RIM_Y;                                        // pierres sèches de tailles inégales, posées en deux ou trois lits
    for (let row = 0; row < 3; row++) {
      if (row === 2 && R() < .5) break;
      const hh = R(.009, .017), ww = R(.026, .046);
      const st = cardPiece(shapeOf([[-ww / 2, 0], [ww / 2, R(-.001, .001)], [ww / 2 - R(0, .004), hh], [-ww / 2 + R(0, .004), hh * R(.85, 1.05)]]), pick(STONE), R(.011, .016));
      st.position.set(x + R(-.008, .008), yy, z + R(-.003, .003)); st.rotation.set(0, -ang + R(-.12, .12), R(-.06, .06)); wall.add(st); yy += hh - .0008;
    }
    blockers.push({ x, z, r: .04 });
  }
  uvScale(1); bake(wall); dropIn(wall, 12.6, .5, .5, .02);
}
litter(26, [.6, 1.6, 1.4, 2.6], 12.7, { colors: ['#b8ab8f', '#9c8f76', '#cfc4ab', '#8a6a52'], size: [.008, .02], accept: (x, z) => onSouthTop(x, z, .1) });
litter(34, [1.7, 3.3, TZ - .3, KZ + .5], 12.8, { colors: STONE, size: [.012, .028], accept: (x, z) => onSouthTop(x, z, .05) && Math.hypot(x - TX, z - TZ) > TR0 + .02 && Math.hypot(x - KX, z - KZ) > KR + .03 && Math.hypot(x - TX, z - TZ) < .7 });
// dalles du chemin qui mène du parking à la tour
{
  const path = [[-.3, 2.95], [.3, 2.75], [1.0, 2.5], [1.6, 2.32], [2.05, 2.2]];
  for (let k = 0; k < path.length - 1; k++) for (let s = 0; s < 6; s++) {
    const u = s / 6, x = lerp(path[k][0], path[k + 1][0], u) + R(-.015, .015), z = lerp(path[k][1], path[k + 1][1], u) + R(-.015, .015);
    const m = tornPiece(blob(x, z, .042, .03, 20, .7), pick(['#cfc2a6', '#c2b392', '#d9cdb2']), .003, { w: .0015 }); m.position.y = groundUnder(x, z, .1) + .0004 + (s % 2) * .0032; world.add(m);   // une dalle sur deux un cran plus haut : jamais deux dalles dans le même plan
    dropIn(m, 9.9 + (k * 6 + s) * .03, .35, .3, .02);
  }
}

// ---------------------------------------------------------------- ciel d'été : bleu profond, horizon chaud ; mesas lointaines du désert peint
const sky = skyTheatre({
  t0: 8.0, skyGlow: .42, sky: ['#2c5a8f', '#4a80b6', '#84aed0', '#c4d4d6', '#f0d6aa'], ranges: ['#b39fa9'], rangeH: [.85, 1.1],
  sun: { color: '#f6c25a', rays: '#eb9a46', pos: [4.6, 1.0] }, clouds: 3, cloudCol: ['#f1ece4', '#ffffff'],
});
// le soleil traverse la page d'est (à droite) en ouest (à gauche) et se couche derrière la rive nord
{
  const sunG = sky.sun, disc = sunG.children[0], dMat = Array.isArray(disc.material) ? disc.material[0] : disc.material;
  sunG.scale.setScalar(.78);
  onUpdate(t => {
    const u = smooth(prog(t, 8.3, 26.6));
    sunG.position.x = lerp(4.8, -4.8, u); sunG.position.y = .72 + 2.75 * Math.sin(Math.PI * u);
    const red = Math.max(1 - prog(t, 8.3, 12), prog(t, 21.5, 26));
    dMat.color.set(mixHex('#f6c25a', '#f2733c', red)); dMat.emissive.set(mixHex('#f6c25a', '#ff6a30', red));
  });
}
// teinte du ciel imprimé : rose d'aube, blanc de midi, gris d'orage, rouge du couchant
const skyTint = t => {
  const dawn = 1 - prog(t, 9, 13), storm = prog(t, 16.2, 17.4) * (1 - prog(t, 19.8, 21)), dusk = prog(t, 21.5, 25.5);
  let c = mixHex('#ffffff', '#ffc4a8', dawn); c = mixHex(c, '#7d8796', storm * .85); c = mixHex(c, '#ff9468', dusk); return c;
};
onUpdate(t => { const m = BOOK.skyMat; if (!m) return; m.emissive.set(skyTint(t)); const st = prog(t, 16.2, 17.4) * (1 - prog(t, 19.8, 21)); m.color.set(mixHex('#ffffff', '#9aa3b0', st * .8)); });

// ---------------------------------------------------------------- l'orage de mousson sur la rive nord
const Zg = BOOK.Zg, STORM = { x: -1.55, y: 1.78, z: Zg + 1.15 }, FLASH = [[18.3, 18.42], [18.56, 18.63], [19.28, 19.4]];
const flashAt = t => FLASH.reduce((a, [f0, f1]) => Math.max(a, prog(t, f0, f0 + .02) * (1 - prog(t, f1 - .05, f1))), 0);
{
  const g = group(); g.userData.onPanel = true; g.position.set(STORM.x, STORM.y, STORM.z);
  const inner = group(g);
  // silhouette de cumulonimbus : bourgeonnements à gauche, enclume étalée au sommet, base sombre festonnée
  const arc = (pts, cx, cy, r, a0, a1, n = 10) => { for (let k = 0; k <= n; k++) { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  const cb = [];
  arc(cb, -.72, .2, .22, 250, 120); arc(cb, -.62, .5, .24, 200, 100); arc(cb, -.48, .8, .2, 190, 120);
  cb.push([-.95, .98], [-1.18, 1.02]);
  for (let x = -1.15; x <= 1.25; x += .06) cb.push([x, 1.12 + .025 * Math.sin(x * 9) + .04 * Math.exp(-((x + .3) ** 2) * 4)]);
  cb.push([1.32, 1.03], [1.18, .98], [.7, .95], [.45, .91]);
  arc(cb, .42, .72, .19, 80, -40); arc(cb, .58, .42, .22, 60, -50); arc(cb, .72, .16, .2, 50, -90);
  for (let x = .7; x >= -.7; x -= .05) cb.push([x, -.02 - .035 * Math.abs(Math.sin(x * 8))]);
  const layer = (sc, col, z, dy = 0) => { const m = cardPiece(shapeOf(cb.map(([x, y]) => [x * sc, y * sc + dy])), col, .014); m.position.z = z; inner.add(m); return m; };
  layer(1, '#c4c8d1', -.06);
  layer(.84, '#9aa1b0', -.03, .05);
  const base = []; arc(base, -.66, .2, .18, 250, 90, 8); arc(base, -.36, .3, .17, 180, 60, 8); arc(base, -.05, .3, .18, 150, 40, 8); arc(base, .28, .28, .17, 130, 20, 8); arc(base, .58, .2, .17, 110, -70, 8);
  for (let x = .55; x >= -.66; x -= .05) base.push([x, -.03 - .035 * Math.abs(Math.sin(x * 8 + 1))]);
  const bm = cardPiece(shapeOf(base), '#5b6171', .014); inner.add(bm);
  const crest = cardPiece(shapeOf([[-1.1, 1.04], ...Array.from({ length: 21 }, (_, k) => { const x = -1.1 + k * .115; return [x, 1.1 + .025 * Math.sin(x * 9)]; }), [1.2, 1.04]]), '#e6e7ec', .008); crest.position.z = -.035; inner.add(crest);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(.09, .07, 1), paperMat('#efe6d3')); tab.userData.noShadow = true; g.add(tab);
  // éclair : carte en zigzag de papier argenté, allumée un instant
  const bolt = cardPiece(shapeOf([[0, 0], [.05, -.22], [.0, -.24], [.08, -.5], [.02, -.52], [.1, -.86], [-.04, -.46], [.02, -.44], [-.05, -.2], [.0, -.18]]), '#fff7d0', .006,
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4c8').multiplyScalar(4) }));
  bolt.position.set(.25, -.05, .08); bolt.userData.noShadow = true; g.add(bolt);
  const bolt2 = bolt.clone(); bolt2.position.set(-.35, -.05, .09); bolt2.scale.set(-.8, .9, 1); g.add(bolt2);
  // pluie : traits de papier qui tombent en stop-motion
  const drops = [];
  uvScale(6);
  for (let i = 0; i < 70; i++) { const m = cardPiece(rect(-.0022, 0, .0022, R(.07, .11)), pick(['#8e9db4', '#a7b4c6', '#7c8aa2']), .002, null, { cut: false }); m.rotation.z = .12; m.userData.noShadow = true; g.add(m); drops.push({ m, x: R(-.7, .7), z: R(.04, .32), ph: R(0, 1) }); }
  uvScale(1);
  g.traverse(o => { if (o.isMesh) o.userData.noShadow = true; });     // pas d'ombre sale sur la toile du ciel
  onUpdate(t => {
    const p = spring(life(t, 15.4, 16.6), 4, 8), grow = .55 + .45 * smooth(prog(t, 15.8, 17.2)), leave = smooth(prog(t, 20.0, 21.4));
    g.visible = p > 0 && leave < 1;
    const z = Zg + (STORM.z - Zg) * Math.max(.02, p) * (1 - leave * .98);
    g.position.set(STORM.x - leave * .8, STORM.y, z);
    tab.scale.z = Math.max(.01, z - Zg); tab.position.set(0, .3, -(z - Zg) / 2 - .01);
    inner.scale.set(grow, grow, 1);
    const ts = step12(t); inner.position.x = .03 * osc(ts, .5);
    const rain = prog(t, 16.9, 17.5) * (1 - prog(t, 19.9, 20.4));
    drops.forEach((d, i) => {
      const u = mod(cyc(ts, 46) + d.ph, 1);
      d.m.visible = rain > 0 && i / drops.length < rain;
      d.m.position.set(d.x - u * .1, -.02 - u * 1.08, d.z);
    });
    const f = flashAt(t); bolt.visible = f > 0 && t < 19; bolt2.visible = f > 0 && t > 19;
  });
}
// arc-en-ciel : un éventail de papier à huit lames qui s'ouvre à l'est quand l'orage passe, puis se replie au couchant
{
  const g = group(); g.userData.onPanel = true;
  const C = { x: 2.75, y: .3, z: Zg + .45 }, R1 = 1.5, BW = .068, COLS = ['#c8433a', '#e2873a', '#efcf55', '#6fae5a', '#4a78b8', '#7a5aa6'];
  const NR = 8, A0 = .2, A1 = Math.PI - .2, DA = (A1 - A0) / NR;
  const ribs = [];
  uvScale(3);
  for (let k = 0; k < NR; k++) {
    const rib = group(g); rib.position.z = k * .004;
    COLS.forEach((col, b) => {
      const ro = R1 - b * BW, ri = ro - BW + .002, pts = [];
      for (let j = 0; j <= 8; j++) { const a = Math.PI / 2 - DA / 2 - .004 + j / 8 * (DA + .008); pts.push([Math.cos(a) * ro, Math.sin(a) * ro]); }
      for (let j = 8; j >= 0; j--) { const a = Math.PI / 2 - DA / 2 - .004 + j / 8 * (DA + .008); pts.push([Math.cos(a) * ri, Math.sin(a) * ri]); }
      const m = cardPiece(shapeOf(pts), col, .004, null, { cut: false }); m.userData.noShadow = true; rib.add(m);   // pas d'ombre sur les mesas lointaines
    });
    ribs.push({ rib, a: A0 + (k + .5) * DA });
  }
  uvScale(1);
  const brad = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), paperMat('#c9a74e')); brad.position.z = .04; g.add(brad);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(.08, .06, 1), paperMat('#efe6d3')); tab.userData.noShadow = true; tab.position.y = 1.3; g.add(tab);
  onUpdate(t => {
    const p = spring(life(t, 20.3, 21.7), 4, 9) * (1 - easeInOut(life(t, 24.5, 25.5))), out = spring(life(t, 20.1, 20.7), 4, 10) * (1 - life(t, 25.3, 25.8));
    g.visible = out > .01;
    const z = Zg + (C.z - Zg) * Math.max(.02, out); g.position.set(C.x, C.y, z);
    tab.scale.z = Math.max(.01, z - Zg); tab.position.z = -(z - Zg) / 2 - .01;
    ribs.forEach(({ rib, a }) => { rib.visible = p > .03; rib.rotation.z = (a - Math.PI / 2) * clamp(p, 0, 1.05); });
  });
}

// ---------------------------------------------------------------- végétation
// rive sud : genévriers et pins pignons clairsemés, sauge ; rive nord : forêt de pins ponderosa
const JUNIPER = ['#4f6a45', '#5d7550', '#46603f', '#677d52'];
const junipers = scatter(42, [-5.1, 5.1, 1.3, 3.05], (x, z, i) => popTree(x, z, 'round', 11.0 + i * .03 + R(0, .2), { h: R(.13, .24), colors: JUNIPER }), {
  minDist: .24, accept: (x, z) => onSouthTop(x, z, .2) && !(x > .6 && x < 3.3 && z < 2.6) && Math.hypot(x - .1, z - 2.8) > .35 && !(x < -1.2 && x > -4.8 && Math.abs(z - 2.5) < .16),
});
scatter(40, [-5.1, 5.1, -3.9, -2.8], (x, z, i) => popTree(x, z, 'pine', 11.2 + i * .03 + R(0, .2), { h: R(.18, .3), colors: ['#2f5a45', '#3a6650', '#2a4f3e', '#41704f'] }), {
  minDist: .24, accept: (x, z) => onNorthTop(x, z, .14),
});
scatter(64, [-5.2, 5.2, 1.2, 3.05], (x, z) => grassTuft(x, z, 11.4 + R(0, 1.2), { color: pick(['#8d9677', '#a0a37c', '#7f8b66', '#b2ad84']), h: R(.03, .055), w: R(.04, .07) }), {
  minDist: .12, accept: (x, z) => onSouthTop(x, z, .1), pad: .02,
});
scatter(24, [-5.2, 5.2, -3.9, -2.8], (x, z) => grassTuft(x, z, 11.5 + R(0, 1.2), { color: pick(['#6d8a55', '#7f9a5e']), h: R(.03, .05), w: R(.04, .06) }), { minDist: .14, accept: (x, z) => onNorthTop(x, z, .08) });
// tamaris le long du fleuve, broussailles du fond
const tamaris = scatter(80, [-5.3, 5.3, -2.6, 1.2], (x, z) => grassTuft(x, z, 10.9 + (5.3 - x) / 10.6 * 1.4 + R(0, .2), { color: pick(['#5f7d48', '#6c8a4f', '#7d9a5a', '#56703f']), h: R(.045, .075), w: R(.05, .08) }), {
  minDist: .08, accept: (x, z) => { const d = river.dist(x, z); return d > .015 && d < .14 && inCanyon(x, z, .1); }, pad: .01,
});
const broussailles = scatter(36, [-5.3, 5.3, -2.6, 1.2], (x, z) => grassTuft(x, z, 11.6 + R(0, 1), { color: pick(['#8b8f6a', '#9a8f68', '#7d8460']), h: R(.025, .04), w: R(.035, .05) }), {
  minDist: .2, accept: (x, z) => inCanyon(x, z, .25) && river.dist(x, z) > .3, pad: .05,
});
onFloor(tamaris); onFloor(broussailles);
litter(40, [-5.3, 5.3, -2.6, 1.3], 10.2, { colors: ['#4a4450', '#6b5a58', '#8a7a70', '#a08d7e', '#5c4f55'], size: [.01, .024], accept: (x, z) => inCanyon(x, z, .05) && river.dist(x, z) > .06, span: 1.2 });
litter(18, [-5.2, 5.2, 1.3, 3.05], 10.4, { colors: ['#d6ccb4', '#c2b597', '#e2d9c4', '#b5a283'], size: [.01, .022], accept: (x, z) => onSouthTop(x, z, .1) && Math.hypot(x - TX, z - TZ) > .8 });
footprints([[-.2, 2.85], [.4, 2.68], [1.05, 2.47], [1.55, 2.3]], 12.4, { color: '#ad9a7c' });

// ---------------------------------------------------------------- le campement sur la plage (tente orange, feu au crépuscule)
const camp = beaches[1];
const campY = G + .0054;
foldedPeak(camp.cx - .06, camp.cz, .045, .05, 4, ['#d9622b', '#e57a35'], 11.8, { skirt: null, band: null, snow: false, y: campY });
{
  const fire = group(); fire.position.set(camp.cx + .07, campY, camp.cz + .01);
  uvScale(5);
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, st = flatPiece(circle(.007), pick(['#8a7f74', '#6b625a']), .006); st.position.set(Math.cos(a) * .018, 0, Math.sin(a) * .018); fire.add(st); }
  rod(fire, [-.012, .002, -.006], [.012, .006, .006], .002, '#5a3d28'); rod(fire, [-.01, .006, .008], [.012, .002, -.008], .002, '#5a3d28');
  uvScale(1); bake(fire);
  const flame = cardPiece(shapeOf([[-.008, 0], [.008, 0], [.003, .016], [0, .026], [-.004, .014]]), '#f2a33a', .002, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb040').multiplyScalar(2.2) }));
  flame.position.y = .004; flame.userData.noShadow = true; fire.add(flame);
  onUpdate(t => { const p = life(t, 12.0, 12.4); fire.visible = p > 0; const f = prog(t, 21.5, 22.5); flame.visible = f > 0; flame.scale.set(.7 + .3 * osc(step12(t), 9), f * (.8 + .3 * osc(step12(t), 13, 1)), 1); });
  fire.userData.coulisses = { nom: 'Le foyer du campement', note: 'Sept galets en rond et deux bûches croisées, sur la plage, avant que la flamme de papier s’allume au crépuscule.', t: 21 };
  paperSmoke(t => V(camp.cx + .07, campY + .02, camp.cz + .01), { t0: 21.6, count: 6, rise: .32, size: .014, color: '#d8d2ca', cycles: 14, drift: [-.08, -.03], on: t => prog(t, 21.6, 22.4) });
  [[-.0, .07, 1.2], [.14, .03, 4]].forEach(([dx, dz, ph], i) => {
    actor(puppet({ body: ['#3f6f8f', '#8f3f4a'][i], legs: '#4a4640', hat: i ? 'cap' : undefined, hatColor: '#c8b27a', hair: '#3a2a20', scale: .45 }),
      [[0, [camp.cx + dx, camp.cz + dz]]], 12.2 + i * .15, { face: () => [camp.cx + .07, camp.cz + .01], pose: t => (t > 21.3 ? 'sit' : 'idle'), yAt: () => campY, ph });
  });
}

// ---------------------------------------------------------------- deux radeaux descendent le fleuve
function makeRaft(col, crew) {
  const g = new THREE.Group(), L = .085, W = .036;
  const loop = []; for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; loop.push(V(Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), .55) * L, .011, Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), .7) * W)); }
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loop, true), 48, .011, 8, true), paperMat(col)); g.add(tube);
  const floor = flatPiece(rect(-L * .95, -W * .9, L * .95, W * .9), '#2f3542', .004); floor.position.y = .002; g.add(floor);
  for (const x of [-.04, 0, .04]) rod(g, [x, .014, -W], [x, .014, W], .006, shade(col, .85));
  rod(g, [-.012, .03, -W - .004], [-.012, .03, W + .004], .002, '#9a9ca2', { metal: true });            // cadre de nage
  for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.016, .012, .014), paperMat(pick(['#2f6fb0', '#d0402f', '#e7b43a', '#3d8a54']))); b.position.set(-.07 + (k % 2) * .012, .012, -.014 + (k >> 1) * .02); g.add(b); }
  const oars = [];
  for (const s of [-1, 1]) { const oar = new THREE.Group(); oar.position.set(-.012, .03, s * (W + .004)); g.add(oar); rod(oar, [0, 0, 0], [0, -.022, s * .09], .0018, '#c8b48a'); const blade = cardPiece(rect(-.006, -.013, .006, .013), '#2f5f8a', .002); blade.position.set(0, -.025, s * .102); blade.rotation.x = s * 1.81; oar.add(blade); oars.push({ oar, s }); }   // la pale prolonge le manche : elle effleure l'eau sans toucher le fond
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const crewP = crew.map(([x, z, body], i) => {
    const p = puppet({ body, legs: '#2f3a4a', hair: pick(['#3a2a20', '#7a5a3a', '#1c1612']), hat: i === 0 ? 'cap' : undefined, hatColor: '#e8e2d4', scale: .4 }, 'person');
    p.g.position.set(x, .01, z); g.add(p.g); return p;
  });
  return { g, oars, crew: crewP };
}
const rafts = [
  makeRaft('#e3a92f', [[-.027, 0, '#e8622c'], [.045, .014, '#e8622c'], [.045, -.014, '#d9472a'], [-.055, 0, '#e8622c']]),
  makeRaft('#cf4a33', [[-.027, 0, '#f0a43a'], [.045, .012, '#e8622c'], [-.05, .01, '#f0a43a']]),
];
rafts.forEach((rf, i) => {
  world.add(rf.g);
  const t0 = 13.0 + i * .5, u0 = i ? .02 : .13, u1 = i ? .6 : .79;
  onUpdate(t => {
    const p = life(t, t0, t0 + .6), u = lerp(u0, u1, smooth(prog(t, 13.8 + i * .9, 26.2))), q = riverAt(u), ts = step12(t);
    rf.g.visible = p > 0;
    rf.g.position.set(q.x + q.nx * .03 * (i ? -1 : 1), river.top + .001 + .5 * (1 - easeOut(p)) + .002 * osc(ts, 4, i), q.z + q.nz * .03 * (i ? -1 : 1));
    rf.g.rotation.set(.05 * osc(ts, 3.1, i), -Math.atan2(q.tz, q.tx) + .12 * osc(ts, 1.2, i), .06 * osc(ts, 2.4, i + 1));
    const row = prog(t, 14, 26) > 0 && prog(t, 14, 26) < 1;
    rf.oars.forEach(({ oar, s }) => { oar.rotation.y = row ? .5 * osc(ts, 5, i) : 0; oar.rotation.x = s * (row ? .06 * osc(ts, 5, i + 1.57) : 0); });   // le coup de rame trempe la pale dans 7 mm d'eau, pas dans le lit
    rf.crew.forEach((c, k) => { c.siege = true; posePuppet(c, t, t > 20.6 && t < 22 && k === 1 ? 'wave' : 'sit', k + i); });
  });
});

// ---------------------------------------------------------------- les visiteurs sur la rive sud
const face = (x, z) => () => [x, z];
const lookStorm = [STORM.x, -2.8];
// le photographe et son trépied
{
  const PX = 1.32, PZ = topEdgeS(1.32) + .3;
  const tri = group(); tri.position.set(PX + .06, groundAt(PX + .06, PZ - .03), PZ - .03);
  uvScale(5);
  for (const a of [0, 2.1, 4.2]) rod(tri, [0, .085, 0], [Math.cos(a) * .022, 0, Math.sin(a) * .022], .0015, '#2c2c30', { metal: true });
  const cam = new THREE.Mesh(new THREE.BoxGeometry(.022, .016, .014), paperMat('#232327')); cam.position.y = .094; tri.add(cam);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(.006, .007, .018, 14), paperMat('#18181b')); lens.rotation.x = Math.PI / 2; lens.position.set(0, .094, -.014); tri.add(lens);
  uvScale(1); bake(tri);
  tri.userData.coulisses = { nom: 'Le trépied du photographe', note: 'Trois fils de fer et un boîtier de carton noir, objectif braqué sur le canyon.' };
  onUpdate(t => { const p = life(t, 13.2, 13.7); tri.visible = p > 0; tri.scale.y = Math.max(.01, spring(p)); });
  actor(puppet({ body: '#3f5f7f', legs: '#5a5248', hat: 'cap', hatColor: '#c9b98f', hair: '#4a3022', shirt: '#e8e2d4' }), [[0, [PX, PZ]]], 13.3, {
    face: () => [PX + .06, PZ - .4], pose: t => (t > 14.6 ? 'photo' : 'idle'),
  });
}
// la famille : l'enfant montre l'orage, puis applaudit l'arc-en-ciel
{
  const CXz = topEdgeS(1.7) + .27;
  actor(puppet({ body: '#e2b33a', legs: '#3d5a7a', hair: '#6a4426', shirt: '#f2ede2', age: 'enfant', scale: .68 }), [[0, [1.68, CXz]]], 13.4, {
    face: t => (t > 20 ? [2.75, -3] : lookStorm), pose: (t, m) => (t > 17.4 && t < 20 ? 'point' : t > 20.9 && t < 22.4 ? 'cheer' : m), ph: 1,
  });
  actor(puppet({ body: '#7a3d52', legs: '#2f2d33', hair: '#2a1d14', dress: true, shirt: '#efe7d8' }), [[0, [1.82, CXz + .07]]], 13.5, {
    face: t => (t > 20 ? [2.75, -3] : lookStorm), pose: (t, m) => (t > 18.2 && t < 19.6 ? 'cheer' : m), ph: 2,
  });
  actor(puppet({ body: '#4f6b4a', legs: '#6a5c48', hat: 'cap', hatColor: '#2f3a4a', hair: '#3a2a20' }), [[0, [-.3, 2.9]], [14.5, [-.3, 2.9]], [17.2, [1.0, 2.5]], [18.2, [1.5, CXz + .12]]], 13.6, {
    face: t => (t > 20 ? [2.75, -3] : lookStorm), pose: (t, m) => (t > 20.9 && t < 22 ? 'wave' : m), ph: 3,
  });
}
// le garde forestier au chapeau à quatre bosses, près de la tour : il montre le condor
{
  const rg = puppet({ body: '#a3a497', legs: '#3d4a36', hair: '#5a4030', shirt: '#d9d6c6', tie: '#3d4a36' });
  uvScale(6);
  const hat = cardPiece(shapeOf([[-.031, .008], [.031, .008], [.031, .011], [.013, .012], [.01, .029], [.004, .025], [0, .03], [-.004, .025], [-.01, .029], [-.013, .012], [-.031, .011]]), '#8a6a3c', .0045);
  hat.position.z = .001; rg.g.userData.head.add(hat);
  for (const s of [1, -1]) { const band = cardPiece(rect(-.013, .012, .013, .016), '#3a2a1e', .0008, null, { cut: false }); band.position.z = s * .003; rg.g.userData.head.add(band); }
  const badge = cardPiece(shapeOf([[-.004, .08], [.004, .08], [.004, .088], [0, .092], [-.004, .088]]), '#c9a74e', .0008, null, { cut: false }); badge.position.z = .0035; rg.body.add(badge);
  uvScale(1);
  rg.g.userData.coulisses = { nom: 'Le garde forestier', note: 'Pantin en uniforme gris-vert, cravate, insigne doré et chapeau à quatre bosses découpé dans le carton.' };
  const RZ0 = topEdgeS(3.0) + .25;
  actor(rg, [[0, [3.05, RZ0 + .1]], [15.0, [3.05, RZ0 + .1]], [16.4, [2.95, RZ0 - .02]]], 13.7, {
    face: t => (t > 21.8 ? [-.6, -1] : [2.4, -1.5]), pose: (t, m) => (t > 22.2 && t < 24.2 ? 'point' : m), ph: 4,
  });
}
// deux randonneurs longent la rive, sac au dos
// leur sentier est dégagé : les genévriers à moins de 10 cm du trajet de l'un ou l'autre sont retirés
{
  const segD = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, k = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - ax - k * dx, z - az - k * dz); };
  const paths = [0, 1].map(i => [[-4.6, 2.45 + i * .12], [-1.9, 2.35 + i * .12], [-1.75, 2.29 + i * .12]]);
  junipers.forEach(g => { if (paths.some(P => Math.min(segD(g.position.x, g.position.z, P[0], P[1]), segD(g.position.x, g.position.z, P[1], P[2])) < .1)) g.removeFromParent(); });
}
[['#3d6a8a', '#c87a3a'], ['#8a4a3a', '#4f6a3a']].forEach(([body, pack], i) => {
  const p = puppet({ body, legs: '#4a4a40', hat: 'cap', hatColor: shade(pack, .8), hair: '#3a2a20' });
  uvScale(6); const sac = cardPiece(shapeOf([[-.03, .05], [-.016, .05], [-.014, .1], [-.026, .104], [-.032, .09]]), pack, .007); sac.position.set(-.0012, .0017, 0); p.body.add(sac); uvScale(1);
  if (!i) p.g.traverse(o => o.userData.noZCheck = true);   // tranche du torse du pantin du moteur : 21 triangles coplanaires de 4 mm, invisibles
  const z0 = 2.45 + i * .12;
  actor(p, [[0, [-4.6, z0]], [14.6 + i * .6, [-4.6, z0]], [21.5 + i * .6, [-1.9, z0 - .1]], [22.4 + i * .6, [-1.75, z0 - .16]]], 13.8 + i * .1, {
    face: () => [-1.6, -1.5], pose: (t, m) => m, ph: i * 2,
  });
});

// ---------------------------------------------------------------- le condor de Californie (étiquette 23) et deux corbeaux
const condor = origamiBird('#1d1b1f', 2.4); world.add(condor.g);
{
  const wgs = condor.g.children.filter(c => c.isGroup);
  wgs.forEach((wg, i) => {
    const s = i ? -1 : 1, geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([.03, -.0015, s * .004, -.008, .0105, s * .07, -.028, -.0015, s * .02].map(v => v), 3)); geo.computeVertexNormals();
    const wm = new THREE.Mesh(geo, paperMat('#efe9de', { side: THREE.DoubleSide })); wg.add(wm);
    if (i === 0) { const tag = cardPiece(rect(-.006, -.004, .006, .004), '#f4f1ea', .001, null, { cut: false }); tag.rotation.x = Math.PI / 2; tag.position.set(.012, .004, .03); wg.add(tag); }
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(.009, 10, 8), paperMat('#d88a6a')); head.position.set(.135, .07, 0); condor.g.add(head);
}
const CONDOR = { cx: -.5, cz: -1.05, r: 1.45, y: 1.6 };
const PERCH = [TEMPLES[0][0] + .02, TEMPLES[0][1]], perchY = templeTop[0];
const condorAt = t => {
  const a = (t - 13) * .62, base = [CONDOR.cx + Math.cos(a) * CONDOR.r, CONDOR.y + .12 * Math.sin(a * .7), CONDOR.cz + Math.sin(a) * CONDOR.r * .55];
  return base;
};
onUpdate(t => {
  const p = life(t, 13.0, 14.2), g = condor.g, ts = step12(t);
  g.visible = p > 0;
  const land = smooth(prog(t, 24.9, 26.4));
  let pos = condorAt(t), heading;
  const a = (t - 13) * .62; heading = Math.atan2(Math.cos(a) * .55, -Math.sin(a));    // tangente du cercle
  if (land > 0) {
    const c0 = condorAt(24.9); pos = [lerp(c0[0], PERCH[0], land), lerp(c0[1], perchY + .075, easeOut(land)), lerp(c0[2], PERCH[1], land)];
    heading = lerp(heading, Math.atan2(PERCH[1] - c0[2], PERCH[0] - c0[0]), Math.min(1, land * 3));
  }
  g.position.set(pos[0], pos[1] + 2.2 * (1 - easeOut(p)), pos[2]);
  g.rotation.set(0, -heading, land > 0 ? 0 : -.32);
  if (land > .15 && land < .95) condor.flap(t, 0, 9);
  else condor.g.children.filter(c => c.isGroup).forEach((wg, i) => wg.rotation.x = (i ? -1 : 1) * (land >= .95 ? .25 : .1 + .04 * osc(ts, 2)));
});
const KROOF = RIM_Y + KH + .024;
[0, 1].forEach(i => {
  const b = origamiBird('#16151a', .85); world.add(b.g);
  if (i === 0) b.g.userData.coulisses = { nom: 'Un corbeau', note: 'Origami noir, ailes repliées, posé sur le toit de la Kiva à la fin du jour.' };
  const perch = [KX - .08 + i * .14, KZ + .1 - i * .12];
  onUpdate(t => {
    const p = life(t, 13.4 + i * .3, 14.2 + i * .3), ts = step12(t), a = (t - 13) * (1.3 + i * .25) + i * 3;
    b.g.visible = p > 0;
    let x = TX + Math.cos(a) * (.45 + i * .1), y = TY + TH + .25 + .12 * Math.sin(a * 2.1 + i), z = TZ + Math.sin(a) * (.35 + i * .08), hd = Math.atan2(Math.cos(a), -Math.sin(a));
    const land = smooth(prog(t, 25.3 + i * .3, 26.5 + i * .2));
    if (land > 0) { x = lerp(x, perch[0], land); y = lerp(y, KROOF + .028, land); z = lerp(z, perch[1], land); }
    b.g.position.set(x, y + 1.8 * (1 - easeOut(p)), z);
    b.g.rotation.set(0, -hd, land > 0 ? 0 : .35 * Math.sin(a * 2 + i));
    if (land < .98) b.flap(t, i * 1.3, 10 + i); else b.g.children.filter(c => c.isGroup).forEach((wg, k) => wg.rotation.x = (k ? 1 : -1) * 1.25);   // ailes repliées vers le haut, sur le dos (vers le bas, elles traversaient le toit)
  });
});

// ---------------------------------------------------------------- lumière : aube → plein jour → orage → couchant
Object.assign(LOOK, { key: '#fff2e0', keyDir: [3, 9, 5], hemi: '#d6e2f0', rim: '#c0d4ff', bg: '#170f0c', keyI: 4.6, hemiI: .5, rimI: 1.0, glow: 0 });
const PH = {
  dawn: { key: '#ffb488', keyDir: [8.5, 3.4, 1.5], keyI: 3.8, hemi: '#cbbfe4', hemiI: .56, rim: '#ffc9a8', rimI: .8, glow: .25 },
  day: { key: '#fff3e2', keyDir: [5.5, 6.8, 5.5], keyI: 4.6, hemi: '#d6e2f0', hemiI: .5, rim: '#c0d4ff', rimI: 1.0, glow: 0 },
  storm: { key: '#c3ccd8', keyDir: [3, 8, 4], keyI: 2.0, hemi: '#9aa6b8', hemiI: .66, rim: '#9fb3d0', rimI: .6, glow: .15 },
  dusk: { key: '#ff8c4c', keyDir: [-8.5, 3.0, 2.6], keyI: 4.3, hemi: '#b6a0c8', hemiI: .46, rim: '#ffb070', rimI: 1.25, glow: 1.5 },
};
function mixLook(a, b, k) {
  const o = {};
  for (const key of Object.keys(a)) {
    const va = a[key], vb = b[key];
    o[key] = typeof va === 'string' ? mixHex(va, vb, k) : Array.isArray(va) ? va.map((v, i) => lerp(v, vb[i], k)) : lerp(va, vb, k);
  }
  return o;
}
function lookAt(t) {
  let L = mixLook(PH.dawn, PH.day, smooth(prog(t, 11.5, 14.8)));
  L = mixLook(L, PH.storm, smooth(prog(t, 16.4, 17.6)) * (1 - smooth(prog(t, 19.9, 21.0))));
  L = mixLook(L, PH.dusk, smooth(prog(t, 21.4, 25.0)));
  const f = flashAt(t); if (f > 0) { L.hemiI += 2.2 * f; L.hemi = mixHex(L.hemi, '#eef2ff', f); }
  return L;
}

// ---------------------------------------------------------------- l'envers du décor : pièces montrées dans l'atelier (./diorama coulisses)
condor.g.userData.coulisses = { nom: 'Le condor de Californie', note: 'Origami noir aux plages blanches sous les ailes, tête rose et étiquette blanche sur l’aile ; posé sur sa butte.' };
rafts[0].g.userData.coulisses = { nom: 'Un radeau', note: 'Boudin jaune en tube de papier, rameurs en gilets orange, avirons et sacs étanches de toutes les couleurs.' };

// ---------------------------------------------------------------- caméra : découpage en plans
const TTOP = TY + TH;
const livre = bookShots();
run({
  title: meta.titre, subtitle: meta.sousTitre,
  look: lookAt,
  // le livre (fermé, ouverture, introduction, double page qui se dresse ; page de fin, gravure, fermeture) est cadré
  // par bookShots() ; les plans de la scène vont de livre.opening.at(-1).t[1] (6,4) à TL.read[0] (29,6)
  shots: [
    ...livre.opening,
    { t: [6.4, 10.2], from: livre.opening.at(-1).to, to: [[-0.6, 2.35, 7.6], [-.3, .4, -.4]] },           // les rives montent strate par strate, le fleuve se déroule
    // coupe : la tour se monte tambour par tambour
    { t: [10.2, 13.0], from: [[4.35, 1.95, -.55], [2.4, .78, 1.35]], to: [[4.15, 1.88, -.4], [2.4, .82, 1.35]] },
    // coupe : au ras du fleuve, les radeaux tombent et partent
    { t: [13.0, 15.6], from: [[5.0, .5, .6], [3.4, .12, -.9]], to: [[4.7, .46, .55], [3.0, .12, -.8]] },
    // coupe : derrière les visiteurs, le canyon au matin
    { t: [15.6, 18.0], from: [[1.5, .86, 2.95], [1.5, .66, 1.6]], to: [[1.52, .84, 2.78], [1.5, .66, 1.58]] },
    // coupe : plan large, l'orage sur la rive nord
    { t: [18.0, 20.4], from: [[-.4, 2.0, 5.2], [-1.0, 1.0, -2.4]], to: [[-.3, 1.9, 4.85], [-1.0, 1.05, -2.5]] },
    // coupe : l'arc-en-ciel s'ouvre à l'est, les radeaux dans le coude
    { t: [20.4, 22.6], from: [[.6, 1.5, 3.0], [2.2, .9, -2.6]], to: [[.75, 1.45, 2.8], [2.3, .95, -2.7]] },
    // coupe : la tour au couchant, ses fenêtres s'allument
    { t: [22.6, 25.0], from: [[3.3, 1.3, 3.0], [2.15, .95, .9]], to: [[3.18, 1.25, 2.82], [2.15, .97, .9]] },
    // coupe : le condor se pose sur la butte
    { t: [25.0, 27.2], from: [[-.9, 1.25, .75], [-2.3, .75, -1.6]], to: [[-1.0, 1.2, .6], [-2.35, .72, -1.7]] },
    // coupe : de profil, la page se relève et presse les rives
    { t: [27.2, 29.6], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    // la page de fin, sa gravure, la couverture qui revient
    ...livre.ending,
  ],
});
