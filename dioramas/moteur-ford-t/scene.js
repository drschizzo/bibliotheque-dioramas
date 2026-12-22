// LE MOTEUR DE LA FORD T — les quatre temps d'un moteur à explosion, dans une maquette de musée ouverte en deux.
// Famille : science. Processus : le cycle à quatre temps (Beau de Rochas 1862, Otto 1876) sur le moteur de la Ford T.
//
// LE MOTEUR (exact, d'après le manuel Ford de 1919 et les figures 11-12 de Pagé, 1917) : quatre cylindres en ligne
// de 3¾ × 4 pouces (2,9 L, 20 ch), soupapes latérales TOUTES DU CÔTÉ DROIT (échappement devant, admission derrière pour
// le cylindre 1), arbre à cames dans le bas du bloc entraîné à demi-vitesse, poussoirs directement sous les queues de
// soupape, culasse plate amovible dont la chambre « en pique » déborde au-dessus des soupapes, bougie au-dessus de la
// partie large de la chambre (côté soupapes), tubulure d'échappement au-dessus de l'admission sur le même flanc,
// carburateur alimenté par gravité, magnéto dans le volant, quatre bobines à trembleur, ordre d'allumage 1-2-4-3,
// graissage par barbotage.
//
// LA MAQUETTE : un écorché de musée géant (1 unité ≈ 12 cm : alésage 0,8, course 0,84), coupé par un plan
// transversal au milieu du cylindre 1 ; le cache des soupapes, ôté, est posé contre le carter. SIMPLIFICATIONS
// ASSUMÉES (dites sur la page de fin) : un seul cylindre ouvert, volant plus petit, boîte planétaire, radiateur et
// ventilateur omis, bobines et réservoir posés à côté du moteur au lieu du tablier et du siège, couleurs des gaz
// conventionnelles, tout tourne au ralenti. Autour, le paysage est à l'échelle ordinaire des pantins (1 unité ≈ 12 m) :
// la petite Ford T est la voiture que ce moteur fait avancer.
//
// CODE DES COULEURS (une couleur = une seule chose) : bleu = mélange frais (air + essence) · orange et jaune = la
// combustion · gris = gaz brûlés · menthe = eau de refroidissement · ambre = huile · rouge brique = la tranche coupée
// de la fonte · laiton = attaches parisiennes et bornes électriques.
//
// SYNOPSIS DE BOUCLE (44 s de scène, 70,4 s à l'écran avec TL.slow = 1,6)
//  0.0 –  0.8  le livre fermé sous le projecteur : toile noire, titre doré, médaillon piston et vilebrequin
//  0.8 –  3.1  la couverture bascule ; la page de titre tourne : gravure d'une Ford T de tourisme, de profil
//  3.1 –  4.4  on lit l'introduction
//  3.9 –  5.9  la double page se dresse : ciel d'été imprimé, prairie collée sur la page du sol
//  5.6 – 14.5  construction :
//              6.0 seconde couche de prairie, collage de teintes ; 6.6 collines ; 7.0 le ciel se garnit (lointains,
//              soleil, nuages) ; 7.4 la route se déroule ; 8.0 le carter tombe ; 8.4 vilebrequin et volant-magnéto ;
//              8.8 arbre à cames ; 9.1–9.6 le bloc, tranche par tranche ; 9.9 la bielle se dresse ; 10.1 le piston
//              tombe dans le cylindre ; 10.4 soupapes, ressorts, poussoirs ; 10.8 la culasse ; 11.1 les bougies ;
//              11.3 les tubulures ; 11.6 carburateur et réservoir ; 11.9 échappement ; 12.0 boîtier des bobines
//              et ses fils ; 12.4 le cadran des quatre temps se dresse ; 12.6–13.6 les étiquettes ;
//              en parallèle : le garage, la ferme, le moulin à vent, les champs, les arbres, la petite Ford T, les pantins
// 14.8 – 25.9  le processus (une étape = un geste) :
//             14.8  le mécanicien tourne la manivelle de la petite Ford T ; le grand moteur tourne au même rythme
//             14.8  ① ADMISSION : le piston descend, la soupape d'admission s'ouvre, le mélange bleu monte du
//                     carburateur par la tubulure et remplit le cylindre
//             16.6  ② COMPRESSION : soupapes fermées, le piston remonte et serre le mélange sous la culasse
//             18.2  ③ EXPLOSION : étincelle à la bougie, le mélange s'embrase (orange), la poussée chasse le piston
//                     vers le bas ; la petite Ford T tousse et démarre, le mécanicien saute en arrière
//             19.8  ④ ÉCHAPPEMENT : la soupape d'échappement s'ouvre, le piston remonte et chasse les gaz gris par
//                     la tubulure et le pot ; une bouffée sort du tuyau
//             21.35 le moteur accélère : trois cycles à la vitesse de croisière ; la petite Ford T roule vers la
//                     ferme, à une vitesse liée au régime du moteur (prise directe)
//             24.8  on coupe l'allumage : le moteur ralentit et s'arrête (25.9), la voiture se gare devant la ferme
// 27.0 – 30.0  la page du sol se relève contre le ciel : chaque pièce se couche et s'aplatit quand la page la touche
// 29.6 – 37.0  on lit la page de fin « Comment ça marche ? »
// 37.0 – 40.0  coupe sur sa gravure : les quatre temps en quatre petites coupes
// 40.4 – 43.0  la couverture revient d'un seul geste → livre fermé, raccord avec t = 0
//
// MICRO-ÉVÉNEMENTS : l'huile éclabousse quand la tête de bielle plonge dans le carter (barbotage) ; les trembleurs des
// quatre bobines grésillent chacun à leur tour, dans l'ordre 1-2-4-3 ; les bougies des cylindres fermés crachent
// leur étincelle au même rythme ; le volant-magnéto et ses seize aimants tournent ; l'air entre par la prise du
// carburateur ; le chien du garage court après la voiture ; les poules s'écartent de la route ; une charrette à cheval
// se range sur le bas-côté ; le moulin à vent de la ferme tourne ; le fermier agite son chapeau ; corbeaux en origami.
//
// RÉFÉRENCES CONSULTÉES (iconographie et chiffres) :
//  - Pagé 1917, fig. 11 (coupe du groupe moteur vue du côté droit) : soupape, ressort, poussoir et came en bas du
//    bloc, chemise d'eau autour du cylindre et dans la culasse, échappement au-dessus de l'admission → l'écorché du
//    côté droit, les tubulures superposées, les cavités d'eau en menthe.
//  - Pagé 1917, fig. 12 (culasse retournée) : quatre chambres en pique, bougies alignées au-dessus des soupapes →
//    la chambre qui déborde au-dessus des soupapes et la bougie coupée en deux au-dessus de sa partie large.
//  - The Henry Ford, moteur en coupe vers 1927 (00.136.131) : fenêtres découpées dans la fonte, tranches peintes →
//    la tranche rouge brique des pièces coupées.
//  - Manuel Ford 1919 : ordre d'allumage 1-2-4-3, magnéto du volant, boîtier de quatre bobines à trembleur, mise en
//    marche à la manivelle sur la magnéto.
import {
  THREE, V3, TL, timeline, LOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track, mod,
  world, G, paperMat, shade, jitter, flatPiece, cardPiece, shapeOf, rect, circle, blob, symBlob, uvScale, foilMat, bradMat,
  group, onUpdate, dropIn, blockers, popupBook, groundPiece, groundAt, groundUnder, contourHill, foldHouse, popTree, grassTuft, field, scatter,
  ribbon, skyTheatre, paperSmoke, bake, patches, litter, rod, curvedCard, tornPiece, origamiBird, barnAnimal, puppet, actor, posePuppet,
  rule, run, bookShots, distance,
} from 'diorama';
import meta from './diorama.json' with { type: 'json' };
import { printedMat, hatchMat, sectionSolid, rectPath, polyPath, halfPipe, camBump, camShape, coilSpring, standUp, label, printedPlane, printedDisc } from './briques.js';

timeline({});
seed(19081001);

const HALF = Math.PI / 2, TAU = Math.PI * 2, DEG = Math.PI / 180;
const INK = '#2a211b';
const C = {
  iron: '#434c56', ironL: '#55606b', cut: '#b5473f', cutL: '#cf6a5e', dark: '#2a2d31', bore: '#cfcac0', steel: '#a9aeb3', steelD: '#7c848c',
  water: '#a6d8cc', oil: '#b07a2c', mix: '#3567d6', burn: '#f39a2b', flame: '#ffd44a', exh: '#9d9893', brass: '#c9a24c', copper: '#b8743a',
  porcelain: '#f1ede4', spring: '#d6a73a', wood: '#8a5f3a', woodL: '#a77a4c',
};

// ================================================================ le livre : gravures et emblème
function engraveCar(c, x, y, w, h, ink) {           // page de titre : une Ford T de tourisme de profil, en taille-douce
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const gy = y + h * .78;
  c.lineWidth = 1.2; for (let yy = y + 8; yy < gy - 20; yy += 9) { c.beginPath(); c.moveTo(x + 6, yy); c.lineTo(x + w - 6, yy); c.stroke(); }   // ciel en trame
  c.fillStyle = '#efe6d3'; c.fillRect(x + w * .08, y + h * .2, w * .84, gy - y - h * .2); c.fillStyle = ink;
  c.lineWidth = 3; c.beginPath(); c.moveTo(x, gy); c.lineTo(x + w, gy); c.stroke();
  c.lineWidth = 1.4; for (let k = 0; k < 90; k++) { const px = x + ((k * 41) % 100) / 100 * w, py = gy + 6 + ((k * 23) % 100) / 100 * (y + h - gy - 10); c.beginPath(); c.moveTo(px, py); c.lineTo(px + 18, py); c.stroke(); }
  const u = w / 1000, X = v => x + w * .1 + v * u, Y = v => gy - v * u;
  const wheel = (cx) => {
    c.lineWidth = 9 * u; c.beginPath(); c.arc(X(cx), Y(76), 76 * u, 0, TAU); c.stroke();
    c.lineWidth = 2.5 * u; c.beginPath(); c.arc(X(cx), Y(76), 62 * u, 0, TAU); c.stroke();
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; c.beginPath(); c.moveTo(X(cx), Y(76)); c.lineTo(X(cx) + Math.cos(a) * 62 * u, Y(76) + Math.sin(a) * 62 * u); c.stroke(); }
    c.beginPath(); c.arc(X(cx), Y(76), 12 * u, 0, TAU); c.fill();
  };
  wheel(150); wheel(650);
  c.lineWidth = 3 * u;
  // ailes, marchepied, capot, radiateur, caisse, sièges, capote repliée, pare-brise, volant, phare
  c.beginPath(); c.moveTo(X(55), Y(100)); c.quadraticCurveTo(X(70), Y(175), X(150), Y(178)); c.quadraticCurveTo(X(230), Y(175), X(250), Y(110)); c.lineTo(X(560), Y(110)); c.quadraticCurveTo(X(580), Y(178), X(650), Y(180)); c.quadraticCurveTo(X(730), Y(178), X(760), Y(110)); c.stroke();
  c.fillRect(X(250), Y(112), 310 * u, 7 * u);
  c.beginPath(); c.moveTo(X(70), Y(150)); c.lineTo(X(70), Y(265)); c.lineTo(X(215), Y(272)); c.lineTo(X(215), Y(150)); c.stroke();   // radiateur et capot
  for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(X(85), Y(160 + k * 18)); c.lineTo(X(205), Y(163 + k * 18)); c.stroke(); }
  c.beginPath(); c.moveTo(X(215), Y(150)); c.lineTo(X(215), Y(280)); c.lineTo(X(250), Y(285)); c.lineTo(X(260), Y(175)); c.lineTo(X(560), Y(175)); c.lineTo(X(560), Y(300)); c.lineTo(X(690), Y(305)); c.lineTo(X(700), Y(175)); c.stroke();
  c.beginPath(); c.moveTo(X(340), Y(175)); c.lineTo(X(345), Y(285)); c.lineTo(X(420), Y(290)); c.stroke();
  c.beginPath(); c.moveTo(X(255), Y(285)); c.lineTo(X(285), Y(430)); c.stroke(); c.beginPath(); c.moveTo(X(250), Y(330)); c.lineTo(X(278), Y(415)); c.stroke();
  c.beginPath(); c.ellipse(X(320), Y(330), 34 * u, 9 * u, -.5, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(X(310), Y(320)); c.lineTo(X(280), Y(270)); c.stroke();
  c.beginPath(); c.moveTo(X(690), Y(300)); c.quadraticCurveTo(X(760), Y(330), X(800), Y(290)); c.quadraticCurveTo(X(780), Y(270), X(700), Y(280)); c.fill();
  c.beginPath(); c.arc(X(45), Y(230), 22 * u, 0, TAU); c.stroke(); c.beginPath(); c.arc(X(45), Y(230), 12 * u, 0, TAU); c.fill();
  c.lineWidth = 2 * u; c.beginPath(); c.moveTo(X(48), Y(110)); c.lineTo(X(20), Y(98)); c.lineTo(X(8), Y(110)); c.stroke();   // manivelle
  c.font = 'italic 30px Georgia, serif'; c.textAlign = 'center';
  c.fillStyle = '#efe6d3'; c.fillRect(x + w / 2 - 210, y + h * .1 - 30, 420, 42); c.fillStyle = ink;
  c.fillText('Ford T de tourisme, 1915', x + w / 2, y + h * .1);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engraveStrokes(c, x, y, w, h, ink) {       // page de fin : les quatre temps en quatre petites coupes
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const names = ['Admission', 'Compression', 'Explosion', 'Échappement'], cw = w / 4;
  for (let k = 0; k < 4; k++) {
    const cx = x + cw * (k + .5), top = y + h * .12, u = cw / 200;
    const pistonY = [.62, .62, .28, .28][k], up = [false, true, false, true][k];
    const cy = top + 40 * u, ch = 190 * u;
    // cylindre : deux parois hachurées, culasse, soupapes
    c.lineWidth = 2.4 * u;
    for (const sx of [-1, 1]) { c.strokeRect(cx + sx * 52 * u - (sx > 0 ? 0 : 14 * u), cy, 14 * u, ch); for (let yy = cy; yy < cy + ch; yy += 7 * u) { c.beginPath(); c.moveTo(cx + sx * 52 * u - (sx > 0 ? 0 : 14 * u), yy + 7 * u); c.lineTo(cx + sx * 52 * u + (sx > 0 ? 14 * u : 0), yy); c.stroke(); } }
    c.fillRect(cx - 66 * u, cy - 16 * u, 132 * u, 16 * u);
    const vOpen = [k === 0, k === 3];
    [-1, 1].forEach((sx, i) => { const vy = cy + (vOpen[i] ? 12 * u : 2 * u); c.lineWidth = 3 * u; c.beginPath(); c.moveTo(cx + sx * 26 * u, cy - 30 * u); c.lineTo(cx + sx * 26 * u, vy); c.stroke(); c.beginPath(); c.moveTo(cx + sx * 26 * u - 13 * u, vy); c.lineTo(cx + sx * 26 * u + 13 * u, vy); c.stroke(); });
    c.beginPath(); c.moveTo(cx, cy - 34 * u); c.lineTo(cx, cy + 4 * u); c.stroke();                           // bougie
    // le piston, sa bielle et le maneton
    const py = cy + ch * pistonY;
    c.fillStyle = '#efe6d3'; c.fillRect(cx - 50 * u, py, 100 * u, 46 * u); c.fillStyle = ink; c.lineWidth = 2.4 * u; c.strokeRect(cx - 50 * u, py, 100 * u, 46 * u);
    for (let r = 0; r < 3; r++) { c.beginPath(); c.moveTo(cx - 50 * u, py + (6 + r * 6) * u); c.lineTo(cx + 50 * u, py + (6 + r * 6) * u); c.stroke(); }
    const ccy = cy + ch + 60 * u, ang = [Math.PI * .75, Math.PI * .25, Math.PI * 1.25, Math.PI * 1.75][k];
    const kx = cx + Math.cos(ang) * 34 * u, ky = ccy + Math.sin(ang) * 34 * u;
    c.lineWidth = 6 * u; c.beginPath(); c.moveTo(cx, py + 30 * u); c.lineTo(kx, ky); c.stroke();
    c.lineWidth = 2 * u; c.beginPath(); c.arc(cx, ccy, 40 * u, 0, TAU); c.stroke(); c.beginPath(); c.arc(kx, ky, 6 * u, 0, TAU); c.fill();
    // ce qui remplit le cylindre
    const gy0 = cy + 2 * u, gy1 = py;
    if (k === 2) { for (let r = 0; r < 14; r++) { const a = r / 14 * TAU; c.beginPath(); c.moveTo(cx, cy + 6 * u); c.lineTo(cx + Math.cos(a) * 40 * u, cy + 6 * u + Math.abs(Math.sin(a)) * (gy1 - gy0) * .9); c.stroke(); } }
    else for (let r = 0; r < (k === 1 ? 26 : 16); r++) { const px = cx + (((r * 37) % 100) / 100 - .5) * 84 * u, pyy = gy0 + (((r * 53) % 100) / 100) * (gy1 - gy0 - 8 * u) + 4 * u; c.beginPath(); c.arc(px, pyy, (k === 3 ? 3.5 : 2.6) * u, 0, TAU); k === 3 ? c.stroke() : c.fill(); }
    // flèche du piston
    c.lineWidth = 2.2 * u; const ay0 = py + 90 * u, ay1 = up ? ay0 - 36 * u : ay0 + 36 * u, ax = cx + 82 * u;
    c.beginPath(); c.moveTo(ax, ay0); c.lineTo(ax, ay1); c.stroke(); c.beginPath(); c.moveTo(ax, ay1); c.lineTo(ax - 7 * u, ay1 + (up ? 10 : -10) * u); c.lineTo(ax + 7 * u, ay1 + (up ? 10 : -10) * u); c.closePath(); c.fill();
    c.font = `italic ${Math.round(24 * u)}px Georgia, serif`; c.textAlign = 'center'; c.fillText(`${k + 1}. ${names[k]}`, cx, y + h * .96);
  }
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function emblemPiston(c, cx, cy, r, col) {          // médaillon : piston, bielle et vilebrequin
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .93, 0, TAU); c.stroke();
  c.lineWidth = r * .035;
  c.strokeRect(cx - r * .22, cy - r * .62, r * .44, r * .36);
  for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(cx - r * .22, cy - r * (.56 - k * .05)); c.lineTo(cx + r * .22, cy - r * (.56 - k * .05)); c.stroke(); }
  c.beginPath(); c.arc(cx, cy - r * .38, r * .04, 0, TAU); c.fill();
  c.lineWidth = r * .07; c.beginPath(); c.moveTo(cx, cy - r * .38); c.lineTo(cx + r * .13, cy + r * .2); c.stroke();
  c.lineWidth = r * .03; c.beginPath(); c.arc(cx, cy + r * .3, r * .2, 0, TAU); c.stroke();
  c.beginPath(); c.arc(cx + r * .13, cy + r * .2, r * .055, 0, TAU); c.fill(); c.beginPath(); c.arc(cx, cy + r * .3, r * .05, 0, TAU); c.fill();
  c.font = `italic ${Math.round(r * .17)}px Georgia, serif`; c.textAlign = 'center'; c.fillText('1908', cx, cy + r * .74);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre, cloth: meta.livre.toile, gold: meta.livre.or, ground: '#b9c48e',
  intro: 'Le moteur d’une Ford T, ouvert en deux au milieu des champs. Un tour de manivelle : admission, compression, explosion, échappement.',
  emblem: emblemPiston, frontispiece: engraveCar,
  fin: {
    title: 'Comment ça marche ?',
    text: `En deux tours de vilebrequin, le piston aspire l’air mêlé d’essence, le comprime, la bougie l’enflamme et l’explosion le repousse ; puis il chasse les gaz brûlés. La bielle change ce va-et-vient en rotation.

Le moteur de la Ford T a quatre cylindres, 2,9 litres et 20 chevaux. À 1 000 tours par minute, chaque cylindre explose plus de huit fois par seconde. La maquette n’ouvre que le premier, tourne au ralenti, et ses couleurs de gaz sont conventionnelles.

Beau de Rochas décrit ce cycle en 1862, Otto le fait tourner en 1876. De 1908 à 1927, Ford construira plus de quinze millions de Ford T.`,
    caption: 'Les quatre temps : deux tours de vilebrequin, une seule explosion.',
    illustration: engraveStrokes,
  },
});

// ================================================================ la prairie, collée sur la page
groundPiece({ pts: symBlob(5.45, 3.9), color: '#7c9a4e', second: { pts: blob(.05, .05, 4.95, 3.5, 160, .6, 3.1), color: '#93ad5f' }, t0: 6.0 });
const inOval = (x, z, k = 1) => (x / (5.0 * k)) ** 2 + (z / (3.55 * k)) ** 2 < 1;

// --- emprises : le moteur, la route, les bâtiments
const EX = -.5, EZ = .7;                         // le moteur : plan de coupe en z = EZ, bloc vers l'arrière
const ENGINE_ZONE = (x, z) => x > EX - 1.25 && x < EX + 3.25 && z < EZ + 1.45 && z > EZ - 3.75;
blockers.push({ x: EX + .4, z: EZ - .3, r: 1.5 }, { x: EX + .4, z: EZ - 1.9, r: 1.5 }, { x: EX + .2, z: EZ - 3.2, r: 1.1 }, { x: EX + 2.6, z: EZ - 1.3, r: .8 });

// collines du fond, en courbes de niveau
const HILL = ['#6e8a46', '#7b9850', '#86a35a', '#6a8443', '#91ad62'];
contourHill(-3.7, -2.75, 1.05, 5, HILL, 6.6, { step: .045 });
contourHill(3.55, -2.95, 1.15, 6, HILL, 6.8, { step: .045 });
contourHill(-1.9, -3.35, .55, 3, HILL, 7.0);
contourHill(1.7, -3.45, .5, 3, HILL, 7.1);

// la route de terre : du garage (à gauche) à la ferme (à droite), devant le moteur
const road = ribbon([[-4.05, 1.6], [-3.45, 2.3], [-2.0, 2.8], [0, 2.95], [2.0, 2.8], [3.35, 2.3], [3.95, 1.6]], {
  width: u => .3 + .025 * Math.sin(u * 23), color: '#c7a26a', t0: 7.4, t1: 8.6, thick: .008,
});
const ROAD_LEN = road.curve.getLength();
const nearRoad = (x, z, d) => road.dist(x, z) < d;

// collage de teintes, ornières, cailloux
patches(48, [-4.6, 4.6, -3.2, 3.3], ['#86a456', '#6f8d47', '#9db56a', '#7a974b', '#a3b872'], 6.3, { size: [.14, .36], accept: (x, z) => inOval(x, z) && !ENGINE_ZONE(x, z) && !nearRoad(x, z, .3) });
litter(60, [-5, 5, -3.5, 3.5], 9.2, { colors: ['#9c9584', '#beb6a2', '#7f796c'], size: [.006, .016], accept: (x, z) => inOval(x, z) && !ENGINE_ZONE(x, z) && !nearRoad(x, z, .2) });

// champs (blé, maïs, labours) sur les pentes du fond
field(-3.15, -1.35, 1.25, .75, .12, '#c9a94e', '#dcc06a', 8.9);
field(-2.25, -2.15, .9, .6, -.1, '#8c6a44', '#a07a4c', 9.0);
field(3.35, -1.55, 1.1, .7, -.15, '#9fae4f', '#b6c262', 9.1);
field(2.55, -2.35, .8, .5, .1, '#d3b85c', '#e4cd78', 9.2);

// ciel d'été : bleu franc, collines lointaines, soleil, nuages
skyTheatre({
  t0: 7.0, skyGlow: .35, sky: ['#3a74b3', '#5b92c9', '#86b2d8', '#b9d2e4', '#ece4c8'], ranges: ['#9fb58a', '#8aa276', '#7a9268'], rangeH: [.3, .75],
  sun: { color: '#f6c552', rays: '#eaa64a', pos: [3.4, 2.3] }, clouds: 6, cloudCol: ['#f1efe8', '#ffffff'],
});

// ================================================================ LE MOTEUR (repère local : x vers la droite, côté soupapes ;
// y vers le haut ; z vers l'avant ; le plan de coupe est z = 0, le bloc s'étend jusqu'à z = −3,3)
const ENG = group(); ENG.position.set(EX, groundAt(EX, EZ) + .002, EZ);
const W = (x, y, z) => [x + EX, y + ENG.position.y, z + EZ];       // repère local → monde (caméra, étiquettes)
const CY = .85, CR = .42, RL = 1.35, DECK = 3.0, HEAD = 3.42, BL = -3.3;
const ZE = -.19, ZI = -.66, VX = 1.03, CAMY = 1.05, PLUGX = .78;
const CYLZ = [0, -.95, -1.9, -2.85];             // centres des quatre cylindres (le premier est coupé)

// --- régime : le vilebrequin (degrés) en fonction du temps de scène. Un cycle lent à la manivelle, puis trois à la
// vitesse de croisière, et l'arrêt : 4 × 720° pile, le cylindre se retrouve vide et soupapes fermées.
const WS = 112.5, WC = 600, T0 = 14.8;
const SEGS = (() => {                             // [t0, t1, ω0, ω1] en °/s
  const t1 = T0 + .3, t2 = t1 + (720 - .5 * WS * .3) / WS, t3 = t2 + 1, t4 = t3 + (2160 - .5 * (WS + WC) - .5 * WC * 1.1) / WC, t5 = t4 + 1.1;
  return [[T0, t1, 0, WS], [t1, t2, WS, WS], [t2, t3, WS, WC], [t3, t4, WC, WC], [t4, t5, WC, 0]];
})();
const T_FAST = SEGS[2][0], T_CUT = SEGS[4][0], T_STOP = SEGS[4][1];
function crankDeg(t) {
  let a = 0;
  for (const [t0, t1, w0, w1] of SEGS) {
    if (t <= t0) break;
    const d = Math.min(t, t1) - t0, w = w0 + (w1 - w0) * d / (t1 - t0);
    a += (w0 + w) / 2 * d;
  }
  return Math.min(a, 2880);
}
const tAtDeg = deg => { let lo = T0, hi = T_STOP; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; crankDeg(m) < deg ? lo = m : hi = m; } return (lo + hi) / 2; };
const T_SPARK = tAtDeg(360);                      // première explosion : la petite Ford T démarre
const phiAt = t => crankDeg(step12(t));          // le moteur est un geste : en stop-motion, 12 poses par seconde
const pinY = th => CY + CR * Math.cos(th) + Math.sqrt(RL * RL - (CR * Math.sin(th)) ** 2);
const PIN_TOP = .36, SKIRT = .34;
const pistonTop = th => pinY(th) + PIN_TOP;

// --- pièces de fonte en coupe (tranche rouge brique hachurée devant, fonte sombre sur les flancs)
const CUT = hatchMat(C.cut, '#8e3129');
const block = group(ENG), head = group(ENG), crankcase = group(ENG);
{
  // carter en U (le dessus s'ouvre sous le bloc) puis carter plein derrière
  const outer = [[-.85, 1.25], [-.85, .4], [-.78, .18], [-.6, .04], [-.35, 0], [.9, 0], [1.18, .06], [1.36, .2], [1.42, .4], [1.42, 1.25]];
  const inner = [[1.34, 1.25], [1.34, .42], [1.29, .26], [1.15, .14], [.9, .08], [-.33, .08], [-.55, .12], [-.7, .24], [-.77, .42], [-.77, 1.25]];
  crankcase.add(sectionSolid(polyPath([...outer, ...inner], THREE.Shape), 0, -.9, CUT, C.iron));
  crankcase.add(sectionSolid(polyPath(outer, THREE.Shape), -.9, BL - .05, C.dark, C.iron));
  // l'huile au fond du carter (barbotage)
  const oil = new THREE.Mesh(new THREE.BoxGeometry(2.08, .17, .86), paperMat(C.oil)); oil.position.set(.285, .165, -.45); oil.receiveShadow = true; crankcase.add(oil);
  // rebord boulonné entre carter et bloc
  const flange = cardPiece(rect(-.9, 1.21, 1.47, 1.27), shade(C.iron, 1.15), .06); flange.position.z = -.018; crankcase.add(flange);
  // le rebord ne passe pas devant l'alésage : le bras du vilebrequin y monte jusqu'à y = 1,39 (pièces sans découpe : même tirage)
  flange.geometry = cardPiece(rect(.4, 1.21, 1.47, 1.27), C.iron, .06, null, { cut: false }).geometry;
  { const fl2 = cardPiece(rect(-.9, 1.21, -.4, 1.27), shade(C.iron, 1.15), .06, null, { cut: false }); fl2.position.z = -.018; crankcase.add(fl2); }
  for (let k = 0; k < 7; k++) { if (Math.abs(-.82 + k * .36) < .4) continue; const b = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .03, 6), foilMat(C.brass, { metal: .7 })); b.rotation.x = HALF; b.position.set(-.82 + k * .36, 1.24, .01); crankcase.add(b); }
  bake(crankcase, { skip: [oil] }); dropIn(crankcase, 8.0, .6, 1.3, .04);
}
{
  // bloc : paroi gauche (chemise d'eau), cylindre, paroi droite (chemise, chambre des soupapes ouverte à droite, conduit d'échappement)
  const left = polyPath([[-.66, 1.25], [-.4, 1.25], [-.4, DECK], [-.66, DECK]], THREE.Shape); left.holes.push(rectPath(-.6, 1.6, -.47, 2.94));
  // fond de la chambre des soupapes ouvert au droit des poussoirs : les poussoirs y glissent, le nez des cames y monte
  const NOTCH = [VX - .14, VX + .14];
  const rightPts = [[.4, 1.25], [NOTCH[0], 1.25], [NOTCH[0], 1.32], [.62, 1.32], [.62, 2.35], [1.62, 2.35], [1.62, DECK], [.4, DECK]];
  const right1 = polyPath(rightPts, THREE.Shape); right1.holes.push(rectPath(.47, 1.45, .56, 2.3), rectPath(.9, 2.76, 1.52, 2.93));
  const right2 = polyPath(rightPts, THREE.Shape); right2.holes.push(rectPath(.47, 1.45, .56, 2.3));
  const S1 = group(block), S2 = group(block), S3 = group(block);
  // guides de soupape : la tige (r 0,022) monte de la chambre (y 2,35) jusqu'au siège (DECK) à travers la fonte ; on y
  // laisse un alésage carré (± 0,03) en coupant la paroi droite en tranches autour de z = ZE et z = ZI
  const G0 = VX - .03, G1 = VX + .03;
  const guideA = port => { const p = [[.4, 1.25], [NOTCH[0], 1.25], [NOTCH[0], 1.32], [.62, 1.32], [.62, 2.35], [G0, 2.35]];
    if (port) p.push([G0, 2.76], [.9, 2.76], [.9, 2.93], [G0, 2.93]); p.push([G0, DECK], [.4, DECK]);
    const sh = polyPath(p, THREE.Shape); sh.holes.push(rectPath(.47, 1.45, .56, 2.3)); return sh; };
  const guideB = port => polyPath(port ? [[G1, 2.35], [1.62, 2.35], [1.62, DECK], [G1, DECK], [G1, 2.93], [1.52, 2.93], [1.52, 2.76], [G1, 2.76]] : [[G1, 2.35], [1.62, 2.35], [1.62, DECK], [G1, DECK]], THREE.Shape);
  S1.add(sectionSolid(left, 0, -.3, CUT, C.iron), sectionSolid(right1, 0, ZE + .03, CUT, C.iron),
    sectionSolid(guideA(true), ZE + .03, ZE - .03, C.dark, C.iron), sectionSolid(guideB(true), ZE + .03, ZE - .03, C.dark, C.iron),
    sectionSolid(right1, ZE - .03, -.3, C.dark, C.iron));
  S2.add(sectionSolid(left, -.3, -.95, C.dark, C.iron), sectionSolid(right2, -.3, ZI + .03, C.dark, C.iron),
    sectionSolid(guideA(false), ZI + .03, ZI - .03, C.dark, C.iron), sectionSolid(guideB(false), ZI + .03, ZI - .03, C.dark, C.iron),
    sectionSolid(right2, ZI - .03, -.95, C.dark, C.iron));
  const sill = polyPath([[NOTCH[1], 1.25], [1.62, 1.25], [1.62, 1.32], [NOTCH[1], 1.32]], THREE.Shape);
  S1.add(sectionSolid(sill, 0, -.3, CUT, C.iron)); S2.add(sectionSolid(sill, -.3, -.95, C.dark, C.iron));
  S3.add(sectionSolid(polyPath([[-.66, 1.25], [1.62, 1.25], [1.62, DECK], [-.66, DECK]], THREE.Shape), -.95, BL, C.dark, C.iron));
  // l'eau des chemises (menthe), au fond des cavités de la tranche
  for (const [x0, y0, x1, y1] of [[-.6, 1.6, -.47, 2.94], [.47, 1.45, .56, 2.3]]) { const w = cardPiece(rect(x0, y0, x1, y1), C.water, .01); w.position.z = -.29; S1.add(w); }
  // le conduit d'échappement : fond sombre
  const port = cardPiece(rect(.9, 2.76, 1.52, 2.93), C.dark, .01); port.position.z = -.29; S1.add(port);
  // la chemise du cylindre : demi-cylindre poli, vu de l'intérieur
  // elle s'arrête 15 cm au-dessus du bas du bloc : dégagement de la tête de bielle (jusqu'à y = 1,314 hors de l'alésage)
  // et du bras arrière du vilebrequin (jusqu'à y = 1,39, en z = −0,33, là où l'alésage rond n'a que 0,23 de demi-largeur)
  const LB = 1.40, liner = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, DECK - LB, 32, 1, true, HALF, Math.PI), paperMat(C.bore)); liner.material.side = THREE.DoubleSide;
  liner.position.set(0, (DECK + LB) / 2, 0); liner.receiveShadow = true; S1.add(liner);
  // nervures de fonderie et bouchons de chemise d'eau sur le flanc gauche, numéro gravé
  for (let k = 0; k < 4; k++) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .02, 16), paperMat(shade(C.iron, 1.2))); pl.rotation.z = HALF; pl.position.set(-.67, 2.3, CYLZ[k] - .48); S3.add(pl); }
  for (const z of [-1.4, -2.4]) { const rb = cardPiece(rect(-.03, 1.3, .03, 2.95), shade(C.iron, 1.1), .03); rb.rotation.y = HALF; rb.position.set(-.675, 0, z); S3.add(rb); }
  // le dessus du bloc : un filet de joint de culasse
  bake(S3);
  dropIn(S3, 9.1, .6, 1.2, .05); dropIn(S2, 9.35, .55, 1.1, .04); dropIn(S1, 9.6, .55, 1.0, .04);
}
// le cache des soupapes, ôté, posé contre le carter à droite (avec ses deux écrous)
{
  const cover = group(ENG);
  cover.add(cardPiece(rect(-.48, 0, .48, .95), shade(C.iron, 1.12), .03));
  for (const x of [-.25, .25]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .04, 6), foilMat(C.brass, { metal: .7 })); n.rotation.x = HALF; n.position.set(x, .6, .03); cover.add(n); }
  const lip = cardPiece(rect(-.46, .02, .46, .07), shade(C.iron, .9), .036); cover.add(lip);
  cover.position.set(1.62, .0015, -1.55); cover.rotation.set(0, HALF, 0); cover.rotation.order = 'YXZ'; cover.rotation.x = -.2;
  cover.position.x = 1.62 + .28;
  bake(cover); dropIn(cover, 10.6, .5, .6, .03);
}
{
  // culasse : tranche avant (chambre en pique, trou de bougie), puis le reste
  const leftH = polyPath([[-.66, DECK], [-.4, DECK], [-.4, 3.18], [.71, 3.18], [.71, HEAD], [-.66, HEAD]], THREE.Shape); leftH.holes.push(rectPath(-.54, 3.24, .6, 3.35));
  const rightH = polyPath([[.85, 3.18], [1.32, 3.18], [1.32, DECK], [1.62, DECK], [1.62, HEAD], [.85, HEAD]], THREE.Shape); rightH.holes.push(rectPath(.95, 3.25, 1.5, 3.35));
  const midH = polyPath([[-.66, DECK], [-.4, DECK], [-.4, 3.18], [1.32, 3.18], [1.32, DECK], [1.62, DECK], [1.62, HEAD], [-.66, HEAD]], THREE.Shape);
  const H1 = group(head), H2 = group(head);
  H1.add(sectionSolid(leftH, 0, -.08, CUT, C.ironL), sectionSolid(rightH, 0, -.08, CUT, C.ironL), sectionSolid(midH, -.08, -.85, C.dark, C.ironL));
  for (const [x0, y0, x1, y1] of [[-.54, 3.24, .6, 3.35], [.95, 3.25, 1.5, 3.35]]) { const w = cardPiece(rect(x0, y0, x1, y1), C.water, .01); w.position.z = -.075; H1.add(w); }
  H2.add(sectionSolid(polyPath([[-.66, DECK], [1.62, DECK], [1.62, HEAD], [-.66, HEAD]], THREE.Shape), -.85, BL, C.dark, C.ironL));
  // boulons de culasse (laiton) et la sortie d'eau vers le radiateur, à l'avant
  for (let k = 0; k < 5; k++) for (const x of [-.45, 1.4]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .05, 6), foilMat(C.brass, { metal: .7 })); b.position.set(x, HEAD + .025, -.25 - k * .72); H2.add(b); }
  const outlet = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, .16, 16), paperMat(C.ironL)); outlet.position.set(.25, HEAD + .08, -1.25); H2.add(outlet);
  rod(H2, [.25, HEAD + .16, -1.25], [.25, HEAD + .26, -1.25], .09, '#3a3a3a');
  bake(H2); bake(H1);
  dropIn(H2, 10.8, .55, 1.0, .04); dropIn(H1, 11.0, .5, .9, .03);
}

// --- l'équipage mobile : vilebrequin, bielle, piston
const CRANK = group(ENG); CRANK.position.set(0, CY, 0);
{
  const throwG = group(CRANK);
  // tourillons : coupés au droit du maneton (la bielle passe là), cachés dans le carter plein (z < −0,9), un bout vers le volant
  rod(CRANK, [0, 0, .03], [0, 0, -.05], .085, C.steelD, { segs: 18 }); rod(CRANK, [0, 0, -.33], [0, 0, -.898], .085, C.steelD, { segs: 18 });
  rod(CRANK, [0, 0, BL - .052], [0, 0, BL - .148], .085, C.steelD, { segs: 18 });   // jusqu'à la face du moyeu du volant (z = BL − 0,15)
  uvScale(3);
  const web = shapeOf([...Array(25)].map((_, i) => { const a = i / 24 * Math.PI; return [Math.cos(a) * .16, -Math.sin(a) * .16]; }).concat([...Array(25)].map((_, i) => { const a = i / 24 * Math.PI; return [-Math.cos(a) * .12, CR + Math.sin(a) * .12]; })));
  for (const z of [-.05, -.33]) { const w = cardPiece(web, C.steel, .05); w.position.z = z; throwG.add(w); }
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .3, 18), paperMat(C.steelD)); pin.rotation.x = HALF; pin.position.set(0, CR, -.19); throwG.add(pin);
  uvScale(1);
  bake(CRANK);
  dropIn(CRANK, 8.4, .6, 1.4, .03);
}
// volant-magnéto à l'arrière : seize aimants en V, couronne de bobines fixe
const FLY = group(ENG); FLY.position.set(0, CY, BL - .22);
{
  uvScale(3);
  const disc = cardPiece(circle(.78), '#3b4148', .1); FLY.add(disc);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.76, .035, 8, 48), paperMat('#5a626b')); rim.position.z = .0; FLY.add(rim);
  for (let k = 0; k < 16; k++) {
    const a = k / 16 * TAU, mg = group(FLY); mg.rotation.z = a;
    const v = cardPiece(shapeOf([[-.07, .42], [-.03, .42], [0, .66], [.03, .42], [.07, .42], [.02, .7], [-.02, .7]]), k % 2 ? '#a8322c' : '#2f5f9a', .04); v.position.z = -.07; mg.add(v);
  }
  const hub = cardPiece(circle(.16), C.steel, .14); FLY.add(hub);
  uvScale(1);
  bake(FLY);
  dropIn(FLY, 8.55, .6, 1.2, .03);
}
const FLYCOILS = group(ENG);
{
  const ring = cardPiece(circle(.62), shade(C.iron, 1.05), .04); ring.position.set(0, CY, BL - .4); FLYCOILS.add(ring);
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, sp = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .08, 10), paperMat(C.copper)); sp.rotation.x = HALF; sp.position.set(Math.cos(a) * .52, CY + Math.sin(a) * .52, BL - .45); FLYCOILS.add(sp); }
  // patte de fixation au bloc (la couronne tient au carter, elle ne tourne pas)
  const tab = cardPiece(rect(-.12, 0, .12, CY - .4), shade(C.iron, 1.05), .05); tab.position.set(0, .02, BL - .4); FLYCOILS.add(tab);
  const bornes = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .1, 8), foilMat(C.brass, { metal: .7 })); bornes.position.set(-.55, CY + .3, BL - .47); bornes.rotation.x = HALF; FLYCOILS.add(bornes);
  bake(FLYCOILS); dropIn(FLYCOILS, 8.7, .5, 1.0, .03);
}
// bielle : tête sur le maneton, pied dans le piston ; attaches parisiennes en laiton aux deux bouts
const CONROD = group(ENG);
{
  uvScale(3);
  const pts = []; for (let i = 0; i <= 20; i++) { const a = Math.PI + i / 20 * Math.PI; pts.push([Math.cos(a) * .13, Math.sin(a) * .13]); }
  pts.push([.06, .2], [.045, RL - .1]); for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; pts.push([Math.cos(a) * .08, RL + Math.sin(a) * .08]); } pts.push([-.045, RL - .1], [-.06, .2]);
  const r = cardPiece(shapeOf(pts), '#8f98a1', .06); CONROD.add(r);
  // les deux yeux de la bielle sont percés : le maneton (r 0,07) et l'axe du piston (r 0,04) y passent
  { const sh = shapeOf(pts); sh.holes.push(new THREE.Path().absarc(0, 0, .074, 0, TAU, true), new THREE.Path().absarc(0, RL, .044, 0, TAU, true)); r.geometry = cardPiece(sh, '#8f98a1', .06, null, { cut: false }).geometry; }
  const rib = cardPiece(rect(-.018, .2, .018, RL - .12), shade('#8f98a1', .8), .07); CONROD.add(rib);
  const cap = cardPiece(rect(-.15, -.035, .15, .035), shade('#8f98a1', .85), .07); CONROD.add(cap);
  cap.geometry = cardPiece(rect(-.15, -.035, -.085, .035), '#8f98a1', .07, null, { cut: false }).geometry;
  { const cap2 = cardPiece(rect(.085, -.035, .15, .035), shade('#8f98a1', .85), .07, null, { cut: false }); CONROD.add(cap2); }
  for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .1, 6), foilMat(C.brass, { metal: .7 })); b.rotation.x = HALF; b.position.set(sx * .12, 0, 0); CONROD.add(b); }
  for (const [y, rr] of [[0, .086], [RL, .054]]) { const b = new THREE.Mesh(new THREE.TorusGeometry(rr, .011, 8, 28), bradMat); b.scale.z = .5; b.position.set(0, y, .036); CONROD.add(b); }   // bagues de laiton autour des axes
  uvScale(1);
  CONROD.position.z = -.19;
  bake(CONROD);
}
// piston : demi-coquille coupée (on voit l'axe et le pied de bielle dedans), trois segments, tête
const PISTON = group(ENG);
{
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(.388, .388, PIN_TOP + SKIRT - .06, 32, 1, true, HALF, Math.PI), paperMat('#b7bbbf')); skirt.material.side = THREE.DoubleSide;
  skirt.position.y = (PIN_TOP - .06 - SKIRT) / 2; PISTON.add(skirt);
  const crownS = new THREE.Shape(); crownS.absarc(0, 0, .388, 0, Math.PI, false); crownS.lineTo(.388, 0);
  const crown = flatPiece(crownS, '#c4c7ca', .07); crown.position.y = PIN_TOP - .07; PISTON.add(crown);
  for (let k = 0; k < 3; k++) { const ring = new THREE.Mesh(new THREE.CylinderGeometry(.391, .391, .018, 32, 1, true, HALF, Math.PI), paperMat('#3b3f44')); ring.material.side = THREE.DoubleSide; ring.position.y = PIN_TOP - .1 - k * .055; PISTON.add(ring); }
  for (const sx of [-1, 1]) { const lip = cardPiece(rect(sx * .388 - .014, -SKIRT, sx * .388 + .014, PIN_TOP - .07), C.cutL, .008); lip.position.z = -.004; PISTON.add(lip); }
  for (const sx of [-1, 1]) { const boss = cardPiece(rect(-.06, -.06, .06, .06), '#9ea3a8', .12); boss.position.set(sx * .17, 0, -.19); PISTON.add(boss); }
  const wp = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .36, 14), paperMat(C.steelD)); wp.rotation.x = HALF; wp.position.set(0, 0, -.19); PISTON.add(wp);
  bake(PISTON);
}
// la bielle se dresse puis le piston tombe dans le cylindre (avant que la culasse ne le ferme)
const rodRise = t => spring(life(t, 9.9, 10.4), 4.5, 10), pistonDrop = t => easeOut(life(t, 10.1, 10.7));
// soupapes, ressorts, poussoirs, cames
const VALVES = [];
for (const [z, kind] of [[ZE, 'E'], [ZI, 'I']]) {
  const vg = group(ENG); vg.position.set(VX, 0, z);
  const mov = group(vg);
  const vhead = new THREE.Mesh(new THREE.CylinderGeometry(.13, .1, .04, 24), paperMat('#d9d6cc')); vhead.position.y = DECK + .023; mov.add(vhead);
  rod(mov, [0, 1.62, 0], [0, DECK + .01, 0], .022, '#cfccc2');
  const wash = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .02, 16), paperMat(C.steelD)); wash.position.y = 1.66; mov.add(wash);
  const tap = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .4, 14), paperMat(C.steel)); tap.position.y = 1.18 + .2; const tapG = group(vg); tapG.add(tap);
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .05, 6), foilMat(C.brass, { metal: .7 })); nut.position.y = 1.56; tapG.add(nut);
  const spr = coilSpring(.065, 1, 7, .012, C.spring); spr.position.y = 1.67; vg.add(spr);
  const lobeG = group(ENG); lobeG.position.set(VX, CAMY, z);
  const lobe = cardPiece(camShape(.13, .11, Math.PI / 4 * 1.1), '#5d6670', .1); lobeG.add(lobe);
  { const sh = camShape(.13, .11, Math.PI / 4 * 1.1); sh.holes.push(new THREE.Path().absarc(0, 0, .063, 0, TAU, true)); lobe.geometry = cardPiece(sh, '#5d6670', .1, null, { cut: false }).geometry; }   // percée pour l'arbre (r 0,06) qui la traverse
  VALVES.push({ kind, vg, mov, tapG, spr, lobeG, off: kind === 'E' ? 315 * DEG : 45 * DEG });
  bake(mov);
  onUpdate(t => { const p = life(t, 10.4 + (kind === 'I' ? .15 : 0), 10.9); vg.visible = p > 0; vg.position.y = 1.2 * (1 - easeOut(p)); });
}
// poussoir à plateau (r 0,045) : il monte de la plus haute hauteur de la came sous tout son plateau, pas seulement sous son axe
const TL_N = 720, TAPPET = (() => { const out = new Float32Array(TL_N), w = Math.PI / 4 * 1.1;
  for (let k = 0; k < TL_N; k++) { const rho = k / TL_N * TAU; let top = 0;
    for (let i = 0; i < 1440; i++) { const a = i / 1440 * TAU, rr = .13 + .11 * camBump(a, w), m = a - rho, x = Math.sin(m) * rr; if (Math.abs(x) < .047) top = Math.max(top, Math.cos(m) * rr); }
    out[k] = Math.max(0, top - .13); }
  return out; })();
const tappetLift = rho => { const f = mod(rho / TAU * TL_N, TL_N), k = Math.floor(f), u = f - k; return lerp(TAPPET[k], TAPPET[(k + 1) % TL_N], u); };
// arbre à cames : il court sous toute la rangée de soupapes ; trois paires de cames cachées dans le bloc
const CAMSHAFT = group(ENG); CAMSHAFT.position.set(VX, CAMY, 0);
{ rod(CAMSHAFT, [0, 0, .02], [0, 0, -.898], .06, '#6a737c', { segs: 14 }); const end = cardPiece(circle(.08), C.cutL, .02); end.position.z = .02; CAMSHAFT.add(end); }
onUpdate(t => { const p = life(t, 8.8, 9.3); CAMSHAFT.visible = p > 0; CAMSHAFT.position.y = CAMY + 1.2 * (1 - easeOut(p)); VALVES.forEach(v => { v.lobeG.visible = p > 0; }); });

// bougies : la première coupée en deux (porcelaine, électrode), les trois autres entières sur la culasse
const PLUGS = [];
function plug(z, cutHalf) {
  const g = group(ENG); g.position.set(PLUGX, 0, z);
  const th = cutHalf ? [HALF, Math.PI] : [0, TAU];
  const part = (r0, r1, y0, y1, col, segs = 18, metal = false) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, segs, 1, false, th[0], th[1]), metal ? foilMat(col, { metal: .7 }) : paperMat(col));
    m.position.y = (y0 + y1) / 2; m.castShadow = true; g.add(m); return m;
  };
  if (cutHalf) part(.055, .055, 3.18, HEAD - .002, '#8d949a');   // culot fileté dans la culasse
  part(.075, .075, HEAD + .002, HEAD + .07, '#6c737a', 6);       // six pans
  part(.045, .032, HEAD + .073, HEAD + .3, C.porcelain);    // porcelaine
  part(.022, .022, HEAD + .303, HEAD + .36, C.brass, 8, true); // borne
  if (cutHalf) {                                           // la tranche : porcelaine blanche, âme de laiton, électrodes
    const face = cardPiece(shapeOf([[-.055, 3.18], [.055, 3.18], [.055, HEAD], [.075, HEAD], [.075, HEAD + .066], [.045, HEAD + .066], [.032, HEAD + .3], [-.032, HEAD + .3], [-.045, HEAD + .066], [-.075, HEAD + .066], [-.075, HEAD], [-.055, HEAD]]), C.porcelain, .006);
    face.position.z = -.003; g.add(face);
    const core = cardPiece(rect(-.009, 3.13, .009, HEAD + .33), '#c9a24c', .005); core.position.z = -.0005; g.add(core);
    const gnd = cardPiece(shapeOf([[-.055, 3.18], [-.04, 3.18], [-.03, 3.12], [.02, 3.115], [.02, 3.1], [-.045, 3.105]]), '#8d949a', .008); gnd.position.z = -.012; g.add(gnd);
  }
  bake(g);
  const t0 = 11.1 + PLUGS.length * .08;
  onUpdate(t => { const p = life(t, t0, t0 + .5); g.visible = p > 0; g.position.y = .9 * (1 - spring(p, 4.5, 10)); });
  PLUGS.push(g);
  return g;
}
CYLZ.forEach((z, i) => plug(i === 0 ? 0 : z - .3, i === 0));
// étincelle : à l'électrode du cylindre 1 (dans la chambre) et au sommet des trois autres bougies, dans l'ordre 1-2-4-3
const sparkMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4c8').multiplyScalar(6) });
const FIRE = [360, 540, 180, 0];                 // angle d'allumage (sur le cycle du cylindre 1) des cylindres 1, 2, 3, 4
const sparks = CYLZ.map((z, i) => {
  const s = new THREE.Mesh(new THREE.IcosahedronGeometry(.03, 1), sparkMat); s.userData.noShadow = true; s.userData.noAudit = true; s.userData.noContact = true;
  s.position.set(PLUGX, i === 0 ? 3.115 : HEAD + .37, i === 0 ? -.02 : z - .3); ENG.add(s); return s;
});
const fireWin = (phi, a, w = 32) => { const d = mod(phi - a + 10, 720); return d < w ? 1 - d / w : 0; };

// les gaz : boulettes de papier qui suivent un trajet (mélange bleu, combustion orange, gaz brûlés gris)
const gasMats = { mix: paperMat(C.mix, { flatShading: true }), burn: new THREE.MeshStandardMaterial({ color: C.burn, emissive: new THREE.Color('#ff7a1a'), emissiveIntensity: 1.2, roughness: .8, flatShading: true }), exh: paperMat(C.exh, { flatShading: true }) };
const gasGeo = new THREE.IcosahedronGeometry(.042, 0);
// tubulures coupées : échappement (au-dessus, devant), admission (en dessous, derrière) — demi-tuyaux ouverts vers l'avant
const exhPipe = halfPipe(ENG, [[1.5, 2.845, ZE], [1.98, 2.845, ZE], [1.98, .5, ZE]], .1, '#5b463a', C.cutL);
const inPipe = halfPipe(ENG, [[1.55, 2.55, ZI], [2.32, 2.55, ZI], [2.32, 1.78, ZI]], .09, '#56606a', C.cutL);
onUpdate(t => { const pe = life(t, 11.3, 11.9), pi = life(t, 11.45, 12.0); exhPipe.g.visible = pe > 0; exhPipe.g.scale.setScalar(Math.max(.01, spring(pe, 4.5, 10))); inPipe.g.visible = pi > 0; inPipe.g.scale.setScalar(Math.max(.01, spring(pi, 4.5, 10))); });
exhPipe.g.position.set(0, 0, 0);
// bride des tubulures contre le bloc
{
  const fl = group(ENG);
  for (const [y, z, r] of [[2.845, ZE, .15], [2.55, ZI, .14]]) { const f = cardPiece(circle(r), shade(C.iron, 1.15), .04); f.rotation.y = HALF; f.position.set(1.64, y, z); fl.add(f); }
  bake(fl); onUpdate(t => { fl.visible = life(t, 11.3, 11.4) > 0; });
}
// tuyau fermé jusqu'au pot, pot d'échappement et sortie
const EXIT = group(ENG);
{
  const pts = [V3(1.98, .5, ZE), V3(1.98, .42, ZE + .15), V3(1.98, .42, .55)];
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .09, 12), paperMat('#5b463a')); tube.castShadow = true; EXIT.add(tube);
  const muff = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .8, 20), paperMat('#4a3c33')); muff.rotation.z = HALF; muff.position.set(2.3, .42, .62); EXIT.add(muff);
  for (const x of [1.885, 2.715]) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(.21, .21, .04, 20), paperMat('#6a584b')); cap.rotation.z = HALF; cap.position.set(x, .42, .62); EXIT.add(cap); }
  rod(EXIT, [2.7, .42, .62], [3.05, .36, .62], .06, '#3d332c');
  for (const x of [2.05, 2.55]) { const st = cardPiece(rect(-.04, 0, .04, .25), '#3d332c', .2); st.position.set(x, 0, .62); EXIT.add(st); }   // pattes sur le sol
  bake(EXIT); dropIn(EXIT, 11.9, .5, .6, .03);
}
const TAIL = W(3.08, .36, .62);
// carburateur (laiton, prise d'air vers la droite), réservoir en charge sur son tréteau, durite d'essence
const CARB = group(ENG);
{
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .26, 16), foilMat(C.brass, { metal: .6 })); body.position.set(2.32, 1.62, ZI); CARB.add(body);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .14, 16), foilMat('#b38d3e', { metal: .6 })); bowl.position.set(2.32, 1.42, ZI); CARB.add(bowl);
  const horn = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .24, 14, 1, true), foilMat(C.brass, { metal: .6 })); horn.material.side = THREE.DoubleSide; horn.rotation.z = -HALF; horn.position.set(2.53, 1.6, ZI); CARB.add(horn);
  const st = cardPiece(rect(-.05, 0, .05, 1.35), '#4a3c33', .08); st.position.set(2.32, 0, ZI); CARB.add(st);   // support du carburateur
  bake(CARB); dropIn(CARB, 11.6, .5, .7, .03);
}
const TANK = group(ENG);
{
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 1.0, 24), paperMat('#2e3238')); tank.rotation.x = HALF; tank.position.set(3.0, 2.25, -1.6); TANK.add(tank);
  for (const z of [-1.18, -2.02]) { const band = new THREE.Mesh(new THREE.TorusGeometry(.305, .02, 6, 32), foilMat(C.brass, { metal: .6 })); band.position.set(3.0, 2.25, z); TANK.add(band); }
  const capT = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .06, 12), foilMat(C.brass, { metal: .7 })); capT.position.set(3.0, 2.56, -1.6); TANK.add(capT);
  for (const z of [-1.25, -1.95]) for (const sx of [-1, 1]) rod(TANK, [3.0 + sx * .32, 0, z], [3.0 + sx * .12, 1.98, z], .03, C.woodL);
  for (const z of [-1.25, -1.95]) { const sad = cardPiece(rect(-.34, 1.9, .34, 1.98), C.wood, .08); sad.position.set(3.0, 0, z); TANK.add(sad); }
  bake(TANK); dropIn(TANK, 11.75, .5, .8, .03);
}
const FUEL = group(ENG);
{
  const c3 = new THREE.CatmullRomCurve3([V3(3.0, 1.96, -1.45), V3(2.95, 1.7, -1.2), V3(2.6, 1.5, -.85), V3(2.36, 1.42, -.7)]);
  const m = new THREE.Mesh(new THREE.TubeGeometry(c3, 24, .018, 6), paperMat(C.copper)); m.castShadow = true; FUEL.add(m);
  onUpdate(t => { FUEL.visible = life(t, 12.1, 12.2) > 0; });
}
// boîtier des quatre bobines à trembleur, sur son tréteau à gauche ; fils vers les bougies et vers la magnéto
const COILX = -1.65, COILZ = -1.45, COILY = 1.7;
const COILBOX = group(ENG);
const blades = [];
{
  const box = new THREE.Mesh(new THREE.BoxGeometry(.62, .34, .38), paperMat(C.wood)); box.position.set(COILX, COILY + .17, COILZ); COILBOX.add(box);
  for (let k = 0; k < 4; k++) {
    const x = COILX - .225 + k * .15;
    const top = cardPiece(rect(-.06, -.17, .06, .17), '#1f1d1c', .012); top.rotation.x = -HALF; top.position.set(x, COILY + .346, COILZ); COILBOX.add(top);
    const term = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .04, 8), foilMat(C.brass, { metal: .7 })); term.position.set(x, COILY + .37, COILZ - .1); COILBOX.add(term);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) rod(COILBOX, [COILX + sx * .26, 0, COILZ + sz * .14], [COILX + sx * .24, COILY, COILZ + sz * .12], .025, C.woodL);
  const shelf = cardPiece(rect(-.34, -.2, .34, .2), C.woodL, .03); shelf.rotation.x = -HALF; shelf.position.set(COILX, COILY - .01, COILZ); COILBOX.add(shelf);
  bake(COILBOX);
  // les trembleurs : lames de laiton qui vibrent quand leur cylindre s'allume
  for (let k = 0; k < 4; k++) {
    const b = cardPiece(rect(-.004, 0, .004, .1), C.brass, .004, foilMat(C.brass, { metal: .8 })); b.position.set(COILX - .225 + k * .15, COILY + .35, COILZ + .07); b.rotation.x = -1.2; ENG.add(b); blades.push(b); b.visible = false;
  }
  dropIn(COILBOX, 12.0, .5, .7, .03);
}
const WIRES = group(ENG);
{
  const order = [0, 1, 2, 3];
  order.forEach((ci, k) => {
    const a = V3(COILX - .225 + k * .15, COILY + .38, COILZ - .1), b = V3(PLUGX, HEAD + .37, ci === 0 ? -.02 : CYLZ[ci] - .3);
    const mid = V3((a.x + b.x) / 2 - .2, Math.max(a.y, b.y) + .35, (a.z + b.z) / 2);
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, mid, b]), 24, .014, 6), paperMat(k % 2 ? '#2a2422' : '#8a2a22')); m.castShadow = true; WIRES.add(m);
  });
  // le fil de la magnéto passe derrière le volant puis le contourne par l'extérieur (r > 0,82) au lieu de le traverser
  const mg = new THREE.CatmullRomCurve3([V3(-.55, CY + .3, BL - .5), V3(-1.0, .55, BL - .5), V3(-1.1, .05, BL + .2), V3(-1.6, .05, COILZ - .6), V3(COILX - .32, COILY + .1, COILZ)]);
  const m = new THREE.Mesh(new THREE.TubeGeometry(mg, 40, .016, 6), paperMat('#2a2422')); m.castShadow = true; WIRES.add(m);
  bake(WIRES); onUpdate(t => { WIRES.visible = life(t, 12.4, 12.5) > 0; });
}

// --- le gaz du cylindre 1 : 28 boulettes. Chacune a sa place dans la chambre et ses moments d'entrée et de sortie.
const NG = 28, GAS = [];
const IN_PATH = [[2.6, 1.6, ZI], [2.32, 1.6, ZI], [2.32, 2.55, ZI], [1.55, 2.55, ZI], [VX, 2.6, ZI], [VX, 3.07, ZI]];
const EX_PATH = [[VX, 3.07, ZE], [VX, 2.845, ZE], [1.98, 2.845, ZE], [1.98, .55, ZE]];
const pathLen = P => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2])); return L; };
const pathAt = (P, L, u) => { const s = u * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return P[i - 1].map((v, j) => v + (P[i][j] - v) * Math.min(1, Math.max(0, k))); };
const IN_L = pathLen(IN_PATH), EX_L = pathLen(EX_PATH);
for (let i = 0; i < NG; i++) {
  const inCyl = i < 20;
  const slot = inCyl ? [R(-.32, .32), R(0, 1), R(-.35, -.05)] : [R(.45, 1.22), R(.25, .85), R(-.78, -.06)];
  const m = new THREE.Mesh(gasGeo, gasMats.mix); m.castShadow = true; m.userData.noAudit = true; m.rotation.set(R(0, 6), R(0, 6), 0); m.scale.setScalar(R(.8, 1.2)); ENG.add(m);
  m.userData.noContact = true;               // une boulette de gaz : pas un solide, elle passe par les conduits et se serre dans la chambre
  const dPlug = Math.hypot(slot[0] - PLUGX, slot[2]);
  GAS.push({ m, slot, inCyl, enter: .05 + .8 * i / NG + R(-.03, .03), leave: .02 + .6 * ((i * 11) % NG) / NG, ign: 360 + 4 + 26 * clamp(dPlug / 1.1, 0, 1) });
}
const slotPos = (g, th) => {
  const [sx, sv, sz] = g.slot;
  if (g.inCyl) return [sx, lerp(pistonTop(th) + .05, 3.13, sv), sz];
  return [sx, lerp(3.06, 3.14, sv), sz];
};
const blend = (a, b, k) => a.map((v, j) => v + (b[j] - v) * k);
// flamme : étoile de cartes en zigzag qui jaillit de la bougie et se replie
const FLAME = group(ENG); FLAME.position.set(PLUGX - .15, 3.1, -.12);
const flameMat = new THREE.MeshStandardMaterial({ color: C.flame, emissive: new THREE.Color('#ffb21a'), emissiveIntensity: 1.6, roughness: .8, side: THREE.DoubleSide });
for (let k = 0; k < 7; k++) {
  const pts = []; const n = 9; for (let j = 0; j < n * 2; j++) { const a = j / (n * 2) * TAU, r = j % 2 ? .07 : .17 + .04 * Math.sin(j * 1.7 + k); pts.push([Math.cos(a) * r * 1.6, Math.sin(a) * r * .55]); }
  const f = new THREE.Mesh(new THREE.ShapeGeometry(shapeOf(pts)), k % 2 ? flameMat : gasMats.burn); f.position.z = -.03 - k * .045; f.rotation.z = k * .4; f.userData.noShadow = true; f.userData.noZCheck = true; FLAME.add(f);
}
FLAME.userData.noAudit = true; FLAME.userData.noContact = true;   // la flamme de la combustion : pas un solide

// --- animation de tout l'équipage, au rythme du vilebrequin
onUpdate(t => {
  const deg = phiAt(t), th = deg * DEG, phi = mod(deg, 720);
  CRANK.rotation.z = -th; FLY.rotation.z = -th;
  const px = CR * Math.sin(th), py = CY + CR * Math.cos(th), yp = pinY(th);
  CONROD.position.x = px; CONROD.position.y = py; CONROD.rotation.z = Math.atan2(px, yp - py);
  const rr = rodRise(t); CONROD.visible = rr > 0; CONROD.scale.y = Math.max(.01, rr);
  const pd = pistonDrop(t); PISTON.visible = pd > 0; PISTON.position.set(0, yp + 1.6 * (1 - pd), 0);
  CAMSHAFT.rotation.z = th / 2;
  for (const v of VALVES) {
    const rho = th / 2 + v.off;                                  // l'arbre tourne en sens inverse, à demi-vitesse
    v.lobeG.rotation.z = rho;
    const lift = tappetLift(rho);
    v.mov.position.y = lift; v.tapG.position.y = lift;
    v.spr.position.y = 1.678 + lift; v.spr.scale.y = 2.342 - (1.678 + lift);       // le fil (r 0,012) pose sur la coupelle et sous le bloc
  }
  // étincelles et trembleurs
  sparks.forEach((s, i) => { const f = fireWin(phi, FIRE[i], i === 0 ? 34 : 30) * (t > T0 && t < T_CUT ? 1 : 0); s.visible = f > 0; s.scale.setScalar(.5 + 1.4 * f); });
  blades.forEach((b, k) => { b.visible = life(t, 12.0, 12.5) >= 1; const f = fireWin(phi, FIRE[k], 40) * (t > T0 && t < T_CUT ? 1 : 0); b.rotation.x = -1.2 + .25 * f * osc(step12(t), 40); });
  // flamme
  const fl = t > T0 && t < T_CUT ? fireWin(phi, 360, 90) : 0;
  FLAME.visible = fl > 0; FLAME.scale.set(.3 + 1.1 * (1 - fl), .4 + .9 * (1 - fl) * (1 - fl), 1);
  FLAME.position.y = 3.1 - .05 * (1 - fl);
  // gaz
  for (const g of GAS) {
    let pos = null, mat = gasMats.mix;
    if (t > T0) {
      if (phi < 180) {                                           // admission : le mélange monte et entre
        const u = phi / 180, k = clamp((u - g.enter + .38) / .38, 0, 1.25);
        if (k > 0) pos = k <= 1 ? pathAt(IN_PATH, IN_L, k) : blend(IN_PATH[IN_PATH.length - 1], slotPos(g, th), clamp((k - 1) / .25, 0, 1));
      } else if (phi < 540) {                                    // compression, explosion, détente
        pos = slotPos(g, th);
        mat = phi < g.ign ? gasMats.mix : phi < 470 + g.leave * 40 ? gasMats.burn : gasMats.exh;
      } else {                                                   // échappement : les gaz sortent par la soupape avant
        const u = (phi - 540) / 180, k = clamp((u - g.leave) / .38, 0, 1);
        mat = gasMats.exh;
        if (k < 1) pos = k < .2 ? blend(slotPos(g, th), EX_PATH[0], k / .2) : pathAt(EX_PATH, EX_L, (k - .2) / .8);
      }
    }
    g.m.visible = !!pos; if (pos) { g.m.position.set(pos[0], pos[1], pos[2]); g.m.material = mat; }
  }
});
// l'air entre dans la prise du carburateur pendant l'admission ; la fumée sort du pot pendant l'échappement
const AIR = [];
for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.03, 0), paperMat('#f4f1ea', { flatShading: true })); m.userData.noAudit = true; m.userData.noContact = true; ENG.add(m); AIR.push(m); }   // l'air aspiré : pas un solide
onUpdate(t => {
  const phi = mod(phiAt(t), 720), on = t > T0 && phi < 180;
  AIR.forEach((m, k) => { const u = mod(phi / 180 * 2 + k / 5, 1); m.visible = on; m.position.set(2.95 - .45 * u, 1.6 + .03 * Math.sin(k * 2), ZI + (k % 2 ? .04 : -.04)); });
});
paperSmoke(t => V3(...TAIL), { t0: 12.0, count: 8, rise: .55, size: .07, color: '#9c9894', cycles: 16, drift: [.45, .05], on: t => (t > T0 && t < T_STOP + .4 && mod(phiAt(t), 720) > 560 ? 1 : 0) });
// l'huile éclabousse quand la tête de bielle plonge (barbotage)
const DROPS = [];
for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.028, 0), paperMat(C.oil, { flatShading: true })); m.userData.noAudit = true; m.userData.noContact = true; m.position.z = -.12 - k * .03; ENG.add(m); DROPS.push({ m, a: R(-1, 1), h: R(.15, .35) }); }   // gouttes d'huile projetées : un liquide qui éclabousse, pas un solide
onUpdate(t => {
  const th = phiAt(t) * DEG, ang = mod(th, TAU), u = mod((ang - Math.PI * .85) / (Math.PI * .9), 4);
  DROPS.forEach(d => { const on = t > T0 && t < T_STOP && u < 1; d.m.visible = on; if (on) d.m.position.set(d.a * .45 * u, .34 + d.h * 4 * u * (1 - u), d.m.position.z); });
});

// --- le cadran des quatre temps (volvelle) : l'aiguille fait un tour par cycle, deux tours de vilebrequin
const DIAL = new THREE.Group();
let needle;
{
  const r = .52;
  const disc = printedDisc(r, (c, w) => {
    const cx = w / 2, cy = w / 2, R0 = w * .49;
    const cols = ['#3567d6', '#2a4a9a', '#f0942a', '#8e8a86'], names = ['Admission', 'Compression', 'Explosion', 'Échappement'];
    c.fillStyle = '#f3ead6'; c.beginPath(); c.arc(cx, cy, R0, 0, TAU); c.fill();
    for (let k = 0; k < 4; k++) {
      const a0 = -HALF + k * HALF, a1 = a0 + HALF;
      c.fillStyle = cols[k]; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R0 * .93, a0, a1); c.closePath(); c.fill();
      c.save(); c.translate(cx, cy); c.rotate(a0 + HALF / 2 + HALF);
      c.fillStyle = '#fbf5e6'; c.font = `italic bold ${Math.round(w * .058)}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(`${k + 1}`, 0, -R0 * .78); c.font = `italic ${Math.round(w * .048)}px Georgia, serif`; c.fillText(names[k], 0, -R0 * .56);
      c.restore();
    }
    c.strokeStyle = INK; c.lineWidth = w * .008; c.beginPath(); c.arc(cx, cy, R0 * .93, 0, TAU); c.stroke();
    for (let k = 0; k < 4; k++) { const a = -HALF + k * HALF; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R0 * .93, cy + Math.sin(a) * R0 * .93); c.stroke(); }
    for (let k = 0; k < 72; k++) { const a = k / 72 * TAU; c.beginPath(); c.moveTo(cx + Math.cos(a) * R0 * .95, cy + Math.sin(a) * R0 * .95); c.lineTo(cx + Math.cos(a) * R0 * (k % 9 ? .975 : 1), cy + Math.sin(a) * R0 * (k % 9 ? .975 : 1)); c.stroke(); }
  }, { px: 1024 });
  const face = group(DIAL); face.position.y = .78; face.rotation.x = -.32;
  disc.position.z = .012; face.add(disc); rod(face, [0, 0, .008], [0, 0, .0525], .012, C.brass, { metal: true });     // l'axe de l'aiguille
  const back = cardPiece(circle(r + .03), '#7a2f2a', .02); face.add(back);
  needle = group(face); needle.position.z = .03;
  needle.add(cardPiece(shapeOf([[-.025, -.06], [.025, -.06], [.012, .4], [0, .46], [-.012, .4]]), C.brass, .006, foilMat(C.brass, { metal: .75 })));
  const brad = new THREE.Mesh(new THREE.SphereGeometry(.035, 14, 8, 0, TAU, 0, Math.PI / 2.4), bradMat); brad.rotation.x = HALF; brad.scale.y = .5; brad.position.z = .036; face.add(brad);
  // chevalet : trois pieds et une tablette
  for (const [x, z] of [[-.3, .12], [.3, .12], [0, -.32]]) rod(DIAL, [x, 0, z], [x * .4, .7, -.03 + z * .2], .025, C.woodL);
  const title = printedPlane(.8, .12, (c, w, h) => { c.fillStyle = '#f3ead6'; c.fillRect(0, 0, w, h); c.strokeStyle = INK; c.lineWidth = h * .06; c.strokeRect(h * .1, h * .1, w - h * .2, h - h * .2); c.fillStyle = INK; c.font = `italic ${Math.round(h * .55)}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Les quatre temps', w / 2, h * .54); }, { px: 768 });
  title.position.set(0, r + .08, .0165); face.add(title); { const pl = cardPiece(rect(-.4, r + .02, .4, r + .14), '#e2d6ba', .008); pl.position.z = .0115; face.add(pl); }     // l'écriteau est fixé au bord du cadran
  bake(face, { skip: [disc, needle, title] });
}
standUp(ENG, DIAL, 12.4, .7, 1).position.set(-2.05, 0, .45);
onUpdate(t => { needle.rotation.z = -mod(phiAt(t), 720) / 2 * DEG; });

// --- étiquettes (une par partie) : cartes sur tige de laiton plantées à côté du moteur, un fil court vers la partie
const LABELS = [
  ['Piston', -1.3, 2.55, .2, [-.41, 2.55, .0], 12.6], ['Bielle', -1.42, 1.8, .45, [-.08, 1.8, -.1], 12.8], ['Vilebrequin', -1.25, .95, .7, [-.05, .9, .06], 13.0],
  ['Soupapes', 2.55, 2.05, .25, [VX + .08, 2.05, ZE], 13.2], ['Arbre à cames', 2.7, 1.18, .5, [VX + .1, CAMY + .05, .04], 13.4],
];
LABELS.forEach(([txt, x, y, z, target, t0]) => {
  const L = label(txt, { size: 2.1 });
  const st = group(ENG); st.position.set(x, 0, z);
  const y0 = y - L.H / 2;
  rod(st, [0, 0, -.01], [0, y0 + .12, -.012], .012, C.brass, { metal: true });
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .03, 12), paperMat(C.wood)); foot.position.y = .015; st.add(foot);
  L.g.position.y = y0; st.add(L.g);
  const side = target[0] < x ? -1 : 1;
  const wire = group(ENG); rod(wire, [x + side * L.W / 2, y, z], target, .007, C.brass, { metal: true });
  onUpdate(t => { const p = life(t, t0, t0 + .6); st.visible = p > 0; st.scale.y = Math.max(.01, spring(p, 4.5, 10)); wire.visible = life(t, t0 + .6, t0 + .7) > 0; });
});
{ // « Bougie » : posée sur la culasse, à côté de la bougie coupée
  const L = label('Bougie', { size: 2.0 }); standUp(ENG, L.g, 13.6, .6, 1).position.set(.15, HEAD, -.12);
}

// ================================================================ LE PAYSAGE (échelle des pantins : 1 unité ≈ 12 m)
// le garage du village, à gauche, au départ de la route
const garage = foldHouse({ x: -4.55, z: .55, w: .56, d: .42, h: .26, rh: .12, wall: '#d9cbb0', roof: '#5a4a42', rot: .85, t0: 8.8, door: '#3f5a3a', planks: false, chimney: true, shingles: false });
paperSmoke(t => garage.chimneyTop(), { t0: 12.0, count: 6, rise: .45, size: .026, color: '#e6e1d8', cycles: 9, drift: [-.25, .05] });
{
  const sign = printedPlane(.36, .08, (c, w, h) => { c.fillStyle = '#2f4a2c'; c.fillRect(0, 0, w, h); c.fillStyle = '#f0e2b0'; c.font = `bold ${Math.round(h * .62)}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GARAGE', w / 2, h * .56); c.strokeStyle = '#f0e2b0'; c.lineWidth = h * .05; c.strokeRect(h * .1, h * .1, w - h * .2, h - h * .2); }, { px: 512 });
  const sg = group(); sg.add(sign); sign.position.y = .04;
  for (const sx of [-1, 1]) rod(sg, [sx * .15, -.31, -.005], [sx * .15, .0, -.005], .005, '#4a3a2c');
  sg.position.set(-4.1, G + .31, 1.05); sg.rotation.y = .85;
  onUpdate(t => { const p = life(t, 9.6, 10.1); sg.visible = p > 0; sg.scale.y = Math.max(.01, spring(p)); });
}
// pompe à essence, bidons, pneu
{
  const pump = group(); pump.position.set(-3.85, G, .95);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, .2, 12), paperMat('#b3332c')); b.position.y = .1; pump.add(b);
  const glb = new THREE.Mesh(new THREE.SphereGeometry(.025, 14, 10), paperMat('#f3efe4')); glb.position.y = .22; pump.add(glb);
  rod(pump, [.02, .14, 0], [.05, .05, .02], .003, '#222');
  bake(pump); dropIn(pump, 10.2, .4, .4, .02);
  for (let k = 0; k < 3; k++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .06, 12), paperMat(['#3e5c8a', '#a8322c', '#c9a24c'][k])); d.position.set(-4.35 + k * .055, G + .03, 1.12 + (k % 2) * .03); world.add(d); dropIn(d, 10.3 + k * .07, .4, .3, .02); }
  const tire = new THREE.Mesh(new THREE.TorusGeometry(.035, .011, 8, 20), paperMat('#262628')); tire.position.set(-4.62, G + .04, .98); tire.rotation.set(.2, .5, 0); world.add(tire); dropIn(tire, 10.5, .4, .3, .02);
}
blockers.push({ x: -4.55, z: .55, r: .5 }, { x: -4.1, z: 1.0, r: .3 });

// la ferme, à droite : maison, grange rouge, moulin à vent, abreuvoir
const farm = foldHouse({ x: 4.55, z: .5, w: .46, d: .36, h: .24, rh: .14, wall: '#efe9da', roof: '#5f5f66', rot: -.4, t0: 9.2, door: '#6b3a2c', chimney: true });
paperSmoke(t => farm.chimneyTop(), { t0: 12.2, count: 6, rise: .45, size: .026, color: '#eeeae2', cycles: 8, drift: [-.2, .05] });
foldHouse({ x: 4.3, z: -.75, w: .6, d: .44, h: .3, rh: .2, wall: '#a8322c', roof: '#4a4440', rot: -.2, t0: 9.5, door: '#f0e6d2', planks: true, chimney: false, shingles: false });
blockers.push({ x: 4.55, z: .5, r: .45 }, { x: 4.3, z: -.75, r: .55 });
const MILL = group(); MILL.position.set(3.65, G, -.05);
const millWheel = group(MILL);
{
  for (const [x, z] of [[-.06, -.06], [.06, -.06], [-.06, .06], [.06, .06]]) rod(MILL, [x, 0, z], [x * .2, .62, z * .2], .005, '#8a7a66');
  for (let k = 1; k < 5; k++) { const y = k * .12, s = 1 - y / .62 * .8; for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) rod(MILL, [a[0] * .06 * s, y, a[1] * .06 * s], [b[0] * .06 * s, y, b[1] * .06 * s], .0025, '#8a7a66'); }
  millWheel.position.set(.02, .63, 0);
  uvScale(5);
  for (let k = 0; k < 16; k++) { const bl = group(millWheel); bl.rotation.x = k / 16 * TAU; const c = cardPiece(shapeOf([[-.002, 0], [.002, 0], [.003, .03], [.012, .034], [.012, .13], [-.012, .13], [-.012, .034], [-.003, .03]]), '#efe9da', .003); c.rotation.y = .5; bl.add(c); }
  for (const r of [.045, .115]) { const c = new THREE.Mesh(new THREE.TorusGeometry(r, .0018, 5, 40), paperMat('#8a7a66')); c.rotation.y = HALF; millWheel.add(c); }   // deux cercles tiennent les pales
  rod(MILL, [-.05, .63, 0], [.024, .63, 0], .006, '#8a7a66'); rod(MILL, [0, .6, 0], [0, .635, 0], .008, '#8a7a66');   // l'arbre, du gouvernail à la roue
  uvScale(1);
  const tail = cardPiece(shapeOf([[0, 0], [-.16, .04], [-.16, -.04]]), '#a8322c', .003); tail.rotation.x = HALF; tail.position.set(-.04, .63, 0); MILL.add(tail);
  bake(millWheel); bake(MILL, { skip: [millWheel] });
  MILL.rotation.y = .6;
  onUpdate(t => { const p = life(t, 10.0, 10.6); MILL.visible = p > 0; MILL.scale.y = Math.max(.01, spring(p)); millWheel.rotation.x = cyc(step12(t), 14) * TAU; });
}
blockers.push({ x: 3.65, z: -.05, r: .2 });
// clôture de piquets le long du pré de la ferme
uvScale(5);
for (let i = 0; i < 14; i++) {
  const x = 2.6 + i * .12, z = -1.37 + Math.sin(i * .6) * .04;
  const post = cardPiece(shapeOf([[-.006, 0], [.006, 0], [.006, .07], [0, .08], [-.006, .07]]), jitter('#8f7556'), .005);
  post.position.set(x, groundAt(x, z), z); post.rotation.y = R(-.2, .2); world.add(post);
  const t0 = 10.4 + i * .05; onUpdate(t => { const p = life(t, t0, t0 + .4); post.visible = p > 0; post.scale.y = Math.max(.01, spring(p)); });
}
uvScale(1);

// arbres, haies, herbes
const treeOK = (x, z) => inOval(x, z, .97) && !ENGINE_ZONE(x, z) && !nearRoad(x, z, .35);
const TREES = scatter(36, [-5, 5, -3.4, 3.4], (x, z) => popTree(x, Math.hypot(x + 2.55, z - .85) < .22 ? z - .2 : z, R() < .35 ? 'cypress' : 'round', 10.5 + (x + 4.4) / 8.8 * 2.0 + R(0, .3), { h: R(.26, .42), colors: R() < .5 ? ['#7fa04f', '#8fae58', '#6e9247'] : ['#5f8a45', '#6f9a4e', '#527d3f'] }), { minDist: .45, accept: treeOK, pad: .1 });
const TUFTS = scatter(320, [-5, 5, -3.5, 3.5], (x, z) => grassTuft(Math.hypot(x + 2.09, z + 1.357) < .1 ? x - .16 : x, z, 11.0 + (x + 4.5) / 9 * 2.2 + R(0, .3), { color: pick(['#6f8a46', '#7d9850', '#5e7a3c', '#8aa05a', '#a3b26a']), h: R(.035, .07), w: R(.04, .07) }), {
  minDist: .12, accept: (x, z) => inOval(x, z) && !ENGINE_ZONE(x, z) && !nearRoad(x, z, .2), pad: .02,
});
// après coup (même tirage) : pas de touffe dans le pied d'un arbre ; dans la bande du bord, hors de la seconde couche de
// prairie, la page n'est qu'à G − 0,008 : ce qui y pousse descend à cette hauteur, ce qui est à cheval sur le bord est retiré
{
  const SECOND = blob(.05, .05, 4.95, 3.5, 160, .6, 3.1);
  const inPoly = (x, z, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
  const ring = (x, z, r) => [[x, z], ...[...Array(12)].map((_, k) => [x + Math.cos(k / 12 * TAU) * r, z + Math.sin(k / 12 * TAU) * r])];
  const settle = (g, r) => {
    const { x, z } = g.position, inn = ring(x, z, r + .006).map(([a, b]) => inPoly(a, b, SECOND));
    const y0 = groundAt(x, z); if (ring(x, z, r + .006).some(([a, b]) => Math.abs(groundAt(a, b) - y0) > 1e-4 && groundAt(a, b) > y0)) { g.removeFromParent(); return; }   // au pied d'une colline : à cheval sur sa première couche
    if (inn.every(v => v) || y0 > G + 1e-4) return;
    if (inn.every(v => !v)) g.position.y = G - .008; else g.removeFromParent();
  };
  TUFTS.forEach(g => { if (TREES.some(tr => Math.hypot(tr.position.x - g.position.x, tr.position.z - g.position.z) < .09)) g.removeFromParent(); else settle(g, .04); });
  TREES.forEach(g => settle(g, .02));
}

// ---------------------------------------------------------------- la petite Ford T de tourisme (avant = +x), noire
const CARG = group(), CAR = group(CARG), carWheels = [];
let carCrank;
{
  const black = '#1e1f22', blackL = '#2c2e32', brass = foilMat(C.brass, { metal: .7, rough: .35 });
  const body = group(CAR);
  uvScale(4);
  // châssis et marchepieds
  for (const z of [-.04, .04]) rod(body, [-.16, .05, z], [.17, .05, z], .006, black);
  for (const s of [-1, 1]) { const rb = flatPiece(rect(-.1, -.012, .07, .012), '#3a3a3e', .004); rb.position.set(0, .05, s * .078); body.add(rb); }
  // capot, tablier, radiateur en laiton
  const hood = new THREE.Mesh(new THREE.BoxGeometry(.1, .055, .075), paperMat(black)); hood.position.set(.12, .09, 0); body.add(hood);
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const l = cardPiece(rect(-.012, -.0015, .012, .0015), '#0e0e10', .001, null, { cut: false }); l.position.set(.12 + (k - 2) * .016, .09, s * .0385); l.rotation.z = HALF; body.add(l); }
  const rad = new THREE.Mesh(new THREE.BoxGeometry(.012, .075, .08), brass); rad.position.set(.176, .098, 0); body.add(rad);
  const core = cardPiece(rect(-.032, .07, .032, .128), '#1a1a1a', .002, null, { cut: false }); core.rotation.y = HALF; core.position.set(.183, 0, 0); body.add(core);
  const fw = cardPiece(rect(-.04, .05, .04, .13), blackL, .01); fw.rotation.y = HALF; fw.position.x = .068; body.add(fw);
  // caisse de tourisme : flancs, portières, deux banquettes capitonnées
  const side = shapeOf([[-.17, .055], [.065, .055], [.065, .118], [.01, .118], [-.01, .108], [-.05, .108], [-.07, .125], [-.17, .125]]);
  for (const s of [-1, 1]) { const sp = cardPiece(side, black, .006); sp.position.z = s * .062; body.add(sp); const dl = cardPiece(rect(-.06, .065, -.058, .105), '#0e0e10', .002, null, { cut: false }); dl.position.z = s * .066; body.add(dl); }
  const back = cardPiece(rect(-.062, .055, .062, .125), black, .006); back.rotation.y = HALF; back.position.x = -.17; body.add(back);
  const floor = flatPiece(rect(-.17, -.06, .065, .06), '#3a2e28', .004); floor.position.y = .055; body.add(floor);
  for (const [x, w] of [[.0, .05], [-.12, .06]]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(w, .018, .11), paperMat('#3a2622')); seat.position.set(x, .085, 0); body.add(seat);
    const sb = new THREE.Mesh(new THREE.BoxGeometry(.012, .05, .11), paperMat('#3a2622')); sb.position.set(x - w / 2, .115, 0); body.add(sb);
    for (let k = 0; k < 4; k++) { const tuft = new THREE.Mesh(new THREE.SphereGeometry(.004, 6, 4), paperMat('#241714')); tuft.position.set(x - w / 2 + .007, .12, -.04 + k * .027); body.add(tuft); }
  }
  // capote repliée à l'arrière, pare-brise en cellophane sur cadre de laiton, volant, phares, lanternes
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .12, 10), paperMat('#2a2723')); top.rotation.x = HALF; top.position.set(-.175, .135, 0); body.add(top);
  for (const s of [-1, 1]) rod(body, [-.17, .125, s * .055], [-.19, .15, s * .055], .003, '#2a2723');
  for (const s of [-1, 1]) rod(body, [.067, .118, s * .04], [.067, .19, s * .04], .0025, C.brass, { metal: true });
  rod(body, [.067, .19, -.04], [.067, .19, .04], .0025, C.brass, { metal: true });
  const sw = new THREE.Mesh(new THREE.TorusGeometry(.017, .0025, 6, 20), paperMat('#2a1a12')); sw.rotation.set(0, HALF, -.5); sw.position.set(.035, .135, .022); body.add(sw);
  rod(body, [.06, .09, .022], [.037, .132, .022], .002, '#222');
  for (const s of [-1, 1]) {
    const hl = new THREE.Mesh(new THREE.CylinderGeometry(.013, .011, .02, 12), brass); hl.rotation.z = HALF; hl.position.set(.185, .118, s * .045); body.add(hl);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(.012, .018, .012), brass); lamp.position.set(.07, .128, s * .072); body.add(lamp);
    // ailes : bandes cintrées au-dessus des roues
    for (const [cx, w] of [[.12, .06], [-.12, .06]]) {
      const f = curvedCard(.12, .03, u => .03 * Math.sin(Math.PI * u), black, { thick: .002, nx: 12, nz: 1 }); f.position.set(cx, .078, s * .07); body.add(f);
    }
  }
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .05, 8), paperMat('#3a3a3a')); pipe.rotation.z = HALF; pipe.position.set(-.19, .04, -.03); body.add(pipe);
  uvScale(1);
  const cello = new THREE.MeshPhysicalMaterial({ color: 0xcfe6f0, transparent: true, opacity: .22, roughness: .15, side: THREE.DoubleSide, depthWrite: false });
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(.08, .07), cello); ws.rotation.y = HALF; ws.position.set(.067, .155, 0); ws.userData.noShadow = true; ws.userData.noZCheck = true; body.add(ws);
  bake(body, { skip: [ws] });
  // roues en bois : pneu, jante, 12 rayons, moyeu de laiton
  for (const [x, z] of [[.12, .068], [.12, -.068], [-.12, .068], [-.12, -.068]]) {
    const wg = group(CAR); wg.position.set(x, .042, z); const spin = group(wg);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(.037, .007, 8, 28), paperMat('#e8e2d2')); spin.add(tire);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.03, .003, 6, 28), paperMat('#3a2a20')); spin.add(rim);
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; rod(spin, [0, 0, 0], [Math.cos(a) * .03, Math.sin(a) * .03, 0], .0022, '#c9a46a'); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .014, 10), brass); hub.rotation.x = HALF; spin.add(hub);
    bake(spin); carWheels.push(spin);
  }
  // la manivelle à l'avant
  carCrank = group(CAR); carCrank.position.set(.19, .055, 0);
  rod(carCrank, [0, 0, 0], [.012, 0, 0], .003, '#555', { metal: true }); rod(carCrank, [.012, 0, 0], [.012, -.025, 0], .003, '#555', { metal: true }); rod(carCrank, [.012, -.025, 0], [.026, -.025, 0], .004, '#2a1a12');
  bake(carCrank);
}
// le chauffeur, en cache-poussière, assis
const driver = puppet({ body: '#c8b48a', body2: '#b9a47a', legs: '#4a4038', hat: 'cap', hatColor: '#5a4e40', hair: '#3a2a20', mustache: '#3a2a20' });
driver.g.position.set(-.002, .0945, .024); CAR.add(driver.g); driver.g.scale.setScalar(.85);
onUpdate(t => posePuppet(driver, t, 'sit'));
// trajet : la voiture avance au rythme du moteur (prise directe) ; garée devant le garage, elle finit devant la ferme
const S0 = .06 * ROAD_LEN, S1 = .885 * ROAD_LEN;
const carS = t => lerp(S0, S1, clamp((crankDeg(t) - 720) / 2160, 0, 1));
const carAt = t => { const u = carS(t) / ROAD_LEN, q = road.curve.getPointAt(u), d = road.curve.getTangentAt(u); return { x: q.x, z: q.z, h: Math.atan2(-d.z, d.x) }; };
onUpdate(t => {
  const p = life(t, 12.8, 13.4), c = carAt(t), ts = step12(t);
  CARG.visible = p > 0;
  CARG.position.set(c.x, road.top + .001 + .4 * (1 - easeOut(p)), c.z); CARG.rotation.y = c.h;
  const running = t > T_SPARK && t < T_STOP;
  CAR.position.y = running ? .0025 * Math.max(0, osc(ts, 30)) : 0;                      // le moteur fait trembler la caisse
  carWheels.forEach(w => { w.rotation.z = -(carS(t) - S0) / .037; });
  carCrank.rotation.x = t < T_SPARK ? -crankDeg(t) * DEG : -360 * DEG;
});
paperSmoke(t => { const c = carAt(t); return V3(c.x - Math.cos(c.h) * .2, road.top + .04, c.z + Math.sin(c.h) * .2); }, { t0: 13.4, count: 6, rise: .18, size: .02, color: '#bdb8b0', cycles: 30, drift: [-.1, .02], on: t => (t > T_SPARK && t < T_STOP ? 1 : 0) });

// ---------------------------------------------------------------- les pantins
const CAR0 = carAt(0);
// le mécanicien : tourne la manivelle penché sur l'avant de la voiture, saute en arrière à l'explosion, salue au départ
// positions dans le repère de la voiture garée (lx vers l'avant, lz vers sa gauche) : il attend à côté de l'aile arrière,
// longe la caisse, contourne le capot sans le traverser, et saute de côté, hors du chemin de la voiture
const carLocal = (lx, lz) => [CAR0.x + lx * Math.cos(CAR0.h) + lz * Math.sin(CAR0.h), CAR0.z - lx * Math.sin(CAR0.h) + lz * Math.cos(CAR0.h)];
const MECH_WAIT = carLocal(-.45, -.3), MECH_SIDE = carLocal(.05, -.22), MECH_CORNER = carLocal(.33, -.16), MECH_CRANK = carLocal(.27, 0), MECH_JUMP = carLocal(.32, -.32);
const mech = puppet({ body: '#3b5d8a', body2: '#335179', legs: '#3b5d8a', hat: 'cap', hatColor: '#2f3f58', hair: '#5a3a24', shirt: '#e9e3d4' });
actor(mech, [
  [0, MECH_WAIT], [13.9, MECH_WAIT], [14.25, MECH_SIDE], [14.45, MECH_CORNER], [14.6, MECH_CRANK], [T_SPARK, MECH_CRANK], [T_SPARK + .5, MECH_JUMP], [T_FAST + 1.0, MECH_JUMP],
], 13.5, { face: t => (t < T_SPARK + .2 ? [CAR0.x, CAR0.z] : [carAt(t).x, carAt(t).z]), pose: (t, m) => (t > 14.6 && t < T_SPARK ? 'reach' : t >= T_SPARK && t < T_SPARK + .5 ? 'run' : t > T_FAST && t < T_FAST + 2.5 ? 'wave' : m) });
onUpdate(t => { if (t > 14.6 && t < T_SPARK) mech.g.position.y += .0075; });   // penché sur la manivelle (pose reach), ses jambes descendent de 7 mm sous l'origine
// le chien du garage court après la voiture (il passe derrière le mécanicien, pas à travers)
actor(puppet({ body: '#c98f45', legs: '#7a5530' }, 'dog'), [
  [0, [-4.25, 1.35]], [T_FAST + .2, [-4.25, 1.35]], [T_FAST + .9, [-3.45, 1.5]], [T_FAST + 2.2, [-1.6, 3.3]], [T_FAST + 2.8, [-1.45, 3.35]],
], 13.7, { face: t => [carAt(t).x, carAt(t).z] });
// le fermier et sa femme, devant la ferme : ils agitent la main quand la voiture arrive
actor(puppet({ body: '#7a4a2e', legs: '#3d4a5c', hat: 'top', hatColor: '#3a3028', hair: '#6a5a4a', beard: '#8a7a6a' }), [[0, [3.85, 1.1]]], 13.6, { face: t => [carAt(t).x, carAt(t).z], pose: (t, m) => (t > T_CUT - .4 && t < T_STOP + 1.4 ? 'wave' : m) });
actor(puppet({ body: '#8a3a4a', dress: true, legs: '#3a2a2a', hair: '#7a4a2a', hat: 'bonnet', hatColor: '#efe6d2' }), [[0, [4.1, .98]]], 13.8, { face: t => [carAt(t).x, carAt(t).z], pose: (t, m) => (t > T_CUT && t < T_STOP + 1.0 ? 'cheer' : m) });
// la charrette à cheval qui se range sur le bas-côté
const cartRoad = u => { const q = road.curve.getPointAt(u), d = road.curve.getTangentAt(u); return { x: q.x - d.z * .3, z: q.z + d.x * .3, h: Math.atan2(-d.z, d.x) }; };
{
  const horse = puppet({ body: '#7a4e2e', legs: '#4a2e1c' }, 'horse');
  const cart = group(); const cg = group(cart);
  uvScale(4);
  const box = new THREE.Mesh(new THREE.BoxGeometry(.16, .045, .09), paperMat('#9c7444')); box.position.set(-.17, .07, 0); cg.add(box);
  for (let k = 0; k < 3; k++) { const hay = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), paperMat(pick(['#d9b85a', '#e6c972']))); hay.position.set(-.21 + k * .04, .1, R(-.02, .02)); hay.scale.y = .7; cg.add(hay); }
  for (const s of [-1, 1]) { const wh = new THREE.Mesh(new THREE.TorusGeometry(.04, .005, 6, 18), paperMat('#5a3a22')); wh.position.set(-.17, .045, s * .052); cg.add(wh); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI; rod(cg, [-.17 - Math.cos(a) * .04, .045 - Math.sin(a) * .04, s * .052], [-.17 + Math.cos(a) * .04, .045 + Math.sin(a) * .04, s * .052], .002, '#5a3a22'); } }
  for (const s of [-1, 1]) rod(cg, [-.09, .07, s * .03], [.02, .08, s * .03], .003, '#7a5a3a');
  uvScale(1);
  bake(cg); cart.add(horse.g); horse.g.position.x = .06;
  const carter = puppet({ body: '#5c6a3a', legs: '#3a3228', hat: 'cap', hatColor: '#4a4030', hair: '#3a2a20' }); carter.g.position.set(-.112, .112, 0); carter.g.scale.setScalar(.85); cart.add(carter.g);
  world.add(cart); cart.traverse(o => { o.userData.noZCheck = true; });
  const U0 = .86, U1 = .52, TA = 17.0, TB = 26.4, trot = distance(t => { const c = cartRoad(lerp(U0, U1, prog(t, TA, TB))); return [c.x, c.z]; });
  onUpdate(t => {
    const p = life(t, 13.2, 13.8), u = lerp(U0, U1, prog(t, TA, TB)), c = cartRoad(u), moving = t > TA && t < TB;
    cart.visible = p > 0; cart.position.set(c.x, groundAt(c.x, c.z) + .4 * (1 - easeOut(p)), c.z); cart.rotation.y = c.h + Math.PI;
    horse.parcours = trot(t); posePuppet(horse, t, moving ? 'walk' : 'idle'); posePuppet(carter, t, 'sit');
  });
}
// les poules, sur la route : elles s'écartent en battant des ailes quand la voiture approche
[[-.6, .05], [-.35, -.06], [.95, .04]].forEach(([x0, dz], i) => {
  const hen = barnAnimal('rooster', { scale: .9 }); world.add(hen.g); hen.g.traverse(o => { o.userData.noZCheck = true; });
  const q0 = road.curve.getPointAt(clamp((x0 + 4.35) / 8.6, 0, 1));
  onUpdate(t => {
    const p = life(t, 13.4 + i * .1, 13.8 + i * .1), cx = carAt(t).x, run = smooth(prog(cx, x0 - 1.0, x0 - .35)), ts = step12(t);
    const x = x0 + .08 * run, z = q0.z + dz - .55 * run;                               // vers les champs, loin de la charrette
    hen.g.visible = p > 0; hen.g.position.set(x, groundAt(x, z) + .0005 + .02 * run * (1 - run) * 4, z);
    hen.g.rotation.y = run > 0 && run < 1 ? HALF : i * 1.3;
    if (hen.head) hen.head.rotation.z = run > 0 ? 0 : -.5 * Math.max(0, osc(ts, 6, i));
    if (hen.wing) hen.wing.rotation.z = run > 0 && run < 1 ? .8 * osc(ts, 30) : 0;
  });
});
// corbeaux en origami au-dessus des champs
for (let i = 0; i < 2; i++) {
  const b = origamiBird('#2a2a2e', .8); world.add(b.g);
  const n = i ? -2 : 3, r = .7 + i * .1, cx = i ? 3.45 : -2.8, cz = -1.8, y0 = 1.0 + i * .2;
  onUpdate(t => {
    const p = life(t, 12.6 + i * .3, 13.6 + i * .3), a = cyc(t, n) * TAU + i * 2.1;
    b.g.visible = p > 0;
    b.g.position.set(cx + Math.cos(a) * r, y0 + 2.5 * (1 - easeOut(p)) + .04 * osc(t, 1.5, i), cz + Math.sin(a) * r * .5);
    b.g.rotation.set(0, -a - Math.sign(n) * HALF, -Math.sign(n) * .25);
    b.flap(t, i * 1.3, 8 + i);
  });
}

// ================================================================ coulisses (pièces emblématiques)
PISTON.userData.coulisses = { nom: 'Le piston', note: 'Une demi-coquille de papier gris, trois segments sombres et l’axe qui tient le pied de bielle.' };
CONROD.userData.coulisses = { nom: 'La bielle', note: 'Une carte en os de chien renforcée d’une nervure, deux attaches parisiennes en laiton aux articulations.' };
CARG.userData.coulisses = { nom: 'La petite Ford T', note: 'Noire, radiateur en laiton, roues en bois à douze rayons et sa manivelle à l’avant.' };
DIAL.userData.coulisses = { nom: 'Le cadran des quatre temps', note: 'Une volvelle de livre animé : l’aiguille fait un tour pendant que le vilebrequin en fait deux.' };
COILBOX.userData.coulisses = { nom: 'Le boîtier des bobines', note: 'Quatre bobines à trembleur dans leur caisse de bois, une par cylindre.' };
MILL.userData.coulisses = { nom: 'Le moulin à vent de la ferme', note: 'Seize pales de carton crème sur une tour de baguettes.' };
PLUGS[0].userData.coulisses = { nom: 'La bougie, coupée en deux', note: 'Porcelaine blanche, âme de laiton et ses deux électrodes.' };

// ================================================================ lumière : après-midi d'été
Object.assign(LOOK, { key: '#fff1dc', keyDir: [-5.5, 8.5, 6.5], hemi: '#dfe6ee', rim: '#c2d4ff', bg: '#14110f', keyI: 4.7, hemiI: .55, rimI: 1.0, glow: .25 });

// ================================================================ caméra
const livre = bookShots();
const t6 = livre.opening.at(-1).t[1];
const cf = (...a) => [W(...a.slice(0, 3)), W(...a.slice(3))];
// au ras de la route, de côté : le mécanicien penché sur la manivelle
const crankCam = k => { const d = [Math.cos(CAR0.h), -Math.sin(CAR0.h)], n = [-d[1], d[0]].map(v => v * (d[0] > 0 ? 1 : -1)), nz = n[1] > 0 ? n : n.map(v => -v);
  const f = [CAR0.x + d[0] * .2, CAR0.z + d[1] * .2];
  return [[f[0] + nz[0] * (.85 - .08 * k) + d[0] * .25, .26 - .02 * k, f[1] + nz[1] * (.85 - .08 * k) + d[1] * .25], [f[0], .09, f[1]]]; };
// (x, z, dx, dz), sans toucher au tirage. Vérifié par ./diorama contacts <nom> --ancrages
run({
  title: meta.titre, subtitle: meta.sousTitre,
  shots: [
    ...livre.opening,
    // la prairie, les collines, la route ; le carter et le vilebrequin tombent
    { t: [t6, 9.2], from: livre.opening.at(-1).to, to: [[0.6, 5.2, 9.6], [.2, 1.1, -.6]] },
    // coupe : le bloc tombe tranche par tranche, la bielle et le piston, la culasse (3/4 avant droit)
    { t: [9.2, 12.0], from: cf(4.4, 3.6, 4.8, .5, 2.0, -.6), to: cf(4.0, 3.4, 4.3, .5, 2.0, -.6) },
    // coupe : le garage, la petite Ford T qui tombe, les pantins (plan moyen bas)
    { t: [12.0, 14.6], from: [[-2.75, .8, 3.55], [-4.15, .15, 1.15]], to: [[-2.9, .7, 3.35], [-4.15, .15, 1.2]] },
    // coupe : au ras de la route, le mécanicien tourne la manivelle
    { t: [14.6, 16.4], from: crankCam(0), to: crankCam(1) },
    // coupe : face au cylindre, la compression (lente avancée)
    { t: [16.4, 18.0], from: cf(.55, 2.9, 4.6, .4, 2.6, -.2), to: cf(.55, 2.85, 4.1, .4, 2.65, -.2) },
    // coupe : gros plan sur la chambre, l'étincelle et l'explosion
    { t: [18.0, 19.8], from: cf(1.55, 3.75, 1.9, .55, 3.0, -.25), to: cf(1.45, 3.7, 1.75, .55, 3.0, -.25) },
    // coupe : trois quarts droit, l'échappement sort par la tubulure et le pot
    { t: [19.8, 21.6], from: cf(4.6, 2.5, 3.2, 1.6, 1.9, -.4), to: cf(4.4, 2.45, 2.95, 1.6, 1.9, -.4) },
    // coupe : la voiture part, le chien la poursuit (plan fixe au ras de la route, léger panoramique)
    { t: [21.6, 23.4], from: [[-2.7, .55, 4.25], [-2.75, .1, 2.5]], to: [[-2.3, .55, 4.25], [-2.05, .1, 2.75]] },
    // coupe : contrechamp arrière gauche, le moteur à plein régime, le volant-magnéto et les bobines
    { t: [23.4, 25.0], from: [[-2.1, 2.5, -4.15], [-.45, .95, -2.75]], to: [[-1.85, 2.42, -4.15], [-.45, .95, -2.75]] },
    // coupe : la voiture arrive à la ferme, le moteur ralentit et s'arrête
    { t: [25.0, 27.4], from: [[5.15, .85, 4.0], [3.7, .22, 1.3]], to: [[5.0, .8, 3.85], [3.7, .22, 1.3]] },
    // coupe : de profil, la page se relève et presse le décor
    { t: [27.4, TL.read[0]], from: [[10.2, 3.4, .6], [-.4, 1.5, -2.6]], to: [[10.6, 3.6, .1], [-.4, 1.7, -2.8]] },
    ...livre.ending,
  ],
});
