// LE MONT-SAINT-MICHEL — la marée montante, un soir de pèlerinage, vers 1530.
// Le chœur flamboyant de l'abbatiale vient d'être achevé (1521) ; les Michelettes, bombardes anglaises de 1434, gardent
// l'entrée ; les miquelots traversent les grèves à marée basse derrière leur guide.
//
// SYNOPSIS DE BOUCLE (44 s de scène, 70,4 s à l'écran avec TL.slow = 1,6)
//  0.0 –  0.8  un livre toilé bleu nuit, fermé, sous un projecteur : titre doré et médaillon du Mont
//  0.8 –  3.1  la couverture bascule ; la page de titre (carte gravée de la baie d'après Nicolas de Fer) tourne
//  3.1 –  4.4  on lit l'introduction : ce qu'on va voir, en deux phrases
//  3.9 –  5.9  la double page se dresse : le ciel d'après-midi imprimé, la grève collée sur la page du sol
//  5.6 – 14.0  construction :
//              5.8  la seconde couche de grève tombe, puis le collage de sables et les rides
//              6.3  le rocher monte en huit couches de granit, en cascade ; Tombelaine, à l'arrière, en quatre
//              7.2  la mer du large se déroule au fond ; les prés salés se posent au premier plan
//              8.0  ciel : côtes lointaines en cartes, soleil dans sa fente, nuages sur languettes
//              8.8  les remparts se dressent pan par pan, les tours rondes se referment comme des fleurs, la porte et sa herse
//              9.8  le village se plie maison par maison (rez-de-chaussée de granit, étage à colombages, toits)
//             10.8  l'abbaye : tour de la croisée, nef romane, chœur flamboyant et son chevet, arcs-boutants,
//                   la Merveille sur la falaise nord, le logis ; la flèche tombe sur la tour
//             12.5  arbres du bois de l'abbaye, touffes, barques échouées, la nef penchée sur le sable, la croix des grèves
//             13.0  les pantins se lèvent : guide, pèlerins, cheval, pêcheur, berger et moutons, moine sur la terrasse
// 14.0 – 27.0  le cycle : la marée
//             13.8  marée basse. Le guide quitte la croix des grèves, la file des miquelots le suit sur le sable
//             16 –  le pêcheur à pied relève son haveneau ; les moutons broutent ; fumée des cheminées
//             19.2  la mer entre dans la baie : de part et d'autre du mont, deux rubans d'eau se déroulent sur la grève
//             20.5  le moine montre la mer ; le pêcheur remonte vers le rivage ; l'enfant traîne à ramasser des coquilles
//             21.5  le guide, au pied de l'escalier, fait signe aux retardataires ; les derniers courent
//             22 – 25  nappes successives : les barques se redressent et flottent, la nef se relève sur sa quille
//             24.0  les deux bras de mer se rejoignent devant la porte : le mont redevient une île
//             24.5  coucher du soleil ; la herse descend ; les fenêtres du village et le chevet s'allument
// 27.0 – 30.0  la page du sol se relève contre le ciel : chaque pièce se couche et s'aplatit quand la page la touche
// 29.6 – 37.0  « Le saviez-vous ? » : on lit le texte (marées, Michelettes, chœur flamboyant), page debout, de face
// 37.0 – 40.0  coupe sur sa gravure, à plat en dessous : la gravure du Mont à marée haute et sa légende
// 40.4 – 43.0  la couverture revient d'un seul geste en ramassant les pages → livre fermé, raccord avec t = 0
//
// MICRO-ÉVÉNEMENTS : la herse qui monte puis descend, le guide qui sonde le sable de son bâton, le cheval bâté,
// l'enfant qui ramasse des coquilles et doit courir, le chien du berger qui aboie contre la mer, les mouettes autour
// de la flèche, les barques qui se redressent, fumée des cheminées, le moine sur la terrasse de l'Ouest.
//
// ICONOGRAPHIE (regardée) :
//  - frères de Limbourg, Très Riches Heures du duc de Berry, f. 195r (vers 1411-1416) : rocher gris-vert sous l'abbaye
//    blanche à flèche fine, village serré aux toits rouges et aux pans de bois au pied, enceinte à tours rondes et porte,
//    Tombelaine en petit cône à droite, grève ocre avec flaques et BARQUES NOIRES ÉCHOUÉES, une nef penchée à gauche.
//    → barques couchées sur le sable qui se redressent avec la mer, nef échouée, toits rouges, rocher gris-vert.
//  - Nicolas de Fer / A. Coquart, vue aquarellée de 1705 : le Mont et Tombelaine sur les « grèves », la mer qui entre
//    par le large et encercle le rocher. → la mer qui arrive de l'arrière en deux bras ; carte de la page de titre.
//  - « L'arrivée des pèlerins au Mont-Saint-Michel », miniature vers 1455-1457 : pèlerins en tuniques rouges et bleues,
//    chapeaux à larges bords, bourdons, un cheval et une charrette sur la grève devant la porte.
//    → les miquelots au grand chapeau et au bourdon, le cheval bâté, la porte au pied du rocher.
//  Le coloriage varie d'un exemplaire à l'autre : les couleurs du granit suivent les descriptions, pas les enluminures.
import {
  THREE, V3, TL, timeline, LOOK, BOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track, mod,
  scene, world, G, paperMat, shade, jitter, flatPiece, cardPiece, shapeOf, shapeXZ, rect, circle, symBlob, blob, uvScale,
  group, onUpdate, dropIn, popUp, blockers, popupBook, groundPiece, contourHill, groundAt, groundUnder, hillLayers, foldedPeak, grassTuft, scatter,
  ribbon, skyTheatre, paperSmoke, bake, patches, footprints, rod, tornPiece, litter, ripples, paperFlag, origamiBird, puppet, actor, posePuppet,
  barnAnimal, rule, compassRose, glowMat, popTree, run, bookShots,
} from 'diorama';
import {
  GRANITE, hingeUp, onCard, wallRun, roundTower, batisse, colombage, lancet, archShape, apse, flyingButtress, portcullis,
  bombard, barque, nef, pilgrim,
} from './briques.js';
import meta from './diorama.json' with { type: 'json' };

timeline({});   // chronologie par défaut du livre (voir TL dans engine.js) : 44 s, jouée TL.slow = 1,6 fois plus lentement → 70,4 s
seed(15301);

const mixHex = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(u)).getHexString();

// ---------------------------------------------------------------- le livre : gravures et emblème
function engraveBay(c, x, y, w, h, ink) {               // la baie d'après Nicolas de Fer : côtes, grèves, mer hachurée
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.3;
  const coastN = u => y + h * (.28 + .1 * Math.sin(u * 5.2) + .05 * Math.sin(u * 13));            // côte de Normandie (haut)
  const coastS = u => y + h * (.8 - .08 * Math.sin(u * 4.1 + .6) - .04 * Math.sin(u * 11));       // côte de Bretagne (bas)
  for (let yy = y + 4; yy < y + h; yy += 7) {                                                        // mer hachurée à gauche, plus serrée au large
    for (let xx = x; xx < x + w; xx += 3) {
      const u = (xx - x) / w; if (yy < coastN(u) || yy > coastS(u)) continue;
      if (u > .45 + .25 * Math.sin((yy - y) / h * 3)) continue;
      c.fillRect(xx, yy, 2, .9);
    }
  }
  c.lineWidth = 3; for (const f of [coastN, coastS]) { c.beginPath(); for (let k = 0; k <= 80; k++) { const u = k / 80; k ? c.lineTo(x + u * w, f(u)) : c.moveTo(x, f(0)); } c.stroke(); }
  c.lineWidth = 1.1;                                                                                  // champs bocagers
  for (let k = 0; k < 60; k++) { const u = (k * 37 % 100) / 100, top = (k % 2) === 0, py = top ? y + 10 + (k * 13 % 60) / 100 * (coastN(u) - y - 14) : coastS(u) + 6 + (k * 29 % 60) / 100 * (y + h - coastS(u) - 10); c.beginPath(); c.moveTo(x + u * w, py); c.lineTo(x + u * w + 20, py + 3); c.stroke(); }
  const mont = (cx, cy, r, big) => {
    c.fillStyle = '#efe6d3'; c.beginPath(); c.ellipse(cx, cy, r * 1.8, r * .8, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = ink;
    c.beginPath(); c.ellipse(cx, cy, r * 1.8, r * .8, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(cx - r, cy); c.quadraticCurveTo(cx - r * .3, cy - r * 1.3, cx, cy - r * 1.4); c.quadraticCurveTo(cx + r * .4, cy - r * 1.2, cx + r, cy); c.fill();
    if (big) { c.fillRect(cx - r * .45, cy - r * 2, r * .9, r * .7); c.beginPath(); c.moveTo(cx - r * .1, cy - r * 2); c.lineTo(cx, cy - r * 3.2); c.lineTo(cx + r * .1, cy - r * 2); c.fill(); }
  };
  mont(x + w * .38, y + h * .55, 24, true); mont(x + w * .55, y + h * .43, 11, false);
  c.font = 'italic 30px Georgia, serif'; c.textAlign = 'center';
  c.fillText('Le Mont', x + w * .38, y + h * .55 + 52); c.fillText('Tombelaine', x + w * .55, y + h * .43 + 34);
  c.font = 'italic 34px Georgia, serif'; c.fillText('Normandie', x + w * .74, y + h * .14); c.fillText('Bretagne', x + w * .7, y + h * .93);
  c.save(); c.translate(x + w * .12, y + h * .55); c.rotate(-Math.PI / 2); c.fillText('La Manche', 0, 0); c.restore();
  c.font = 'italic 26px Georgia, serif'; c.fillText('Grèves', x + w * .62, y + h * .62);
  compassRose(c, x + w * .86, y + h * .5, 46, ink);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engraveMont(c, x, y, w, h, ink) {              // le Mont à marée haute, en taille-douce
  c.save(); c.strokeStyle = c.fillStyle = ink;
  c.lineWidth = 1.6; for (let yy = y + 6; yy < y + h * .58; yy += 10) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }   // ciel en trame
  const cx = x + w * .5, base = y + h * .68, r = w * .3;
  c.fillStyle = '#efe6d3'; c.fillRect(x, base - r * .9 - h * .2, w, r);                                 // éclaircie derrière le mont
  c.fillStyle = ink;
  c.beginPath(); c.moveTo(cx - r * 1.2, base); c.bezierCurveTo(cx - r * .9, base - r * .45, cx - r * .5, base - r * .7, cx - r * .1, base - r * .75);
  c.bezierCurveTo(cx + r * .4, base - r * .7, cx + r * .9, base - r * .35, cx + r * 1.25, base); c.closePath(); c.fill();   // rocher
  c.fillRect(cx - r * .55, base - r * 1.05, r * 1.0, r * .34);                                            // abbatiale
  c.beginPath(); c.moveTo(cx - r * .62, base - r * 1.05); c.lineTo(cx - r * .1, base - r * 1.3); c.lineTo(cx + r * .45, base - r * 1.05); c.fill();
  c.fillRect(cx - r * .08, base - r * 1.45, r * .16, r * .45);                                             // tour de la croisée
  c.beginPath(); c.moveTo(cx - r * .09, base - r * 1.45); c.lineTo(cx, base - r * 2.1); c.lineTo(cx + r * .09, base - r * 1.45); c.fill();   // flèche
  c.fillStyle = '#efe6d3'; for (let k = 0; k < 6; k++) c.fillRect(cx - r * .48 + k * r * .16, base - r * .96, r * .05, r * .12);   // fenêtres
  for (let k = 0; k < 9; k++) c.fillRect(cx - r * 1.0 + k * r * .23, base - r * .16 - Math.sin(k / 8 * Math.PI) * r * .25, r * .09, r * .09);   // maisons
  c.fillStyle = ink; c.lineWidth = 2.4;
  for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(cx - r * 1.05 + k * r * .36, base - r * .1, r * .08, Math.PI, 0); c.stroke(); }          // tours de l'enceinte
  c.lineWidth = 1.8;                                                                                       // la mer haute
  for (let yy = base + 4; yy < y + h - 4; yy += 9) { c.beginPath(); for (let xx = x; xx <= x + w; xx += 8) { const yv = yy + 2 * Math.sin(xx * .07 + yy); xx === x ? c.moveTo(xx, yv) : c.lineTo(xx, yv); } c.stroke(); }
  c.beginPath(); c.moveTo(x + w * .14, base + 26); c.quadraticCurveTo(x + w * .2, base + 36, x + w * .27, base + 26); c.lineTo(x + w * .14, base + 26); c.fill();   // barque
  c.lineWidth = 2; c.beginPath(); c.moveTo(x + w * .2, base + 26); c.lineTo(x + w * .2, base - 30); c.stroke();
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function emblemMont(c, cx, cy, r, col) {               // médaillon : le Mont sur les flots, la flèche et l'archange
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .92, 0, Math.PI * 2); c.stroke();
  const b = cy + r * .32;
  c.beginPath(); c.moveTo(cx - r * .62, b); c.quadraticCurveTo(cx - r * .3, b - r * .36, cx, b - r * .4); c.quadraticCurveTo(cx + r * .32, b - r * .34, cx + r * .64, b); c.fill();
  c.fillRect(cx - r * .3, b - r * .56, r * .55, r * .18);
  c.beginPath(); c.moveTo(cx - .04 * r, b - r * .56); c.lineTo(cx, b - r * .95); c.lineTo(cx + .04 * r, b - r * .56); c.fill();
  c.lineWidth = r * .025; for (let k = 0; k < 3; k++) { c.beginPath(); for (let i = 0; i <= 20; i++) { const xx = cx - r * .7 + i / 20 * r * 1.4, yy = b + r * (.12 + k * .12) + r * .03 * Math.sin(i * 1.4 + k); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
  c.font = `italic ${Math.round(r * .17)}px Georgia, serif`; c.textAlign = 'center'; c.fillText('MDXXX', cx, cy - r * .62);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre,
  // la page lue juste avant que la double page ne se dresse : ce qu'on va voir (140 signes au plus)
  intro: "Vers 1530, à marée basse, des pèlerins traversent les grèves vers le Mont. Puis la mer monte et l'encercle au coucher du soleil.",
  cloth: meta.livre.toile, gold: meta.livre.or, ground: '#d5c49c', emblem: emblemMont, frontispiece: engraveBay,
  fin: {
    title: 'Le saviez-vous ?',
    text: `Aux grandes marées, l'écart entre la basse et la haute mer approche quinze mètres dans la baie, l'un des plus forts d'Europe. Victor Hugo disait qu'elle monte « à la vitesse d'un cheval au galop ».

Pendant la guerre de Cent Ans, le Mont ne fut jamais pris. Le 17 juin 1434, les Anglais abandonnèrent au pied des remparts deux bombardes de fer forgé, les « Michelettes » : elles y sont toujours.

Le chœur roman de l'abbatiale s'effondra en 1421. Le chœur gothique flamboyant qui le remplace, commencé en 1446, ne fut achevé qu'en 1521.`,
    caption: 'Le Mont à marée haute, d’après la miniature des frères de Limbourg (vers 1411-1416).',
    illustration: engraveMont,
  },
});

// ---------------------------------------------------------------- la grève, collée sur la page
groundPiece({ pts: symBlob(4.9, 3.45), color: '#9a9276', second: { pts: blob(0, -.1, 4.45, 3.1, 140, .6, 3.1), color: '#c6b083' }, t0: 5.8 });

// ---------------------------------------------------------------- le rocher : huit couches de granit
// Chaque couche se resserre en montant et son centre glisse vers le nord-ouest (+x, −z) : falaise abrupte au nord (la
// Merveille), pente en gradins au sud-est (le village et sa Grande Rue, à gauche, vers nous).
const C = [.5, -.7], NL = 8, STEP = .095;
const ROCK = ['#6f735e', '#858a70', '#6a6e5a', '#8b8d73', '#73775f', '#8e8f74', '#6d715d', '#909178'];
const rockC = i => [C[0] + .045 * i, C[1] - .04 * i], rockR = i => [1.45 * (1 - .084 * i), 1.55 * (1 - .084 * i)];
const rockPts = [];
for (let i = 0; i < NL; i++) {
  const [cx, cz] = rockC(i), [rx, rz] = rockR(i), pts = blob(cx, cz, rx, rz, 220, 1.35, 11 + i * .5);
  const m = tornPiece(pts, ROCK[i], STEP - .001, { fringe: '#d9d4c4', w: .005 }); m.position.y = G + i * STEP; world.add(m);
  hillLayers.push({ pts, top: G + (i + 1) * STEP - .001 }); rockPts.push(pts);
  dropIn(m, 6.3 + i * .16, .55, .8, .04);
}
const layerTop = i => G + (i + 1) * STEP - .001;
const isFreeAt = (x, z) => !blockers.some(b => b.r < 1 && Math.hypot(x - b.x, z - b.z) < b.r);
const insidePts = (x, z, pts) => { let ins = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) ins = !ins; } return ins; };
// rayon du bord de la couche i dans la direction a (depuis C)
const edgeR = (i, a) => { let r = 0; while (r < 2.5 && insidePts(C[0] + Math.cos(a) * (r + .005), C[1] + Math.sin(a) * (r + .005), rockPts[i])) r += .005; return r; };
const onRock = (a, r) => [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r];
// une empreinte w × d (tournée de rot) repose-t-elle entièrement sur une même couche ? → sa hauteur, sinon null
function fits(x, z, w, d, rot) {
  const y0 = groundAt(x, z), c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { const a = (i / 4 - .5) * w * 1.15, b = (j / 4 - .5) * d * 1.15; if (groundAt(x + a * c + b * s, z - a * s + b * c) !== y0) return null; }
  return y0;
}
// lichens et fissures sur le dessus des couches (pièces déchirées, chacune sur sa couche)
for (let i = 0; i < NL; i++) {
  const [cx, cz] = rockC(i), [rx, rz] = rockR(i);
  for (let k = 0; k < 14; k++) {
    const a = R(0, 6.28), rr = R(.72, .94), x = cx + Math.cos(a) * rx * rr, z = cz + Math.sin(a) * rz * rr;
    if (groundAt(x, z) !== layerTop(i)) continue;
    const m = tornPiece(blob(0, 0, R(.03, .07), R(.015, .03), 30, 1.4), pick(['#7f8a62', '#6f7d56', '#b5b09a', '#77735f']), .0018, { w: .0015 });
    m.position.set(x, layerTop(i) + .0003 + k * .0005, z); m.rotation.y = R(0, 6); world.add(m);
    dropIn(m, 7.6 + i * .1, .3, .2, .01);
  }
}

// Tombelaine, l'îlot voisin, au nord (à droite)
contourHill(3.5, -.95, .36, 4, ['#8a8771', '#97937c', '#a19c84', '#8f8c76'], 6.9, { step: .06 });

// ---------------------------------------------------------------- le large et les prés salés
const sea = ribbon([[-4.5, -2.95], [-2.2, -3.0], [0, -2.85], [2.2, -3.05], [4.5, -2.8]], {
  width: u => .3 + .05 * Math.sin(u * 15), color: '#3f6f8b', t0: 7.2, t1: 8.8, waves: 30, flow: 2, y: G + .002, thick: .006, waveCols: ['#a8c8d3', '#e8f1f1'],
});
const CROSS0 = [-1.75, 2.08];
const zMeadow = x => 1.78 + .12 * Math.sin(x * 1.4 + .5) - .28 * (x / 4.4) ** 2;
const ovalZ = x => 3.38 * Math.sqrt(Math.max(0, 1 - (x / 4.85) ** 2));
const meadowPts = [];
for (let k = 0; k <= 60; k++) { const x = lerp(-4.3, 4.3, k / 60); meadowPts.push([x, zMeadow(x)]); }
for (let k = 60; k >= 0; k--) { const x = lerp(-4.3, 4.3, k / 60); meadowPts.push([x, Math.max(zMeadow(x) + .05, ovalZ(x) - .06)]); }
const meadow = tornPiece(meadowPts, '#7d9450', .009); meadow.position.y = G; world.add(meadow);
hillLayers.push({ pts: meadowPts, top: G + .009 });
dropIn(meadow, 7.4, .7, .6, .1);
// seconde herbe, plus claire, en lanières déchirées (chacune sur sa couche)
for (let k = 0; k < 5; k++) {
  const x0 = -3.9 + k * 1.65, pts = [];
  for (let j = 0; j <= 16; j++) { const x = x0 + j / 16 * 1.3; pts.push([x, zMeadow(x) + .12 + .04 * Math.sin(j)]); }
  for (let j = 16; j >= 0; j--) { const x = x0 + j / 16 * 1.3; pts.push([x, Math.min(ovalZ(x) - .14, zMeadow(x) + .45 + .05 * Math.sin(j * 1.7))]); }
  if (pts.some(p => p[1] < zMeadow(p[0]) + .1)) continue;
  const m = tornPiece(pts, pick(['#8ea55b', '#96a862', '#869d55']), .003); m.position.y = G + .009; world.add(m);
  hillLayers.push({ pts, top: G + .009 + .003 + k * 0 });
  dropIn(m, 7.8 + k * .1, .5, .4, .05);
}
const onMeadow = (x, z) => z > zMeadow(x) + .04 && z < ovalZ(x) - .1;
patches(22, [-4.4, 4.4, 1.5, 3.4], ['#6f8a45', '#87a05a', '#768f4a', '#94a862', '#6a8243'], 7.9, { accept: (x, z) => onMeadow(x, z) && Math.hypot(x - CROSS0[0], z - CROSS0[1]) > .25, size: [.12, .3] });
const lilacs = [];
scatter(90, [-4.4, 4.4, 1.5, 3.4], (x, z) => { const g = grassTuft(x, z, 9.2 + R(0, 1.2), { color: pick(['#8a6aa0', '#9a7ab0', '#7d5f93']), h: R(.022, .035), w: R(.03, .045) }); lilacs.push([g, x, z]); return g; }, { minDist: .12, accept: onMeadow });   // lilas de mer

// ---------------------------------------------------------------- sables : collage, rides, laisse de mer
const onSand = (x, z) => (x / 4.3) ** 2 + ((z + .1) / 3.0) ** 2 < 1 && z < zMeadow(x) - .05 && z > -2.45 && Math.hypot((x - C[0]) / 1.85, (z - C[1]) / 1.5) > 1 && Math.hypot(x - 3.5, z + .95) > .62;
patches(44, [-4.3, 4.3, -2.4, 1.9], ['#bfa97c', '#b19d75', '#cdbb90', '#a99a78', '#b9a47b', '#c7b691'], 6.0, { accept: onSand, size: [.14, .38] });
ripples(-2.2, .2, 1.2, 9, 6.6, { color: '#a8936b', rot: .5, gap: .05 });
ripples(2.6, .6, 1.1, 8, 6.7, { color: '#a8936b', rot: -.4, gap: .05 });
ripples(-.9, -2.0, 1.4, 6, 6.8, { color: '#a38f69', rot: .1, gap: .055 });
ripples(2.4, -1.95, 1.2, 6, 6.9, { color: '#a38f69', rot: -.1, gap: .05 });
ripples(1.7, 1.45, .9, 5, 7.0, { color: '#ad9870', rot: .2, gap: .05 });
// flaques laissées par la mer (papier bleu-gris déchiré, posé sur le sable)
const pools = [[-2.6, -.6, .28], [3.1, -.4, .22], [-1.3, -2.15, .2], [1.95, -2.2, .24], [-3.3, .9, .18], [3.4, 1.0, .2]];
pools.forEach(([x, z, r], i) => {
  const pts = blob(x, z, r * 1.6, r, 60, 1.4, i * 7.3);
  if (pts.some(([a, b]) => !onSand(a, b))) return;
  const m = tornPiece(pts, '#8aa3a6', .0024, { fringe: '#dfe7e4' }); m.position.y = groundAt(x, z) + .0006; world.add(m);
  hillLayers.push({ pts, top: groundAt(x, z) + .0006 + .0024 });
  dropIn(m, 7.0 + i * .08, .4, .3, .02);
});
litter(140, [-4.3, 4.3, -2.4, 1.9], 8.4, { colors: ['#efe7d6', '#d9cfba', '#b9ae98', '#f4eee2', '#8f8a7c', '#c9b8a0'], size: [.006, .014], accept: onSand });
litter(40, [-4.3, 4.3, 1.3, 2.3], 8.7, { colors: ['#5e6b3c', '#7a6a42', '#4d5a34'], size: [.01, .022], accept: (x, z) => onSand(x, z) && z > zMeadow(x) - .3 });   // laisse de varech

// ---------------------------------------------------------------- remparts, tours et porte
const A0 = layerTop(0), WALL_H = .13;
const wallR = a => edgeR(0, a) - .03;
const TOWER_A = [212, 178, 148, 92, 60, 30].map(d => d * Math.PI / 180);   // du sud-ouest (au fond à gauche) au nord-est (devant à droite)
const GATE_A = 120 * Math.PI / 180, GATE_HALF = .075;
const gateP = onRock(GATE_A, wallR(GATE_A));
const outDir = [Math.cos(GATE_A), Math.sin(GATE_A)];
{
  const cuts = [GATE_A - GATE_HALF / 1.2, GATE_A + GATE_HALF / 1.2];
  const arcA = TOWER_A.concat([GATE_A - .12, GATE_A + .12]).sort((a, b) => b - a);
  let k = 0;
  for (let j = 0; j < arcA.length - 1; j++) {
    const a0 = arcA[j], a1 = arcA[j + 1];
    if (a0 > GATE_A && a1 < GATE_A) continue;                      // la porte occupe ce pan
    const n = Math.max(1, Math.round(Math.abs(a0 - a1) * wallR(a0) / .26));
    for (let s = 0; s < n; s++) {
      const aa = lerp(a0, a1, s / n), ab = lerp(a0, a1, (s + 1) / n);
      const P0 = onRock(aa, wallR(aa)), P1 = onRock(ab, wallR(ab)), am = (aa + ab) / 2;
      wallRun(world, P0, P1, A0, WALL_H, 8.8 + k * .09, { out: [Math.cos(am), Math.sin(am)] });
      k++;
    }
  }
  TOWER_A.forEach((a, i) => {
    const [x, z] = onRock(a, wallR(a) + .01), cone = i === 1 || i === 4;
    const tw = roundTower(world, x, z, A0, .072, cone ? .19 : .17, 9.0 + i * .14, { crenel: !cone });
    if (cone) foldedPeak(x, z, .082, .14, 9, ['#4f5866', '#5d6674', '#48505d'], 9.6 + i * .14, { skirt: null, band: null, snow: false, y: tw.topY });
  });
}
// la porte du Roi : carte percée d'un arc, crénelée, avec sa herse qui coulisse
const GATE = { x: gateP[0], z: gateP[1] };
{
  const P0 = onRock(GATE_A + .12, wallR(GATE_A + .12)), P1 = onRock(GATE_A - .12, wallR(GATE_A - .12));
  const dx = P1[0] - P0[0], dz = P1[1] - P0[1], L = Math.hypot(dx, dz);
  let rot = Math.atan2(-dz, dx); if ((-dz / L) * outDir[0] + (dx / L) * outDir[1] < 0) rot += Math.PI;
  const mid = [(P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2];
  const g = new THREE.Group(); g.position.set(mid[0], A0, mid[1]); g.rotation.y = rot; world.add(g);
  const H = .27, th = .03, hw = .045, hh = .18;
  const hinge = hingeUp(g, -L / 2, 0, 0, 0, 9.5, c => {
    const sh = shapeOf([[0, 0], [L, 0], [L, H], [L - .02, H], [L - .02, H + .026], [L - .045, H + .026], [L - .045, H], [L / 2 + .012, H], [L / 2 + .012, H + .026], [L / 2 - .012, H + .026], [L / 2 - .012, H], [.045, H], [.045, H + .026], [.02, H + .026], [.02, H], [0, H]]);
    const hole = new THREE.Path(); hole.moveTo(L / 2 - hw, 0); hole.lineTo(L / 2 + hw, 0); hole.lineTo(L / 2 + hw, hh - hw);
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI; hole.lineTo(L / 2 + Math.cos(a) * hw, hh - hw + Math.sin(a) * hw); }
    hole.lineTo(L / 2 - hw, 0); sh.holes.push(hole);
    c.add(cardPiece(sh, GRANITE[3], th, null, { cut: false }));
    const z = onCard(th);
    for (const sg of [1, -1]) {
      const add = (s2, col, k) => { const m = cardPiece(s2, col, .0014, null, { cut: false }); m.position.z = sg * z(k); c.add(m); };
      const arch = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; arch.push([L / 2 + Math.cos(a) * (hw + .014), hh - hw + Math.sin(a) * (hw + .014)]); }
      for (let i = 12; i >= 0; i--) { const a = i / 12 * Math.PI; arch.push([L / 2 + Math.cos(a) * (hw + .002), hh - hw + Math.sin(a) * (hw + .002)]); }
      add(shapeOf(arch), shade(GRANITE[3], .86), 0);                                                  // claveaux de l'arc
      for (let y = .03; y < H; y += .03) { add(rect(.002, y - .0008, L / 2 - hw - .016, y + .0008), shade(GRANITE[3], .8), 0); add(rect(L / 2 + hw + .016, y - .0008, L - .002, y + .0008), shade(GRANITE[3], .8), 0); }
      if (sg > 0) {                                                                                   // écu aux trois fleurs de lis et coquilles
        add(shapeOf([[L / 2 - .016, H - .06], [L / 2 + .016, H - .06], [L / 2 + .016, H - .03], [L / 2, H - .018], [L / 2 - .016, H - .03]]), '#2b4a8a', 1);
        for (const [fx, fy] of [[-.007, -.042], [.007, -.042], [0, -.03]]) add(circle(.0035, L / 2 + fx, H + fy), '#d8b866', 2);
      }
    }
    return [];
  });
  // herse : le jour, elle est repliée sous le linteau, derrière la carte (les pèlerins, hauts de 16 cm, passent sous un arc de 18) ;
  // au crépuscule elle se déroule derrière le guide, le haut toujours caché au-dessus de l'arc
  const pc = portcullis(); hinge.c.add(pc); pc.position.set(L / 2, 0, -th / 2 - .004); pc.scale.set(1.75, 2.6, 1);
  onUpdate(t => { const down = easeInOut(prog(t, 25.9, 26.8)), sy = lerp(.04, 2.6, down); pc.scale.y = sy; pc.position.y = hh + .012 - .06 * sy; pc.visible = t > 9.9 && down > 0; });
  blockers.push({ x: GATE.x, z: GATE.z, r: .2 });
  g.userData.coulisses = { nom: 'La porte du Roi', note: 'Carte percée d’un arc et crénelée, l’écu aux fleurs de lis ; la herse coulisse derrière, descendue au crépuscule.' };
}
// escalier de granit qui descend de la porte sur la grève
const RAMP = { len: .34, rise: A0 - G, w: .12 };
const rampFoot = [GATE.x + outDir[0] * (RAMP.len + .05), GATE.z + outDir[1] * (RAMP.len + .05)];
{
  const g = group(), rot = Math.atan2(-outDir[1], outDir[0]);
  const rb = edgeR(0, GATE_A), base = onRock(GATE_A, rb - .005);
  g.position.set(base[0], G, base[1]); g.rotation.y = rot;
  for (let k = 0; k < 6; k++) {
    const h = RAMP.rise * (6 - k) / 6, l = RAMP.len / 6;
    const m = new THREE.Mesh(new THREE.BoxGeometry(l + .002, h, RAMP.w), paperMat(jitter(GRANITE[k % 4], .02))); m.position.set((k + .5) * l, h / 2, 0); m.castShadow = m.receiveShadow = true; g.add(m);
    const nose = flatPiece(rect(-.003, -RAMP.w / 2, .003, RAMP.w / 2), shade(GRANITE[0], .8), .0016, null, { cut: false }); nose.position.set(k * l + .003, h + .0002, 0); g.add(nose);
  }
  bake(g); dropIn(g, 9.9, .5, .4, .02);
  blockers.push({ x: rampFoot[0], z: rampFoot[1], r: .25 });
}
// hauteur sous un point : le dessus exact de la marche (nez de granit compris), sinon le sol
const RAMP_BASE = onRock(GATE_A, edgeR(0, GATE_A) - .005), RAMP_L = RAMP.len / 6;
const stairTop = (x, z) => {
  const rx = x - RAMP_BASE[0], rz = z - RAMP_BASE[1], u = rx * outDir[0] + rz * outDir[1], lat = Math.abs(-rx * outDir[1] + rz * outDir[0]);
  if (lat > RAMP.w / 2 + .002 || u < -.003 || u > RAMP.len + .003) return -1;
  const k = clamp(Math.floor((u - .0015) / RAMP_L), 0, 5);
  return G + RAMP.rise * (6 - k) / 6 + .002;
};
const yWalk = (x, z) => Math.max(stairTop(x, z), groundAt(x, z));
// les pieds sur ce qui les porte : une fois le pantin posé (jambes, roulis du corps, bâton), on le relève
// si un de ses points bas passe sous la marche ou le sol qu'il survole ; il monte l'escalier marche à marche
const _v = new THREE.Vector3();
function grounded(p) {
  const fold = foldAtGate(p);
  p.g.updateMatrixWorld(true);
  const low = [];
  p.g.traverse(o => { if (o.isMesh && new THREE.Box3().setFromObject(o).min.y < p.g.position.y + .03 * p.s) low.push(o); });
  onUpdate(() => {
    fold();
    if (!p.g.visible) return;
    p.g.updateMatrixWorld(true);
    let lift = 0;
    for (const o of low) {
      const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) { _v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); lift = Math.max(lift, yWalk(_v.x, _v.z) + .0008 - _v.y); }
    }
    if (lift > 0) p.g.position.y += lift;
  });
}
// les Michelettes, abandonnées par les Anglais en 1434, juste à l'intérieur de la porte
{
  const inA = GATE_A, rIn = wallR(inA) - .1;
  [[-.13, .0], [.13, .3]].forEach(([da, rr], i) => {
    const a = inA + da, [x, z] = onRock(a, rIn - .01), b = bombard(.15, .017);
    b.position.set(x, A0, z); b.rotation.y = -a + Math.PI / 2 + rr; world.add(b);
    if (i === 0) b.userData.coulisses = { nom: 'Une Michelette', note: 'Bombarde anglaise de 1434 : un tube de fer cerclé de sept anneaux, la bouche noire, posé sur deux cales de bois.' };
    dropIn(b, 10.2 + i * .15, .4, .4, .02);
  });
}

// ---------------------------------------------------------------- le village : la Grande Rue en gradins
const ROOFS = ['#a9503a', '#b85f40', '#9a4632', '#56606d', '#c06a45', '#4f5864'];
const WALLS = ['#e6dcc6', '#d9cdb2', '#ecdcc0', '#d6c8ae'];
const houses = [];
{
  let n = 0;
  for (let tries = 0; tries < 900 && n < 15; tries++) {
    const a = R(1.15, 3.55), i = 1 + Math.floor(R(0, 4)), r0 = edgeR(i, a), r1 = edgeR(i + 1, a);
    if (r0 - r1 < .14) continue;
    const r = lerp(r1, r0, R(.42, .58)), [x, z] = onRock(a, r);
    const w = R(.11, .14), d = R(.1, .12), rot = Math.atan2(Math.cos(a), Math.sin(a));
    const y = fits(x, z, w, d, rot);
    if (y === null || y !== layerTop(i)) continue;
    if (houses.some(hs => Math.hypot(hs.x - x, hs.z - z) < .19)) continue;
    if (Math.hypot(x - GATE.x, z - GATE.z) < .25) continue;
    houses.push({ x, z, w, d, rot, i, a }); n++;
  }
  houses.sort((p, q) => p.i - q.i || p.a - q.a);
  houses.forEach((hs, k) => {
    hs.b = batisse({ x: hs.x, z: hs.z, w: hs.w, d: hs.d, h: R(.13, .16), rh: R(.08, .1), rot: hs.rot, t0: 9.8 + hs.i * .3 + (k % 4) * .1,
      wall: pick(WALLS), roof: pick(ROOFS), deco: colombage(pick(['#4a3426', '#5a3b28', '#3d2c22'])), chimney: k % 3 === 0 });
  });
}
// l'église paroissiale Saint-Pierre, son clocheton
{
  let spot = null;
  for (let tries = 0; tries < 400 && !spot; tries++) {
    const a = R(2.45, 3.25), i = 2, r = lerp(edgeR(i + 1, a), edgeR(i, a), .5), [x, z] = onRock(a, r), rot = Math.atan2(Math.cos(a), Math.sin(a)) + Math.PI / 2;
    if (fits(x, z, .13, .22, rot) === layerTop(i) && !houses.some(hs => Math.hypot(hs.x - x, hs.z - z) < .22)) spot = { x, z, rot };
  }
  if (spot) {
    const ch = batisse({ x: spot.x, z: spot.z, w: .13, d: .22, h: .14, rh: .09, rot: spot.rot, t0: 10.6, wall: GRANITE[1], roof: '#4f5864',
      deco: (side, add, L, h) => {
        for (let y = .025; y < h; y += .025) add(rect(-L / 2 + .003, y - .0007, L / 2 - .003, y + .0007), shade(GRANITE[1], .8), 0);
        if (side === 'left' || side === 'right') for (let k = -1; k <= 1; k++) add(lancet(k * L * .3, h * .3, .022, h * .5), '#000', 1, 'glow');
        if (side === 'front') add(archShape(0, 0, .035, .07), '#3b2a20', 1);
      } });
    const top = V3(0, ch.h + ch.rh, -ch.d * .3).applyAxisAngle(V3(0, 1, 0), spot.rot).add(ch.g.position);
    foldedPeak(top.x, top.z, .035, .13, 6, ['#4f5864', '#5d6674'], 11.4, { skirt: null, band: null, snow: false, y: top.y - .03 });
  }
}

// ---------------------------------------------------------------- l'abbaye
// Orientation de la carte : le nord est à droite (+x), l'est vers le spectateur (+z), la mer à l'ouest (au fond).
// L'abbatiale suit l'axe ouest-est : portail à l'ouest (au fond), chevet flamboyant vers nous ; la Merveille au nord.
const [PX, PZ] = rockC(NL - 1), PY = layerTop(NL - 1);
const STONE = '#d4ccb9', SLATE = '#4c5563';
const romanDeco = (side, add, L, h) => {               // nef romane : baies en plein cintre, contreforts plats, portail à l'ouest
  for (let y = .03; y < h; y += .03) add(rect(-L / 2 + .003, y - .0008, L / 2 - .003, y + .0008), shade(STONE, .82), 0);
  if (side === 'left' || side === 'right') {
    const n = Math.round(L / .09);
    for (let k = 0; k < n; k++) { const x = -L / 2 + (k + .5) * L / n; add(archShape(x, h * .45, .026, .07), '#000', 1, 'glow'); add(rect(x + L / n / 2 - .006, 0, x + L / n / 2 + .006, h * .92), shade(STONE, 1.06), 2); }
  }
  if (side === 'back') { add(archShape(0, 0, .05, .1), '#3b2a20', 1); add(circle(.024, 0, h * .72), '#000', 1, 'glow'); add(circle(.03, 0, h * .72), shade(STONE, .86), 0); }
};
// la tour de la croisée (sans toit) et sa flèche d'ardoise
const TOWER = { x: PX + .13, z: PZ - .02, w: .2, h: .5 };
const TZ = TOWER.z;
batisse({ x: TOWER.x, z: TZ, y: PY, w: TOWER.w, d: TOWER.w, h: TOWER.h, rh: 0, t0: 10.8, wall: STONE,
  deco: (side, add, L, h) => {
    for (let y = .03; y < h; y += .03) add(rect(-L / 2 + .003, y - .0008, L / 2 - .003, y + .0008), shade(STONE, .82), 0);
    for (const x of [-.04, .04]) { add(archShape(x, h * .7, .03, .1), '#1e1a17', 1); for (let k = 0; k < 4; k++) add(rect(x - .013, h * .72 + k * .018, x + .013, h * .72 + k * .018 + .005), '#6b5a48', 2); }   // abat-son
    add(rect(-L / 2 + .002, h - .02, L / 2 - .002, h - .006), shade(STONE, 1.08), 1);
    add(rect(-L / 2, 0, -L / 2 + .014, h), shade(STONE, 1.05), 1); add(rect(L / 2 - .014, 0, L / 2, h), shade(STONE, 1.05), 1);
  } });
const spireBase = PY + TOWER.h;
{ const cap = flatPiece(rect(-TOWER.w / 2 + .006, -TOWER.w / 2 + .006, TOWER.w / 2 - .006, TOWER.w / 2 - .006), '#7b6a56', .008); cap.position.set(TOWER.x, spireBase - .03, TZ); world.add(cap); dropIn(cap, 11.5, .3, .3, .01); }
foldedPeak(TOWER.x, TZ, .118, .62, 8, [SLATE, '#58616f', '#454d5a'], 11.8, { skirt: null, band: null, snow: false, y: spireBase - .012 });
// l'archange doré au sommet de la flèche (une petite carte de feuille d'or qui se dresse)
const spireTip = V3(TOWER.x, spireBase - .012 + .62, TZ);
{
  const g = group(); g.position.copy(spireTip);
  const m = cardPiece(shapeOf([[-.004, 0], [.004, 0], [.003, .04], [.016, .05], [.02, .062], [.004, .052], [.003, .066], [-.003, .066], [-.004, .052], [-.02, .062], [-.016, .05], [-.003, .04]]), '#d8b04a', .003);
  m.material[0].metalness = .6; m.material[0].roughness = .35; g.add(m);
  const sw = cardPiece(rect(-.0012, .03, .0012, .085), '#e0c060', .0016); sw.rotation.z = -.5; sw.position.x = .012; g.add(sw);
  onUpdate(t => { const p = life(t, 13.5, 14.0); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); g.rotation.y = -.6; });
  g.userData.coulisses = { nom: 'L’archange de la flèche', note: 'Une petite carte de feuille d’or, ailes ouvertes et épée levée, dressée tout en haut de la flèche.' };
}
// nef romane (à l'ouest de la croisée, vers le fond)
const NAVE = { L: .46, w: .19, h: .26, rh: .12 };
batisse({ x: TOWER.x, z: TZ - TOWER.w / 2 - NAVE.L / 2 + .005, y: PY, w: NAVE.w, d: NAVE.L, h: NAVE.h, rh: NAVE.rh, t0: 11.2, wall: STONE, roof: SLATE, deco: romanDeco });
// chœur gothique flamboyant (à l'est, vers nous), plus haut, avec son chevet à pans et ses verrières
const CHOIR = { L: .24, w: .19, h: .3, rh: .13 };
const choirZ = TZ + TOWER.w / 2 + CHOIR.L / 2 - .005;
batisse({ x: TOWER.x, z: choirZ, y: PY, w: CHOIR.w, d: CHOIR.L, h: CHOIR.h, rh: CHOIR.rh, t0: 11.5, wall: STONE, roof: SLATE,
  deco: (side, add, L, h) => {
    for (let y = .03; y < h; y += .03) add(rect(-L / 2 + .003, y - .0008, L / 2 - .003, y + .0008), shade(STONE, .82), 0);
    if (side === 'left' || side === 'right') for (const x of [-L * .25, L * .25]) { add(lancet(x, h * .3, .045, h * .55), '#000', 1, 'glow'); add(rect(x - .001, h * .3, x + .001, h * .78), shade(STONE, 1.05), 2); add(rect(x - .02, h * .62, x + .02, h * .625), shade(STONE, 1.05), 2); }
  } });
const apseZ = choirZ + CHOIR.L / 2 - .01;
apse(world, TOWER.x, apseZ, PY, CHOIR.w / 2, CHOIR.h, Math.PI / 2, 11.9);
foldedPeak(TOWER.x, apseZ, CHOIR.w / 2 + .012, CHOIR.rh, 10, [SLATE, '#58616f'], 12.3, { skirt: null, band: null, snow: false, y: PY + CHOIR.h - .004 });
// arcs-boutants du chœur, au nord et au sud
for (const sx of [1, -1]) for (const dz of [-.07, .05, .15]) {
  const x = TOWER.x + sx * (CHOIR.w / 2 + .11), z = choirZ + dz;
  if (fits(x, z, .03, .03, 0) === null) continue;
  flyingButtress(world, x, z, groundAt(x, z), .11, CHOIR.h * .9 - (groundAt(x, z) - PY), -sx, 0, 12.0 + dz + (sx > 0 ? 0 : .05));
}
// la Merveille : trois niveaux de salles adossés à la falaise nord, contreforts massifs, toits du cloître et du réfectoire
const MV = { x: PX + .64, z: TZ - .06, L: .64, w: .26 };
const mvY = layerTop(3);
batisse({ x: MV.x, z: MV.z, y: mvY, w: MV.w, d: MV.L, h: PY - mvY + .25, rh: .1, t0: 11.0, wall: '#cfc6b1', roof: SLATE,
  deco: (side, add, L, h) => {
    for (let y = .035; y < h; y += .035) add(rect(-L / 2 + .003, y - .0008, L / 2 - .003, y + .0008), shade('#cfc6b1', .8), 0);
    if (side === 'right') {                                                    // façade nord : trois étages de baies entre les contreforts
      const n = 7;
      for (let k = 0; k <= n; k++) { const x = -L / 2 + k * L / n, hh = h * (k % 2 ? .82 : .95); for (let q = 0; q < 5; q++) { const ww = .011 - q * .0012, top = hh * (1 - q * .07); add(rect(x - ww, 0, x + ww, top), shade('#cfc6b1', 1.04 - q * .025), 2 + q); add(shapeOf([[x - ww, top], [x + ww, top], [x, top + .02]]), shade('#cfc6b1', 1.08 - q * .025), 2 + q); } }   // contreforts en gradins
      for (let k = 0; k < n; k++) { const x = -L / 2 + (k + .5) * L / n; add(lancet(x, h * .12, .016, h * .12), '#000', 1, 'glow'); add(lancet(x, h * .42, .02, h * .17), '#000', 1, 'glow'); add(lancet(x - .011, h * .72, .012, h * .15), '#000', 1, 'glow'); add(lancet(x + .011, h * .72, .012, h * .15), '#000', 1, 'glow'); }
    }
    if (side === 'front' || side === 'back') for (let k = 0; k < 3; k++) { add(lancet(-.05, h * (.15 + k * .28), .022, h * .14), '#000', 1, 'glow'); add(lancet(.05, h * (.15 + k * .28), .022, h * .14), '#000', 1, 'glow'); }
  } });
// le cloître, entre l'abbatiale et la Merveille : préau d'herbe et galerie de colonnettes
{
  const cx = (TOWER.x + CHOIR.w / 2 + MV.x - MV.w / 2) / 2, cz = TZ - .2, w = MV.x - MV.w / 2 - TOWER.x - CHOIR.w / 2 - .06, d = .34;
  const y = fits(cx, cz, w, d, 0);
  if (y !== null && w > .1) {
    const g = group(); g.position.set(cx, y, cz);
    g.add(flatPiece(rect(-w / 2, -d / 2, w / 2, d / 2), '#bdb4a0', .004));
    const lawn = flatPiece(rect(-w / 2 + .03, -d / 2 + .03, w / 2 - .03, d / 2 - .03), '#7d9a52', .003); lawn.position.y = .0044; g.add(lawn);
    uvScale(5);
    const per = [];
    for (let k = 0; k <= 8; k++) { const u = k / 8; per.push([-w / 2 + .018, -d / 2 + .018 + u * (d - .036)], [w / 2 - .018, -d / 2 + .018 + u * (d - .036)]); }
    for (let k = 1; k < 5; k++) { const u = k / 5; per.push([-w / 2 + .018 + u * (w - .036), -d / 2 + .018], [-w / 2 + .018 + u * (w - .036), d / 2 - .018]); }
    per.forEach(([a, b]) => rod(g, [a, .004, b], [a, .05, b], .0028, '#d9cfbd'));
    for (const sx of [-1, 1]) { const r = flatPiece(rect(-.012, -d / 2, .012, d / 2), '#a5503a', .004); r.position.set(sx * (w / 2 - .018), .05, 0); g.add(r); }
    for (const sz of [-1, 1]) { const r = flatPiece(rect(-w / 2, -.012, w / 2, .012), '#a5503a', .004); r.position.set(0, .054, sz * (d / 2 - .018)); g.add(r); }
    uvScale(1);
    bake(g); dropIn(g, 12.1, .5, .5, .02);
    blockers.push({ x: cx, z: cz, r: .2 });
    g.userData.coulisses = { nom: 'Le cloître', note: 'Un préau d’herbe, une galerie de colonnettes en fil roulé et des toits de tuiles en bandes posées dessus.' };
  }
}
// le logis abbatial, au sud de l'église
{
  let done = false;
  for (const dx of [-.32, -.36, -.29, -.4, -.26]) {
    if (done) break;
    const x = TOWER.x + dx, z = TZ + .05, y = fits(x, z, .1, .34, 0);
    if (y === null) continue;
    batisse({ x, z, y, w: .1, d: .34, h: .16, rh: .07, t0: 11.7, wall: '#d8d0bd', roof: SLATE,
      deco: (side, add, L, h) => { for (let y2 = .03; y2 < h; y2 += .03) add(rect(-L / 2 + .003, y2 - .0008, L / 2 - .003, y2 + .0008), shade('#d8d0bd', .82), 0); if (side === 'left') for (let k = 0; k < 4; k++) { const xx = -L / 2 + (k + .5) * L / 4; add(rect(xx - .01, h * .25, xx + .01, h * .5), '#000', 1, 'glow'); add(rect(xx - .01, h * .62, xx + .01, h * .82), '#000', 1, 'glow'); } } });
    done = true;
  }
}

// ---------------------------------------------------------------- éboulis, mousses et jardinets sur les terrasses du rocher
litter(160, [C[0] - 1.5, C[0] + 1.6, C[1] - 1.6, C[1] + 1.6], 12.2, { colors: ['#9a9781', '#7d7b68', '#b2ae99', '#6c6b5c', '#a9a48c'], size: [.008, .02], accept: (x, z) => groundAt(x, z) > A0 - .005 && fits(x, z, .05, .05, 0) !== null && isFreeAt(x, z) });
{
  let n = 0; const placed = [];
  for (let tries = 0; tries < 600 && n < 22; tries++) {
    const i = 1 + Math.floor(R(0, 6)), a = R(0, 6.28), r = lerp(edgeR(i + 1, a), edgeR(i, a), R(.3, .7)), [x, z] = onRock(a, r);
    if (fits(x, z, .18, .18, 0) !== layerTop(i) || !isFreeAt(x, z) || placed.some(([px, pz]) => Math.hypot(px - x, pz - z) < .19)) continue;
    placed.push([x, z]);
    const pts = blob(0, 0, R(.05, .08), R(.03, .045), 40, 1.2), m = tornPiece(pts, pick(['#6f8a45', '#7f9850', '#62793d', '#8aa05a']), .0022, { w: .002 });
    m.position.set(x, layerTop(i) + .002 + n * .0004, z); m.rotation.y = R(0, 6); world.add(m);
    dropIn(m, 12.0 + n * .03, .3, .2, .01); n++;
  }
}
// chemin des pèlerins : de la croix des grèves au pied de l'escalier, puis la porte
const walkPath = [[CROSS0[0] - .35, CROSS0[1] + .25], [CROSS0[0] + .05, CROSS0[1] - .14], [-1.05, 1.6], [rampFoot[0] + outDir[0] * .25, rampFoot[1] + outDir[1] * .25], rampFoot, [GATE.x, GATE.z], [GATE.x - outDir[0] * .1, GATE.z - outDir[1] * .1]];
// en deçà du départ, la file attend en ligne sur le prolongement du premier segment (s < 0 : voir polyline)
const PATH_PRE = (() => { const [a, b] = walkPath, dx = a[0] - b[0], dz = a[1] - b[1], l = Math.hypot(dx, dz); return [a[0] + dx / l * .6, a[1] + dz / l * .6]; })();
const distToPath = (x, z) => {
  let d = Infinity;
  for (let i = 0; i < walkPath.length; i++) {
    const [ax, az] = i ? walkPath[i - 1] : PATH_PRE, [bx, bz] = walkPath[i], dx = bx - ax, dz = bz - az, u = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1));
    d = Math.min(d, Math.hypot(x - ax - u * dx, z - az - u * dz));
  }
  return d;
};
// ---------------------------------------------------------------- arbres, touffes, jardins
scatter(14, [C[0] - .3, C[0] + 1.6, C[1] - 1.6, C[1] - .3], (x, z) => popTree(x, z, pick(['round', 'round', 'pine']), 12.4 + R(0, .6), { h: R(.18, .28), colors: ['#5c7a45', '#6a8a4c', '#4f6d40'] }), {
  minDist: .13, accept: (x, z) => { const y = groundAt(x, z); return y > A0 + .01 && y < layerTop(5) && fits(x, z, .06, .06, 0) !== null; },
});
scatter(170, [C[0] - 1.6, C[0] + 1.6, C[1] - 1.3, C[1] + 1.3], (x, z) => grassTuft(x, z, 12.6 + R(0, .8), { color: pick(['#6f8746', '#7d9450', '#5f7a3e']), h: R(.025, .045), w: R(.03, .05) }), {
  minDist: .055, accept: (x, z) => groundAt(x, z) > A0 && fits(x, z, .04, .04, 0) !== null,
});
// (le sentier des pèlerins est foulé : les touffes à moins de 9 cm du chemin sont retirées après coup, pour ne pas changer le tirage)
const meadowTufts = [];   // touffes du pré : celles où broutent les moutons sont retirées plus bas (après le tirage)
scatter(240, [-4.4, 4.4, 1.5, 3.4], (x, z) => { const g = grassTuft(x, z, 8.4 + (x + 4.5) / 9 * 1.6 + R(0, .3), { color: pick(['#6d8a43', '#7b9750', '#8aa358', '#6a7f45', '#9a9b5a']), h: R(.03, .065), w: R(.04, .07) }); if (distToPath(x, z) < .09) g.removeFromParent(); else meadowTufts.push([g, x, z]); return g; }, {
  minDist: .09, accept: onMeadow, pad: .02,
});
// (dans le pré, pas dans la bande du bord : hors de la couche « second » du sol, la page est 8 mm sous G et l'arbre y flottait)
popTree(-3.7, 1.88, 'round', 9.4, { h: .34 }); popTree(-3.35, 2.2, 'pine', 9.5, { h: .38 }); popTree(3.75, 1.95, 'round', 9.6, { h: .3 });

// ---------------------------------------------------------------- le rivage : croix des grèves, chaumière
const CROSS = CROSS0;
{
  const g = group(); g.position.set(CROSS[0], groundAt(...CROSS), CROSS[1]); g.rotation.y = .3;
  for (let k = 0; k < 3; k++) { const s = .07 - k * .018, m = new THREE.Mesh(new THREE.BoxGeometry(s, .016, s), paperMat(GRANITE[k])); m.position.y = .008 + k * .016; m.castShadow = m.receiveShadow = true; g.add(m); }
  const shaft = cardPiece(shapeOf([[-.007, 0], [.007, 0], [.006, .14], [.024, .14], [.024, .154], [.006, .154], [.006, .172], [-.006, .172], [-.006, .154], [-.024, .154], [-.024, .14], [-.006, .14]]), '#b5ae9c', .012); shaft.position.y = .048; g.add(shaft);
  bake(g); dropIn(g, 12.6, .5, .5, .03);
  blockers.push({ x: CROSS[0], z: CROSS[1], r: .12 });
}
const farm = batisse({ x: 3.25, z: 2.2, w: .2, d: .16, h: .12, rh: .11, rot: -.25, t0: 9.9, wall: '#d6c8ae', roof: '#9a8a5a', deco: colombage('#4a3426', GRANITE[2]), chimney: true, shingles: true });
// la fumée n'est pas un solide : ses flocons se croisent et sortent du conduit (./diorama contacts les ignore)
const nonSolide = f => { const n0 = world.children.length, r = f(); world.children.slice(n0).forEach(o => o.userData.noContact = true); return r; };
nonSolide(() => paperSmoke(t => farm.chimneyTop(), { t0: 12.2, count: 6, rise: .4, size: .022, color: '#ece8df', cycles: 8, drift: [.25, -.06] }));
houses.filter(h => h.b && h.b.chimneyTop && h.b.g).slice(0, 15).forEach((h, k) => { if (k % 3 === 0 && k < 9) nonSolide(() => paperSmoke(t => h.b.chimneyTop(), { t0: 12.5 + k * .1, count: 5, rise: .35, size: .018, color: '#e6e1d7', cycles: 7 + k % 3, drift: [.22, -.05] })); });

// ---------------------------------------------------------------- la marée : rubans d'eau qui se déroulent
const tides = [];
function tide(points, { y, w, col, t0, t1 }) {
  // l'eau n'est pas un solide : barques et pantins y entrent, mais elle porte (./diorama contacts : userData.liquide)
  const n0 = world.children.length;
  const r = ribbon(points, { width: w, color: col, t0, t1, waves: 22, flow: 3, y: G + y, thick: .006, waveCols: ['#cfe1e2', '#f1f5f1'], waveSide: .8 });
  world.children.slice(n0).forEach(o => o.userData.liquide = true);
  r.t0 = t0; r.t1 = t1; tides.push(r); return r;
}
const front = [rampFoot[0] + .3, rampFoot[1] + .4];
const pathL = [[-3.9, -2.75], [-2.3, -2.0], [-1.65, -.7], [-1.4, .45], [-.9, front[1] - .06], front];
const pathR = [[4.2, -2.8], [2.75, -1.9], [2.35, -.5], [2.05, .5], [1.0, front[1] - .02], front];
const pathN = [[-2.3, -2.3], [-.4, -2.35], [1.4, -2.3], [3.2, -2.25]];
const wNarrow = (k, kf = k) => u => lerp(k, kf, smooth(prog(u, .72, .95))) * (.8 + .2 * Math.sin(u * 9)) * Math.min(1, u * 6 + .35);
tide(pathN, { y: .004, w: u => .46 + .06 * Math.sin(u * 7), col: '#4a7b8e', t0: 19.2, t1: 21.2 });
const tA1 = tide(pathL, { y: .008, w: wNarrow(.2), col: '#4b7c90', t0: 20.0, t1: 24.8 });
const tB1 = tide(pathR, { y: .012, w: wNarrow(.2), col: '#4b7c90', t0: 20.3, t1: 24.8 });
const tA2 = tide(pathL, { y: .017, w: wNarrow(.62, .36), col: '#5b8c9f', t0: 21.6, t1: 25.6 });
const tB2 = tide(pathR, { y: .022, w: wNarrow(.62, .36), col: '#5b8c9f', t0: 21.9, t1: 25.6 });
const tA3 = tide(pathL, { y: .027, w: wNarrow(1.0, .42), col: '#6e9daf', t0: 23.0, t1: 26.6 });
const tB3 = tide(pathR, { y: .032, w: wNarrow(1.0, .42), col: '#6e9daf', t0: 23.3, t1: 26.6 });
// instant où l'eau d'un ruban atteint (x, z) (Infinity si jamais)
const invEase = p => { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; easeInOut(m) < p ? a = m : b = m; } return a; };
function wetAt(r, x, z) {
  let best = 1e9, bu = 0;
  for (const p of r.pts) { const d = Math.hypot(x - p.x, z - p.z) - p.w; if (d < best) { best = d; bu = p.u; } }
  if (best > 0) return Infinity;
  return r.t0 + (r.t1 - r.t0) * invEase(Math.min(1, bu + .01));
}
const waterAt = (x, z, t) => { let y = null; for (const r of tides) { const tw = wetAt(r, x, z); if (t > tw) y = Math.max(y ?? 0, r.top); } return y; };
// eau qui monte : hauteur de l'eau à (x, z) en fonction du temps, lissée (les barques montent avec elle)
function floatY(x, z) {
  const ev = tides.map(r => ({ tw: wetAt(r, x, z), top: r.top })).filter(e => e.tw < 1e8).sort((a, b) => a.tw - b.tw);
  return t => { let y = null; for (const e of ev) { const k = smooth(prog(t, e.tw, e.tw + .8)); if (k > 0) y = y === null ? lerp(G, e.top, k) : lerp(y, e.top, k); } return y; };
}

// barques échouées (Très Riches Heures) : couchées sur le flanc à marée basse, elles se redressent et flottent
const boatSpots = [[pathL, .48, .05, '#3e2f27'], [pathL, .62, -.1, '#5b3e2b'], [pathR, .55, .08, '#4a3528'], [pathL, .3, .02, '#3a2c24']];
boatSpots.forEach(([path, u, off, col], i) => {
  const cv = tA1.curve, curve = path === pathL ? tA1.curve : tB1.curve, q = curve.getPointAt(u), tg = curve.getTangentAt(u);
  const x = q.x - tg.z * off, z = q.z + tg.x * off, b = barque(col, R(.9, 1.1)), g = group();
  g.add(b); const yf = floatY(x, z), side = i % 2 ? 1 : -1, heading = -Math.atan2(tg.z, tg.x) + R(-.4, .4);
  g.position.set(x, G, z); g.rotation.y = heading;
  bake(b);
  dropIn(g, 12.7 + i * .12, .45, .5, .03);
  onUpdate(t => {
    if (t < 13.3) return;
    const y = yf(t), ts = step12(t);
    const k = y === null ? 0 : smooth(prog(y, G, G + .02));
    g.position.y = (y ?? G) + .002 * (1 - k) - .005 * k + .003 * k * osc(ts, 4, i);   // à flot, la coque s'enfonce de quelques mm (tirant d'eau) : elle ne survole pas l'eau
    b.rotation.x = side * .42 * (1 - k) + k * .04 * osc(ts, 3, i * 2);
    b.position.y = .016 * (1 - k) * .5;
  });
});
// la nef échouée à gauche du mont (Très Riches Heures), penchée sur sa quille, qui se relève avec la mer
{
  const N = nef(.9), g = group(); g.add(N.g);
  const q = tA1.curve.getPointAt(.36), x = q.x + .05, z = q.z - .05, yf = floatY(x, z);
  g.position.set(x, G, z); g.rotation.y = .9;
  bake(N.g, { skip: [] });
  dropIn(g, 12.9, .6, .7, .04);
  onUpdate(t => {
    if (t < 13.6) return;
    const y = yf(t), ts = step12(t), k = y === null ? 0 : smooth(prog(y, G, G + .025));
    g.position.y = (y ?? G) - .012 * k + .003;
    N.g.rotation.x = .3 * (1 - k) + k * .03 * osc(ts, 2.4);
    N.g.position.y = .0095 * (1 - k);   // couchée, la quille et le bordé touchent le sable (mesuré : ./diorama contacts)
  });
  g.userData.coulisses = { nom: 'La nef', note: 'Coque bombée en deux bordés cintrés, château arrière, voile ferlée sur sa vergue et fanion à croix blanche.' };
}

// ---------------------------------------------------------------- les pèlerins
function polyline(P) {
  const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  return { L: cum[cum.length - 1], cum, at(s) {
    // s < 0 : sur le prolongement du premier segment (la file attend en ligne, pas entassée au départ)
    if (s < 0) { const dx = P[0][0] - P[1][0], dz = P[0][1] - P[1][1], l = Math.hypot(dx, dz); return [P[0][0] - dx / l * s, P[0][1] - dz / l * s]; }
    s = clamp(s, 0, cum[cum.length - 1]); let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; const u = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)]; } };
}
const WP = polyline(walkPath), S_FOOT = WP.cum[4], S_GATE = WP.cum[5], S_IN = WP.L;
function walker(sKeys, dt = .2, side = null) {           // [[t, s]] le long du chemin → images-clés [t, [x, z]] ; side(t) : écart latéral
  const s = track(sKeys, x => x), t0 = sKeys[0][0], t1 = sKeys[sKeys.length - 1][0], keys = [];
  for (let t = t0; t <= t1 + 1e-6; t += dt) {
    const q = WP.at(s(t)), o = side ? side(t) : 0;
    if (!o) { keys.push([t, q]); continue; }
    const a = WP.at(s(t) - .02), b = WP.at(s(t) + .02), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    keys.push([t, [q[0] - (b[1] - a[1]) / l * o, q[1] + (b[0] - a[0]) / l * o]]);
  }
  return keys;
}
// derrière l'arc, le rocher monte aussitôt (la terrasse suivante commence à 1,5 cm du seuil) : il n'y a pas de ruelle
// où se tenir. Chaque pantin se replie donc sur la dernière marche, comme il s'était levé sur la grève, et a disparu
// avant que son avant (chapeau, bâton, tête du cheval) n'atteigne l'arc ; along = distance au seuil vers le large
function foldAtGate(p) {
  let half = 0; p.g.updateMatrixWorld(true);
  p.g.traverse(o => { if (o.isMesh) { const b = new THREE.Box3().setFromObject(o); half = Math.max(half, Math.abs(b.min.x - p.g.position.x), Math.abs(b.max.x - p.g.position.x)); } });
  const end = .012 + half, span = .12;
  return () => {
    const along = (p.g.position.x - GATE.x) * outDir[0] + (p.g.position.z - GATE.z) * outDir[1], k = smooth(clamp((along - end) / span));
    if (k < 1) { p.g.scale.y *= Math.max(.01, k); if (k < .03) p.g.visible = false; }
  };
}
const tuniques = [['#b33a2e', '#2f4f8a'], ['#2f4f8a', '#7a5a3a'], ['#8a2f2a', '#3e3a36'], ['#c9b48a', '#5a3a2a'], ['#3f5f9a', '#b33a2e'], ['#6a4a7a', '#3e3a36'], ['#a6452e', '#4a5a3a']];
// le guide : bâton de sonde, il ouvre la marche, attend au pied de l'escalier et fait signe aux retardataires
const guide = pilgrim({ body: '#2e3d55', body2: '#28344a', legs: '#3a3530', hatColor: '#2a2522', beard: '#6a5a4a', bag: '#5a4a35' });
const gS0 = .62;
// les miquelots : départs décalés ; l'enfant traîne, ramasse des coquilles et doit courir
// En file, sur un sentier qui finit en escalier de 12 cm de large, personne ne double : celui qui court rattrape la file
// puis règle son pas sur celui de devant (gap = écart minimal entre centres, sur le chemin). Calculé, pas à l'œil.
const late = { 5: [17.6, 20.3], 6: [17.4, 20.3] };
const pilgrims = [], HORSE_GAP = .16;
function follow(start, t0, prev, gap, vmax) {            // [[t, s]] : court à vmax sans jamais s'approcher à moins de gap de prev(t)
  const keys = [[t0, start]]; let s = start, t = t0;
  while (s < S_IN - 1e-4 && t < t0 + 30) { t += .05; const lim = prev(t) >= S_IN - 1e-3 ? S_IN : prev(t) - gap; s = Math.min(S_IN, s + vmax * .05, Math.max(s, lim)); keys.push([+t.toFixed(2), s]); }
  return keys;
}
for (let i = 0; i < 7; i++) {
  const [c1, c2] = tuniques[i], child = i === 5, woman = i === 2 || i === 6;
  const p = pilgrim({ body: c1, body2: shade(c1, .85), legs: c2, dress: woman, hair: pick(['#3a2a20', '#6a4a30', '#2a1d16', '#8a6a48']), hatColor: pick(['#3d3530', '#5a4a3a', '#2e2a26']), beard: !woman && !child && i % 2 ? '#5a4a3a' : null, scale: child ? .72 : R(.95, 1.02), bag: pick(['#8b6b45', '#6f5a3e', '#9a7a52']) });
  const s0 = gS0 - .13 * (i + 1) - (i >= 4 ? HORSE_GAP : 0), d = 13.7 + i * .32, v = .32;   // le cheval marche derrière le 4e
  let sk;
  if (late[i]) {
    const [tp, tr] = late[i], sp = s0 + (tp - d) * v, prev = track(pilgrims[i - 1].sk, x => x);
    sk = [[0, s0], [d, s0], [tp, sp], ...follow(sp + .1, tr, prev, i === 5 ? .12 : .14, .6)];
  } else sk = [[0, s0], [d, s0], [d + (S_IN - s0) / v, S_IN]];
  const fin = sk[sk.length - 1][0];
  actor(p, walker(sk), 13.3 + i * .08, {
    ph: i * 1.3, yAt: yWalk, face: () => [GATE.x, GATE.z],
    pose: (t, m) => (late[i] && t > late[i][0] && t < late[i][1] ? 'reach' : m),
  });
  grounded(p);
  pilgrims.push({ p, sk, fin });
}
// le cheval bâté, mené par la main, au milieu de la file
{
  const h = puppet({ body: '#8a6a4a', legs: '#3a2a20' }, 'horse');
  uvScale(5);
  for (const sg of [1, -1]) { const pack = cardPiece(shapeOf([[-.035, .085], [.025, .085], [.022, .118], [-.03, .12]]), '#b99b6a', .004); pack.position.z = sg * .012; h.body.add(pack); const strap = cardPiece(rect(-.004, .07, .004, .12), '#5a3a26', .0016); strap.position.z = sg * .015; h.body.add(strap); }
  uvScale(1);
  // mené par la main : 15 cm derrière le 4e pèlerin (son centre ; le cheval fait 18 cm de long), à son pas
  const s0 = gS0 - .13 * 4 - .15, d = 13.7 + 3 * .32;
  actor(h, walker([[0, s0], [d, s0], [d + (S_IN - s0) / .32, S_IN]]), 13.4, { ph: 2, yAt: yWalk, face: () => [GATE.x, GATE.z] });
  grounded(h);
}
// le guide attend à côté du chemin (10 cm), pas dessus : toute la file passe devant lui ; il ferme la marche
// quand la dernière pèlerine a 18 cm d'avance, et la suit à ce pas
{
  const gArr = 13.4 + (S_FOOT - .1 - gS0) / .3, last = track(pilgrims[6].sk, x => x);
  const gk = follow(S_FOOT - .1, 24.4, last, .18, .4), tg = gk.find(([, s]) => s > S_FOOT - .1 + 1e-3)[0] - .05;
  actor(guide, walker([[0, gS0], [13.4, gS0], [gArr, S_FOOT - .1], ...gk], .1, t => .1 * smooth(prog(t, gArr - .8, gArr)) * (1 - smooth(prog(t, tg, tg + .5)))), 13.2, {
    ph: .3, yAt: yWalk, face: t => (t < 23 ? [-1.2, 1.7] : [GATE.x, GATE.z]),
    pose: (t, m) => (t > 21.0 && t < 23.9 && m === 'idle' ? 'wave' : t > 14.4 && t < 15.4 && m === 'walk' ? 'point' : m),
  });
  grounded(guide);
}
footprints(walkPath.slice(0, 6), 15.0, { span: 7.5, color: '#a8956c' });

// le pêcheur à pied, son haveneau sur l'épaule, qui remonte vers le rivage quand l'eau arrive
{
  const p = puppet({ body: '#7a6a4a', body2: '#6a5a3e', legs: '#4a4038', hat: 'bonnet', hatColor: '#9a3a2e', beard: '#4a3a2a' });
  const net = new THREE.Group(); net.position.set(0, -.046, .004); p.arms[1].add(net);
  rod(net, [0, -.02, 0], [.11, .1, 0], .0014, '#8a6644'); rod(net, [0, -.02, 0], [-.02, .13, 0], .0014, '#8a6644');
  uvScale(6); const mesh = cardPiece(shapeOf([[.11, .1], [-.02, .13], [.03, .06]]), '#d6cdb6', .0008); mesh.material[0].transparent = true; mesh.material[0].opacity = .75; net.add(mesh); uvScale(1);
  const basket = cardPiece(shapeOf([[-.012, .05], [.012, .05], [.014, .075], [-.014, .075]]), '#a07a4a', .006); basket.position.z = -.006; p.body.add(basket);
  actor(p, [[0, [-2.15, .62]], [16.5, [-2.15, .62]], [17.5, [-2.45, .5]], [19.4, [-2.45, .5]], [20.2, [-2.6, .95]], [21.8, [-2.85, 1.62]], [22.6, [-2.95, 1.85]]], 13.5, {
    ph: 4, face: t => (t < 22 ? [-1.2, -.3] : [C[0], C[1]]), pose: (t, m) => (m === 'idle' && t < 19.6 ? 'reach' : m),
  });
}
// le berger, son chien et ses moutons de prés salés
const sheep = [];
for (let i = 0; i < 7; i++) {
  const a = barnAnimal('sheep', { scale: R(.95, 1.15) }), x = 1.45 + (i % 4) * .42 + R(-.1, .1), z = zMeadow(1.45 + (i % 4) * .42) + .22 + Math.floor(i / 4) * .32 + R(-.05, .05);
  if (!onMeadow(x, z)) continue;
  world.add(a.g); const rot = R(0, 6.28), ph = R(0, 6), t0 = 13.1 + i * .08;
  onUpdate(t => {
    const p = life(t, t0, t0 + .5), ts = step12(t), u = cyc(t, 2) * Math.PI * 2 + ph;
    a.g.visible = p > 0; a.g.scale.y = Math.max(.01, spring(p)) * a.s;
    const xx = x + .04 * Math.sin(u), zz = z + .03 * Math.cos(u * .5);
    a.g.position.set(xx, groundAt(xx, zz), zz); a.g.rotation.y = rot + .3 * Math.sin(u);
    a.head.rotation.z = -.6 + .2 * Math.max(0, osc(ts, 3, ph));
    a.legs.forEach((l, j) => l.rotation.z = .15 * osc(ts, 4, ph + j * 1.6) * (Math.abs(Math.cos(u)) > .5 ? 1 : 0));
  });
  sheep.push([x, z]);
}
// les moutons broutent sur une boucle de 4 × 3 cm ; le corps fait 15 cm : pas de touffe ni de lilas dans leur pré carré
for (const [g, x, z] of [...meadowTufts, ...lilacs]) if (sheep.some(([sx, sz]) => Math.hypot(x - sx, z - sz) < .16)) g.removeFromParent();
// le pêcheur remonte jusqu'au pré (dernier tronçon dégagé) ; une touffe ne pousse pas dans un pied de lilas
{
  const seg = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, k = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - ax - k * dx, z - az - k * dz); };
  for (const [g, x, z] of [...meadowTufts, ...lilacs]) if (seg(x, z, [-2.85, 1.62], [-2.95, 1.85]) < .1) g.removeFromParent();
  for (const [g, x, z] of meadowTufts) if (lilacs.some(([l, lx, lz]) => l.parent && Math.hypot(x - lx, z - lz) < .07)) g.removeFromParent();
}
// le chien file entre les moutons sans les traverser : sa course est écartée de 13 cm de chacun (boucle comprise)
const dogKeys = (() => {
  const tr = track([[0, [2.2, 2.05]], [21.8, [2.2, 2.05]], [22.4, [1.6, 1.88]], [23.2, [1.25, 1.86]], [24.2, [1.6, 1.9]], [25.0, [1.3, 1.87]], [26.0, [2.1, 2.05]]], x => x), out = [[0, [2.2, 2.05]]];
  for (let t = 21.8; t <= 26.0 + 1e-6; t += .1) {
    let [x, z] = tr(t);
    for (let it = 0; it < 4; it++) for (const [sx, sz] of sheep) { const dx = x - sx, dz = z - sz, d = Math.hypot(dx, dz); if (d < .13) { x = sx + dx / (d || 1) * .13; z = sz + dz / (d || 1) * .13; } }
    out.push([+t.toFixed(2), [x, z]]);
  }
  return out;
})();
actor(puppet({ body: '#6a5a3a', body2: '#5a4a32', legs: '#3e3630', hat: 'cap', hatColor: '#4a3a2a', beard: '#8a7a6a' }), [[0, [2.55, 2.42]]], 13.4, { face: () => [1.9, 2.1], ph: 1 });
actor(puppet({ body: '#3a3330', legs: '#e8e0d0' }, 'dog'), dogKeys, 13.6, { face: () => [1.0, 1.4], ph: 3 });
// le moine sur la terrasse de l'Ouest, qui montre la mer
actor(puppet({ body: '#211d1c', body2: '#1b1817', legs: '#211d1c', dress: true, hat: 'bonnet', hatColor: '#1b1817', skin: '#e2c09c' }), [[0, [TOWER.x - .04, TZ - .64]]], 13.6, {
  face: () => [-1, -3.5], pose: t => (t > 20.4 && t < 22.6 ? 'point' : 'idle'),
});

// ---------------------------------------------------------------- mouettes en origami autour de la flèche
for (let i = 0; i < 4; i++) {
  const b = origamiBird(i % 2 ? '#f6f2ea' : '#e8e3d8', .7); world.add(b.g);
  const n = i % 2 ? -2 : 2 + (i > 1 ? 1 : 0), r = .55 + i * .22, y0 = 1.265 + i * .14;   // 1,265 : la première frôlait le toit du logis voisin
  onUpdate(t => {
    const p = life(t, 13.4 + i * .3, 14.4 + i * .3), a = cyc(t, n) * Math.PI * 2 + i * 1.7;
    b.g.visible = p > 0;
    b.g.position.set(TOWER.x + Math.cos(a) * r, y0 + 2 * (1 - easeOut(p)) + .04 * osc(t, 1.4, i), TZ + Math.sin(a) * r * .8);
    b.g.rotation.set(0, -a - Math.sign(n) * Math.PI / 2, -Math.sign(n) * .3);
    b.flap(t, i * 1.1, 7 + i);
  });
}

// ---------------------------------------------------------------- ciel : après-midi d'automne, puis le couchant
const sky = skyTheatre({
  t0: 8.0, skyGlow: .42, sky: ['#3c6ea6', '#6496c4', '#9fc0d8', '#dcdccb', '#f0d9b0'], ranges: ['#9db1a0', '#8aa08d', '#7a917e'], rangeH: [.12, .42],
  sun: { color: '#f6c25a', rays: '#eda24a', pos: [-2.9, 2.35] }, clouds: 5, cloudCol: ['#ece9e2', '#ffffff'],
});

// ---------------------------------------------------------------- lumière : après-midi → or → crépuscule → nuit bleue
Object.assign(LOOK, { key: '#fff0d8', keyDir: [-6.5, 6.5, 5], hemi: '#d6e0ea', rim: '#c0d4ff', bg: '#15120f', keyI: 4.6, hemiI: .5, rimI: 1.0, glow: .05 });
const DAY = { key: '#fff0d8', keyDir: [-6.5, 6.5, 5], hemi: '#d6e0ea', keyI: 4.6, hemiI: .5, rim: '#c0d4ff', rimI: 1.0, glow: .05, bg: '#15120f' };
const STATES = [
  [0, DAY], [19.5, DAY],
  [22.6, { key: '#ffc68c', keyDir: [-7, 3.6, 3.5], hemi: '#e6d3c2', keyI: 4.4, hemiI: .5, rim: '#ffd2a8', rimI: 1.1, glow: .2, bg: '#17110e' }],
  [24.6, { key: '#ff9c62', keyDir: [-7.5, 2.2, 2.5], hemi: '#b99aa6', keyI: 3.4, hemiI: .45, rim: '#ffb48a', rimI: 1.2, glow: 1.0, bg: '#160f10' }],
  [26.4, { key: '#9fadff', keyDir: [4, 6, 5], hemi: '#5c66a2', keyI: 1.9, hemiI: .42, rim: '#8fa8ff', rimI: 1.4, glow: 1.8, bg: '#0e0d18' }],
  [30.4, { key: '#9fadff', keyDir: [4, 6, 5], hemi: '#5c66a2', keyI: 1.9, hemiI: .42, rim: '#8fa8ff', rimI: 1.4, glow: 1.8, bg: '#0e0d18' }],
  [33.0, DAY],
];
const lookAt = t => {
  let i = 0; while (i < STATES.length - 1 && STATES[i + 1][0] <= t) i++;
  const [ta, A] = STATES[i], [tb, B] = STATES[Math.min(i + 1, STATES.length - 1)], u = tb > ta ? smooth(prog(t, ta, tb)) : 0, o = {};
  for (const k of Object.keys(A)) o[k] = typeof A[k] === 'string' ? mixHex(A[k], B[k], u) : Array.isArray(A[k]) ? A[k].map((v, j) => lerp(v, B[k][j], u)) : lerp(A[k], B[k], u);
  return o;
};
onUpdate(t => {
  const m = BOOK.skyMat; if (!m) return;
  const gold = smooth(prog(t, 21.5, 23.5)) * (1 - smooth(prog(t, 24.6, 26.0))), n = smooth(prog(t, 24.0, 26.4)) * (1 - smooth(prog(t, 30.4, 33)));
  m.color.set(mixHex(mixHex('#ffffff', '#ffc898', gold), '#6a6ea8', n));
  m.emissiveIntensity *= 1 - .7 * n;
  if (sky.sun) { const s = smooth(prog(t, 20.5, 25.8)) * (1 - smooth(prog(t, 30.4, 33))); sky.sun.position.y = lerp(sky.sun.position.y, .45, s); sky.sun.position.x -= .5 * s; }
});

// ---------------------------------------------------------------- l'envers du décor : pièces montrées dans l'atelier (./diorama coulisses)
guide.g.userData.coulisses = { nom: 'Le guide des grèves', note: 'Pantin de miquelot barbu : grand chapeau orné de coquilles, bourdon ferré et sa gourde, besace au dos.' };
pilgrims[5].p.g.userData.coulisses = { nom: 'L’enfant aux coquilles', note: 'Le même patron à l’échelle trois quarts : il traîne sur la grève et doit courir pour passer la porte.' };
houses[0].b.g.userData.coulisses = { nom: 'Une maison de la Grande Rue', note: 'Rez-de-chaussée de granit, étage à colombages, pignons qui se dressent sur charnières et toit en tuiles découpées.' };

// ---------------------------------------------------------------- caméra
const gx = GATE.x, gz = GATE.z;
// le livre (fermé, ouverture, introduction, double page qui se dresse ; page de fin, gravure, fermeture) est cadré
// par bookShots() ; les plans de la scène vont de livre.opening.at(-1).t[1] (6,4) à TL.read[0] (29,6)
const livre = bookShots();
run({
  title: meta.titre, subtitle: meta.sousTitre, look: lookAt,
  shots: [
    ...livre.opening,
    { t: [6.4, 9.0], from: livre.opening.at(-1).to, to: [[0.5, 3.4, 8.6], [0.3, .7, -1.2]] },             // lente avancée : le rocher monte, la mer se déroule
    // coupe : les remparts se dressent, les tours se referment, la porte
    { t: [9.0, 11.2], from: [[-2.3, 1.05, 2.5], [-.3, .25, -.1]], to: [[-2.12, .98, 2.3], [-.3, .25, -.15]] },
    // coupe : l'abbaye s'assemble, la flèche tombe sur la tour
    { t: [11.2, 14.0], from: [[2.35, 2.15, 1.75], [TOWER.x, .95, TZ + .1]], to: [[2.15, 2.03, 1.58], [TOWER.x, 1.0, TZ + .1]] },
    // coupe : au ras du pré, les pèlerins se lèvent autour de la croix et partent
    { t: [14.0, 16.8], from: [[-2.35, .34, 3.05], [-1.55, .16, 1.9]], to: [[-2.28, .32, 2.9], [-1.45, .16, 1.85]] },
    // coupe : travelling latéral avec la file sur la grève
    { t: [16.8, 20.2], from: [[-1.55, .5, 2.85], [-1.2, .2, 1.75]], to: [[-.85, .48, 2.55], [-.5, .2, 1.1]], ease: x => x },
    // coupe : contrechamp depuis le large, la mer entre et se déroule au pied de la Merveille
    { t: [20.2, 22.2], from: [[2.45, .82, 1.0], [1.3, .55, -1.3]], to: [[2.33, .8, .84], [1.3, .55, -1.3]] },
    // coupe : au pied de l'escalier, le guide fait signe, les derniers courent, l'eau se referme
    { t: [22.2, 24.2], from: [[gx + .42, .36, gz + 1.98], [gx - .08, .18, gz + .52]], to: [[gx + .39, .34, gz + 1.85], [gx - .08, .18, gz + .5]] },
    // coupe : les barques se redressent et flottent, la nef se relève
    { t: [24.2, 25.8], from: [[-2.55, .6, 1.25], [-1.55, .12, -.2]], to: [[-2.45, .56, 1.12], [-1.55, .12, -.25]] },
    // coupe : le mont est une île, le soleil se couche, les fenêtres s'allument
    { t: [25.8, 27.3], from: [[1.1, 2.7, 6.2], [.4, .8, -.9]], to: [[1.02, 2.58, 5.85], [.4, .8, -.9]] },
    // coupe : de profil, la page se relève et presse le mont
    { t: [27.3, 29.6], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    // la page de fin, sa gravure, la couverture qui revient
    ...livre.ending,
  ],
});
