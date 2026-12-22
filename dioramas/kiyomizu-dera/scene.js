// KIYOMIZU-DERA AU PRINTEMPS — Kyoto, temple de l'Eau pure, un jour de hanami de l'ère Tenpō (vers 1834).
//
// RÉFÉRENCES REGARDÉES
//  · Utagawa Hiroshige, « Kiyomizu », Vues célèbres de Kyoto, vers 1834 (Metropolitan Museum) : le pavillon perché sur
//    son échafaudage au-dessus d'une mer de cerisiers blancs et roses, des pins sombres sur la crête, un ciel d'aube jaune,
//    et au premier plan un salon de thé dont l'auvent porte une rangée de lanternes rouges (→ le salon de thé du premier
//    plan, ses chōchin et ses bancs couverts de feutre rouge ; les pins sur la crête ; l'aube jaune du début).
//  · Photographie du Hondō (Wikimedia Commons) : immense toit en croupe d'écorce de cyprès (hiwada), deux ailes à pignon
//    qui s'avancent sur la terrasse sous l'égout principal, garde-corps à poteaux coiffés de boutons de bronze, et sous le
//    plancher un treillis de piliers et de traverses horizontales enfilées dans les poteaux (nuki) (→ le patron du toit, les
//    ailes, la forêt de piliers dont les traverses glissent à travers les mortaises).
//  · Site du temple, dossier UNESCO (Agence des affaires culturelles), ville de Kyoto : Hondō reconstruit en 1633,
//    construction kakezukuri sans clou, terrasse à près de 13 m portée par 18 grands piliers de zelkova, toit d'écorce de
//    cyprès ; cascade d'Otowa en trois filets ; pagode vermillon de trois étages (≈ 30 m) près de la porte Niōmon.
//  · Suzuki Harunobu, jeune femme sautant de la terrasse avec une ombrelle (vers 1765) : clin d'œil de l'ombrelle qui s'envole.
//  Libertés : le temple est compressé (pantin ≈ 1,8 m, terrasse ≈ 12 m de haut, pagode réduite de moitié) et regroupé
//  autour de la terrasse ; le clocher et le salon de thé sont placés pour la lisibilité.
//
// SYNOPSIS DE BOUCLE (44 s de scène, 70,4 s à l'écran avec TL.slow = 1,6)
//  0.0 –  0.8  un livre toilé aubergine, fermé, sous un projecteur : titre, sous-titre et fleur de cerisier frappés à l'or
//  0.8 –  3.1  la couverture bascule (papier de garde), la page de titre tourne (gravure du pavillon sur ses piliers)
//  3.1 –  4.4  on lit l'introduction : la scène qu'on va voir, en une phrase
//  3.9 –  5.9  la double page se dresse : ciel d'aube imprimé, la vallée collée sur la page du sol
//  5.6 – 14.6  construction :
//              6.0  le mont Otowa tombe couche après couche ; 7.0 le ciel : collines de Higashiyama, soleil, nuages
//              8.0  l'allée de pierre se déroule depuis le bord de la page, puis le ruisseau d'Otowa
//              9.0  la forêt de piliers se dresse rang par rang (du fond vers l'avant), les traverses glissent à travers
//                   les mortaises ; la pagode monte étage par étage, chaque toit de tuiles se replie
//             10.2  la porte Niōmon, le clocher, le salon de thé, la cascade d'Otowa
//             11.0  le plancher de la terrasse se pose planche à planche, les murs du pavillon se relèvent
//             12.0  les ailes à pignon, puis l'immense toit d'écorce : les deux croupes, puis les longs pans se rabattent
//             12.6  l'escalier de la cascade se pose marche à marche ; garde-corps, lanternes ; les cerisiers s'ouvrent
//             13.6  les pantins se lèvent
// 14.6 – 27.0  la journée (cycle) : aube → midi → soir
//             14.6  aube : un moine balaie les pétales sur la terrasse ; des pèlerins passent la porte Niōmon
//             16.0  à la cascade, deux pèlerins tendent leurs louches sous les trois filets ; au salon de thé on sert
//             18.5  les pèlerins de la cascade montent l'escalier vers la terrasse
//             20.4  MOMENT FORT : un coup de vent (hanafubuki) — pluie de pétales, les arbres plient, l'ombrelle rouge d'une
//                   jeune femme s'envole de la terrasse et descend en tournoyant jusqu'au pied des cerisiers
//             22.6  un enfant court la ramasser et la brandit ; la lumière dore
//             24.0  le soleil se couche derrière Higashiyama, la lune se lève, les lanternes de pierre et de papier s'allument
//             24.8  le moine du clocher lance la poutre : la cloche du soir sonne deux fois, les corbeaux s'envolent
// 27.0 – 30.0  la page du sol se relève contre le ciel en pressant le temple
// 29.6 – 37.0  « Le saviez-vous ? » : on lit les trois faits, page debout, de face ; la lumière du soir revient à l'aube
// 37.0 – 40.0  coupe sur sa gravure, à plat en dessous : l'ombrelle qui s'envole au-dessus des cerisiers
// 40.4 – 43.0  la couverture revient d'un seul geste → livre fermé, raccord avec t = 0
//
// MICRO-ÉVÉNEMENTS : le moine qui balaie les pétales, les pèlerins à la louche sous la cascade (un seul filet chacun),
// le chien shiba du salon de thé, la serveuse et son plateau, les corbeaux autour de la pagode, l'ombrelle et l'enfant,
// la cloche du soir, la lune qui se lève derrière les collines, les lanternes qui s'allument une à une.
//
// PLANS (temps de scène) : livre fermé · couverture, page de titre, introduction · double page · avancée sur le mont ·
// la forêt de piliers · le pavillon et son toit · au ras de l'allée, la porte Niōmon · la cascade d'Otowa ·
// la terrasse et l'ombrelle · l'enfant et le salon de thé · le soir, plan d'ensemble · profil du pressage ·
// page de fin · sa gravure · recul et fermeture. Le livre (ouverture et fin) est cadré par bookShots().
import {
  THREE, V3, TL, timeline, LOOK, BOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track, mod,
  world, G, paperMat, shade, jitter, paperSmoke, flatPiece, cardPiece, shapeOf, rect, circle, symBlob, blob, uvScale, foilMat,
  group, onUpdate, dropIn, blockers, popupBook, groundPiece, contourHill, groundAt, groundUnder, grassTuft, scatter, popTree,
  ribbon, skyTheatre, hangOnSky, bake, patches, rod, litter, origamiBird, puppet, actor, posePuppet, run, rule, bookShots,
} from 'diorama';
import meta from './diorama.json' with { type: 'json' };
import { hingeUp, block, hipRoof, gableRoof, walls, lampMat, chochin, stoneLantern, kimonoPerson, wagasa, sakura, setGust, GUST, petalSnow } from './briques.js';

timeline({});              // chronologie par défaut du livre : 44 s, jouée TL.slow = 1,6 fois plus lentement → 70,4 s
seed(18340405);
const mixHex = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();

// ---------------------------------------------------------------- le livre : emblème, gravures, page de fin
function emblemSakura(c, cx, cy, r, col) {          // fleur de cerisier à cinq pétales échancrés, dans un médaillon
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .93, 0, Math.PI * 2); c.stroke();
  for (let k = 0; k < 5; k++) {
    c.save(); c.translate(cx, cy); c.rotate(k / 5 * Math.PI * 2);
    c.beginPath(); c.moveTo(0, -r * .1);
    c.bezierCurveTo(-r * .32, -r * .25, -r * .3, -r * .62, -r * .08, -r * .66); c.lineTo(0, -r * .56); c.lineTo(r * .08, -r * .66);
    c.bezierCurveTo(r * .3, -r * .62, r * .32, -r * .25, 0, -r * .1); c.fill();
    c.restore();
  }
  c.fillStyle = BOOK.cloth; c.beginPath(); c.arc(cx, cy, r * .12, 0, Math.PI * 2); c.fill(); c.fillStyle = col;
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; c.beginPath(); c.arc(cx + Math.cos(a) * r * .2, cy + Math.sin(a) * r * .2, r * .025, 0, Math.PI * 2); c.fill(); }
  c.font = `italic ${Math.round(r * .16)}px Georgia, serif`; c.textAlign = 'center'; c.fillText('1834', cx, cy + r * .82);
  c.restore();
}
function engraveStage(c, x, y, w, h, ink) {        // le pavillon sur son échafaudage, la mer de cerisiers, les pins de la crête
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.3;
  for (let yy = y + 6; yy < y + h * .42; yy += 9) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }          // ciel en trame
  const ridge = k => y + h * (.3 - .1 * Math.sin(k * 1.7) - .08 * k);
  c.fillStyle = '#efe6d3'; c.beginPath(); c.moveTo(x, y + h); for (let k = 0; k <= 1.001; k += .02) c.lineTo(x + w * k, ridge(k)); c.lineTo(x + w, y + h); c.closePath(); c.fill();
  c.fillStyle = ink; c.lineWidth = 2.6; c.beginPath(); for (let k = 0; k <= 1.001; k += .02) c[k ? 'lineTo' : 'moveTo'](x + w * k, ridge(k)); c.stroke();
  for (let k = 0; k < 14; k++) { const px = x + w * (.05 + k * .068), py = ridge(.05 + k * .068); c.beginPath(); c.moveTo(px, py - 34); c.lineTo(px - 14, py + 2); c.lineTo(px + 14, py + 2); c.closePath(); c.fill(); }   // pins
  // pavillon : grand toit en croupe, façade, terrasse, piliers et traverses
  const hx = x + w * .5, base = y + h * .62, tw = w * .52;
  c.lineWidth = 2.2; c.fillStyle = '#efe6d3';
  c.beginPath(); c.moveTo(hx - tw * .6, base - h * .17); c.lineTo(hx + tw * .6, base - h * .17); c.lineTo(hx + tw * .25, base - h * .34); c.lineTo(hx - tw * .25, base - h * .34); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = ink; for (let k = 1; k < 9; k++) { const yy = base - h * .17 - k * h * .019; const ww = tw * (.6 - .35 * k / 9); c.beginPath(); c.moveTo(hx - ww, yy); c.lineTo(hx + ww, yy); c.stroke(); }
  c.fillRect(hx - tw * .45, base - h * .17, tw * .9, h * .1);
  c.lineWidth = 1.6; c.strokeRect(hx - tw * .62, base - h * .055, tw * 1.24, h * .02);                                  // terrasse
  for (let k = 0; k <= 16; k++) { const px = hx - tw * .6 + k * tw * 1.2 / 16; c.beginPath(); c.moveTo(px, base - h * .055); c.lineTo(px, base - h * .085); c.stroke(); }   // garde-corps
  c.lineWidth = 2; for (let k = 0; k <= 12; k++) { const px = hx - tw * .58 + k * tw * 1.16 / 12; c.beginPath(); c.moveTo(px, base - h * .035); c.lineTo(px, y + h * .97); c.stroke(); }
  c.lineWidth = 1.3; for (let k = 0; k < 5; k++) { const yy = base + k * h * .07; c.beginPath(); c.moveTo(hx - tw * .62, yy); c.lineTo(hx + tw * .62, yy); c.stroke(); }
  // cerisiers : nuages festonnés devant l'échafaudage
  c.lineWidth = 1.8;
  for (let k = 0; k < 9; k++) {
    const cx2 = x + w * (.08 + k * .11), cy2 = y + h * (.84 + .05 * Math.sin(k * 2.1)), rr = w * .07;
    c.fillStyle = '#efe6d3'; c.beginPath();
    for (let a = 0; a <= Math.PI * 2 + .01; a += Math.PI / 6) { const r2 = rr * (1 + .12 * Math.sin(a * 6)); c[a ? 'lineTo' : 'moveTo'](cx2 + Math.cos(a) * r2, cy2 + Math.sin(a) * r2 * .62); }
    c.fill(); c.stroke(); c.fillStyle = ink;
    for (let d = 0; d < 7; d++) { c.beginPath(); c.arc(cx2 + Math.cos(d * 2.4) * rr * .55, cy2 + Math.sin(d * 2.4) * rr * .3, 2.4, 0, Math.PI * 2); c.fill(); }
  }
  c.font = 'italic 34px Georgia, serif'; c.textAlign = 'left'; c.fillText('Otowa-san Kiyomizu-dera', x + 18, y + 40);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engraveParasol(c, x, y, w, h, ink) {      // une ombrelle ouverte qui s'envole au-dessus de la mer de cerisiers
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.3;
  for (let yy = y + 6; yy < y + h * .55; yy += 10) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }
  // garde-corps de la terrasse au premier plan, à gauche
  c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + h * .5); c.lineTo(x + w * .34, y + h * .56); c.stroke();
  c.lineWidth = 2; for (let k = 0; k < 6; k++) { const px = x + k * w * .065; c.beginPath(); c.moveTo(px, y + h * (.5 + k * .012)); c.lineTo(px, y + h * (.62 + k * .012)); c.stroke(); }
  // l'ombrelle : disque vu de dessous, baleines rayonnantes, manche
  const cx = x + w * .6, cy = y + h * .32, r = w * .17;
  c.save(); c.translate(cx, cy); c.rotate(-.5);
  c.fillStyle = '#efe6d3'; c.beginPath(); c.ellipse(0, 0, r, r * .42, 0, 0, Math.PI * 2); c.fill(); c.lineWidth = 2.6; c.stroke();
  c.lineWidth = 1.2; for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r * .42); c.stroke(); }
  c.beginPath(); c.ellipse(0, 0, r * .3, r * .13, 0, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(r * .1, r * .9); c.stroke();
  c.restore();
  c.fillStyle = ink; for (let k = 0; k < 40; k++) { const px = x + w * ((k * 37 % 100) / 100), py = y + h * (.08 + (k * 53 % 100) / 100 * .6); c.beginPath(); c.ellipse(px, py, 4, 2.2, k, 0, Math.PI * 2); c.fill(); }   // pétales
  c.lineWidth = 1.8;
  for (let k = 0; k < 8; k++) {
    const cx2 = x + w * (.1 + k * .12), cy2 = y + h * (.8 + .06 * Math.sin(k * 1.7)), rr = w * .08;
    c.fillStyle = '#efe6d3'; c.beginPath();
    for (let a = 0; a <= Math.PI * 2 + .01; a += Math.PI / 6) { const r2 = rr * (1 + .12 * Math.sin(a * 6)); c[a ? 'lineTo' : 'moveTo'](cx2 + Math.cos(a) * r2, cy2 + Math.sin(a) * r2 * .62); }
    c.fill(); c.stroke(); c.fillStyle = ink;
    for (let d = 0; d < 6; d++) { c.beginPath(); c.arc(cx2 + Math.cos(d * 2.4) * rr * .5, cy2 + Math.sin(d * 2.4) * rr * .28, 2.2, 0, Math.PI * 2); c.fill(); }
  }
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre,
  // la page lue juste avant que la double page ne se dresse : ce qu'on va voir (140 signes au plus)
  intro: 'À l’aube d’un jour de hanami, le temple se dresse sur ses piliers ; le vent emporte une ombrelle, puis la cloche du soir sonne.',
  cloth: meta.livre.toile, gold: meta.livre.or, ground: '#c3c79a', emblem: emblemSakura, frontispiece: engraveStage,
  fin: {
    title: 'Le saviez-vous ?',
    text: `Le pavillon principal a été reconstruit en 1633 sur l'ordre du shogun Tokugawa Iemitsu. Sa terrasse s'avance à près de treize mètres au-dessus de la pente, portée par dix-huit grands piliers de zelkova assemblés sans un seul clou : les traverses sont enfilées dans les poteaux et calées au coin de bois.

Le temple doit son nom à la source d'Otowa, l'« eau pure » (kiyomizu), qui tombe toujours en trois filets au pied du pavillon. On dit qu'ils donnent la longévité, la réussite et l'amour, mais il ne faut boire qu'à un seul.

« Sauter de la terrasse de Kiyomizu » signifie se lancer dans une grande entreprise. À l'époque d'Edo, 234 personnes s'en sont jetées pour qu'un vœu s'exauce, et environ huit sur dix ont survécu ; le gouvernement de Meiji l'interdit en 1872.`,
    caption: 'L’ombrelle qui s’envole rappelle une estampe de Suzuki Harunobu (vers 1765) : une jeune femme saute de la terrasse, son ombrelle ouverte.',
    illustration: engraveParasol,
  },
});

// ---------------------------------------------------------------- la vallée, collée sur la page
const PAGE = symBlob(4.6, 3.2), SECOND = blob(-.1, .45, 3.95, 2.55, 120, .7, 5.1);
groundPiece({ pts: PAGE, color: '#6d8a4c', second: { pts: SECOND, color: '#8ba35f' }, t0: 5.8 });
const inPoly = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
// hors de la seconde couche du sol, la page n'a que sa première couche : 8 mm plus bas que groundAt
const solAt = (x, z) => { const g = groundAt(x, z); return g > G + 1e-6 || inPoly(x, z, SECOND) ? g : G - .008; };

// ---------------------------------------------------------------- le mont Otowa, en courbes de niveau
const HILL = ['#5b7846', '#67854e', '#536f42', '#718c54', '#60804a'];
contourHill(.45, -2.5, 2.0, 22, HILL, 6.0, { step: .07, stretch: 1.7 });
blockers.pop();                                     // on plantera sur la colline : elle ne réserve pas sa surface

// plancher de la terrasse : au-dessus de tout ce qui est sous le pavillon
const HALL = { x0: -.85, x1: 1.25, z0: -1.5, z1: -.62 }, STAGE = { x0: -.95, x1: 1.35, z0: -.62, z1: .4 };
let gmax = 0; for (let x = HALL.x0; x <= HALL.x1; x += .05) for (let z = HALL.z0 - .2; z <= STAGE.z1; z += .05) gmax = Math.max(gmax, groundAt(x, z));
const YF = Math.max(1.0, gmax + .09);
blockers.push({ x: .2, z: -.55, r: 1.35 }, { x: -.9, z: -.6, r: .5 }, { x: 1.3, z: -.6, r: .5 });

// collage de la vallée : herbes, terre, mousse
patches(40, [-4.2, 4.2, -1.0, 2.9], ['#7f9858', '#90a866', '#a3ad72', '#8a8f5c', '#b5ad78', '#96a96a'], 7.2, { accept: (x, z) => (x / 4.1) ** 2 + ((z - .4) / 2.5) ** 2 < 1 });

// ---------------------------------------------------------------- ciel d'aube : collines de Higashiyama, soleil, nuages
const sky = skyTheatre({
  t0: 7.0, skyGlow: .38, sky: ['#3f6ea2', '#6d98c4', '#a8c3d6', '#e6d8c4', '#f2d6a6'], ranges: ['#8ea783', '#76926f', '#5f7d63'], rangeH: [1.4, 2.3],
  sun: { color: '#f5b54f', rays: '#eb9446', pos: [2.4, 3.1] }, clouds: 4, cloudCol: ['#f6eee8', '#ffffff'],
});
const sunBase = { x: 0, y: 0 };
// la lune, accrochée à la page du ciel, qui se lève derrière les collines le soir
const moon = group(); { const d = cardPiece(circle(.26), '#f1ead2', .02, paperMat('#f1ead2', { emissive: new THREE.Color('#fff4d0'), emissiveIntensity: .35 })); moon.add(d);
  for (const [a, b, r] of [[.07, .05, .05], [-.08, -.06, .07], [.1, -.1, .035]]) { const m = cardPiece(circle(r, a, b), '#e6dec6', .003, paperMat('#e6dec6', { emissive: new THREE.Color('#fff4d0'), emissiveIntensity: .25 }), { cut: false }); m.position.z = .0115; moon.add(m); } }
moon.position.set(-2.7, 1.3, BOOK.Zg + .5); hangOnSky(moon, BOOK.Zg + .5, { ph: .2, w: .08, h: .08 }); moon.traverse(o => { o.userData.noShadow = true; });

// ---------------------------------------------------------------- l'allée de pierre et le ruisseau d'Otowa
const sando = ribbon([[-2.15, 3.15], [-2.55, 2.35], [-2.62, 1.55], [-2.35, .9], [-1.45, .74], [.1, .96], [1.5, .74], [2.62, .22]], {
  width: u => .1 + .012 * Math.sin(u * 23), color: '#b7ad99', t0: 8.0, t1: 9.6, thick: .008,
});
const nBrook = world.children.length;
const brook = ribbon([[3.15, -.06], [3.3, .6], [3.0, 1.25], [3.35, 1.95], [3.05, 2.75]], {
  width: u => .05 + .02 * u, color: '#5a8fb0', t0: 8.8, t1: 9.9, waves: 16, flow: 3, thick: .008, waveSide: .5,
});
world.children.slice(nBrook).forEach(o => o.userData.liquide = true);   // le ruisseau et ses vaguelettes : de l'eau, on y entre
// pas japonais au bord de l'allée, gravier
litter(45, [-3.0, 2.9, -.2, 3.1], 9.6, { colors: ['#a7a194', '#bdb6a6', '#8f8a80', '#cfc8b8'], size: [.012, .028], accept: (x, z) => { const d = sando.dist(x, z); return d > .055 && d < .12; } });

// ---------------------------------------------------------------- la forêt de piliers (kakezukuri) et la terrasse
const WOOD = '#a28d72', WOOD2 = '#8d785e', DARKW = '#6b5440';
const XS = Array.from({ length: 13 }, (_, i) => STAGE.x0 + .02 + i * (STAGE.x1 - STAGE.x0 - .04) / 12);
const ZS = [.38, .12, -.14, -.4, -.66, -.94, -1.22, -1.48];
const LV = [YF - .17, YF - .37, YF - .57, YF - .77];
const pillarAt = {};                                 // [row][col] → sol sous le pilier (ou null)
ZS.forEach((z, r) => XS.forEach((x, i) => { const g0 = groundUnder(x, z, .045); pillarAt[r + ',' + i] = g0 < YF - .12 ? g0 : null; }));
const TOPP = YF - .055;                              // haut des piliers (sous les longrines)
ZS.forEach((z, r) => {
  const row = group(); row.userData.encastre = true;       // charpente à tenons : les traverses passent dans les piliers
  const tR = 8.9 + (ZS.length - 1 - r) * .2;
  const beams = group();
  XS.forEach((x, i) => {
    const g0 = pillarAt[r + ',' + i]; if (g0 === null) return;
    block(row, x - .015, g0, z - .015, x + .015, TOPP, z + .015, jitter(WOOD, .03));
    const foot = flatPiece(circle(.026), '#8f8b82', .012); foot.position.set(x, g0, z); row.add(foot);
  });
  // longrine (obiki) sur la tête des piliers
  block(row, XS[0] - .03, TOPP, z - .018, XS[12] + .03, YF - .025, z + .018, WOOD2);
  bake(row);
  // traverses enfilées (nuki) : par tronçons continus de piliers assez hauts
  for (const lv of LV) {
    let run = [];
    const flush = () => { if (run.length >= 2) block(beams, XS[run[0]] - .045, lv - .013, z - .007, XS[run[run.length - 1]] + .045, lv + .013, z + .007, WOOD2); run = []; };
    XS.forEach((x, i) => { const g0 = pillarAt[r + ',' + i]; if (g0 !== null && g0 < lv - .04) run.push(i); else flush(); });
    flush();
  }
  bake(beams);
  onUpdate(t => {
    const p = life(t, tR, tR + .6); row.visible = p > 0; row.scale.y = Math.max(.01, spring(p, 4.5, 10));
    const q = life(t, tR + .55, tR + 1.15); beams.visible = q > 0; beams.position.x = 1.4 * (1 - easeInOut(q));
  });
});
// traverses dans l'autre sens, sous les colonnes de rive et au milieu (vues de profil)
[0, 4, 8, 12].forEach((i, k) => {
  const g = group(), x = XS[i];
  for (const lv of LV) {
    let run = [];
    const flush = () => { if (run.length >= 2) block(g, x - .007, lv - .013, ZS[run[run.length - 1]] - .045, x + .007, lv + .013, ZS[run[0]] + .045, WOOD2); run = []; };
    ZS.forEach((z, r) => { const g0 = pillarAt[r + ',' + i]; if (g0 !== null && g0 < lv - .04) run.push(r); else flush(); });
    flush();
  }
  bake(g);
  const t0 = 10.9 + k * .12;
  onUpdate(t => { const q = life(t, t0, t0 + .6); g.visible = q > 0; g.position.z = 1.2 * (1 - easeInOut(q)); });
});
// le plancher : planches de hinoki dans le sens de la profondeur, posées par travées
{
  const n = 50, pw = (STAGE.x1 - STAGE.x0) / n, secs = 5;
  for (let s = 0; s < secs; s++) {
    const g = group(); g.position.y = YF - .025;
    for (let k = s * n / secs; k < (s + 1) * n / secs; k++) {
      const x0 = STAGE.x0 + k * pw + .001, x1 = x0 + pw - .002;
      g.add(flatPiece(rect(x0, -STAGE.z1, x1, -STAGE.z0), pick(['#cfae7f', '#c8a676', '#d6b88b', '#c4a070']), .025, null, { cut: false }));
    }
    bake(g); dropIn(g, 11.0 + s * .14, .5, .45, .03);
  }
  // sol du pavillon (sous les murs)
  const fl = flatPiece(rect(HALL.x0, -HALL.z1, HALL.x1, -HALL.z0), '#7d6650', .02, null, { cut: false }); fl.position.y = YF - .02; world.add(fl);
  dropIn(fl, 11.0, .5, .45, .02);
  // pétales tombés sur les planches (chacun à l'écart de ses voisins)
  const pg = group(), pts = [];
  uvScale(5);
  for (let k = 0; k < 400 && pts.length < 36; k++) {
    const x = R(STAGE.x0 + .05, STAGE.x1 - .05), z = R(-.05, STAGE.z1 - .04);
    if (pts.some(([a, b]) => Math.hypot(a - x, b - z) < .03)) continue; pts.push([x, z]);
    const m = flatPiece(shapeOf(blob(0, 0, .007, .005, 14, .6)), pick(['#f3cdd6', '#f8e2e6', '#eab3c2']), .0012); m.position.set(x, YF + .0004, z); m.rotation.y = R(0, 6); pg.add(m);
  }
  uvScale(1); bake(pg); pg.userData.noZCheck = true;
  onUpdate(t => { pg.visible = t > 13.4; });
}
// garde-corps (kōran) : poteaux, lisses, boutons de bronze (giboshi) aux angles ; ouvert à droite vers l'escalier
const STAIR = { z0: -.055, z1: .095, x0: STAGE.x1, x1: 2.72 };
{
  const g = group(), RC = '#5e4a3a';
  const fence = (ax, az, bx, bz, h = .085) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / .115));
    for (let k = 0; k <= n; k++) { const x = lerp(ax, bx, k / n), z = lerp(az, bz, k / n); block(g, x - .008, YF, z - .008, x + .008, YF + h, z + .008, RC); }
    const rail = (y0, y1, w) => { const dx = bx - ax, dz = bz - az; if (Math.abs(dx) > Math.abs(dz)) block(g, Math.min(ax, bx) - .01, y0, az - w, Math.max(ax, bx) + .01, y1, az + w, RC); else block(g, ax - w, y0, Math.min(az, bz) - .01, ax + w, y1, Math.max(az, bz) + .01, RC); };
    rail(YF + h - .006, YF + h + .008, .012); rail(YF + .045, YF + .052, .006); rail(YF + .01, YF + .017, .006);
  };
  fence(STAGE.x0 + .012, STAGE.z1 - .012, STAGE.x1 - .012, STAGE.z1 - .012);
  fence(STAGE.x0 + .012, -.06, STAGE.x0 + .012, STAGE.z1 - .012);
  fence(STAGE.x1 - .012, STAIR.z1 + .012, STAGE.x1 - .012, STAGE.z1 - .012);
  bake(g);
  const caps = group(g), bronze = foilMat('#7b6a3c', { metal: .55, rough: .45 });
  for (const [x, z] of [[STAGE.x0 + .012, STAGE.z1 - .012], [STAGE.x1 - .012, STAGE.z1 - .012], [STAGE.x0 + .012, -.06], [STAGE.x1 - .012, STAIR.z1 + .012]]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(.022, .03, .022), paperMat(RC)); post.position.set(x, YF + .1, z); caps.add(post);
    const b = new THREE.Mesh(new THREE.SphereGeometry(.014, 14, 10), bronze); b.scale.y = .9; b.position.set(x, YF + .126, z); caps.add(b);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.006, .02, 10), bronze); tip.position.set(x, YF + .146, z); caps.add(tip);
  }
  onUpdate(t => { const p = life(t, 12.1, 12.6); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); g.position.y = YF * (1 - g.scale.y); });
}

// ---------------------------------------------------------------- le Hondō : murs, ailes à pignon, toit d'écorce de cyprès
const BARK = '#73503a', BARK2 = '#5f412f', BARKE = '#8f6a4c';
const hall = group(); hall.position.set((HALL.x0 + HALL.x1) / 2, YF, (HALL.z0 + HALL.z1) / 2);
const HW = HALL.x1 - HALL.x0, HD = HALL.z1 - HALL.z0, HH = .36;
const hallDeco = (side, c, L, w, h) => {
  const keep = [];
  if (side === 'front') {
    const dark = cardPiece(rect(-w / 2 + .01, .02, w / 2 - .01, h - .05), '#2a1f19', .002, null, { cut: false }); dark.position.z = L(0); c.add(dark);
    const n = 11;
    for (let k = 0; k < n; k++) {
      const bx = -w / 2 + (k + .5) * w / n;
      // shitomido relevés : volets à treillis accrochés sous le linteau
      const sh = cardPiece(rect(bx - w / n / 2 + .016, h - .16, bx + w / n / 2 - .016, h - .085), '#4b3628', .002, null, { cut: false }); sh.position.z = L(1); c.add(sh);
      for (let q = 1; q < 4; q++) { const v = cardPiece(rect(bx - w / n / 2 + .016 + q * (w / n - .032) / 4 - .0015, h - .16, bx - w / n / 2 + .016 + q * (w / n - .032) / 4 + .0015, h - .085), '#7a5c41', .001, null, { cut: false }); v.position.z = L(2); c.add(v); }
      const hz = cardPiece(rect(bx - w / n / 2 + .016, h - .125, bx + w / n / 2 - .016, h - .121), '#7a5c41', .001, null, { cut: false }); hz.position.z = L(3); c.add(hz);
      if (k > 2 && k < 8) { const gl = cardPiece(rect(bx - .018, .07, bx + .018, .16), '#000', .002, lampMat('#3b2a20', '#ffb35c'), { cut: false }); gl.position.z = L(1); c.add(gl); keep.push(gl); }
    }
    for (let k = 0; k <= n; k++) { const bx = -w / 2 + k * w / n; const col = cardPiece(rect(bx - .013, 0, bx + .013, h), '#8b6a47', .004, null, { cut: false }); col.position.z = L(4); c.add(col); }
  } else {
    const pl = cardPiece(rect(-w / 2 + .01, .19, w / 2 - .01, h - .06), '#ece4d2', .002, null, { cut: false }); pl.position.z = L(0); c.add(pl);
    const n = Math.max(2, Math.round(w / .19));
    for (let k = 0; k <= n; k++) { const bx = -w / 2 + k * w / n; const col = cardPiece(rect(bx - .012, 0, bx + .012, h), '#8b6a47', .004, null, { cut: false }); col.position.z = L(1); c.add(col); }
  }
  for (const [y0, y1] of [[.0, .025], [.17, .19], [h - .06, h - .045]]) { const b = cardPiece(rect(-w / 2, y0, w / 2, y1), '#6e5038', .003, null, { cut: false }); b.position.z = L(5); c.add(b); }
  for (let bx = -w / 2 + .03; bx < w / 2 - .02; bx += .095) { const br = cardPiece(rect(bx - .016, h - .035, bx + .016, h), '#a37e57', .004, null, { cut: false }); br.position.z = L(5); c.add(br); }   // consoles (kumimono)
  return keep;
};
walls(hall, { w: HW, d: HD, h: HH, t0: 11.6, col: '#7a5a3e', deco: hallDeco, step: .12 });
const OVER = .14, THETA = .7;
const mainRoof = hipRoof(hall, { y: HH - OVER * Math.tan(THETA) + .022, W: HW + 2 * OVER, D: HD + 2 * OVER + .03, theta: THETA, col: BARK, stripCol: BARK2, bandCol: BARKE, t0: 12.4, dur: .75, band: .07, bandTh: .03, strips: 9 });
mainRoof.g.position.z = -.015;
// trois grandes lanternes sous l'égout
for (const x of [-.45, 0, .45]) { const l = chochin(hall, x, HH - .155, HD / 2 + .095, { r: .034, h: .075, col: '#efe4cc', glow: '#ffbf6a', corde: .068 }); onUpdate(t => { l.visible = t > 13.9; l.rotation.z = .03 * osc(step12(t), 1.5, x) * (1 + 3 * GUST(t)); }); }
// les deux ailes à pignon (yokurō) qui s'avancent sur la terrasse
for (const [wx, k] of [[-.775, 0], [1.175, 1]]) {
  const wing = group(); wing.position.set(wx, YF, -.26);
  const wd = (side, c, L, w, h) => {
    if (side === 'front' || side === 'back') {
      const d = cardPiece(rect(-w / 2 + .02, .02, w / 2 - .02, h - .04), '#3a2b21', .002, null, { cut: false }); d.position.z = L(0); c.add(d);
      for (let q = 0; q < 6; q++) { const v = cardPiece(rect(-w / 2 + .03 + q * (w - .06) / 5 - .002, .02, -w / 2 + .03 + q * (w - .06) / 5 + .002, h - .04), '#8b6a47', .001, null, { cut: false }); v.position.z = L(1); c.add(v); }
      for (let q = 0; q < 4; q++) { const hz = cardPiece(rect(-w / 2 + .02, .05 + q * .035, w / 2 - .02, .053 + q * .035), '#8b6a47', .001, null, { cut: false }); hz.position.z = L(2); c.add(hz); }
    } else { const pl = cardPiece(rect(-w / 2 + .01, .1, w / 2 - .01, h - .04), '#ece4d2', .002, null, { cut: false }); pl.position.z = L(0); c.add(pl); }
    for (const bx of [-w / 2 + .012, w / 2 - .012]) { const col = cardPiece(rect(bx - .012, 0, bx + .012, h), '#8b6a47', .004, null, { cut: false }); col.position.z = L(3); c.add(col); }
    const top = cardPiece(rect(-w / 2, h - .03, w / 2, h - .015), '#6e5038', .003, null, { cut: false }); top.position.z = L(4); c.add(top);
  };
  walls(wing, { w: .35, d: .32, h: .2, t0: 11.95 + k * .15, col: '#7a5a3e', deco: wd, step: .1 });
  gableRoof(wing, { y: .2 - .04 * Math.tan(.75) + .012, W: .35 + .08, L: .4, theta: .75, col: BARK, stripCol: BARK2, bandCol: BARKE, t0: 12.35 + k * .2 });
}

// ---------------------------------------------------------------- l'escalier qui descend de la terrasse vers la cascade d'Otowa
{
  const rise = YF - G, N = Math.round(rise / .0135), run = (STAIR.x1 - STAIR.x0) / N, SC = '#7c6248';
  const treads = group(), frame = group();
  for (let k = 0; k < N; k++) {
    const x0 = STAIR.x0 + k * run, yTop = YF - (k + 1) * (rise / N) + .0005;
    block(treads, x0, yTop - .006, STAIR.z0 + .012, x0 + run + .003, yTop, STAIR.z1 - .012, k % 2 ? '#b89a72' : '#c0a27a');
  }
  const per = treads.children[0].geometry.index ? treads.children[0].geometry.toNonIndexed().attributes.position.count : treads.children[0].geometry.attributes.position.count;
  const baked = bake(treads);
  // limons (deux planches inclinées), poteaux jusqu'au sol, main courante
  const slope = Math.atan2(rise, STAIR.x1 - STAIR.x0), Ls = Math.hypot(rise, STAIR.x1 - STAIR.x0);
  for (const z of [STAIR.z0 + .006, STAIR.z1 - .006]) {
    const s = cardPiece(rect(0, -.045, Ls, 0), SC, .012, null, { cut: false }); s.position.set(STAIR.x0, YF, z); s.rotation.z = -slope; frame.add(s);
    for (const u of [.25, .55, .82]) { const x = lerp(STAIR.x0, STAIR.x1, u), y = YF - u * rise - .04; if (y - G > .03) block(frame, x - .011, G, z - .011, x + .011, y, z + .011, WOOD); }
    for (let u = 0; u <= 1.001; u += .125) { const x = lerp(STAIR.x0, STAIR.x1, u) + .01, y = YF - u * rise; block(frame, x - .005, y, z - .005, x + .005, y + .075, z + .005, SC); }
    const hy = .075 * Math.cos(slope), hr = cardPiece(rect(0, hy - .007, Ls, hy + .005), SC, .01, null, { cut: false }); hr.position.set(STAIR.x0 + .01, YF, z); hr.rotation.z = -slope; frame.add(hr);
  }
  bake(frame);
  onUpdate(t => {
    const p = life(t, 12.5, 12.9); frame.visible = p > 0; frame.scale.y = Math.max(.01, spring(p)); frame.position.y = YF * (1 - frame.scale.y) * .0;
    const k = Math.round(N * prog(t, 12.8, 13.8)); treads.visible = k > 0; if (baked) baked.geometry.setDrawRange(0, k * per);
  });
}
// le dessus de la marche sous x (marche par marche, comme les marches bâties ci-dessus), et le plus haut sous les deux pieds
const STEPN = Math.round((YF - G) / .0135), stepTop = x => (x < STAIR.x0 ? YF : YF - (clamp(Math.floor((x - STAIR.x0) / ((STAIR.x1 - STAIR.x0) / STEPN)), 0, STEPN - 1) + 1) * ((YF - G) / STEPN) + .0005);
const stairY = x => Math.max(stepTop(x - .022), stepTop(x + .022));

// ---------------------------------------------------------------- la pagode vermillon de trois étages (Sanjūnotō)
const VERM = '#c5452d', WHITE = '#efe7d6', TILE = '#5c6067';
{
  const px = -2.15, pz = -1.95, top0 = groundUnder(px, pz, .62) + .03;
  const pag = group(); pag.position.set(px, 0, pz); pag.rotation.y = .25;
  blockers.push({ x: px, z: pz, r: .45 });
  const pod = group(pag); block(pod, -.27, G, -.27, .27, top0 - .001, .27, '#9a958b'); block(pod, -.29, top0 - .02, -.29, .29, top0, .29, '#aaa499'); bake(pod); dropIn(pod, 9.2, .5, .5, .02);
  const B = [.34, .29, .24], H = [.17, .15, .13];
  let y = top0;
  const pdeco = (side, c, L, w, h) => {
    const n = 3;
    for (let k = 0; k < n; k++) {
      const bx = -w / 2 + (k + .5) * w / n;
      const p = cardPiece(rect(bx - w / n / 2 + .012, .02, bx + w / n / 2 - .012, h - .04), k === 1 ? '#4d3a2c' : WHITE, .002, null, { cut: false }); p.position.z = L(0); c.add(p);
      if (k !== 1) for (let q = 0; q < 4; q++) { const v = cardPiece(rect(bx - .02 + q * .013, .05, bx - .017 + q * .013, h - .07), '#3f6a58', .001, null, { cut: false }); v.position.z = L(1); c.add(v); }
      else { const d = cardPiece(rect(bx - .006, .02, bx + .006, h - .04), '#c99a3e', .001, null, { cut: false }); d.position.z = L(1); c.add(d); }
    }
    for (let k = 0; k <= n; k++) { const bx = -w / 2 + k * w / n; const col = cardPiece(rect(bx - .011, 0, bx + .011, h), VERM, .004, null, { cut: false }); col.position.z = L(2); c.add(col); }
    const band = cardPiece(rect(-w / 2, h - .04, w / 2, h - .028), VERM, .003, null, { cut: false }); band.position.z = L(3); c.add(band);
    for (let bx = -w / 2 + .02; bx < w / 2 - .01; bx += .05) { const br = cardPiece(rect(bx - .012, h - .0276, bx + .012, h - .0006), '#d8b04a', .004, null, { cut: false }); br.position.z = L(3); c.add(br); }
  };
  for (let i = 0; i < 3; i++) {
    const tier = group(pag); tier.position.y = y;
    const t0 = 9.4 + i * .75;
    walls(tier, { w: B[i], d: B[i], h: H[i], t0, col: VERM, deco: pdeco, step: .08 });
    const ov = .13 - i * .01, W = B[i] + 2 * ov, th = .52;
    hipRoof(tier, {
      y: H[i] - ov * Math.tan(th) + .018, W, D: W, theta: th, col: TILE, stripCol: shade(TILE, .8), bandCol: '#e9e2d2', t0: t0 + .45, dur: .55, band: .03, bandTh: .02, strips: 5, tiles: true,
      finial: i === 2 ? (rise => {                                   // sōrin : flèche de bronze à neuf anneaux et flamme
        const f = new THREE.Group(), bz = foilMat('#8c7a43', { metal: .6, rough: .4 });
        const add = (geo, yy) => { const m = new THREE.Mesh(geo, bz); m.position.y = yy; f.add(m); };
        add(new THREE.CylinderGeometry(.006, .006, .34, 8), .17);
        add(new THREE.CylinderGeometry(.03, .035, .03, 8), .015);
        for (let k = 0; k < 9; k++) { const r = .022 - k * .0012, yy = .06 + k * .022; add(new THREE.TorusGeometry(r, .0035, 6, 16).rotateX(Math.PI / 2), yy); for (const q of [0, 1]) add(new THREE.CylinderGeometry(.0016, .0016, 2 * r, 5).rotateX(Math.PI / 2).rotateY(q * Math.PI / 2), yy); }   // anneaux à rayons
        const fl = cardPiece(shapeOf([[-.018, 0], [.018, 0], [.024, .02], [.01, .03], [.014, .045], [0, .06], [-.014, .045], [-.01, .03], [-.024, .02]]), '#8c7a43', .004, bz); fl.position.y = .27; f.add(fl);
        add(new THREE.SphereGeometry(.009, 10, 8), .345);
        return f;
      }) : null,
    });
    y += H[i] + .055;
  }
  world.add(pag);
  pag.userData.coulisses = { nom: 'La pagode Sanjūnotō', note: 'Trois étages vermillon, toits en cartes cintrées, flèche de feuille de bronze.' };
}

// ---------------------------------------------------------------- la porte Niōmon, au bas de l'allée
{
  const gx = -2.62, gz = 1.6, g = group(); g.position.set(gx, G, gz);
  g.userData.coulisses = { nom: 'La porte Niōmon', note: 'Piliers vermillon et ses deux gardiens découpés.' };
  blockers.push({ x: gx - .27, z: gz, r: .14 }, { x: gx + .27, z: gz, r: .14 });
  const st = group(g); block(st, -.34, 0, -.16, .34, .02, .16, '#a8a296'); bake(st); dropIn(st, 10.0, .4, .4, .02);
  const posts = group(g);
  for (const x of [-.3, -.1, .1, .3]) for (const z of [-.1, .1]) rod(posts, [x, .02, z], [x, .292, z], .016, VERM);
  for (const z of [-.1, .1]) { block(posts, -.33, .27, z - .012, .33, .3, z + .012, VERM); block(posts, -.33, .2, z - .009, .33, .218, z + .009, VERM); }
  bake(posts);
  // les deux gardiens (Niō) derrière leurs treillis, dans les travées latérales
  const nio = group(g);
  for (const [x, col, s] of [[-.2, '#b8432f', 1], [.2, '#9a3b30', -1]]) {
    const body = cardPiece(shapeOf([[-.03, .02], [.03, .02], [.035, .1], [.05 * s, .14], [.02, .16], [.018, .19], [0, .2], [-.018, .19], [-.02, .16], [-.04 * s, .13], [-.035, .1]]), col, .006); body.position.set(x, 0, -.02); nio.add(body);
    for (let q = 0; q < 6; q++) block(nio, x - .075 + q * .03, .02, .095, x - .07 + q * .03, .2, .1, '#3d2c22');
    block(nio, x - .08, .195, .094, x + .08, .2, .1, '#3d2c22');
  }
  bake(nio);
  onUpdate(t => { const p = life(t, 10.3, 10.8); posts.visible = p > 0; posts.scale.y = Math.max(.01, spring(p)); const q = life(t, 10.7, 11.1); nio.visible = q > 0; nio.scale.y = Math.max(.01, spring(q)); });
  // étage : mur blanc à colombages
  const up = group(g); up.position.y = .3;
  walls(up, { w: .62, d: .22, h: .09, t0: 10.9, col: WHITE, step: .06, deco: (side, c, L, w, h) => { for (let k = 0; k <= 4; k++) { const bx = -w / 2 + k * w / 4; const col = cardPiece(rect(bx - .009, 0, bx + .009, h), VERM, .003, null, { cut: false }); col.position.z = L(0); c.add(col); } const b = cardPiece(rect(-w / 2, h - .02, w / 2, h), '#d8b04a', .003, null, { cut: false }); b.position.z = L(1); c.add(b); } });
  hipRoof(up, { y: .09 - .1 * Math.tan(.62) + .015, W: .82, D: .42, theta: .62, col: BARK, stripCol: BARK2, bandCol: BARKE, t0: 11.25, dur: .55, band: .04, bandTh: .02, strips: 5 });
  { const bm = group(up); block(bm, -.3, 0, -.011, .3, .014, .011, VERM); onUpdate(t => { bm.visible = t > 11.5; }); }   // la solive où pend la lanterne
  const big = chochin(g, 0, .285, .0, { r: .04, h: .085, col: '#c8382b', glow: '#ff9a50' }); onUpdate(t => { big.visible = t > 11.5; });
}

// ---------------------------------------------------------------- le clocher (shōrō)
let bellBeam, BELL_TOP = 0;
{
  const bx = -1.78, bz = -.62, g = group(); g.position.set(bx, groundUnder(bx, bz, .4), bz); g.rotation.y = .3; BELL_TOP = g.position.y + .045;
  g.userData.coulisses = { nom: 'Le clocher (shōrō)', note: 'La cloche suspendue sous un toit à quatre pans, sur son socle de pierre.' };
  blockers.push({ x: bx, z: bz, r: .28 });
  const st = group(g); block(st, -.19, 0, -.19, .19, .045, .19, '#a19c91'); bake(st); dropIn(st, 10.4, .4, .4, .02);
  const fr = group(g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) rod(fr, [sx * .14, .045, sz * .14], [sx * .12, .33, sz * .12], .012, VERM);
  for (const s of [-1, 1]) { block(fr, -.15, .3, s * .12 - .01, .15, .325, s * .12 + .01, VERM); block(fr, s * .12 - .01, .3, -.15, s * .12 + .01, .325, .15, VERM); block(fr, -.15, .12, s * .13 - .007, .15, .135, s * .13 + .007, VERM); }
  block(fr, -.13, .3, -.012, .13, .325, .012, VERM); block(fr, -.13, .3, -.04, -.11, .32, .04, VERM);      // la poutre qui porte la cloche et le bélier
  bake(fr);
  // la cloche de bronze et son anse, pendue à la poutre
  const bell = group(g); bell.position.y = .3;
  { const prof = [[.0, -.005], [.035, -.01], [.04, -.05], [.044, -.1], [.052, -.13], [.05, -.135], [0, -.135]].map(([r, y]) => new THREE.Vector2(r, y));
    const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 20), paperMat('#4f5a4a')); bell.add(m);
    for (let k = 0; k < 3; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.0405 + k * .002, .0018, 4, 22), paperMat('#66735f')); ring.rotation.x = Math.PI / 2; ring.position.y = -.04 - k * .035; bell.add(ring); }
    rod(bell, [0, -.005, 0], [0, .0, 0], .006, '#3d4538'); }
  // la poutre de frappe (shumoku), pendue à deux cordes
  bellBeam = group(g); bellBeam.position.set(-.12, .301, 0);
  { rod(bellBeam, [-.05, -.124, 0], [0, 0, -.03], .0012, '#d9c9a2'); rod(bellBeam, [.01, -.124, 0], [0, 0, .03], .0012, '#d9c9a2');
    const log = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .1, 10), paperMat('#b3936b')); log.rotation.z = Math.PI / 2; log.position.set(-.02, -.131, 0); bellBeam.add(log); }
  onUpdate(t => { const p = life(t, 10.6, 11.1); fr.visible = p > 0; fr.scale.y = Math.max(.01, spring(p)); const q = life(t, 11.6, 12.0); bell.visible = bellBeam.visible = q > 0; bell.scale.setScalar(Math.max(.01, spring(q))); });
  hipRoof(g, { y: .325 - .09 * Math.tan(.6) + .016, W: .42, D: .42, theta: .6, col: BARK, stripCol: BARK2, bandCol: BARKE, t0: 11.1, dur: .5, band: .035, bandTh: .02, strips: 4 });
  // la frappe : la poutre recule puis vient heurter la cloche (deux coups)
  onUpdate(t => {
    const strike = u => { const a = prog(t, u, u + .5), b = prog(t, u + .5, u + .62), c2 = prog(t, u + .62, u + 1.2); return a < 1 ? -.55 * easeInOut(a) : b < 1 ? lerp(-.55, .12, b) : .12 * (1 - easeOut(c2)); };
    const s = t < 25.9 ? strike(24.8) : strike(25.9);
    bellBeam.rotation.z = s * .76; bell.rotation.z = .05 * Math.max(0, Math.sin((t - 25.42) * 9)) * Math.exp(-(t - 25.42)) * (t > 25.42 ? 1 : 0) + .05 * Math.max(0, Math.sin((t - 26.52) * 9)) * Math.exp(-(t - 26.52)) * (t > 26.52 ? 1 : 0);
  });
}

// ---------------------------------------------------------------- la cascade d'Otowa : mur de pierre, auvent, trois filets
const OT = { x: 3.15, z: -.28 };
{
  const g = group(); g.position.set(OT.x, G, OT.z);
  blockers.push({ x: OT.x, z: OT.z + .1, r: .4 });
  const wall = group(g);
  block(wall, -.34, 0, -.08, .34, .38, -.02, '#8d8a81');
  for (let k = 0; k < 26; k++) { const x = -.31 + (k % 7) * .1 + (Math.floor(k / 7) % 2) * .05, y = .03 + Math.floor(k / 7) * .09; if (x > .31) continue; const s = cardPiece(shapeOf(blob(0, 0, .045, .036, 16, .9)), pick(['#a29e94', '#959187', '#b3ada2', '#888479']), .006); s.position.set(x, y + .02, -.016); wall.add(s); }
  // rigoles de bois qui portent l'eau au-dessus du bassin
  for (const x of [-.12, 0, .12]) block(wall, x - .008, .27, -.02, x + .008, .284, .1, '#7c6248');
  // bassin de pierre
  block(wall, -.3, 0, .02, .3, .03, .24, '#9c978c');
  const water = flatPiece(rect(-.27, -.21, .27, -.05), '#4f88ab', .004, null, { cut: false }); water.position.y = .0302; wall.add(water);
  bake(wall); dropIn(wall, 11.2, .5, .5, .03);
  gableRoof(g, { y: .34, W: .3, L: .74, theta: .6, col: BARK, stripCol: BARK2, bandCol: BARKE, t0: 11.7 }).g.rotation.y = Math.PI / 2;
  // trois filets d'eau : bandes de papier bleu-blanc dont les tirets descendent
  const streams = group(g); streams.userData.liquide = true;   // filets d'eau et leurs tirets qui tombent : de l'eau
  for (const x of [-.12, 0, .12]) {
    const s = cardPiece(rect(-.005, .03, .005, .278), '#bcdcec', .003, paperMat('#bcdcec', { emissive: new THREE.Color('#a8d0ee'), emissiveIntensity: .25 }), { cut: false }); s.position.set(x, 0, .095); streams.add(s);
    for (let k = 0; k < 5; k++) { const d = cardPiece(rect(-.004, 0, .004, .03), '#f4fbff', .0015, null, { cut: false }); d.position.set(x, 0, .0975); d.userData.k = k; streams.add(d); }
  }
  onUpdate(t => {
    const p = life(t, 12.2, 12.6); streams.visible = p > 0; streams.scale.y = Math.max(.01, p);
    const ts = step12(t);
    streams.children.forEach(d => { if (d.userData.k === undefined) return; const u = mod(cyc(ts, 40) + d.userData.k / 5, 1); d.position.y = .245 - u * .21; });
  });
}
// ---------------------------------------------------------------- le salon de thé du premier plan (d'après Hiroshige)
const TEA = { x: 2.05, z: 1.6, rot: -.22 };
const benches = [];
{
  const g = group(); g.position.set(TEA.x, G, TEA.z); g.rotation.y = TEA.rot;
  g.userData.coulisses = { nom: 'Le salon de thé', note: 'D’après Hiroshige : bancs, auvent de paille et lanternes.' };
  blockers.push({ x: TEA.x, z: TEA.z, r: .38 });
  const fl = flatPiece(rect(-.24, -.15, .24, .15), '#b29a74', .012); g.add(fl); dropIn(fl, 10.3, .4, .4, .02);
  walls(g, { w: .48, d: .3, h: .2, t0: 10.5, col: '#a9875d', skip: ['front'], step: .1, deco: (side, c, L, w, h) => {
    for (let k = 0; k < 9; k++) { const v = cardPiece(rect(-w / 2 + .02 + k * (w - .04) / 8 - .002, .02, -w / 2 + .02 + k * (w - .04) / 8 + .002, h - .03), '#c9b089', .001, null, { cut: false }); v.position.z = L(0); c.add(v); }   // stores de roseau
    for (const bx of [-w / 2 + .012, w / 2 - .012]) { const col = cardPiece(rect(bx - .01, 0, bx + .01, h - .0006), '#5e4634', .003, null, { cut: false }); col.position.z = L(1); c.add(col); }
  } });
  const fp = group(g); for (const x of [-.228, .228]) block(fp, x - .01, .012, .128, x + .01, .1985, .148, '#5e4634'); block(fp, -.24, .19, .13, .24, .2, .148, '#5e4634'); bake(fp);
  onUpdate(t => { const p = life(t, 10.7, 11.1); fp.visible = p > 0; fp.scale.y = Math.max(.01, spring(p)); });
  const rh = group(g); rh.rotation.y = Math.PI / 2;
  gableRoof(rh, { y: .19, W: .42, L: .6, theta: .62, col: '#a58a57', stripCol: '#8c7445', bandCol: '#bba26b', gableCol: '#c9b089', frame: '#5e4634', t0: 10.9, strips: 5 });
  // rangée de lanternes rouges sous l'auvent
  const lan = [];
  for (let k = 0; k < 5; k++) { const l = chochin(g, -.2 + k * .1, .163, .175, { r: .02, h: .045, corde: .03 }); lan.push(l); }
  onUpdate(t => lan.forEach((l, k) => { l.visible = t > 11.6 + k * .06; l.rotation.z = .05 * osc(step12(t), 1.8, k) * (1 + 3 * GUST(t)); }));
  // bancs couverts de feutre rouge (mōsen) et grande ombrelle plantée
  for (const [bx, bz, r] of [[-.12, .32, 0], [.2, .36, .1]]) {
    const b = group(g); b.position.set(bx, 0, bz); b.rotation.y = r;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) block(b, sx * .1 - .006, 0, sz * .035 - .006, sx * .1 + .006, .045, sz * .035 + .006, '#6e5640');
    block(b, -.12, .045, -.05, .12, .053, .05, '#c33a2c'); block(b, -.12, .02, -.051, .12, .045, -.045, '#c33a2c');
    bake(b); dropIn(b, 11.0 + bx, .45, .45, .02);
    const w = new THREE.Vector3(bx, .053, bz).applyAxisAngle(V3(0, 1, 0), TEA.rot).add(V3(TEA.x, G, TEA.z));
    benches.push({ x: w.x, z: w.z, y: w.y, rot: TEA.rot + r });
  }
  const um = wagasa('#c8392c', .15, { inner: '#f0dfc0', pole: .26 }); um.position.set(.42, .003, .3); um.rotation.z = -.08; g.add(um);
  onUpdate(t => { const p = life(t, 11.3, 11.8); um.visible = p > 0; um.scale.y = Math.max(.01, spring(p)); });
}
// lanternes de pierre le long de l'allée
const nVeg = world.children.length;
const lanterns = [];
[[-2.35, 2.55, -1], [-2.4, 1.15, 1], [-1.0, .62, -1], [.85, .62, -1], [1.95, .62, 1], [-2.85, 2.0, 1]].forEach(([x, z], k) => lanterns.push(stoneLantern(world, x, z, 12.6 + k * .08)));
lanterns.forEach(l => blockers.push({ x: l.position.x, z: l.position.z, r: .06 }));

// ---------------------------------------------------------------- arbres : pins sur la crête, cèdres, cerisiers en fleurs
const inHill = (x, z) => groundAt(x, z) > G + .01;
const nearHall = (x, z) => x > HALL.x0 - .35 && x < STAIR.x1 + .1 && z > HALL.z0 - .35 && z < STAGE.z1 + .2;
const pines = scatter(16, [-3.0, 3.8, -4.2, -1.9], (x, z, i) => popTree(x, z, i % 4 ? 'pine' : 'cypress', 9.4 + i * .06, { h: R(.4, .62), colors: ['#2f5a43', '#3a6a4d', '#2a4f3c', '#44714f'] }), {
  minDist: .32, accept: (x, z) => groundAt(x, z) > .55 && !nearHall(x, z) && Math.hypot(x + 2.15, z + 1.95) > .5 && Math.hypot(x - .2, z + 1.7) > .9,
});
// axes de caméra à garder dégagés (de la caméra au sujet, dans le plan du sol)
const segD = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, u = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - ax - u * dx, z - az - u * dz); };
const VIEWS = [[[-2.1, 3.3], [-2.6, 1.7], .3], [[3.55, 1.3], [3.1, -.15], .4], [[1.9, 2.35], [1.0, 1.05], .38], [[1.65, 2.0], [.92, 1.25], .32], [[1.75, 3.2], [.3, .1], .25], [[-1.28, -.02], [-1.78, -.62], .28], [[-.25, 2.75], [-.95, 1.85], .3]];
const clearView = (x, z) => VIEWS.every(([a, b, r]) => segD(x, z, a, b) > r);
const sakuraAt = [];
const cherries = scatter(46, [-4.2, 4.2, -3.0, 2.9], (x, z, i) => { sakuraAt.push([x, z]); return sakura(world, x, z, 10.0 + (x + 4.2) / 8.4 * 3.0 + R(0, .3), { h: R(.3, .52) }); }, {
  minDist: .3, pad: .05,
  accept: (x, z) => (x / 4.2) ** 2 + ((z + .1) / 3.1) ** 2 < 1 && !nearHall(x, z) && sando.dist(x, z) > .1 && brook.dist(x, z) > .08 && Math.hypot(x - .2, z - 1.0) > .6 && !(z > 1.8 && Math.abs(x - .3) < 1.2) && groundAt(x, z) < .9 && clearView(x, z),
  density: (x, z) => (Math.abs(x - .2) < 2.2 && z > -1.3 && z < 1.1 ? 1 : .55),
});
// érables au vert tendre près de la cascade et du salon de thé
const nMaple = world.children.length;
for (const [x, z] of [[3.75, -.2], [3.9, .9], [2.75, 2.45], [-3.4, .5], [-3.6, 2.3]]) if (clearView(x, z) && !blockers.some(b => Math.hypot(b.x - x, b.z - z) < b.r)) popTree(x, z, 'round', 11.4 + x * .05, { h: R(.28, .36), colors: ['#94b85a', '#a6c565', '#86ab51'] });
// (retirés après coup, le tirage ne change pas) : un érable sous la couronne d'un cerisier, leurs branches se traversaient
world.children.slice(nMaple).forEach(g => { if (sakuraAt.some(([a, b]) => Math.hypot(a - g.position.x, b - g.position.z) < .3)) g.removeFromParent(); });
// herbes et touffes dans la vallée, pétales tombés autour des cerisiers
const tufts = scatter(100, [-4.3, 4.3, -1.2, 3.0], (x, z) => grassTuft(x, z, 10.6 + (x + 4.5) / 9 * 2.4 + R(0, .3), { color: pick(['#7b9450', '#89a35a', '#6f8a47', '#98ac63']), h: R(.035, .07), w: R(.05, .08) }), {
  minDist: .1, pad: .03, accept: (x, z) => (x / 4.3) ** 2 + ((z - .5) / 2.6) ** 2 < 1 && !nearHall(x, z) && sando.dist(x, z) > .07 && brook.dist(x, z) > .06 && !inHill(x, z),
});
litter(75, [-4.0, 4.0, -2.6, 2.9], 13.0, { colors: ['#f3cdd6', '#f8e2e6', '#eab3c2', '#fbeef0'], size: [.008, .016], span: 1.4, accept: (x, z) => sakuraAt.some(([a, b]) => Math.hypot(a - x, b - z) < .3) && sando.dist(x, z) > .01 && brook.dist(x, z) > .01 });
{
  // les arbres qui débordent : couronne dans la porte, le salon de thé, la colline ou le fond ; cerisiers dont les couronnes se mêlent
  const kept = [];
  cherries.forEach(g => { const { x, z, y } = g.position;
    const slope = [0, 1, 2, 3, 4, 5, 6, 7].some(k => groundAt(x + Math.cos(k * .785) * .2, z + Math.sin(k * .785) * .2) > y + .03);
    if (Math.hypot(x + 2.62, z - 1.6) < .62 || Math.hypot(x - TEA.x, z - TEA.z) < .62 || slope || kept.some(([a, b]) => Math.hypot(a - x, b - z) < .36)) g.removeFromParent(); else kept.push([x, z]); });
  pines.forEach(g => { if (g.position.z < -3.5) g.removeFromParent(); });
  // les touffes sur le chemin des pantins (serveuse, chien, enfant, pèlerins de la cascade)
  const walks = [[[TEA.x - .05, TEA.z + .07], [benches[0].x + .05, benches[0].z + .1]], [[TEA.x - .05, TEA.z + .07], [benches[1].x - .04, benches[1].z + .12]],
    [[TEA.x + .35, TEA.z + .45], [TEA.x - .2, TEA.z + .55]], [[TEA.x - .2, TEA.z + .55], [.95, 1.3]], [[.2, 1.36], [.97, 1.24]], [[.97, 1.24], [.45, 1.5]],
    [[3.23, .55], [3.03, .02]], [[3.03, .02], [STAIR.x1 + .03, .02]], [[3.47, .55], [3.27, .02]], [[3.27, .02], [STAIR.x1 + .03, .06]]];
  tufts.forEach(g => { if (walks.some(([a, b]) => segD(g.position.x, g.position.z, a, b) < .1)) g.removeFromParent(); });
  // hors de la page : enlevés ; plantés hors de la seconde couche du sol : posés sur la première, 8 mm plus bas
  world.children.slice(nVeg).forEach(o => { const { x, z } = o.position; if (!inPoly(x, z, PAGE)) o.removeFromParent(); else if (Math.abs(o.position.y - G) < 1e-6 && !inPoly(x, z, SECOND)) o.position.y = G - .008; });
}

// ---------------------------------------------------------------- le vent, la pluie de pétales
const GUSTT = [20.3, 22.4];
setGust(t => smooth(prog(t, GUSTT[0], GUSTT[0] + .6)) * (1 - smooth(prog(t, GUSTT[1] - .8, GUSTT[1]))));
const teaFloor = (x, z) => Math.max(...[[0, 0], [.02, 0], [-.02, 0], [0, .02], [0, -.02]].map(([a, b]) => teaFloor0(x + a, z + b)));   // un pied dessus : on monte
const teaFloor0 = (x, z) => { const dx = x - TEA.x, dz = z - TEA.z, c = Math.cos(TEA.rot), s = Math.sin(TEA.rot), lx = c * dx - s * dz, lz = s * dx + c * dz; return Math.abs(lx) < .25 && Math.abs(lz) < .16 ? G + .012 : -1; };   // plancher du salon de thé
const floorAt = (x, z) => {
  if (x > STAGE.x0 && x < STAGE.x1 && z > STAGE.z0 && z < STAGE.z1) return YF;
  if (x >= STAIR.x0 && x < STAIR.x1 && z > STAIR.z0 && z < STAIR.z1) return stairY(x);
  if (Math.abs(x + 2.62) < .36 && Math.abs(z - 1.6) < .18) return G + .02;          // le soubassement de pierre de la porte Niōmon
  return Math.max(solAt(x, z) + (sando.dist(x, z) < .01 ? .0075 : 0), teaFloor(x, z));
};
const nPetals = world.children.length;
petalSnow(world, { n: 130, area: [-3.8, 3.2, -2.4, 2.4], top: 2.1, t0: 13.4, t1: 26.0, cycles: 7, ground: floorAt });
world.children.slice(nPetals).forEach(o => o.userData.noContact = true);   // pluie de pétales : des particules légères comme la poussière, qui traversent les toits en tombant

// ---------------------------------------------------------------- les gens du temple et les pèlerins
const SKINS = ['#efd3b6', '#ead0b0', '#f2dac0', '#e6c7a6'];
const pathPts = (u0, u1, n = 8) => { const out = []; for (let k = 0; k <= n; k++) { const p = sando.curve.getPointAt(lerp(u0, u1, k / n)); out.push([p.x, p.z]); } return out; };
const along = (pts, tA, tB, off = [0, 0]) => { const L = []; let tot = 0; for (let k = 1; k < pts.length; k++) tot += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); let acc = 0; return pts.map((p, k) => { if (k) acc += Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1]); return [lerp(tA, tB, acc / tot), [p[0] + off[0], p[1] + off[1]]]; }); };
const hold = (p, obj, x = 0, y = -.046) => { const h = new THREE.Group(); h.position.set(x, y, 0); p.arms[1].add(h); h.add(obj); return h; };

// le moine qui balaie les pétales sur la terrasse (balai de bambou)
{
  const m = kimonoPerson({ kind: 'monk', kimono: '#2f2c33', kesa: '#b8862e', skin: SKINS[1] });
  const broom = new THREE.Group(); rod(broom, [0, .02, 0], [0, -.052, 0], .0016, '#b89a5c'); const br = cardPiece(shapeOf([[-.012, -.05], [.012, -.05], [.02, -.079], [-.02, -.079]]), '#c9b07a', .003);   // balai court : il frôle les planches sans y entrer broom.add(br); broom.rotation.z = .5;
  hold(m, broom);
  actor(m, [[0, [-.7, .22]], [14.8, [-.7, .22]], [19.6, [.7, .24]], [21.0, [.7, .24]], [24.0, [-.3, -.2]], [27, [-.3, -.2]]], 13.6, { yAt: floorAt, face: () => [0, .6], pose: (t, a) => (t > 14.8 && t < 19.6 ? 'idle' : a) });
  onUpdate(t => { if (t > 14.8 && t < 19.6) { const s = osc(step12(t), 7); m.arms[1].rotation.z = .55 + .35 * s; m.arms[0].rotation.z = .4 + .3 * s; m.body.rotation.z = -.12; } });
}
// le moine du clocher
actor(kimonoPerson({ kind: 'monk', kimono: '#3a3640', kesa: '#9c6b2a', skin: SKINS[0] }), [[0, [-1.897, -.49]], [24.4, [-1.897, -.49]]], 13.8, {
  yAt: () => BELL_TOP + .0005, face: () => [-1.6, -.68], pose: t => (t > 24.7 && t < 27 ? 'push' : 'idle'),
});
// la jeune femme à l'ombrelle rouge, sur la terrasse
const lady = kimonoPerson({ kind: 'f', kimono: '#d77a8c', pattern: '#f7e3e8', obi: '#3c4f8a', skin: SKINS[2] });
actor(lady, [[0, [.3, .1]], [16.0, [.3, .1]], [19.4, [.62, .3]], [27, [.62, .3]]], 13.9, { yAt: floorAt, face: t => (t < 20.4 ? [.6, 1.2] : [.95, 1.2]), pose: (t, a) => (t > 20.6 && t < 23.2 ? 'point' : t > 23.2 ? 'wave' : a) });
const parasol = wagasa('#c4372d', .06); parasol.userData.noZCheck = true; world.add(parasol);
const PAR = { off: 20.55, land: 23.25, pick: 23.5, kid: null };
// sa compagne, un samouraï et un marchand accoudés au garde-corps
actor(kimonoPerson({ kind: 'f', kimono: '#5d7fa8', pattern: '#e8eef6', obi: '#c9a24a', skin: SKINS[0] }), [[0, [.45, .02]], [16.0, [.45, .02]], [19.4, [.78, .26]], [27, [.78, .26]]], 14.0, { yAt: floorAt, face: () => [.8, 1.2], pose: (t, a) => (t > 20.6 && t < 22.8 ? 'cheer' : a) });
actor(kimonoPerson({ kind: 'samurai', haori: '#2e3a4f', hakama: '#6a6c78', skin: SKINS[3] }), [[0, [-.35, .3]], [27, [-.35, .3]]], 14.1, { yAt: floorAt, face: t => (t < 20.5 ? [-.3, 1.4] : [.9, 1.2]), pose: t => (t > 20.8 && t < 22.4 ? 'point' : 'idle') });
actor(kimonoPerson({ kind: 'm', kimono: '#7a5f3c', haori: '#5c4a35', skin: SKINS[1] }), [[0, [-.12, .3]], [17, [-.12, .3]], [18.5, [.0, -.1]], [22, [.0, -.1]], [24, [-.45, -.05]], [27, [-.45, -.05]]], 14.2, { yAt: floorAt, face: () => [-.12, 1.4] });
// les deux pèlerins de la cascade : ils boivent, puis montent l'escalier
const ladle = () => { const l = new THREE.Group(); rod(l, [0, .01, 0], [.07, .005, 0], .0012, '#c9b07a'); const cup = new THREE.Mesh(new THREE.CylinderGeometry(.008, .007, .01, 10), paperMat('#b89a62')); cup.position.set(.07, .005, 0); l.add(cup); return l; };   // louche courte, tenue haute : elle ne plonge ni dans le bassin de pierre ni dans le sol
[[{ kind: 'm', kimono: '#e6e0d2', obi: '#7c6a4a', hat: 'kasa', skin: SKINS[1] }, 3.03, 15.6], [{ kind: 'f', kimono: '#8a6aa0', pattern: '#e6d7ee', obi: '#e2c070', skin: SKINS[2] }, 3.27, 16.3]].forEach(([o, x, tDrink], i) => {
  const p = kimonoPerson(o); hold(p, ladle());
  const top = [STAIR.x0 + .08, .02 + i * .04];
  actor(p, [[0, [x + .2, .55]], [14.6 + i * .4, [x + .2, .55]], [15.4 + i * .5, [x, .02]], [18.2 + i * .3, [x, .02]], [19.0 + i * .3, [STAIR.x1 + .036, .02 + i * .03]], [22.2 + i * .3, top], [24.0 + i * .3, [.75 + i * .25, .12]], [27, [.75 + i * .25, .12]]], 13.8 + i * .1, {
    yAt: floorAt, face: t => (t < 19 ? [x, -.5] : [.6, 1.2]), pose: (t, a) => (t > tDrink - .3 && t < 18.0 + i * .3 ? 'reach' : a),
  });
});
// les pèlerins qui passent la porte Niōmon et montent l'allée
[[{ kind: 'm', kimono: '#4a5f4a', haori: '#3a4a3a', hat: 'kasa', hatColor: '#d2b273', skin: SKINS[3] }, 14.4, .0, [.02, 0]], [{ kind: 'f', kimono: '#b5543e', pattern: '#f0d9c8', obi: '#2f3a5e', skin: SKINS[0] }, 14.6, .05, [-.03, .02]],
  [{ kind: 'child', girl: true, kimono: '#e3b23c', pattern: '#fff1c8', obi: '#c4372d', skin: SKINS[2] }, 14.9, .1, [.03, -.02]]].forEach(([o, tStart, du, off], i) => {
  const pts = pathPts(.06 - du * .4, .62 - du * .4, 10);                      // même allure, celui qui part le premier est devant : la file ne se traverse pas
  actor(kimonoPerson(o), [[0, pts[0]], ...along(pts, tStart, tStart + 10.5, off)], 13.9 + i * .1, { yAt: floorAt, face: () => [.2, -.2] });
});
// le garçon qui ramasse l'ombrelle
const kid = kimonoPerson({ kind: 'child', kimono: '#4f6fa0', pattern: '#dde6f3', obi: '#e0c068', skin: SKINS[1] });
PAR.kid = kid;
actor(kid, [[0, [.2, 1.36]], [22.5, [.2, 1.36]], [23.4, [.953, 1.245]], [24.3, [.953, 1.245]], [25.9, [.45, 1.5]], [27, [.45, 1.5]]], 14.0, { yAt: floorAt, face: t => (t < 22.7 ? [.4, .2] : [.4, -.3]), pose: (t, a) => (t > 23.55 && t < 24.3 ? 'cheer' : a) });
// la serveuse du salon de thé et ses clients
{
  const tray = () => { const g = new THREE.Group(); block(g, -.02, -.002, -.014, .02, .002, .014, '#2d1f1a'); const cup = new THREE.Mesh(new THREE.CylinderGeometry(.005, .004, .008, 10), paperMat('#e8e1d0')); cup.position.y = .006; g.add(cup); g.position.x = .012; return g; };
  const w = kimonoPerson({ kind: 'f', kimono: '#3c5a7c', pattern: '#cfe0ef', obi: '#c4372d', skin: SKINS[2], scale: .92 }); const plateau = tray(); hold(w, plateau);
  const a = [TEA.x - .05, TEA.z + .07], b = [benches[0].x + .05, benches[0].z + .1], c = [benches[1].x - .04, benches[1].z + .12];
  // elle sort sous l'auvent entre deux lanternes (x local −0,05 ou +0,05), pas au travers
  const teaW = (lx, lz) => { const v = new THREE.Vector3(lx, 0, lz).applyAxisAngle(V3(0, 1, 0), TEA.rot); return [TEA.x + v.x, TEA.z + v.z]; }, gL = teaW(-.05, .175), gR = teaW(.05, .175);
  actor(w, [[0, a], [15.2, a], [15.6, gL], [16.0, b], [17.0, b], [17.4, gL], [17.8, a], [19.0, a], [19.4, gR], [19.8, c], [20.8, c], [21.2, gR], [21.6, a], [27, a]], 13.9, { yAt: floorAt, pose: (t, m) => (m === 'idle' ? 'carry' : m), face: () => [TEA.x, TEA.z + .6] });
  onUpdate(t => { w.arms[1].rotation.z = 1.05; let a = 0; for (let x = plateau.parent; x && x !== w.g; x = x.parent) a += x.rotation.z; plateau.rotation.z = -a; });   // le plateau reste de niveau, quoi que fasse le bras
  benches.forEach((bn, i) => {
    const p = kimonoPerson(i ? { kind: 'm', kimono: '#6b5a7a', haori: '#4a3f58', skin: SKINS[0] } : { kind: 'f', kimono: '#e19a5b', pattern: '#fbe8d6', obi: '#556b3f', skin: SKINS[3] });
    const sx = bn.x - Math.cos(bn.rot) * .04 * (i ? -1 : 1), sz = bn.z + Math.sin(bn.rot) * .04 * (i ? -1 : 1);
    actor(p, [[0, [sx, sz]]], 13.95 + i * .1, { yAt: () => bn.y - .0045, face: () => [sx + .3, sz + .6], pose: () => 'sit' });
  });
  // le chien shiba du salon de thé
  actor(puppet({ body: '#c98b4a', legs: '#efe1c8' }, 'dog'), [[0, [TEA.x + .35, TEA.z + .45]], [18.0, [TEA.x + .35, TEA.z + .45]], [19.2, [TEA.x - .2, TEA.z + .55]], [23.2, [TEA.x - .2, TEA.z + .55]], [23.9, [.95, 1.3]], [25.5, [.95, 1.3]]], 14.2, { yAt: floorAt, face: () => [TEA.x, TEA.z] });
}
// le pique-nique de hanami : un feutre rouge sous les cerisiers, une boîte laquée, un flacon de saké, et une danseuse à l'éventail
{
  const PX = -.95, PZ = 1.85, rot = .35, top = groundUnder(PX, PZ, .42, .3, rot) + .0035;
  const g = group(); g.position.set(PX, top - .003, PZ); g.rotation.y = rot;
  g.add(flatPiece(rect(-.17, -.12, .17, .12), '#c3392c', .003));
  const box = group(g); block(box, -.03, .003, -.02, .03, .026, .02, '#1f1a1c'); block(box, -.031, .026, -.021, .031, .03, .021, '#a52a24');
  const bottle = new THREE.Mesh(new THREE.CylinderGeometry(.007, .011, .04, 12), paperMat('#efe8da')); bottle.position.set(.06, .023, .03); box.add(bottle);
  for (const [x, z] of [[.075, -.02], [.09, .0]]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(.006, .004, .007, 10), paperMat('#c33a2c')); cup.position.set(x, .0065, z); box.add(cup); }
  bake(box); box.position.set(-.02, 0, .02);
  dropIn(g, 12.9, .5, .5, .06);
  const seat = (x, z) => { const v = new THREE.Vector3(x, 0, z).applyAxisAngle(V3(0, 1, 0), rot); return [PX + v.x, PZ + v.z]; };
  [[{ kind: 'm', kimono: '#556b8c', haori: '#3e4f6a', skin: SKINS[0] }, -.11, -.05], [{ kind: 'f', kimono: '#7aa06a', pattern: '#eef6e4', obi: '#c4372d', skin: SKINS[2] }, .1, -.07]].forEach(([o, x, z], i) => {
    const [sx, sz] = seat(x, z);
    const p = kimonoPerson(o);   // assis sur le feutre ; il trinque sans se lever
    actor(p, [[0, [sx, sz]]], 14.0 + i * .1, { yAt: () => top, face: () => [PX, PZ], pose: () => 'sit' });
    if (i === 0) onUpdate(t => { if (t > 18 && t < 22) { const c = osc(step12(t), 9); p.arms[0].rotation.z = 2.5 + .3 * c; p.arms[1].rotation.z = 2.7 - .3 * c; } });
  });
  const dancer = kimonoPerson({ kind: 'f', kimono: '#f0e6f0', pattern: '#d9a3c0', obi: '#7a3a6a', skin: SKINS[0] });
  const fan = new THREE.Group(); { const pts = [[0, 0]]; for (let k = 0; k <= 12; k++) { const a = -.4 + k / 12 * 2.2; pts.push([Math.cos(a) * .035, Math.sin(a) * .035]); } const f = cardPiece(shapeOf(pts), '#e8c25a', .0015); fan.add(f); for (let k = 0; k < 6; k++) { const a = -.4 + k / 5 * 2.2; rod(fan, [0, 0, .001], [Math.cos(a) * .033, Math.sin(a) * .033, .001], .0006, '#5a3a24'); } fan.rotation.z = -.6; }
  hold(dancer, fan);
  const [dx, dz] = seat(0, .07);
  actor(dancer, [[0, [dx, dz]]], 14.2, { yAt: () => top, face: () => [PX, PZ], pose: () => 'wave' });
  onUpdate(t => { const ts = step12(t); dancer.g.rotation.y = Math.PI * 2 * cyc(ts, 6) ; dancer.body.rotation.z = .08 * osc(ts, 5); fan.rotation.z = -.6 + .5 * osc(ts, 9); });
  blockers.push({ x: PX, z: PZ, r: .25 });
}
// la bouilloire du salon de thé, sur son brasero, et sa vapeur
{
  const v = new THREE.Vector3(.1, 0, -.04).applyAxisAngle(V3(0, 1, 0), TEA.rot), kx = TEA.x + v.x, kz = TEA.z + v.z;
  const k = group(); k.position.set(kx, G + .012, kz);
  block(k, -.022, 0, -.022, .022, .03, .022, '#6a5c50');
  const pot = new THREE.Mesh(new THREE.SphereGeometry(.017, 14, 10), paperMat('#2b2827')); pot.scale.y = .8; pot.position.y = .045; k.add(pot);
  rod(k, [-.012, .055, 0], [.012, .055, 0], .0012, '#2b2827');
  bake(k); dropIn(k, 11.8, .4, .4, .02);
  paperSmoke(() => V3(kx, G + .075, kz), { t0: 13.6, count: 5, rise: .26, size: .016, color: '#f3efe8', cycles: 10, drift: [.05, .02] });
}
// l'ombrelle : dans la main de la jeune femme, puis emportée par le vent, puis ramassée par l'enfant
{
  const hand = new THREE.Vector3(), fly = track([
    [PAR.off, [0, 0, 0]], [PAR.off + .5, [.08, .32, .25]], [PAR.off + 1.0, [.22, .22, .55]], [PAR.off + 1.6, [.3, -.22, .75]], [PAR.off + 2.2, [.37, -.72, .87]], [PAR.land, [.4, -1.13, .92]],
  ], smooth);
  let rel = null; const pbox = new THREE.Box3();
  onUpdate(t => {
    const hp = lady.arms[1]; lady.g.updateMatrixWorld(true);
    if (t < PAR.off) {                                                     // tenue au-dessus de l'épaule
      lady.arms[1].rotation.z = 2.25; lady.arms[1].updateMatrixWorld(true);
      hp.localToWorld(hand.set(0, -.044, 0)); parasol.position.copy(hand); parasol.rotation.set(.1, 0, -.3); parasol.visible = lady.g.visible;
      return;
    }
    parasol.visible = true;
    if (t < PAR.pick) {
      // point de départ : la main au moment où le vent l'arrache (position fixe, recalculée de façon pure)
      const x0 = lady.g.position.x, z0 = lady.g.position.z, start = [x0 + .015, YF + .19, z0];
      const d = fly(t), spin = prog(t, PAR.off, PAR.land), land = prog(t, PAR.land - .25, PAR.land);
      parasol.position.set(start[0] + d[0], Math.max(floorAt(start[0] + d[0], start[2] + d[2]) + .004, start[1] + d[1]), start[2] + d[2]);
      parasol.rotation.set(.3 + spin * 2.2 + land * .25, spin * 9, -.3 - spin * 1.0 + land * 1.0);
      // la toile inclinée ne doit pas entrer dans le sol : on relève l'ombrelle de ce qui dépasse sous le plancher
      parasol.updateMatrixWorld(true); pbox.setFromObject(parasol);
      const fl = floorAt(parasol.position.x, parasol.position.z); if (pbox.min.y < fl + .001) parasol.position.y += fl + .001 - pbox.min.y;
      return;
    }
    kid.g.updateMatrixWorld(true); kid.arms[1].updateMatrixWorld(true);
    kid.arms[1].localToWorld(hand.set(0, -.044, 0)); parasol.position.copy(hand); parasol.rotation.set(0, 0, -.15);
    // le manche tenu à l'écart du corps de l'enfant (il y entrait de 7 mm) : 1,2 cm vers l'extérieur
    { const dx = hand.x - kid.g.position.x, dz = hand.z - kid.g.position.z, L = Math.hypot(dx, dz) || 1; parasol.position.x += .012 * dx / L; parasol.position.z += .012 * dz / L; }
  });
}

// ---------------------------------------------------------------- corbeaux autour de la pagode
for (let i = 0; i < 3; i++) {
  const b = origamiBird('#2a2a30', .75); world.add(b.g);
  onUpdate(t => {
    const p = life(t, 13.2 + i * .3, 14.2 + i * .3), away = smooth(prog(t, 25.45 + i * .15, 26.6)), a = cyc(t, 3 + i) * Math.PI * 2 + i * 2.1, r = .5 + i * .14 + away * 1.4;
    b.g.visible = p > 0;
    b.g.position.set(-2.15 + Math.cos(a) * r, 1.75 + i * .12 + 2 * (1 - easeOut(p)) + .05 * osc(t, 1.4, i) + away * .4, -1.95 + Math.sin(a) * r * .6);
    b.g.rotation.set(0, -a - Math.PI / 2, -.25);
    b.flap(t, i * 1.3, 9 + i);
  });
}

// ---------------------------------------------------------------- lumière : aube → midi → soir doré → crépuscule
Object.assign(LOOK, { key: '#ffe0b8', keyDir: [-7, 3.6, 4.5], hemi: '#dcd0e2', rim: '#bcd0ff', bg: '#17110f', keyI: 4.2, hemiI: .5, rimI: 1.0, glow: .12 });
const STATES = [
  [0, { key: '#ffd6aa', keyDir: [-7, 3.4, 4.5], hemi: '#dccbe0', keyI: 4.1, hemiI: .5, rimI: 1.0, rim: '#bcd0ff', glow: .1, bg: '#17110f' }],
  [15.4, { key: '#ffd6aa', keyDir: [-7, 3.4, 4.5], hemi: '#dccbe0', keyI: 4.1, hemiI: .5, rimI: 1.0, rim: '#bcd0ff', glow: .1, bg: '#17110f' }],
  [17.6, { key: '#fff3e2', keyDir: [-3, 9.5, 5.5], hemi: '#d6e2f0', keyI: 4.9, hemiI: .55, rimI: 1.0, rim: '#c0d4ff', glow: 0, bg: '#17110f' }],
  [20.6, { key: '#fff1dc', keyDir: [1.5, 9, 5.5], hemi: '#d8e0ea', keyI: 4.8, hemiI: .55, rimI: 1.0, rim: '#c0d4ff', glow: 0, bg: '#17110f' }],
  [23.0, { key: '#ffb575', keyDir: [7, 3.4, 4.5], hemi: '#e6c6b4', keyI: 4.2, hemiI: .45, rimI: 1.1, rim: '#ffc8a0', glow: .5, bg: '#1a100e' }],
  [25.2, { key: '#a9b4ff', keyDir: [5, 6, 5], hemi: '#5e68a6', keyI: 1.9, hemiI: .42, rimI: 1.4, rim: '#8fa8ff', glow: 1.7, bg: '#0e0d18' }],
  [TL.read[0] + .8, { key: '#a9b4ff', keyDir: [5, 6, 5], hemi: '#5e68a6', keyI: 1.9, hemiI: .42, rimI: 1.4, rim: '#8fa8ff', glow: 1.7, bg: '#0e0d18' }],
  [TL.read[0] + 3.4, { key: '#ffd6aa', keyDir: [-7, 3.4, 4.5], hemi: '#dccbe0', keyI: 4.1, hemiI: .5, rimI: 1.0, rim: '#bcd0ff', glow: .1, bg: '#17110f' }],
];
const lookAt = t => {
  let i = 0; while (i < STATES.length - 1 && STATES[i + 1][0] <= t) i++;
  const [ta, A] = STATES[i], [tb, B] = STATES[Math.min(i + 1, STATES.length - 1)], u = tb > ta ? smooth(prog(t, ta, tb)) : 0, o = {};
  for (const k of Object.keys(A)) o[k] = typeof A[k] === 'string' ? mixHex(A[k], B[k], u) : Array.isArray(A[k]) ? A[k].map((v, j) => lerp(v, B[k][j], u)) : lerp(A[k], B[k], u);
  return o;
};
const dusk = t => smooth(prog(t, 22.6, 25.4)) * (1 - smooth(prog(t, TL.read[0] + .8, TL.read[0] + 3.4)));   // le ciel revient à l'aube pendant la lecture
onUpdate(t => {
  const m = BOOK.skyMat; if (!m) return;
  const gold = smooth(prog(t, 21.4, 23.2)) * (1 - smooth(prog(t, 23.6, 25.2))), n = dusk(t), dawn = 1 - smooth(prog(t, 14.8, 17.4));
  m.color.set(mixHex(mixHex(mixHex('#ffffff', '#ffe2d6', dawn * (t > 5 ? 1 : 0)), '#ffcf9e', gold), '#6d70a8', n));
  m.emissiveIntensity *= 1 - .75 * n;
  // le soleil glisse vers l'ouest et descend derrière les collines ; la lune se lève
  if (sky.sun) { sky.sun.position.x += 1.2 * n; sky.sun.position.y = lerp(sky.sun.position.y, .6, n); }
  const mr = smooth(prog(t, 23.6, 26.4));
  moon.position.y = lerp(1.1, 2.75, mr); moon.position.x = -2.7 + .3 * mr;
});

// ---------------------------------------------------------------- caméra
// ---------------------------------------------------------------- l'envers du décor : pièces montrées dans l'atelier (./diorama coulisses)
lady.g.userData.coulisses = { nom: 'La jeune femme à l’ombrelle', note: 'Kimono rose à motifs, obi bleu nuit.', t: 18 };
parasol.userData.coulisses = { nom: 'L’ombrelle rouge (wagasa)', note: 'Baleines de bambou et papier huilé ; le vent l’emporte.', t: 22 };

// le livre (fermé, ouverture, introduction, double page qui se dresse ; page de fin, gravure, fermeture) est cadré
// par bookShots() ; les plans de la scène vont de livre.opening.at(-1).t[1] (6,4) à TL.read[0] (29,6)
const livre = bookShots();
// (x, z, dx, dz), sans toucher au tirage. Vérifié par ./diorama contacts <nom> --ancrages
run({
  title: meta.titre, subtitle: meta.sousTitre, look: lookAt,
  shots: [
    ...livre.opening,
    { t: [livre.opening.at(-1).t[1], 9.3], from: livre.opening.at(-1).to, to: [[0.3, 3.5, 9.0], [0.1, 1.1, -1.4]] },  // lente avancée : le mont, le ciel, l'allée
    // coupe : la forêt de piliers se dresse et les traverses glissent
    { t: [9.3, 11.9], from: [[1.9, 1.05, 3.3], [.2, .62, -.35]], to: [[1.6, 1.0, 2.95], [.2, .64, -.4]] },
    // coupe : le pavillon, ses murs et son toit qui se replie
    { t: [11.9, 14.6], from: [[-1.5, 2.5, 3.6], [.2, 1.25, -.9]], to: [[-1.2, 2.35, 3.2], [.25, 1.3, -.95]] },
    // coupe : au ras de l'allée, les pèlerins passent la porte Niōmon
    { t: [14.6, 17.3], from: [[-2.05, .34, 3.35], [-2.6, .2, 1.65]], to: [[-2.2, .31, 3.1], [-2.6, .2, 1.6]] },
    // coupe : la cascade d'Otowa, les louches tendues
    { t: [17.3, 19.7], from: [[3.6, .5, 1.35], [3.1, .22, -.2]], to: [[3.45, .46, 1.2], [3.1, .22, -.22]] },
    // coupe : sur la terrasse, le coup de vent arrache l'ombrelle de la jeune femme
    { t: [19.7, 21.5], from: [[1.2, 1.32, 1.02], [.63, 1.15, .3]], to: [[1.14, 1.31, .95], [.65, 1.17, .33]] },
    // coupe : d'en bas, l'ombrelle descend en tournoyant dans la pluie de pétales
    { t: [21.5, 23.1], from: [[1.95, .78, 2.4], [.92, 1.12, .95]], to: [[1.88, .5, 2.3], [1.0, .42, 1.15]] },
    // coupe : l'enfant la ramasse et la brandit ; le salon de thé s'allume
    { t: [23.1, 24.6], from: [[1.62, .31, 2.02], [.94, .15, 1.27]], to: [[1.66, .3, 1.97], [.91, .15, 1.31]] },
    // coupe : le clocher, le moine lance la poutre et la cloche du soir sonne
    { t: [24.6, 25.9], from: [[-1.14, .47, .18], [-1.8, .3, -.6]], to: [[-1.2, .46, .12], [-1.8, .3, -.6]] },
    // coupe : le soir, plan d'ensemble, la lune se lève, deuxième coup de cloche
    { t: [25.9, 27.3], from: [[0.7, 3.0, 6.6], [0.1, 1.0, -1.2]], to: [[0.62, 2.8, 6.2], [0.1, 1.0, -1.2]] },
    // coupe : de profil, la page se relève et presse le temple
    { t: [27.3, TL.read[0]], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    // la page de fin, sa gravure, la couverture qui revient
    ...livre.ending,
  ],
});
