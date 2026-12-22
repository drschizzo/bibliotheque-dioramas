// L'INTÉRIEUR D'UNE CELLULE — une cellule animale en coupe, agrandie environ 10 000 fois.
// Famille : science. Processus : la voie de sécrétion (ce que George Palade a suivi dans les cellules du pancréas).
//
// ÉCHELLE : 1 unité ≈ 2 µm. La cellule fait 9 × 6 unités (≈ 18 µm), le noyau 2,8 unités (≈ 6 µm), une mitochondrie
// 0,6 (≈ 1,2 µm). Les ribosomes (25 nm en vrai) et les protéines sont très agrandis ; les organites sont bien moins
// nombreux qu'en vrai ; les couleurs sont conventionnelles (rien n'a de couleur à cette échelle). Tout cela est dit
// sur la page de fin.
//
// CODE DES COULEURS (une couleur = une seule chose, d'un bout à l'autre) :
//   magenta = ARN messager · jaune = la protéine fabriquée · bleu = réticulum endoplasmique · vert = appareil de Golgi
//   ardoise = ribosomes · violet = noyau et ADN · rouille/orange = mitochondries · corail = membrane · ivoire = microtubules
//
// SYNOPSIS DE BOUCLE (44 s de scène, 70,4 s à l'écran avec TL.slow = 1,6)
//  0.0 –  0.8  le livre fermé sous le projecteur : toile bleu nuit, titre doré, médaillon d'une cellule
//  0.8 –  3.1  la couverture bascule (papier marbré) ; la page de titre tourne : planche « cellules vues au microscope »
//  3.1 –  4.4  on lit l'introduction : la scène qu'on va voir, en une phrase
//  3.9 –  5.9  la double page se dresse : le ciel imprimé (le liquide entre les cellules), la cellule collée sur le sol
//  5.6 – 13.6  construction :
//              6.0  seconde couche de cytoplasme ; 6.4 collage de teintes ; 7.0 les cellules voisines se dressent au fond
//              6.8  la membrane se lève segment par segment autour de la page (double couche, têtes en perles)
//              7.6  le noyau : planchers, enveloppe à pores qui se dresse, chromatine et nucléole qui tombent
//              9.2  les sacs plissés du réticulum tombent un à un autour du noyau, couverts de ribosomes
//             10.2  les citernes du Golgi ; 10.8 les mitochondries, lysosomes, peroxysome ; 11.4 le centrosome
//             11.8  les microtubules se déroulent depuis le centrosome ; 12.0 molécules, ribosomes libres, actine
//             12.6  le moteur kinésine se pose sur son microtubule ; les étiquettes se dressent quand leur partie entre en jeu
// 13.6 – 26.8  le processus (une étape = un geste) :
//             13.6  ① un ARN messager (ruban magenta) sort de la chromatine, passe par un pore et se déroule dehors
//             15.6  ② un ribosome se monte sur lui (petite sous-unité, puis grande) contre le réticulum
//             16.4  ③ traduction : l'ARN glisse dans le ribosome, la chaîne jaune s'allonge perle par perle dans le sac
//             19.0  ④ la chaîne se replie en pelote ; 20.0 une vésicule bourgeonne au bout du sac et l'emporte
//             20.6  ⑤ la vésicule rejoint le Golgi ; la protéine passe de citerne en citerne et reçoit son brin de sucres
//             23.3  ⑥ une vésicule de sécrétion bourgeonne côté sortie, un moteur kinésine la porte le long d'un microtubule
//             25.5  ⑦ la vésicule fusionne avec la membrane qui s'ouvre : les protéines sortent et tombent sur la page
// 27.0 – 30.0  la page du sol se relève contre le ciel : chaque pièce se couche et s'aplatit quand la page la touche
// 29.6 – 37.0  on lit la page de fin « Comment ça marche ? », page debout, de face
// 37.0 – 40.0  coupe sur sa gravure, à plat en dessous : le trajet de la protéine
// 40.4 – 43.0  la couverture revient d'un seul geste → livre fermé, raccord avec t = 0
//
// MICRO-ÉVÉNEMENTS : les mitochondries « respirent » et lâchent des étincelles d'ATP ; un canal de la membrane laisse
// passer des ions bleus ; un virus vient frapper à la membrane, ne trouve pas sa serrure et repart ; une sous-unité de
// ribosome, fabriquée dans le nucléole, sort par un autre pore ; un lysosome avale un débris froissé et gonfle ; les
// microtubules frémissent ; des polysomes (ribosomes en rosette sur un ARN) tournent doucement.
//
// RÉFÉRENCES CONSULTÉES (iconographie et chiffres) :
//  - Mariana Ruiz Villarreal, « Animal cell structure » (Wikimedia Commons) : disposition des organites, réticulum
//    rugueux accolé à l'enveloppe du noyau, Golgi près du noyau, centrosome à deux centrioles perpendiculaires.
//  - David S. Goodsell, « Insulin Release » (PDB-101, 2022) : cytoplasme bondé de molécules de toutes tailles,
//    membrane hérissée de protéines, vésicules de sécrétion → collage dense du sol, canaux et brins de sucres.
//  - Conférence Nobel de G. E. Palade (1974) et communiqué Nobel : protéines d'export fabriquées sur les ribosomes du
//    réticulum, passage par le Golgi, vésicules jusqu'à la membrane.
//  - BioNumbers : 4 à 8 acides aminés par seconde et par ribosome ; Wikipedia « Nuclear pore complex » : ≈ 2 000
//    pores, ≈ 120 nm, symétrie d'ordre 8 (d'où les huit baguettes de chaque pore) ; Sender et al. 2016 (≈ 30 000
//    milliards de cellules).
import {
  THREE, V3, TL, timeline, LOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track, mod,
  world, G, paperMat, shade, jitter, flatPiece, cardPiece, shapeOf, rect, circle, blob, uvScale,
  group, onUpdate, dropIn, blockers, popupBook, groundPiece, groundAt, groundUnder, scatter, hillLayers,
  skyTheatre, bake, patches, rod, curvedCard, tornPiece, litter, crumpleGeo, rule, run, bookShots,
} from 'diorama';
import meta from './diorama.json' with { type: 'json' };
import { printedMat, tubeOutline, ellipsePts, wallPiece, floorPiece, bead, beadGeo, printedStrip, standUp, label } from './briques.js';

timeline({});
seed(20261213);

const INK = '#2a211b';
const C = {
  rna: '#cf3b78', prot: '#f0c02c', er: '#4d7db3', erCut: '#a9c6e6', erLumen: '#c9dcef', golgi: '#4f9a6a', golgiCut: '#a8d6b3', golgiLumen: '#cfe8d2',
  ribo: '#46506a', riboL: '#5b6683', nuc: '#6a4c92', nucCut: '#b8a3d8', nucFloor: ['#a993c9', '#b9a6d6'], chrom: '#45306a', nucleolus: '#3a2856',
  mito: '#c4553a', mitoCut: '#f1b08d', mitoIn: '#de7448', mitoCr: '#f09a62', mitoMat: '#a9472f', mitoIms: '#e6a07a',
  mem: '#d97c6a', memIn: '#e8a08c', memHead: '#f4c9ad', memCore: '#f2dc8e', chan: '#3e8c87',
  cyto: '#dca596', cyto2: '#e7b9a6', tub: '#f3ecdc', actin: '#a3453c', kin: '#2f6b4f', lyso: '#8c3f6e', perox: '#8a9a3a', sugar: '#8cc6a0',
  vesicle: '#f3e7d4', centri: '#d6bd72', ion: '#4f8fd6', virus: '#8b9a6b', spike: '#b0413e',
};
const ORG = [];                              // emprises des organites : rien d'éparpillé ne s'y pose
const reserve = (x, z, r) => { ORG.push({ x, z, r }); blockers.push({ x, z, r }); };
const appear = (obj, a, b = a + .4) => onUpdate(t => { obj.visible = life(t, a, b) > 0; });

// ================================================================ le livre : gravures et emblème
function engraveMicroscope(c, x, y, w, h, ink) {   // page de titre : un champ de microscope rond, des cellules d'épithélium
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const cx = x + w / 2, cy = y + h * .46, r = Math.min(w, h) * .42;
  c.lineWidth = 1.2; for (let yy = y; yy < y + h; yy += 6) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }   // fond en trame
  c.fillStyle = '#efe6d3'; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill(); c.fillStyle = ink;
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
  // pavage de cellules (Voronoï approché : cercles déformés) avec leur noyau
  const rnd = (k => () => (k = (k * 16807) % 2147483647) / 2147483647)(7);
  for (let i = 0; i < 26; i++) {
    const px = cx + (rnd() - .5) * r * 2.1, py = cy + (rnd() - .5) * r * 2.1, rr = r * (.16 + rnd() * .08);
    c.lineWidth = 2.4; c.beginPath();
    for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2, q = rr * (1 + .12 * Math.sin(a * 3 + i) + .06 * Math.sin(a * 5 + i * 2)); k ? c.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q * .9) : c.moveTo(px + Math.cos(a) * q, py + Math.sin(a) * q * .9); }
    c.closePath(); c.stroke();
    c.beginPath(); c.ellipse(px + rr * .1, py - rr * .05, rr * .32, rr * .26, i, 0, Math.PI * 2); c.fill();
    c.lineWidth = .9; for (let k = 0; k < 9; k++) { const a = rnd() * 6.28, q = rr * (.45 + rnd() * .35); c.beginPath(); c.arc(px + Math.cos(a) * q, py + Math.sin(a) * q * .9, 1.6, 0, 6.28); c.stroke(); }
  }
  c.restore();
  c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, r + 9, 0, Math.PI * 2); c.stroke();
  c.font = 'italic 30px Georgia, serif'; c.textAlign = 'center'; c.fillStyle = '#efe6d3'; c.fillRect(cx - 230, y + h * .9 - 30, 460, 42); c.fillStyle = ink;
  c.fillText('Cellules vues au microscope, × 600', cx, y + h * .9);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engravePath(c, x, y, w, h, ink) {         // page de fin : le trajet de la protéine, du noyau à la membrane
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const u = h / 420, cy = y + h * .5, rnd = (k => () => (k = (k * 16807) % 2147483647) / 2147483647)(11);
  // fond : cytoplasme en pointillé de taille-douce
  for (let k = 0; k < 900; k++) { const px = x + rnd() * w * .86, py = y + rnd() * h; c.beginPath(); c.arc(px, py, (.6 + rnd()) * u, 0, 6.28); c.fill(); }
  // la membrane à droite : bicouche, têtes en perles
  const mx = yy => x + w * (.9 + .025 * Math.sin((yy - y) / h * 3.2));
  for (const dx of [-7 * u, 7 * u]) { c.lineWidth = 1.2 * u; c.beginPath(); for (let yy = y; yy <= y + h; yy += 4) yy > y ? c.lineTo(mx(yy) + dx, yy) : c.moveTo(mx(yy) + dx, yy); c.stroke();
    for (let yy = y + 5 * u; yy < y + h; yy += 8 * u) { c.beginPath(); c.arc(mx(yy) + dx * 1.35, yy, 2.6 * u, 0, 6.28); c.fill(); } }
  // le noyau : double enveloppe, pores, chromatine, nucléole
  const nx = x + w * .14, nr = h * .34;
  c.fillStyle = '#efe6d3'; c.beginPath(); c.arc(nx, cy, nr + 4 * u, 0, 6.28); c.fill(); c.fillStyle = ink;
  c.lineWidth = 3 * u; c.beginPath(); c.arc(nx, cy, nr, 0, 6.28); c.stroke(); c.lineWidth = 1.4 * u; c.beginPath(); c.arc(nx, cy, nr - 6 * u, 0, 6.28); c.stroke();
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; c.fillStyle = '#efe6d3'; c.fillRect(nx + Math.cos(a) * (nr - 3 * u) - 3 * u, cy + Math.sin(a) * (nr - 3 * u) - 3 * u, 6 * u, 6 * u); c.fillStyle = ink; }
  c.lineWidth = 1.3 * u;
  for (let f = 0; f < 14; f++) { let px = nx + (rnd() - .5) * nr * 1.2, py = cy + (rnd() - .5) * nr * 1.2, a = rnd() * 6.28; c.beginPath(); c.moveTo(px, py);
    for (let k = 0; k < 14; k++) { a += (rnd() - .5) * 1.8; px += Math.cos(a) * 7 * u; py += Math.sin(a) * 7 * u; if (Math.hypot(px - nx, py - cy) > nr * .8) { a += Math.PI; } c.lineTo(px, py); } c.stroke(); }
  c.beginPath(); c.arc(nx - nr * .15, cy + nr * .12, nr * .2, 0, 6.28); c.fill();
  // le réticulum : sacs plissés et ribosomes
  for (let k = 0; k < 4; k++) { const rr = nr + 16 * u + k * 15 * u; c.lineWidth = 2.2 * u; c.beginPath();
    for (let a = -.95; a <= .95; a += .01) { const q = rr + 3 * u * Math.sin(a * 26 + k); const px = nx + Math.cos(a) * q, py = cy + Math.sin(a) * q; a > -.95 ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
    for (let a = -.92; a <= .92; a += .05) { c.beginPath(); c.arc(nx + Math.cos(a) * (rr + 6 * u), cy + Math.sin(a) * (rr + 6 * u), 2.2 * u, 0, 6.28); c.fill(); } }
  // le ribosome sur son ARN (trait double), la chaîne qui entre dans le sac
  const rx = nx + nr + 84 * u, ry = cy - nr * .5;
  c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(nx + nr * .7, cy - nr * .25); c.quadraticCurveTo(rx - 10 * u, ry + 30 * u, rx + 30 * u, ry - 6 * u); c.stroke();
  c.beginPath(); c.ellipse(rx, ry - 4 * u, 13 * u, 9 * u, -.4, 0, 6.28); c.fill(); c.beginPath(); c.ellipse(rx + 4 * u, ry + 8 * u, 9 * u, 6 * u, -.4, 0, 6.28); c.fill();
  // le Golgi : pile de croissants et ses vésicules
  const gx = x + w * .53;
  for (let k = 0; k < 5; k++) { c.lineWidth = 5 * u; c.beginPath(); c.arc(gx + k * 15 * u + 90 * u, cy, 90 * u, Math.PI * .8, Math.PI * 1.2); c.stroke();
    for (const sg of [-1, 1]) { c.beginPath(); c.arc(gx + k * 15 * u + 90 * u + Math.cos(Math.PI * (1 + sg * .2)) * 90 * u, cy + Math.sin(Math.PI * (1 + sg * .2)) * 90 * u, 4.5 * u, 0, 6.28); c.fill(); } }
  // les étapes, numérotées, et les flèches du trajet
  const arrow = (x0, y0, x1, y1) => { c.lineWidth = 1.8 * u; c.setLineDash([7 * u, 6 * u]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]);
    const a = Math.atan2(y1 - y0, x1 - x0); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - 13 * u * Math.cos(a - .4), y1 - 13 * u * Math.sin(a - .4)); c.lineTo(x1 - 13 * u * Math.cos(a + .4), y1 - 13 * u * Math.sin(a + .4)); c.closePath(); c.fill(); };
  const ves = (vx, vy) => { c.fillStyle = '#efe6d3'; c.beginPath(); c.arc(vx, vy, 12 * u, 0, 6.28); c.fill(); c.fillStyle = ink; c.lineWidth = 1.6 * u; c.stroke(); for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(vx + 5 * u * Math.cos(k * 1.6), vy + 5 * u * Math.sin(k * 1.6), 2.2 * u, 0, 6.28); c.fill(); } };
  arrow(rx + 14 * u, ry + 18 * u, gx + 4 * u, cy - 26 * u); ves(lerp(rx, gx, .55), lerp(ry, cy - 20 * u, .55));
  arrow(gx + 70 * u, cy + 10 * u, mx(cy) - 30 * u, cy + 34 * u); ves(lerp(gx + 70 * u, mx(cy) - 30 * u, .6), lerp(cy + 10 * u, cy + 34 * u, .6));
  arrow(mx(cy) + 6 * u, cy + 40 * u, x + w * .985, cy + 52 * u);
  c.font = `italic ${Math.round(17 * u)}px Georgia, serif`; c.textAlign = 'center';
  const tag = (t, tx, ty) => { const tw = c.measureText(t).width + 12 * u; c.fillStyle = '#efe6d3'; c.fillRect(tx - tw / 2, ty - 15 * u, tw, 21 * u); c.fillStyle = ink; c.fillText(t, tx, ty); };
  tag('noyau', nx, y + h * .97); tag('ribosome', rx + 10 * u, ry - 22 * u); tag('réticulum', nx + nr + 40 * u, y + h * .95); tag('Golgi', gx + 30 * u, cy + 80 * u); tag('membrane', mx(y + h * .1) - 40 * u, y + h * .08);
  c.lineWidth = 2 * u; c.strokeRect(x, y, w, h);
  c.restore();
}
function emblemCell(c, cx, cy, r, col) {           // médaillon : une cellule en coupe
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .93, 0, Math.PI * 2); c.stroke();
  c.lineWidth = r * .04; c.beginPath(); c.ellipse(cx, cy - r * .04, r * .7, r * .52, 0, 0, Math.PI * 2); c.stroke();
  c.lineWidth = r * .014; c.beginPath(); c.ellipse(cx, cy - r * .04, r * .66, r * .48, 0, 0, Math.PI * 2); c.stroke();
  c.lineWidth = r * .03; c.beginPath(); c.arc(cx - r * .2, cy - r * .1, r * .22, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(cx - r * .24, cy - r * .08, r * .07, 0, Math.PI * 2); c.fill();
  for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(cx - r * .2, cy - r * .1, r * (.29 + k * .055), -.9, .9); c.stroke(); }
  c.lineWidth = r * .025; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(cx + r * .4 + k * r * .04, cy - r * .05, r * .14, Math.PI * .7, Math.PI * 1.3); c.stroke(); }
  c.beginPath(); c.ellipse(cx + r * .2, cy + r * .3, r * .13, r * .06, .3, 0, Math.PI * 2); c.stroke();
  c.font = `italic ${Math.round(r * .16)}px Georgia, serif`; c.textAlign = 'center'; c.fillText('18 µm', cx, cy + r * .72);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre, cloth: meta.livre.toile, gold: meta.livre.or, ground: '#b8cbd2',
  // la page lue juste avant que la double page ne se dresse : ce qu'on va voir (140 signes au plus)
  intro: 'Dans une cellule de votre corps, agrandie dix mille fois, un message sort du noyau : une protéine va être fabriquée, emballée puis livrée.',
  emblem: emblemCell, frontispiece: engraveMicroscope,
  fin: {
    title: 'Comment ça marche ?',
    text: `Le noyau garde l’ADN. Pour fabriquer une protéine, il en recopie un gène en ARN messager, qui sort par un pore. Un ribosome lit ce message trois lettres à la fois et enchaîne les acides aminés ; la protéine traverse le réticulum, puis l’appareil de Golgi l’emballe dans une vésicule livrée à la membrane.

La maquette est agrandie dix mille fois, ribosomes et protéines bien plus encore. Une vraie cellule compte des millions de ribosomes, et rien n’y a de couleur.

George Palade a suivi ce trajet au microscope électronique dans les années 1960 : prix Nobel 1974.`,
    caption: 'Le chemin d’une protéine à exporter, du noyau à la membrane.',
    illustration: engravePath,
  },
});

// ================================================================ géométrie de la cellule
const CE = { cx: 0, cz: -.1, rx: 4.4, rz: 3.0 };               // la membrane (ligne médiane de la bicouche)
const NU = { cx: -1.6, cz: -1.0, rx: 1.4, rz: 1.05 };          // l'enveloppe du noyau
const onE = (E, th, d = 0) => {                                 // point de l'ellipse E à l'angle th, décalé de d le long de la normale
  const c = Math.cos(th), s = Math.sin(th), nx = c / E.rx, nz = s / E.rz, l = Math.hypot(nx, nz);
  return [E.cx + E.rx * c + nx / l * d, E.cz + E.rz * s + nz / l * d];
};
const normE = (E, th) => { const nx = Math.cos(th) / E.rx, nz = Math.sin(th) / E.rz, l = Math.hypot(nx, nz); return [nx / l, nz / l]; };
const insideCell = (x, z, k = 1) => ((x - CE.cx) / CE.rx) ** 2 + ((z - CE.cz) / CE.rz) ** 2 < k * k;

// ================================================================ le cytoplasme, collé sur la page
groundPiece({
  pts: ellipsePts(CE.cx, CE.cz, CE.rx + .09, CE.rz + .09, 160, a => .006 * Math.sin(a * 7)), color: C.cyto,
  second: { pts: ellipsePts(CE.cx + .05, CE.cz, CE.rx - .2, CE.rz - .2, 200, a => .02 * Math.sin(a * 5 + 1) + .012 * Math.sin(a * 11)), color: C.cyto2 }, t0: 6.0,
});

// emprises des organites (réservées avant le collage de teintes, qui les contourne)
reserve(NU.cx, NU.cz, 1.25); reserve(NU.cx + .35, NU.cz - .15, 1.2);
for (let th = -.75; th <= 1.95; th += .25) { const [x, z] = onE(NU, th, .46); reserve(x, z, .38); }
const GC = [1.25, .55], GA = [.72, .69], GP = [-GA[1], GA[0]];  // Golgi : centre, axe entrée → sortie, perpendiculaire
reserve(GC[0], GC[1], .62);
const MITOS = [[-3.4, .55, 1.2], [-.6, 1.65, -.3], [3.3, -.5, 1.2], [2.4, -1.7, .3], [-3.65, -.95, 1.5], [1.15, -2.25, -.1], [.15, 2.35, .15], [-2.4, -2.3, .25]];
MITOS.forEach(([x, z]) => reserve(x, z, .4));
const LYSO = [[-1.5, 2.3, .15], [3.5, .8, .16]], PEROX = [-1.1, -2.6, .12], SER = [-2.55, 1.45];
LYSO.forEach(([x, z, r]) => reserve(x, z, r + .07)); reserve(PEROX[0], PEROX[1], .2); reserve(SER[0], SER[1], .42);
const CS = [.7, 1.15]; reserve(CS[0], CS[1], .2);              // le centrosome

patches(44, [-4.2, 4.2, -3.0, 2.8], ['#e2ae9c', '#d79b8a', '#e9bfae', '#d4a08f', '#efc8b6', '#dfa995'], 6.4, { accept: (x, z) => insideCell(x, z, .88), size: [.12, .34] });

// ================================================================ la membrane : bicouche de lipides, en segments qui se dressent
const NSEG = 60, TH_E = Math.round(.87 / (Math.PI * 2) * NSEG) * Math.PI * 2 / NSEG;   // TH_E : la porte de sortie
const memH = th => .2 - .11 * Math.sin(th);                    // basse devant (on voit dedans), haute au fond
const iE = Math.round(TH_E / (Math.PI * 2) * NSEG);
let gateL = null, gateR = null;
uvScale(5);
function memSlab(parent, x0, x1, h, { heads = true } = {}) {    // tranche de bicouche, de x0 à x1 (repère local : x le long, z vers le dehors)
  const L = x1 - x0, off = .022;
  for (const [z, col] of [[off, C.mem], [-off, C.memIn]]) { const cpc = cardPiece(rect(x0, 0, x1, h), col, .01); cpc.position.z = z; parent.add(cpc); }
  const core = cardPiece(rect(x0, -off + .005, x1, off - .005), C.memCore, .006); core.rotation.x = -Math.PI / 2; core.position.y = h - .003; parent.add(core);
  if (heads) {
    const n = Math.max(2, Math.round(L / .021));
    for (let k = 0; k < n; k++) { const x = x0 + (k + .5) * L / n; for (const z of [off + .002, -off - .002]) bead(parent, x, h + .002, z, .0095, C.memHead, 1); }
  }
}
for (let i = 0; i < NSEG; i++) {
  const a0 = i / NSEG * Math.PI * 2, a1 = (i + 1) / NSEG * Math.PI * 2, am = (a0 + a1) / 2;
  const [x0, z0] = onE(CE, a0), [x1, z1] = onE(CE, a1), L = Math.hypot(x1 - x0, z1 - z0) + .004, h = memH(am);
  const seg = new THREE.Group();
  const t0 = 6.8 + mod(am - 1.3, Math.PI * 2) / (Math.PI * 2) * 1.7;   // la membrane se lève en faisant le tour de la page
  if (i === iE) {                                     // la porte : deux battants qui s'ouvrent vers le dehors
    // charnières sur la face externe (z = .034) : en s'ouvrant vers le dehors, le coin intérieur du battant s'écarte du segment voisin
    gateL = new THREE.Group(); gateR = new THREE.Group();
    // charnières à 7 mm du joint : le segment voisin (rallongé de 2 mm et tourné de 6°) entre de 4 mm dans celui-ci
    gateL.position.set(-L / 2 + .007, 0, .034); gateR.position.set(L / 2 - .007, 0, .034);
    const gl = new THREE.Group(), gr = new THREE.Group(); gl.position.z = gr.position.z = -.034; gateL.add(gl); gateR.add(gr);
    memSlab(gl, 0, L / 2 - .009, h); memSlab(gr, -L / 2 + .009, 0, h);
    bake(gateL); bake(gateR); seg.add(gateL, gateR);
  } else {
    memSlab(seg, -L / 2, L / 2, h);
    if (i % 4 === 1) {                                 // protéine canal : un tonneau qui traverse la bicouche, percé au centre
      const prof = [[.018, 0], [.034, 0], [.036, h * .5], [.034, h + .03], [.018, h + .03]].map(([r, y]) => new THREE.Vector2(r, y));
      const ch = new THREE.Mesh(new THREE.LatheGeometry(prof, 14), paperMat(i % 8 === 1 ? C.chan : '#5a7fa0')); ch.position.set(0, 0, 0); seg.add(ch);
    }
    if (i % 3 === 0) {                                 // glycoprotéine : brin de sucres en perles sur la face externe
      const sx = R(-L * .3, L * .3), base = [sx, h * .7, .03];
      const tip = [sx + R(-.02, .02), h + .05, .09];
      rod(seg, base, tip, .0035, '#7aa7b8');
      for (let k = 0; k < 4; k++) bead(seg, lerp(base[0], tip[0], .45 + k * .18) + (k % 2 ? .012 : -.012), lerp(base[1], tip[1], .45 + k * .18), lerp(base[2], tip[2], .45 + k * .18), .009, k % 2 ? C.sugar : '#b9dfc4', 0);
    }
    bake(seg);
  }
  const holder = standUp(world, seg, t0, .6, 1);
  holder.position.set((x0 + x1) / 2, .0165, (z0 + z1) / 2);
  const [nx, nz] = normE(CE, am); holder.rotation.y = Math.atan2(nx, nz);
  if (i === iE) { var GATE = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, n: [nx, nz], h, holder }; }
}
uvScale(1);
// les ions qui passent par un canal (micro-événement) : perles bleues qui traversent le tonneau de dehors en dedans
{
  const i = 13, am = (i + .5) / NSEG * Math.PI * 2, [x, z] = onE(CE, am), [nx, nz] = normE(CE, am);
  const ions = [];
  for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(beadGeo(.012, 1), paperMat(C.ion)); world.add(m); ions.push(m); }
  onUpdate(t => {
    const on = life(t, 12.6, 12.9) > 0 && t < TL.press[0];
    ions.forEach((m, k) => {
      const u = mod(cyc(t, 22) + k / 4, 1);          // de +0,45 (dehors) à -0,35 (dedans), en passant par le canal
      // le tonneau dépasse la bicouche de 3 cm : l'ion passe par-dessus son rebord (h + .045), plonge dans sa bouche
      // (rayon .018, l'ion .012) au milieu, puis ressort côté cytoplasme ; jamais au travers de la paroi
      const hm = memH(am), top = hm + .045, mouth = hm + .0085;
      const d = u < .35 ? lerp(.45, .17, u / .35) : u < .45 ? lerp(.17, 0, (u - .35) / .1) : u < .55 ? 0 : u < .65 ? lerp(0, -.07, (u - .55) / .1) : lerp(-.07, -.35, (u - .65) / .35);
      const hy = u < .35 ? lerp(.14, top, u / .35) : u < .45 || (u >= .55 && u < .65) ? top : u < .55 ? lerp(top, mouth, Math.sin((u - .45) / .1 * Math.PI)) : lerp(top, .05, (u - .65) / .35);
      m.visible = on; m.position.set(x + nx * d, G + Math.max(.02, hy), z + nz * d);
    });
  });
}

// ================================================================ le ciel : le liquide entre les cellules, et les cellules voisines
skyTheatre({ t0: 7.0, skyGlow: .3, sky: ['#1b2f4a', '#24405e', '#335a78', '#4f7a92', '#7d9fae'], ranges: [], sun: null, clouds: 0, washes: false, stars: 160 });
{
  const Zg = -4.6, rows = [{ z: Zg + .25, cols: ['#a76f86', '#b98093', '#9b6782'], ys: [1.3, 1.9] }, { z: Zg + .62, cols: ['#c48c8c', '#cf9a92', '#b97f84'], ys: [.9, 1.35] }];
  rows.forEach((row, k) => {
    let x = -5.9, j = 0;
    while (x < 5.9) {
      const w = R(.9, 1.5), cx = x + w / 2, hgt = R(...row.ys), col = pick(row.cols);
      const pts = []; for (let a = 0; a <= Math.PI; a += Math.PI / 24) pts.push([cx + Math.cos(a) * w * .55 * (1 + .06 * Math.sin(a * 5 + cx)), .001 + Math.sin(a) * hgt]);
      const g = new THREE.Group();
      uvScale(2);
      const card = cardPiece(shapeOf(pts), col, .012); g.add(card);
      const nucC = cardPiece(circle(Math.min(w, hgt) * .2, cx + R(-.1, .1), hgt * R(.42, .55)), shade(col, .72), .006); nucC.position.z = .01; g.add(nucC);
      for (let j = 0; j < 5; j++) { const o = cardPiece(circle(R(.03, .07), cx + R(-w * .35, w * .35), hgt * R(.15, .75)), shade(col, R(.82, 1.12)), .004); o.position.z = .009 + j * .0012; g.add(o); }
      uvScale(1);
      bake(g);
      const hold = standUp(world, g, 7.2 + k * .3 + (cx + 6) / 12 * .6, .8, -1); hold.position.z = row.z + (j++ % 2) * .035;
      x += w * R(.85, 1.0);
    }
  });
}

// ================================================================ le noyau
// planchers (nucléoplasme) : deux couches de carton violet clair, couches du sol
{
  [[0, .02, C.nucFloor[0]], [1, .02, C.nucFloor[1]]].forEach(([k, th, col]) => {
    const pts = ellipsePts(NU.cx + k * .03, NU.cz - k * .02, NU.rx - .04 - k * .12, NU.rz - .04 - k * .12, 120, a => .02 * Math.sin(a * 4 + k));
    const m = floorPiece(pts, col, th - .001); m.position.y = G + k * th; world.add(m);
    hillLayers.push({ pts, top: G + (k + 1) * th - .001 });
    dropIn(m, 7.6 + k * .18, .55, .6, .05);
  });
}
const NUC_TOP = G + .04;
// l'enveloppe : double membrane violette, 28 segments qui se dressent, dont 6 pores (huit baguettes en couronne)
const NNS = 28, PORES = [0, 5, 9, 14, 19, 24];                 // le pore 0 (θ ≈ 0,16) : celui de l'ARN messager, dans le passage du réticulum
const nucH = th => .17 - .05 * Math.sin(th);
const poreOf = {};
uvScale(5);
for (let i = 0; i < NNS; i++) {
  const a0 = i / NNS * Math.PI * 2 + .05, a1 = (i + 1) / NNS * Math.PI * 2 + .05, am = (a0 + a1) / 2;
  const [x0, z0] = onE(NU, a0), [x1, z1] = onE(NU, a1), L = Math.hypot(x1 - x0, z1 - z0) + .003, h = nucH(am);
  const seg = new THREE.Group();
  const slab = (xa, xb) => { for (const [z, col] of [[.02, C.nuc], [-.02, shade(C.nuc, 1.15)]]) { const cp = cardPiece(rect(xa, 0, xb, h), col, .009); cp.position.z = z; seg.add(cp); }
    const top = cardPiece(rect(xa, -.016, xb, .016), C.nucCut, .005); top.rotation.x = -Math.PI / 2; top.position.y = h - .0025; seg.add(top); };
  if (PORES.includes(i)) {
    const gap = .05; slab(-L / 2, -gap); slab(gap, L / 2);
    // complexe du pore : deux anneaux et huit baguettes (symétrie d'ordre 8), panier côté noyau
    for (const y of [.02, h - .02]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.05, .007, 6, 20), paperMat('#c9b45a')); ring.rotation.y = 0; ring.position.set(0, y + .02, 0); seg.add(ring); }
    // baguettes et panier à partir de 6 cm : l'ARN (qui descend du plancher du noyau, juste au bord du pore) et la sous-unité passent dessous
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; rod(seg, [Math.cos(a) * .05, .06, Math.sin(a) * .012], [Math.cos(a) * .05, h, Math.sin(a) * .012], .0035, '#b39f4a'); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; rod(seg, [Math.cos(a) * .05, .07, Math.sin(a) * .012], [Math.cos(a) * .02, .08, -.09], .0025, '#b39f4a'); }
    poreOf[i] = { th: am, x: (x0 + x1) / 2, z: (z0 + z1) / 2 };
  } else slab(-L / 2, L / 2);
  bake(seg);
  const hold = standUp(world, seg, 8.0 + i / NNS * .9, .55, 1);
  hold.position.set((x0 + x1) / 2, G, (z0 + z1) / 2);
  const [nx, nz] = normE(NU, am); hold.rotation.y = Math.atan2(nx, nz);
}
uvScale(1);
// chromatine : l'ADN enroulé sur ses bobines (nucléosomes), en fils violets emmêlés couchés dans le noyau
const NUC_OBST = [];   // chromatine et nucléole : ce sur quoi la sous-unité de ribosome passe (plus bas)
{
  const chrom = group();
  for (let f = 0; f < 9; f++) {
    const pts = []; let [x, z] = [NU.cx + R(-.8, .6), NU.cz + R(-.55, .55)], a = R(0, 6);
    for (let k = 0; k < 26; k++) {
      a += R(-.9, .9); x += Math.cos(a) * .06; z += Math.sin(a) * .06;
      if (((x - NU.cx) / (NU.rx - .3)) ** 2 + ((z - NU.cz) / (NU.rz - .3)) ** 2 > 1) { a += Math.PI; x += Math.cos(a) * .1; z += Math.sin(a) * .1; }
      pts.push(V3(x, NUC_TOP + .008 + .006 * Math.sin(k * 1.3 + f), z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, .0055, 6), paperMat(f % 2 ? C.chrom : shade(C.chrom, 1.2))); chrom.add(tube);
    for (let k = 0; k < 30; k++) { const p = curve.getPointAt(k / 30); bead(chrom, p.x, p.y, p.z, .011, f % 3 ? '#5a3f82' : '#7656a3', 0); }
  }
  bake(chrom); chrom.userData.encastre = true; dropIn(chrom, 8.7, .6, .5, .04); NUC_OBST.push(chrom);
  // le nucléole : boulette sombre froissée, sur son coussin
  const nl = group(); nl.position.set(NU.cx - .3, NUC_TOP, NU.cz + .12);
  const cush = floorPiece(blob(0, 0, .3, .24, 50, 1.2), '#8a72ae', .01); nl.add(cush);
  const ball = new THREE.Mesh(crumpleGeo(2), paperMat(C.nucleolus)); ball.scale.set(.2, .11, .17); ball.position.y = .07; nl.add(ball);
  for (let k = 0; k < 14; k++) { const a = R(0, 6.28), q = R(.12, .24); bead(nl, Math.cos(a) * q, .02, Math.sin(a) * q * .8, R(.012, .02), pick(['#4b3570', '#5c4482', '#2f2148']), 1); }
  bake(nl); dropIn(nl, 9.0, .5, .5, .03); NUC_OBST.push(nl);
}

// ================================================================ le réticulum endoplasmique rugueux : sacs plissés couverts de ribosomes
// quatre sacs concentriques autour de l'enveloppe ; un passage est laissé libre en θ ∈ [0 ; 0,35] pour l'ARN messager.
const ER_D = [.24, .40, .56, .72], ER_HW = .056, ER_WALL = .013, ER_H = .085;
const sacMid = (d, th0, th1, ph) => { const pts = []; const n = Math.ceil((th1 - th0) / .02); for (let k = 0; k <= n; k++) { const th = lerp(th0, th1, k / n); pts.push(onE(NU, th, d + .022 * Math.sin(th * 11 + ph))); } return pts; };
const SACS = [], ER_BORNES = k => [[-.78 + k * .04, -.03 - k * .01], [.36 + k * .01, 1.95 - k * .1]];
const ER_MIDS = ER_D.flatMap((d, k) => ER_BORNES(k).map(([a, b]) => ({ k, a, pts: sacMid(d, a, b, k * 1.7) }))), RIBO = [];
const riboLibre = (x, z, r, k, a) => !ER_MIDS.some(q => (q.k !== k || q.a !== a) && q.pts.some(([u, v]) => Math.hypot(x - u, z - v) < ER_HW + r - .004)) && !RIBO.some(q => Math.hypot(x - q[0], z - q[1]) < r + q[2] - .004);
ER_D.forEach((d, k) => {
  for (const [a, b] of ER_BORNES(k)) {
    const ph = k * 1.7, mid = sacMid(d, a, b, ph);
    const g = group(); g.position.y = G;
    const outer = tubeOutline(mid, ER_HW, 10), inner = tubeOutline(mid, ER_HW - ER_WALL, 10);
    uvScale(4);
    g.add(wallPiece(outer, inner, ER_H, C.er, C.erCut));
    const lum = floorPiece(inner, C.erLumen, .003); lum.position.y = .0004; g.add(lum);
    uvScale(1);
    // ribosomes collés sur les deux faces du sac (grande et petite sous-unités)
    const curve = new THREE.CatmullRomCurve3(mid.map(([x, z]) => V3(x, 0, z))), Lc = curve.getLength(), n = Math.floor(Lc / .04);
    for (let j = 1; j < n; j++) {
      const u = j / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u);
      for (const sd of [1, -1]) {
        if (R() < .25) continue;
        const off = ER_HW + .014, x = p.x - tg.z * sd * off, z = p.z + tg.x * sd * off, y = R(.022, .068), x2 = x - tg.z * sd * .012, z2 = z + tg.x * sd * .012;
        if (!riboLibre(x, z, .0145, k, a) || !riboLibre(x2, z2, .0105, k, a)) continue;     // pas de ribosome dans le sac voisin ni dans un autre ribosome
        RIBO.push([x, z, .0145], [x2, z2, .0105]);
        bead(g, x, y, z, .0145, C.ribo, 1); bead(g, x - tg.z * sd * .012, y + .012, z + tg.x * sd * .012, .0105, C.riboL, 1);
      }
    }
    bake(g); dropIn(g, 9.2 + k * .25 + (a > 0 ? .12 : 0), .6, .7, .05);
    SACS.push({ d, a, b, mid, ph, g });
  }
});
// réticulum lisse : réseau de tubes sans ribosomes, dans le prolongement du rugueux (côté gauche)
{
  const g = group(), pts = [];
  for (let k = 0; k < 13; k++) { const a = k / 13 * 6.28 * 2.1; pts.push([SER[0] + Math.cos(a) * R(.1, .34), SER[1] + Math.sin(a) * R(.1, .3)]); }
  for (let k = 0; k < 16; k++) {
    const a = pts[k % 13], b = pts[(k + 1 + (k % 4)) % 13];
    const mid = [a, [(a[0] + b[0]) / 2 + R(-.06, .06), (a[1] + b[1]) / 2 + R(-.06, .06)], b];
    const curve = new THREE.CatmullRomCurve3(mid.map(([x, z]) => V3(x, G + .028, z)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, .022, 8), paperMat('#7fa8d2')));
  }
  pts.forEach(([x, z]) => { const m = new THREE.Mesh(beadGeo(.03, 1), paperMat('#8db3d9')); m.position.set(x, G + .028, z); m.scale.y = .85; g.add(m); });
  bake(g); dropIn(g, 10.0, .55, .6, .04);
}

// ================================================================ l'appareil de Golgi : cinq citernes en croissant, de l'entrée (cis) à la sortie (trans)
const GOLGI = [];
for (let k = 0; k < 5; k++) {
  const o = -.21 + k * .105, half = lerp(.46, .32, k / 4), pts = [];
  for (let j = 0; j <= 24; j++) { const s = lerp(-half, half, j / 24), bend = .5 * s * s; pts.push([GC[0] + GA[0] * (o + bend) + GP[0] * s, GC[1] + GA[1] * (o + bend) + GP[1] * s]); }
  const hw = u => .03 + .016 * Math.pow(Math.abs(2 * u - 1), 6);   // bords renflés
  const g = group(); g.position.y = G;
  uvScale(4);
  g.add(wallPiece(tubeOutline(pts, hw, 10), tubeOutline(pts, u => hw(u) - .012, 10), .09 + (k % 2) * .007, k === 4 ? shade(C.golgi, .9) : C.golgi, C.golgiCut));
  const lum = floorPiece(tubeOutline(pts, u => hw(u) - .012, 10), C.golgiLumen, .003); lum.position.y = .0004; g.add(lum);
  uvScale(1);
  bake(g); dropIn(g, 10.2 + k * .14, .55, .6, .04);
  GOLGI.push({ o, mid: pts, center: [GC[0] + GA[0] * o, GC[1] + GA[1] * o] });
}
// petites vésicules qui bourgeonnent aux bords des citernes (décor)
const vesMat = paperMat('#e9f0f2', { transparent: true, opacity: .36, depthWrite: false, roughness: .55 });
const vesRim = r => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, .0035, 6, 40), paperMat('#cfdde2')); m.rotation.x = Math.PI / 2; return m; };
{
  const g = group();
  for (let k = 0; k < 12; k++) {
    const c = GOLGI[k % 5], end = k % 2 ? c.mid[0] : c.mid[24], dir = k % 2 ? -1 : 1;
    const r = R(.025, .036), m = new THREE.Mesh(beadGeo(r, 2), paperMat('#9fcfae')); let vx = end[0] + GP[0] * dir * R(.06, .14) + R(-.03, .03); R(0, .04); let vz = end[1] + GP[1] * dir * R(.06, .14) + R(-.03, .03);
    // posées au sol du cytoplasme, à l'écart des citernes et les unes des autres (elles flottaient 2 cm au-dessus)
    for (let n = 0; n < 60 && (GOLGI.some(q => q.mid.some(([a, b]) => Math.hypot(vx - a, vz - b) < .05 + r)) || g.children.some(q => Math.hypot(vx - q.position.x, vz - q.position.z) < r + .037)); n++) { vx += GP[0] * dir * .008; vz += GP[1] * dir * .008; }
    m.position.set(vx, G + r * .97, vz); g.add(m);
  }
  bake(g); dropIn(g, 11.0, .45, .5, .03);
}

// ================================================================ les mitochondries : double membrane et crêtes, en coupe
const MITO_G = [];
MITOS.forEach(([x, z, rot], i) => {
  const L = .32, hw = .14, g = group(); g.position.set(x, groundUnder(x, z, .8) + .0003, z); g.rotation.y = rot;
  const inner = new THREE.Group(); g.add(inner);
  const mid = []; for (let k = 0; k <= 12; k++) mid.push([lerp(-L, L, k / 12), .012 * Math.sin(k * .9 + i)]);
  uvScale(4);
  const fl = floorPiece(tubeOutline(mid, hw, 12), C.mitoIms, .004); g.add(fl);
  const mat = floorPiece(tubeOutline(mid, hw - .042, 12), C.mitoMat, .003); mat.position.y = .004; inner.add(mat);
  g.add(wallPiece(tubeOutline(mid, hw, 12), tubeOutline(mid, hw - .013, 12), .1, C.mito, C.mitoCut));
  inner.add(wallPiece(tubeOutline(mid, hw - .03, 12), tubeOutline(mid, hw - .041, 12), .082, C.mitoIn, '#f6c3a0'));
  // les crêtes : replis de la membrane interne, alternés d'un bord à l'autre
  for (let k = 0; k < 7; k++) {
    const cx = lerp(-L * .82, L * .82, k / 6), sd = k % 2 ? 1 : -1, len = (hw - .04) * 1.25;
    const cr = cardPiece(shapeOf([[0, 0], [len, 0], [len + .012, .035], [len, .072], [0, .072]]), C.mitoCr, .009);
    cr.rotation.y = sd * Math.PI / 2; cr.position.set(cx, .007, sd * (hw - .04)); inner.add(cr);
  }
  // ADN de la mitochondrie (petit anneau) et ses ribosomes
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.024, .0035, 5, 18), paperMat('#7a3d8a')); ring.rotation.x = -Math.PI / 2; ring.position.set(L * .12 * (i % 2 ? 1 : -1), .012, .02); inner.add(ring);
  for (let k = 0; k < 6; k++) bead(inner, R(-L * .7, L * .7), .012, R(-.04, .04), .007, C.ribo, 0);
  uvScale(1);
  bake(inner); bake(g, { skip: [inner] });
  dropIn(g, 10.8 + i * .13, .6, .7, .06);
  MITO_G.push({ g, inner, x, z, rot, i });
});
// respiration : les crêtes se gonflent et se creusent ; étincelles d'ATP (petites étoiles) qui sautent hors de la mitochondrie
{
  const star = shapeOf([...Array(8)].map((_, k) => { const a = k / 8 * Math.PI * 2, r = k % 2 ? .006 : .016; return [Math.cos(a) * r, Math.sin(a) * r]; }));
  MITO_G.forEach(m => {
    const ph = m.i * 1.3;
    onUpdate(t => { const ts = step12(t); m.inner.scale.set(1 + .03 * osc(ts, 1.4, ph), 1 + .1 * osc(ts, 1.4, ph), 1); });
    const sparks = [];
    for (let k = 0; k < 3; k++) { const s = cardPiece(star, '#fff2c8', .004, paperMat('#fff2c8', { emissive: new THREE.Color('#ffe49a'), emissiveIntensity: .5 })); world.add(s); sparks.push(s); }
    onUpdate(t => {
      const on = life(t, 12.4, 12.6) > 0;
      sparks.forEach((s, k) => {
        const u = mod(cyc(t, 9 + m.i % 3) + k / 3 + m.i * .17, 1), a = m.rot + k * 2.1 + m.i;
        const rr = .12 + .28 * u;
        s.visible = on && u < .9;
        s.position.set(m.x + Math.cos(a) * rr, groundAt(m.x, m.z) + .13 + .2 * Math.sin(u * Math.PI), m.z + Math.sin(a) * rr);
        s.rotation.set(0, a, cyc(step12(t), 6) * 6.28);
      });
    });
  });
}

// ================================================================ lysosomes, peroxysome
const LYSO_G = [];
LYSO.forEach(([x, z, r], i) => {
  const g = group(); g.position.set(x, groundUnder(x, z, r * 2.2) + .0003, z);
  const inner = new THREE.Group(); g.add(inner);
  uvScale(4);
  inner.add(wallPiece(ellipsePts(0, 0, r, r * .92, 48), ellipsePts(0, 0, r - .014, r * .92 - .014, 48), .085, C.lyso, '#d59ac0'));
  const fl = floorPiece(ellipsePts(0, 0, r - .013, r * .92 - .013, 40), '#5c2a4a', .004); inner.add(fl);
  for (let k = 0; k < 9; k++) { const m = new THREE.Mesh(crumpleGeo(k % 4), paperMat(pick(['#c27aa6', '#e0b0c8', '#9d5a86']))); m.scale.setScalar(R(.018, .03)); m.position.set(R(-r * .5, r * .5), .02, R(-r * .5, r * .5)); inner.add(m); }
  uvScale(1);
  bake(inner);
  dropIn(g, 11.2 + i * .2, .5, .6, .04);
  LYSO_G.push({ g, inner, x, z, r });
});
{
  const [x, z, r] = PEROX, g = group(); g.position.set(x, groundUnder(x, z, r * 2.2) + .0003, z);
  uvScale(4);
  g.add(wallPiece(ellipsePts(0, 0, r, r, 40), ellipsePts(0, 0, r - .012, r - .012, 40), .07, C.perox, '#cfdc8a'));
  const fl = floorPiece(ellipsePts(0, 0, r - .011, r - .011, 32), '#c9cf8f', .004); g.add(fl);
  const core = new THREE.Mesh(new THREE.BoxGeometry(.06, .03, .045), paperMat('#5f6a22')); core.position.y = .02; core.rotation.y = .5; g.add(core);   // cœur cristallin
  uvScale(1);
  bake(g); dropIn(g, 11.5, .5, .6, .04);
}
// un débris froissé qui roule jusqu'au lysosome et y disparaît ; le lysosome gonfle (micro-événement)
{
  const L = LYSO_G[1], deb = new THREE.Mesh(crumpleGeo(3), paperMat('#8d8580')); deb.scale.setScalar(.04); world.add(deb);
  const P0 = [L.x - .1, L.z - .62];
  onUpdate(t => {
    const p = prog(t, 17.5, 19.2), on = life(t, 12.5, 12.8) > 0 && p < 1;
    deb.visible = on;
    const e = easeInOut(p), x = lerp(P0[0], L.x, e), z = lerp(P0[1], L.z, e);
    const hop = Math.sin(Math.PI * clamp((e - .45) / .55)), sc = 1 - smooth(clamp((e - .68) / .17));   // par-dessus la paroi, puis digéré en tombant dedans
    deb.scale.setScalar(.04 * Math.max(.01, sc)); deb.rotation.set(e * 9, e * 3, 0);
    if (sc < .05) deb.visible = false;   // digéré au-dessus du lysosome : il ne s'enfonce pas, réduit à un point, dans son contenu
    deb.position.set(x, 0, z); deb.updateMatrixWorld(true);
    deb.position.y = groundAt(x, z) + .0005 - new THREE.Box3().setFromObject(deb).min.y + .16 * hop;   // posé sur le sol (il roulait 1 cm au-dessus)
    const sw = smooth(prog(t, 19.1, 19.4)) * (1 - smooth(prog(t, 20.4, 21.6)));
    L.inner.scale.set(1 + .12 * sw, 1 + .1 * sw, 1 + .12 * sw);
  });
}

// ================================================================ le centrosome et les microtubules
{
  const g = group(); g.position.set(CS[0], G, CS[1]);
  uvScale(4);
  const pcm = floorPiece(blob(0, 0, .17, .14, 40, 1.4), '#ead7a8', .006); g.add(pcm);
  // deux centrioles perpendiculaires : neuf triplets de tourillons chacun
  const centriole = (parent, upright) => {
    const c = new THREE.Group(); parent.add(c);
    for (let k = 0; k < 9; k++) for (let j = 0; j < 3; j++) {
      const a = k / 9 * Math.PI * 2 + j * .2, r = .034 - j * .006;
      rod(c, [Math.cos(a) * r, 0, Math.sin(a) * r], [Math.cos(a) * r, .12, Math.sin(a) * r], .0042, j ? shade(C.centri, .88) : C.centri);
    }
    if (upright) c.position.set(-.04, .006, 0); else { c.rotation.z = Math.PI / 2; c.position.set(.12, .044, .05); }
  };
  centriole(g, true); centriole(g, false);
  uvScale(1);
  bake(g); dropIn(g, 11.4, .5, .6, .03);
}
// microtubules : tubes ivoire qui partent du centrosome vers la membrane, et passent entre les organites
const TRACK = { a: [CS[0], CS[1]], b: onE(CE, TH_E, -.36) };
const MT = [], MT0 = .18;   // .18 : au bord du coussin du centrosome (.17)
{
  const cand = [];
  for (let k = 0; k < 40; k++) cand.push(k / 40 * Math.PI * 2);
  const clear = (a, b) => { for (let u = .08; u < 1; u += .015) { const x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u); if (ORG.some(o => o.r > .12 && Math.hypot(x - o.x, z - o.z) < o.r * .8 && !(o.x === CS[0] && o.z === CS[1]))) return false; } return true; };
  const ends = [TRACK.b];
  for (const a of cand) {
    let end = null; for (let s = .5; s < 6; s += .05) { const x = CS[0] + Math.cos(a) * s, z = CS[1] + Math.sin(a) * s; if (!insideCell(x, z, .93)) { end = [x, z]; break; } }
    if (end && clear(CS, end) && ends.every(e => Math.hypot(e[0] - end[0], e[1] - end[1]) > .85)) ends.push(end);
  }
  ends.forEach((end, k) => {
    if (k) R(0, .02);   // ancienne hauteur tirée au hasard : le tirage est gardé pour ne pas changer le reste du décor
    const L = Math.hypot(end[0] - CS[0], end[1] - CS[1]);
    let gy = G; for (let u = MT0 / L; u <= 1; u += .01) gy = Math.max(gy, groundUnder(lerp(CS[0], end[0], u), lerp(CS[1], end[1], u), .012));
    const g = group(), y = gy + .0128;   // posé sur le cytoplasme et son collage (il pendait de 1 à 3 cm au-dessus)
    // le tube part du bord du centrosome (MT0 = .18), pas de son centre : sinon tous les tubes se traversent à leur racine commune
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, L - MT0, 10, 1, false), paperMat(C.tub)); m.geometry.translate(0, MT0 + (L - MT0) / 2, 0); m.geometry.rotateZ(-Math.PI / 2);
    g.add(m);
    for (let j = Math.ceil(MT0 / .06); j < L / .06; j++) { const band = new THREE.Mesh(new THREE.CylinderGeometry(.0128, .0128, .006, 10), paperMat('#e4d9c0')); band.rotation.z = Math.PI / 2; band.position.x = j * .06; g.add(band); }   // dimères de tubuline en anneaux
    bake(g);
    g.position.set(CS[0], y, CS[1]); g.rotation.y = -Math.atan2(end[1] - CS[1], end[0] - CS[0]);
    const t0 = 11.8 + k * .07, ph = R(0, 6);
    // frémissement : le bout bouge de ±4 mm quelle que soit la longueur (±.006 rad faisait plonger le bout d'un tube de 4 unités de 2,4 cm dans le cytoplasme)
    onUpdate(t => { const p = easeOut(life(t, t0, t0 + .8)); g.visible = p > 0; g.scale.x = Math.max(.01, p); g.rotation.z = .004 / L * (1 + osc(step12(t), 3.2, ph)) / 2 * p; });   // il ne se soulève que vers le haut
    MT.push({ g, end, y, L });
  });
}
const segDist = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz, u = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / l2); return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz); };
const MT_SEG = MT.map(({ end, L }) => [[CS[0] + (end[0] - CS[0]) * MT0 / L, CS[1] + (end[1] - CS[1]) * MT0 / L], end]);
// une mitochondrie est une gélule de .92 × .28 : sa réserve ronde (.4) laisse dépasser ses bouts
const inMito = (x, z, r) => MITOS.some(([mx, mz, rot]) => { const dx = x - mx, dz = z - mz, lx = dx * Math.cos(rot) - dz * Math.sin(rot), lz = dx * Math.sin(rot) + dz * Math.cos(rot); return Math.hypot(Math.max(0, Math.abs(lx) - .32), lz) < .14 + r + .004; });
const nearMT = (x, z, r) => MT_SEG.some(([a, b]) => segDist(x, z, a, b) < .012 + r + .004);
TRACK.y = MT[0].y + .012;
const trackAt = s => { const L = Math.hypot(TRACK.b[0] - TRACK.a[0], TRACK.b[1] - TRACK.a[1]); return [lerp(TRACK.a[0], TRACK.b[0], s / L), lerp(TRACK.a[1], TRACK.b[1], s / L)]; };
const TRACK_L = Math.hypot(TRACK.b[0] - TRACK.a[0], TRACK.b[1] - TRACK.a[1]);

// filaments d'actine : un réseau fin sous la membrane (cortex)
const ACTIN = [];   // leurs segments posés (les rosettes de polysomes, tirées plus loin, ne s'y empalent pas)
{
  const g = group(); g.position.y = G;
  for (let k = 0; k < 150; k++) {
    const a = R(0, 6.28), d = -R(.24, .42), [x, z] = onE(CE, a, d), tg = a + Math.PI / 2 + R(-.7, .7), l = R(.1, .22);
    if (ORG.some(o => Math.hypot(x - o.x, z - o.z) < o.r)) continue;
    const y0 = .006 + R(0, .006), y1 = .006 + R(0, .006), e0 = [x - Math.cos(tg) * l / 2, z - Math.sin(tg) * l / 2], e1 = [x + Math.cos(tg) * l / 2, z + Math.sin(tg) * l / 2];
    // tirage fait : on ne pose pas le filament s'il passe sous un microtubule ou si un bout entre dans un organite
    if ([0, .25, .5, .75, 1].some(u => nearMT(lerp(e0[0], e1[0], u), lerp(e0[1], e1[1], u), .0032)) || [e0, e1].some(([ex, ez]) => ORG.some(o => Math.hypot(ex - o.x, ez - o.z) < o.r + .004) || inMito(ex, ez, .0032))) continue;
    rod(g, [e0[0], .0042 + (y0 - .006) * .4 + groundAt(...e0) - G, e0[1]], [e1[0], .0042 + (y1 - .006) * .4 + groundAt(...e1) - G, e1[1]], .0032, k % 3 ? C.actin : '#c06050', { segs: 5 }); ACTIN.push([e0, e1]);
  }
  bake(g); dropIn(g, 12.1, .5, .4, .02);
}

// ================================================================ la foule moléculaire du cytoplasme (Goodsell : tout est bondé)
// emprises à dégager APRÈS le tirage (le tirage ne change pas) : sous les microtubules et à la place du ribosome
let RNA_PTS = [];   // le trajet de l'ARN messager (sa coiffe, rayon 1,6 cm, frôlait la foule)
const RIB_XZ = (() => {   // la place du ribosome sur l'ARN, contre le dernier sac (même calcul que plus bas, sans tirage)
  const th = poreOf[PORES[0]].th, P = [[NU.cx + .55, NU.cz - .25], [NU.cx + .95, NU.cz - .05], onE(NU, th, -.12), onE(NU, th, 0), onE(NU, th, .12)];
  for (const [a, d] of [[.18, .3], [.17, .55], [.2, .82], [.32, .87], [.45, .86], [.55, .86], [.65, .86], [.78, .86], [.92, .87], [1.05, .9]]) P.push(onE(NU, a, d));
  const pts = new THREE.CatmullRomCurve3(P.map(([x, z]) => V3(x, 0, z)), false, 'centripetal').getSpacedPoints(220), q = onE(NU, .62, .86); RNA_PTS = pts;
  let best = pts[0]; for (const p of pts) if (Math.hypot(p.x - q[0], p.z - q[1]) < Math.hypot(best.x - q[0], best.z - q[1])) best = p;
  const [nx, nz] = normE(NU, .62); return [best.x + nx * .055, best.z + nz * .055];
})();
const DEB_SEG = [[LYSO_G[1].x - .1, LYSO_G[1].z - .62], [LYSO_G[1].x, LYSO_G[1].z]];   // le débris qui roule jusqu'au lysosome
const busy = (x, z, r) => MT_SEG.some(([a, b]) => segDist(x, z, a, b) < .012 + r + .012) || Math.hypot(x - RIB_XZ[0], z - RIB_XZ[1]) < .1 + r || inMito(x, z, r)
  || segDist(x, z, ...DEB_SEG) < .03 + r || RNA_PTS.some(p => Math.hypot(x - p.x, z - p.z) < .02 + r);
function clearBusy(g) {   // retire de g (avant bake) chaque pièce dont l'emprise touche une zone dégagée
  g.updateMatrixWorld(true);
  for (const c of [...g.children]) { const b = new THREE.Box3().setFromObject(c), ctr = b.getCenter(V3()), sz = b.getSize(V3()); if (busy(ctr.x, ctr.z, Math.max(sz.x, sz.z) / 2)) c.removeFromParent(); }
}
const crowd = (x, z) => insideCell(x, z, .9) && !ORG.some(o => Math.hypot(x - o.x, z - o.z) < o.r + .04) && Math.hypot(x - TRACK.b[0], z - TRACK.b[1]) > .3;
// grosses molécules en relief (boulettes de papier de soie de toutes les couleurs), vésicules et endosomes, filaments intermédiaires
{
  const g = group();
  scatter(18, [-4, 4, -2.8, 2.6], (x, z, i) => {
    const r = R(.05, .085); ORG.push({ x, z, r: r + .03 }); const col = pick([['#a9cbd6', '#d8ecf0'], ['#c7b6d8', '#ebe0f2'], ['#e3c7a0', '#f4e6cf']]), y = groundUnder(x, z, r * 2.4) + .0003;
    uvScale(5);
    const it = new THREE.Group(); g.add(it);
    const w = wallPiece(ellipsePts(0, 0, r, r, 30), ellipsePts(0, 0, r - .01, r - .01, 30), .045, col[0], col[1]); w.position.set(x, y, z); it.add(w);
    const f = floorPiece(ellipsePts(0, 0, r - .009, r - .009, 24), shade(col[1], .92), .003); f.position.set(x, y, z); it.add(f);
    for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(beadGeo(.011, 1), paperMat(shade(col[0], .7))); b.position.set(x + R(-r * .5, r * .5), y + .012, z + R(-r * .5, r * .5)); it.add(b); }
    uvScale(1);
  }, { minDist: .5, accept: crowd });
  clearBusy(g); bake(g); dropIn(g, 11.9, .5, .5, .04);
}
const CRUMPLES = [];
for (let q = 0; q < 4; q++) {
  const g = group();
  scatter(45, [-4.1, 4.1, -2.9, 2.7], (x, z) => {
    const m = new THREE.Mesh(crumpleGeo(Math.floor(R(0, 4))), paperMat(pick(['#b9695a', '#d48d63', '#8c6a9c', '#6f98b4', '#c9a55a', '#a1876b', '#d9b48c', '#7d9a6a'])));
    const r = R(.014, .03); m.scale.set(r, r * .8, r); m.position.set(x, groundUnder(x, z, r * 2) + r * .6, z); m.rotation.set(R(0, 6), R(0, 6), R(0, 6)); g.add(m); CRUMPLES.push([x, z, r * 1.2]);
  }, { minDist: .14, accept: crowd });
  clearBusy(g); bake(g); dropIn(g, 12.3 + q * .2, .4, .35, .02);
}
{
  const g = group();
  for (let k = 0; k < 9; k++) {
    let x = R(-3.5, 3.5), z = R(-2.4, 2.2), a = R(0, 6.28); const pts = [];
    for (let j = 0; j < 14; j++) { a += R(-.35, .35); x += Math.cos(a) * .1; z += Math.sin(a) * .1; if (!insideCell(x, z, .9)) break; pts.push(V3(x, groundAt(x, z) + .012 + .004 * Math.sin(j), z)); }
    if (pts.length < 5 || pts.some(p => ORG.some(o => Math.hypot(p.x - o.x, p.z - o.z) < o.r))) continue;
    if (pts.some(p => busy(p.x, p.z, .006))) continue;   // ne passe pas sous un microtubule
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .0055, 5), paperMat(k % 2 ? '#c4a165' : '#d6b97c')));
  }
  bake(g); dropIn(g, 12.0, .5, .4, .02);
}

const LITTER = [];
{ const n0 = world.children.length;
  litter(380, [-4.2, 4.2, -3.0, 2.8], 12.0, { colors: ['#c98b6b', '#b06a5a', '#d9a77f', '#8f6a8f', '#7f9fb0', '#e0c090', '#a77d63'], size: [.009, .022], accept: crowd, span: 1.4 });
  world.children.slice(n0).forEach(m => { if (nearMT(m.position.x, m.position.z, .04)) m.removeFromParent(); else LITTER.push(m); });   // le microtubule couché ne passe pas dessus
}
// ribosomes libres et polysomes (rosettes de ribosomes sur un brin d'ARN)
const POLY = [];
for (let q = 0; q < 4; q++) {
  const g = group();
  scatter(14, [-4, 4, -2.8, 2.6], (x, z, i) => {
    const y = groundUnder(x, z, .1) + .014;
    if (i % 3 === 0) {                                // polysome : sa rosette tourne doucement
      const ps = new THREE.Group(); ps.position.set(x, y, z); world.add(ps);
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; bead(ps, Math.cos(a) * .04, 0, Math.sin(a) * .04, .0145, C.ribo, 1); bead(ps, Math.cos(a) * .052, .01, Math.sin(a) * .052, .0105, C.riboL, 1); }
      const sp = []; for (let k = 0; k <= 30; k++) { const a = k / 30 * Math.PI * 2.3; sp.push(V3(Math.cos(a) * .045, -.008, Math.sin(a) * .045)); }
      ps.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 40, .004, 5), paperMat(C.rna)));
      bake(ps); const ph = R(0, 6), t0 = 12.2 + q * .25;
      onUpdate(t => { ps.visible = life(t, t0, t0 + .3) > 0; ps.rotation.y = ph + cyc(step12(t), 2) * 6.28; });
      POLY.push(ps);
      const inNuc = ((x - NU.cx) / (NU.rx + .12)) ** 2 + ((z - NU.cz) / (NU.rz + .12)) ** 2 < 1;   // la réserve ronde du noyau laisse dépasser l'enveloppe (ellipse)
      const clash = ACTIN.some(([a, b]) => segDist(x, z, a, b) < .07) || POLY.some(o => o !== ps && o.parent && Math.hypot(x - o.position.x, z - o.position.z) < .14);   // ni sur un filament, ni contre une autre rosette
      if (inNuc || clash || busy(x, z, .065) || CRUMPLES.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < .065 + cr)) ps.removeFromParent();   // ni contre l'enveloppe, ni sous un microtubule, ni dans une molécule
      else LITTER.forEach(m => { if (Math.hypot(m.position.x - x, m.position.z - z) < .09) m.removeFromParent(); });   // ni sur des miettes : la rosette tourne au ras du sol
    } else { const it = new THREE.Group(); g.add(it); bead(it, x, y, z, .0145, C.ribo, 1); bead(it, x + .01, y + .011, z, .0105, C.riboL, 1); }
  }, { minDist: .2, accept: crowd });
  clearBusy(g); bake(g); dropIn(g, 12.2 + q * .25, .4, .3, .02);
}

// ================================================================ dehors : matrice extracellulaire (fibres de collagène) sur la page
{
  for (let q = 0; q < 3; q++) {
    const g = group(), [cx, cz] = [[-5.2, 2.6], [5.3, -2.4], [-5.4, -2.3]][q];
    for (let k = 0; k < 5; k++) {
      const a = R(-.5, .5) + q, l = R(.8, 1.4), x = cx + R(-.3, .3), z = cz + R(-.3, .3);
      const p0 = [x - Math.cos(a) * l / 2, .012, z - Math.sin(a) * l / 2], p1 = [x + Math.cos(a) * l / 2, .012, z + Math.sin(a) * l / 2];
      rod(g, p0, p1, .011, k % 2 ? '#e8dcc0' : '#dccfae', { segs: 8 });
      for (let j = 1; j < l / .05; j++) { const u = j * .05 / l; const b = new THREE.Mesh(new THREE.CylinderGeometry(.0118, .0118, .008, 8), paperMat('#c4b38c')); b.position.set(lerp(p0[0], p1[0], u), .012, lerp(p0[2], p1[2], u)); b.rotation.set(0, -a, Math.PI / 2); g.add(b); }
    }
    bake(g); dropIn(g, 7.6 + q * .2, .5, .5, .05);
  }
}

// ================================================================ la protéine : de l'ARN messager à la sortie
const T = { mrna: [13.6, 16.0], ribo: [15.6, 16.4], tr: [16.4, 19.0], fold: [19.0, 19.6], slide: [19.6, 20.1], bud: [20.0, 20.6], toG: [20.6, 21.8], fuse: [21.8, 22.1], hops: [22.1, 23.3], tbud: [23.3, 23.8], toK: [23.8, 24.2], walk: [24.2, 25.5], toE: [25.5, 25.85], exo: [25.85, 26.15], out: [26.05, 26.7], shut: [26.75, 26.95] };   // la porte se referme quand les protéines sont passées
// ---- ① l'ARN messager : de la chromatine au pore, puis dehors le long du réticulum
const PORE = poreOf[PORES[0]];
const PTH = PORE.th;                                            // angle du pore de l'ARN
const RIBO_TH = .62;
const rnaPath = (() => {
  const P = [];
  const inside = [[NU.cx + .55, NU.cz - .25], [NU.cx + .95, NU.cz - .05]];
  inside.forEach(([x, z]) => P.push([x, z]));
  P.push(onE(NU, PTH, -.12)); P.push(onE(NU, PTH, 0)); P.push(onE(NU, PTH, .12));
  // le long du passage, puis contre la face externe du dernier sac
  for (const [th, d] of [[.18, .3], [.17, .55], [.2, .82], [.32, .87], [.45, .86], [.55, .86], [.65, .86], [.78, .86], [.92, .87], [1.05, .9]]) P.push(onE(NU, th, d));
  const curve = new THREE.CatmullRomCurve3(P.map(([x, z]) => V3(x, 0, z)), false, 'centripetal');
  const pts = curve.getSpacedPoints(220);
  // hauteur : posée sur le sol, lissée (pas de marche brusque au bord du plancher du noyau)
  const hs = pts.map(p => groundAt(p.x, p.z));
  // rampe de 12 mm par point (au lieu d'un palier) : au pore, le ruban est au ras du sol, sous les baguettes (qui partent de 4 cm)
  return pts.map((p, i) => { let m = 0; for (let k = -6; k <= 6; k++) m = Math.max(m, hs[clamp(i + k, 0, hs.length - 1)] - Math.abs(k) * .012); return V3(p.x, Math.max(m, hs[i]) + .004, p.z); });
})();
// le pore de l'ARN doit être dans le passage du réticulum : on le vérifie à la construction (sinon on prévient)
if (PTH > .35 || PTH < 0) console.warn('pore de l’ARN hors du passage du réticulum', PTH);
const rnaMat = printedMat(.12, .035, (c, w, h) => {
  c.fillStyle = C.rna; c.fillRect(0, 0, w, h);
  const cols = ['#f2d24a', '#5fb2e6', '#76c46c', '#f08a4b'];  // les quatre « lettres » de l'ARN en petites dents
  for (let k = 0; k < 6; k++) { c.fillStyle = cols[(k * 7 + 3) % 4]; c.fillRect(k * w / 6 + w * .02, 0, w / 6 - w * .04, h * .32); }
  c.fillStyle = shade(C.rna, .75); c.fillRect(0, h * .78, w, h * .08);
}, { px: 256, repeat: true });
const rna = printedStrip(rnaPath, .036, rnaMat, { period: .12, under: shade(C.rna, .6) });
world.add(rna.g);
const rnaCap = bead(world, 0, 0, 0, .016, shade(C.rna, .8), 1);  // la coiffe en tête du ruban
onUpdate(t => {
  const u = easeInOut(prog(t, ...T.mrna));
  rna.reveal(u); rnaCap.visible = u > 0;
  const i = Math.min(rnaPath.length - 1, Math.floor(u * (rnaPath.length - 1))), p = rnaPath[i]; rnaCap.position.set(p.x, p.y + .0125, p.z);   // posée sur le ruban, pas dedans
  rna.slide(.34 * smooth(prog(t, ...T.tr)));                 // pendant la traduction, l'ARN glisse dans le ribosome
});
// ---- ② le ribosome : petite sous-unité, puis grande, sur l'ARN contre le dernier sac du réticulum
const outerSac = SACS.find(s => s.d === ER_D[3] && s.a > 0);
const riboPos = (() => { const q = onE(NU, RIBO_TH, .86); let best = rnaPath[0]; for (const p of rnaPath) if (Math.hypot(p.x - q[0], p.z - q[1]) < Math.hypot(best.x - q[0], best.z - q[1])) best = p; return [best.x, best.z]; })();
const RIB = group(); { const [nx, nz] = normE(NU, RIBO_TH); RIB.position.set(riboPos[0] + nx * .055, G, riboPos[1] + nz * .055); }   // .055 : la grande sous-unité contre la paroi du sac, pas dedans (9 mm à .045)
{
  const [nx, nz] = normE(NU, RIBO_TH); RIB.rotation.y = Math.atan2(nx, nz);      // +z local : vers le dehors ; le sac est en -z
  uvScale(5);
  const small = new THREE.Group(), large = new THREE.Group(); RIB.add(small, large);
  // petite sous-unité : chevauche le ruban d'ARN (qui passe dessous, dans sa gorge)
  for (const [x, y, z, r] of [[0, .03, .01, .034], [-.03, .026, .02, .024], [.03, .028, .016, .026], [0, .022, .035, .02]]) { const m = new THREE.Mesh(beadGeo(r, 2), paperMat(C.riboL)); m.position.set(x, y, z); m.scale.y = .8; small.add(m); }
  // grande sous-unité : trois lobes, plus sombre, côté réticulum
  for (const [x, y, z, r] of [[0, .085, -.012, .05], [-.04, .075, -.02, .036], [.042, .078, -.018, .038], [0, .11, -.03, .03]]) { const m = new THREE.Mesh(beadGeo(r, 2), paperMat(C.ribo)); m.position.set(x, y, z); m.scale.y = .82; large.add(m); }
  // le tunnel de sortie : un col qui pointe vers le sac (dans le translocon de la paroi)
  const tun = new THREE.Mesh(new THREE.CylinderGeometry(.014, .018, .06, 10), paperMat(shade(C.ribo, .8))); tun.rotation.x = Math.PI / 2; tun.position.set(0, .07, -.085); large.add(tun);
  bake(small); bake(large);
  uvScale(1);
  onUpdate(t => {
    const ps = life(t, T.ribo[0], T.ribo[0] + .4), pl = life(t, T.ribo[0] + .35, T.ribo[1]);
    small.visible = ps > 0; small.position.y = .3 * (1 - easeOut(ps));
    large.visible = pl > 0; large.position.y = .35 * (1 - easeOut(pl));
    const work = t >= T.tr[0] && t < T.tr[1];                     // il travaille : petit tressaut à chaque acide aminé
    large.rotation.x = work ? .05 * Math.max(0, osc(step12(t), 14)) : 0;
  });
}
// translocon : anneau turquoise dans la paroi du sac, là où la chaîne entre
{
  const [x, z] = onE(NU, RIBO_TH, ER_D[3] + .022 * Math.sin(RIBO_TH * 11 + outerSac.ph) + ER_HW - .006);
  const tr = new THREE.Mesh(new THREE.TorusGeometry(.022, .008, 6, 16), paperMat(C.chan)); tr.position.set(x, G + .065, z);
  const [nx, nz] = normE(NU, RIBO_TH); tr.lookAt(x + nx, G + .065, z + nz); world.add(tr); appear(tr, 10.8);
}
// ---- ③ ④ la chaîne d'acides aminés, puis la pelote repliée
const NB = 12, PROT = group();
const lumenAt = th => onE(NU, th, ER_D[3] + .022 * Math.sin(th * 11 + outerSac.ph));
const chainPts = []; for (let k = 0; k < NB; k++) chainPts.push(lumenAt(RIBO_TH - .02 - k * .018));
// pelote : le bas de ses perles est à 16 mm sous son centre (PROT.y) ; dans le sac (PROT.y = G + .02) elle repose sur le fond, elle ne flotte pas
const ballPts = []; for (let k = 0; k < NB; k++) { const a = k * 2.4, r = .022 * Math.sqrt(k / NB) + .008; ballPts.push([Math.cos(a) * r, -.0035 + .018 * ((k * 5) % 3) / 2, Math.sin(a) * r]); }
// la pelote (rayon .0425) est plus large que la lumière d'une citerne (.036) : elle passe d'une citerne à l'autre posée sur le haut de leurs parois
const golgiTop = k => G + .09 + (k % 2) * .007 + .0165;
const beads = []; uvScale(5);
for (let k = 0; k < NB; k++) beads.push(bead(PROT, 0, 0, 0, .0125, k % 4 === 3 ? '#e2a91f' : C.prot, 1));
// brin de sucres ajouté dans le Golgi
const SUG = new THREE.Group(); PROT.add(SUG);
for (let k = 0; k < 4; k++) bead(SUG, .02 + k * .012, .05 + (k % 2) * .008, 0, .0085, k % 2 ? C.sugar : '#b9dfc4', 0);
uvScale(1);
// la vésicule de transport (réticulum → Golgi) et celle de sécrétion (Golgi → membrane), en calque translucide
const VES1 = new THREE.Group(); world.add(VES1); VES1.add(new THREE.Mesh(beadGeo(.07, 2), vesMat), vesRim(.07));
const VES2 = new THREE.Group(); world.add(VES2);
const VES2s = new THREE.Group(); VES2s.add(new THREE.Mesh(beadGeo(.088, 2), vesMat), vesRim(.088)); VES2.add(VES2s);
// la vésicule de sécrétion emporte aussi d'autres copies de la même protéine, faites avant
const COPIES = [];
uvScale(5);
for (let q = 0; q < 4; q++) {
  const cg = new THREE.Group(); VES2.add(cg); const a = q * 1.57 + .4; cg.position.set(Math.cos(a) * .036, -.012 + (q % 2) * .02, Math.sin(a) * .036);
  for (let k = 0; k < 7; k++) { const aa = k * 2.4, r = .012 * Math.sqrt(k / 7) + .004; bead(cg, Math.cos(aa) * r, (k % 3) * .006, Math.sin(aa) * r, .0085, C.prot, 1); }
  bead(cg, .014, .016, 0, .006, C.sugar, 0);
  COPIES.push(cg);
}
uvScale(1);
// et la protéine que l'on a suivie, avec son brin de sucres
const PROT_V = PROT.clone(); PROT_V.children.forEach(c => { c.visible = true; }); PROT_V.children.slice(0, NB).forEach((b, k) => b.position.set(...ballPts[k])); PROT_V.position.set(0, -.0065, 0); VES2.add(PROT_V);
// positions clés
const budPt = lumenAt(SACS.find(s => s === outerSac).a + .03);        // bout du sac, côté passage
const cisIn = GOLGI[0].center, transOut = [GC[0] + GA[0] * .36, GC[1] + GA[1] * .36];
const ATT = .5;                                                        // où la kinésine attend (abscisse sur le microtubule)
const kinStart = trackAt(TRACK_L * ATT), kinEnd = trackAt(TRACK_L - .12);
const VY = G + .13;                                                    // altitude des vésicules qui flottent
const cisterna = k => GOLGI[k].center;
function protState(t) {                    // position de la protéine (repère monde) et sa forme (0 = chaîne, 1 = pelote)
  if (t < T.fold[1]) return { x: chainPts[0][0], y: G + .02, z: chainPts[0][1], ball: prog(t, ...T.fold), chain: true };
  if (t < T.slide[1]) { const u = easeInOut(prog(t, ...T.slide)), a = chainPts[4], b = budPt; return { x: lerp(a[0], b[0], u), y: G + .02, z: lerp(a[1], b[1], u), ball: 1 }; }
  if (t < T.toG[0]) { return { x: budPt[0], y: lerp(G + .02, VY - .02, easeInOut(prog(t, ...T.bud))), z: budPt[1], ball: 1 }; }
  if (t < T.fuse[1]) { const u = easeInOut(prog(t, T.toG[0], T.fuse[0])); const x = lerp(budPt[0], cisIn[0], u), z = lerp(budPt[1], cisIn[1], u); return { x, y: lerp(VY - .02, golgiTop(0), smooth(prog(t, ...T.fuse))) + .06 * Math.sin(u * Math.PI), z, ball: 1 }; }
  if (t < T.hops[1]) {                     // de citerne en citerne : petits sauts par-dessus les parois
    const u = prog(t, ...T.hops) * 4, k = Math.min(3, Math.floor(u)), f = easeInOut(u - k), a = cisterna(k), b = cisterna(k + 1);
    return { x: lerp(a[0], b[0], f), y: lerp(golgiTop(k), golgiTop(k + 1), f) + .06 * Math.sin(f * Math.PI), z: lerp(a[1], b[1], f), ball: 1 };
  }
  return null;                              // ensuite elle voyage avec ses copies dans la vésicule de sécrétion
}
function ves2State(t) {                     // centre de la vésicule de sécrétion
  if (t < T.toK[0]) { const u = easeOut(prog(t, ...T.tbud)), c4 = cisterna(4); return { x: lerp(c4[0], transOut[0], u), y: lerp(G + .125, VY, u), z: lerp(c4[1], transOut[1], u), s: Math.max(.01, u) }; }   // au-dessus des parois de la citerne
  if (t < T.walk[0]) { const u = easeInOut(prog(t, ...T.toK)); return { x: lerp(transOut[0], kinStart[0], u), y: VY + .1 * u, z: lerp(transOut[1], kinStart[1], u), s: 1 }; }
  if (t < T.toE[0]) { const u = prog(t, ...T.walk), p = trackAt(TRACK_L * lerp(ATT, 1, u) - .12 * u); return { x: p[0], y: VY + .1, z: p[1], s: 1 }; }
  const u = easeInOut(prog(t, ...T.toE)), gx = GATE.x - GATE.n[0] * .125, gz = GATE.z - GATE.n[1] * .125;   // .125 : le bord de la vésicule s'arrête devant la porte fermée
  const fu = smooth(prog(t, ...T.exo));
  return { x: lerp(kinEnd[0], gx, u) + GATE.n[0] * .1 * fu, y: lerp(VY + .1, G + .09, u), z: lerp(kinEnd[1], gz, u) + GATE.n[1] * .1 * fu, s: 1 - .9 * fu };
}
onUpdate(t => {
  // la chaîne : chaque perle sort du ribosome à son tour, puis tout se replie
  const st = protState(t), live = t >= T.tr[0] && st;
  PROT.visible = !!live;
  if (live) {
    PROT.position.set(st.x, st.y, st.z);
    const nOut = Math.floor(prog(t, ...T.tr) * NB + .999);
    beads.forEach((b, k) => {
      b.visible = k < nOut;
      const c = chainPts[k], cx = c[0] - chainPts[0][0], cz = c[1] - chainPts[0][1];
      const bp = ballPts[k], f = st.chain ? easeInOut(st.ball) : 1;
      const base = st.chain ? [cx, 0, cz] : [0, 0, 0];
      const ref = st.chain ? [(chainPts[4][0] - chainPts[0][0]), 0, (chainPts[4][1] - chainPts[0][1])] : [0, 0, 0];
      b.position.set(lerp(base[0], ref[0] + bp[0], f), lerp(0, bp[1], f), lerp(base[2], ref[2] + bp[2], f));
    });
    SUG.visible = t > T.hops[0] + .45;
    SUG.position.set(st.chain ? 0 : 0, 0, 0);
  }
  // vésicule de transport : bourgeonne au bout du sac, flotte jusqu'au Golgi, fusionne
  const v1 = t >= T.bud[0] && t < T.fuse[1];
  VES1.visible = v1;
  if (v1) {
    const g = easeOut(prog(t, T.bud[0], T.bud[1]));
    const u = easeInOut(prog(t, T.toG[0], T.fuse[0]));
    // elle fusionne au-dessus de la citerne : son bord reste plus large que la pelote (rayon ≥ .05) et au-dessus des parois
    VES1.position.set(lerp(budPt[0], cisIn[0], u), lerp(G + .05, VY, g) + .06 * Math.sin(u * Math.PI), lerp(budPt[1], cisIn[1], u));
    VES1.scale.setScalar(Math.max(.01, g * (1 - .25 * smooth(prog(t, ...T.fuse)))));
  }
  // vésicule de sécrétion
  const v2 = t >= T.tbud[0] && t < T.exo[1];
  VES2.visible = v2;
  if (v2) { const s = ves2State(t); VES2.position.set(s.x, s.y, s.z); VES2.scale.setScalar(Math.max(.01, s.s)); VES2s.scale.set(1, 1 - .3 * smooth(prog(t, ...T.exo)), 1); }
});
// ---- ⑥ la kinésine : deux pieds qui avancent l'un après l'autre sur le microtubule, un câble qui tient la vésicule
const KIN = group();
const feet = [new THREE.Group(), new THREE.Group()], hip = new THREE.Group(); KIN.add(feet[0], feet[1], hip);
uvScale(5);
feet.forEach((f, k) => { const m = new THREE.Mesh(crumpleGeo(k), paperMat(k ? C.kin : shade(C.kin, 1.2))); m.scale.set(.03, .022, .024); m.geometry.computeBoundingBox(); m.position.y = .0005 - m.geometry.boundingBox.min.y * .022; f.add(m); });   // le dessous du pied sur le dessus du tube
const hipM = new THREE.Mesh(beadGeo(.016, 1), paperMat(C.kin)); hip.add(hipM);
const legs = [0, 1].map(k => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.0065, .0065, 1, 6), paperMat(shade(C.kin, 1.3))); KIN.add(m); return m; });
const stalk = new THREE.Mesh(new THREE.CylinderGeometry(.0055, .0055, 1, 6), paperMat(shade(C.kin, 1.4))); KIN.add(stalk);
uvScale(1);
const setRod = (m, a, b) => { const A = V3(...a), B = V3(...b); m.position.copy(A).add(B).multiplyScalar(.5); m.scale.set(1, Math.max(.001, A.distanceTo(B)), 1); m.quaternion.setFromUnitVectors(V3(0, 1, 0), B.sub(A).normalize()); };
onUpdate(t => {
  const p = life(t, 12.6, 13.1); KIN.visible = p > 0;
  // abscisse : attend, marche avec la vésicule, puis reste au bout (temps continu) ; pas en temps saccadé
  const u = prog(t, ...T.walk), s = TRACK_L * lerp(ATT, 1, u) - .12 * u, st = .055, ts = step12(t);
  const sq = TRACK_L * lerp(ATT, 1, prog(ts, ...T.walk)) - .12 * prog(ts, ...T.walk);
  const k = Math.floor(sq / st);
  const fA = (k + (k % 2 ? 1 : 0)) * st, fB = (k + (k % 2 ? 0 : 1)) * st;   // pieds sur les « marches » du microtubule
  const drop = .4 * (1 - easeOut(p));
  const tilt = Math.sin(MT[0].g.rotation.z), yOn = d => TRACK.y + d * tilt;   // le microtubule frémit : la kinésine reste posée dessus
  [fA, fB].forEach((fs, j) => { const d = Math.min(TRACK_L - .02, fs), [x, z] = trackAt(d); feet[j].position.set(x, yOn(d) + drop, z); });
  const [hx, hz] = trackAt(s), hy = yOn(s) + .065 + drop;
  hip.position.set(hx, hy, hz);
  legs.forEach((m, j) => setRod(m, [feet[j].position.x, feet[j].position.y + .025, feet[j].position.z], [hx, hy, hz]));
  const carrying = t >= T.walk[0] - .02 && t < T.toE[0];
  stalk.visible = carrying || t < T.walk[0];
  setRod(stalk, [hx, hy, hz], [hx, carrying ? VY + .1 - .085 : hy + .05, hz]);
});
// ---- ⑦ la porte de la membrane s'ouvre ; les protéines sortent et tombent sur la page
const OUT = [];
COPIES.forEach((cg, q) => { const m = cg.clone(); world.add(m); OUT.push({ m, q }); });
{
  const pm = PROT.clone(); pm.children.forEach(c => { c.visible = true; }); world.add(pm);
  // la pelote finale (positions de ballPts)
  pm.children.slice(0, NB).forEach((b, k) => b.position.set(...ballPts[k])); OUT.push({ m: pm, q: 4 });
}
onUpdate(t => {
  const open = smooth(prog(t, T.exo[0], T.exo[0] + .25)) * (1 - smooth(prog(t, ...T.shut)));
  if (gateL) { gateL.rotation.y = -1.25 * open; gateR.rotation.y = 1.25 * open; }
  OUT.forEach(({ m, q }) => {
    const t0 = T.out[0] + q * .09, u = prog(t, t0, t0 + .55);   // .09 : l'une après l'autre, sans se rattraper
    m.visible = t >= t0;
    const a = (q - 2) * .35, d = lerp(.02, .32 + .08 * (q % 2), easeOut(u)), side = [-GATE.n[1], GATE.n[0]];
    const x = GATE.x + GATE.n[0] * d + side[0] * a * .3 * u, z = GATE.z + GATE.n[1] * d + side[1] * a * .3 * u;   // gerbe étroite : elles sortent par le milieu, loin des battants
    m.position.set(x, .012 + (.14 + .1 * Math.sin(u * Math.PI)) * (1 - u) + .0, z);
    m.rotation.set(u * 4 * (q % 2 ? 1 : -1), u * 3, 0);
    m.updateMatrixWorld(true); const lo = new THREE.Box3().setFromObject(m).min.y, gy = groundAt(x, z) + .0005;   // posée sur la page, pas dedans
    if (m.visible) m.position.y += gy - lo > 0 || u >= 1 ? gy - lo : 0;
  });
});

// ================================================================ un virus frappe à la porte, ne trouve pas sa serrure, repart
{
  const v = group();
  uvScale(5);
  const cap = new THREE.Mesh(new THREE.IcosahedronGeometry(.075, 0), paperMat(C.virus, { flatShading: true })); v.add(cap);
  const ico = new THREE.IcosahedronGeometry(.075, 0).attributes.position, dirs = [];
  for (let i = 0; i < ico.count; i++) { const d = V3(ico.getX(i), ico.getY(i), ico.getZ(i)).normalize(); if (!dirs.some(e => e.distanceTo(d) < .1)) dirs.push(d); }
  dirs.forEach(d => { rod(v, d.clone().multiplyScalar(.07), d.clone().multiplyScalar(.11), .004, '#6d7a52'); bead(v, d.x * .115, d.y * .115, d.z * .115, .011, C.spike, 1); });
  uvScale(1);
  bake(v);
  const th = .1, [mx, mz] = onE(CE, th, .02), [nx, nz] = normE(CE, th), H0 = [mx + nx * 1.1, mz + nz * 1.1], REST = [mx + nx * .75 + .2, mz + nz * .75 - .3];
  onUpdate(t => {
    const p = life(t, 12.8, 13.6); v.visible = p > 0;
    // dérive, deux coups contre la membrane, puis retour et pose sur la page
    const knock = t < 17 ? 0 : t < 22.8 ? (() => { const u = prog(t, 17, 22.8), k = Math.abs(Math.sin(u * Math.PI * 2)); return Math.pow(k, 3); })() : 0;
    const back = smooth(prog(t, 22.8, 25.5));
    const d = lerp(1.1, .16, knock) * (1 - back) + .75 * back;
    const x = lerp(mx + nx * d, REST[0], back), z = lerp(mz + nz * d, REST[1], back);
    const y = lerp(.38 + .03 * osc(t, 1.6), groundAt(...REST) + .127, back) + .6 * (1 - easeOut(p));   // au repos, ses pointes (.126) touchent la page
    v.position.set(x, y, z); v.rotation.set(cyc(step12(t), 2) * 6.28, cyc(t, 1) * 6.28, .3);
  });
}

// ================================================================ une sous-unité de ribosome sort du noyau par un autre pore (micro-événement)
{
  const po = poreOf[PORES[4]], [nx, nz] = normE(NU, po.th);
  // assez petite (3,4 cm de haut) pour passer sous les baguettes du pore, qui partent de 4 cm
  const su = new THREE.Mesh(crumpleGeo(1), paperMat(C.riboL)); su.scale.set(.024, .017, .021); world.add(su);
  su.geometry.computeBoundingBox(); const bb = su.geometry.boundingBox, lo = -bb.min.y * .017, rx = Math.max(-bb.min.x, bb.max.x) * .024, rz = Math.max(-bb.min.z, bb.max.z) * .021;
  const N0 = [NU.cx - .3, NU.cz + .12], B = [po.x - nx * .1, po.z - nz * .1], Cc = [po.x + nx * .15, po.z + nz * .15];
  const dl = Math.hypot(B[0] - N0[0], B[1] - N0[1]), A = [N0[0] + (B[0] - N0[0]) / dl * .32, N0[1] + (B[1] - N0[1]) / dl * .32];   // elle part du bord du nucléole, pas de dedans
  const at = u => u < .5 ? [lerp(A[0], B[0], u * 2), lerp(A[1], B[1], u * 2)] : [lerp(B[0], Cc[0], (u - .5) * 2), lerp(B[1], Cc[1], (u - .5) * 2)];
  // hauteur : le dessus de ce qu'elle franchit sous son empreinte (sol, coussin, fils de chromatine), calculé une fois
  world.updateMatrixWorld(true);
  const rc = new THREE.Raycaster(), DOWN = V3(0, -1, 0), NH = 160, HS = [];
  for (let i = 0; i <= NH; i++) {
    const [x, z] = at(i / NH); let top = 0;
    for (const fx of [-1, -.5, 0, .5, 1]) for (const fz of [-1, -.5, 0, .5, 1]) {
      const px = x + fx * rx, pz = z + fz * rz; top = Math.max(top, groundAt(px, pz));
      rc.set(V3(px, 1, pz), DOWN); const h = rc.intersectObjects(NUC_OBST, true)[0]; if (h) top = Math.max(top, h.point.y);
    }
    HS.push(top + lo + .0008);
  }
  onUpdate(t => {
    const u = prog(t, 20.5, 24.5); su.visible = t > 20.5;
    const p = at(u), f = u * NH, i = Math.min(NH - 1, Math.floor(f));
    su.position.set(p[0], lerp(HS[i], HS[i + 1], f - i), p[1]);
  });
}

// ================================================================ étiquettes (une ou deux par partie, au moment où elle entre en jeu)
const LABELS = [
  ['Noyau', [-2.55, .02], -.25, 9.4], ['ARN messager', [1.15, -.85], -.1, 14.9], ['Ribosome', [1.0, -.1], 0, 16.0],   // à côté du microtubule (x = .70), pas au travers
  ['Réticulum', [-1.15, 1.08], .2, 10.2], ['Golgi', [2.1, .2], -.4, 11.0], ['Mitochondrie', [3.25, .02], -.2, 11.6],
];
LABELS.forEach(([txt, [x, z], rot, t0]) => {
  const L = label(txt, { size: 1.45 });
  const hold = standUp(world, L.g, t0, .6, 1); hold.position.set(x, groundUnder(x, z, .2) + .0003, z); hold.rotation.y = rot;
  L.g.userData.label = true;
});

// ================================================================ lumière : douce, un peu fraîche, comme une planche de laboratoire
Object.assign(LOOK, { key: '#fff3e2', keyDir: [-5.5, 8.0, 6.0], hemi: '#dde6f5', rim: '#b9d2ff', bg: '#120f10', keyI: 4.6, hemiI: .5, rimI: 1.0, glow: .3 });

// ================================================================ pièces pour « L'envers du décor »
RIB.userData.coulisses = { nom: 'Le ribosome', note: 'Deux boulettes de papier froissé, la petite et la grande sous-unité, et le col par où sort la protéine.', t: 18.5 };
MITO_G[2].g.userData.coulisses = { nom: 'Une mitochondrie', note: 'Double paroi coupée au cutter, sept crêtes en cartes pliées, et son petit anneau d’ADN.' };
KIN.userData.coulisses = { nom: 'Le moteur kinésine', note: 'Deux pieds froissés qui marchent sur le microtubule, un fil qui tient la vésicule.', t: 25 };
VES2.userData.coulisses = { nom: 'La vésicule de sécrétion', note: 'Une bulle de calque et ses protéines jaunes, avec leur brin de sucres.', t: 24.8 };
SACS[7].g.userData.coulisses = { nom: 'Un sac du réticulum', note: 'Paroi plissée bleue, tranche claire, et ses ribosomes collés un à un.' };

// ================================================================ caméra : découpage en plans (temps de scène)
const NUC = [NU.cx, .1, NU.cz];
// le livre (fermé, ouverture, introduction, double page qui se dresse ; page de fin, gravure, fermeture) est cadré
// par bookShots() ; les plans de la scène vont de livre.opening.at(-1).t[1] (6,4) à TL.read[0] (29,6)
const livre = bookShots();
run({
  title: meta.titre, subtitle: meta.sousTitre,
  shots: [
    ...livre.opening,
    // la membrane se lève tout autour, le noyau tombe
    { t: [livre.opening.at(-1).t[1], 9.4], from: livre.opening.at(-1).to, to: [[0.2, 4.6, 8.6], [-.2, .4, -.8]] },
    // coupe : le noyau et le réticulum se montent (plan moyen, lente avancée)
    { t: [9.4, 12.2], from: [[0.6, 2.6, 3.6], [-1.3, .1, -.8]], to: [[0.3, 2.2, 3.0], [-1.3, .1, -.8]] },
    // coupe : vue d'ensemble, l'atelier est prêt (microtubules, molécules)
    { t: [12.2, 14.4], from: [[3.4, 4.4, 6.4], [0, .1, -.3]], to: [[3.0, 4.0, 5.9], [0, .1, -.3]] },
    // coupe : au ras du noyau, l'ARN sort par son pore
    { t: [14.4, 16.6], from: [[.9, .55, .35], [-.25, .08, -.8]], to: [[.82, .5, .25], [-.15, .08, -.75]] },
    // coupe : gros plan sur le ribosome, la chaîne jaune s'allonge
    { t: [16.6, 19.4], from: [[.36, 1.18, .42], [.15, .03, -.03]], to: [[.33, 1.08, .37], [.15, .03, -.05]] },
    // coupe : la vésicule part du réticulum vers le Golgi (plan moyen latéral)
    { t: [19.4, 22.2], from: [[.1, 1.15, 2.1], [.6, .1, .2]], to: [[.45, 1.1, 2.15], [.9, .1, .3]] },
    // coupe : le Golgi, de citerne en citerne
    { t: [22.2, 24.2], from: [[2.0, .75, 1.75], [1.25, .08, .55]], to: [[1.95, .7, 1.65], [1.27, .08, .6]] },
    // coupe : travelling avec la kinésine le long du microtubule
    { t: [24.2, 25.6], from: [[1.45, .75, 2.6], [1.62, .19, 1.72]], to: [[1.93, .75, 2.85], [2.1, .19, 1.97]], ease: x => x },
    // coupe : contrechamp depuis le dehors, la membrane s'ouvre
    { t: [25.6, 27.4], from: [[3.6, .55, 3.15], [2.75, .12, 2.1]], to: [[3.5, .6, 3.1], [2.75, .12, 2.1]] },
    // coupe : de profil, la page se relève et presse le décor
    { t: [27.4, TL.read[0]], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    // la page de fin, sa gravure, la couverture qui revient
    ...livre.ending,
  ],
});
