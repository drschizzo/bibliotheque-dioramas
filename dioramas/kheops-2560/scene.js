// LA GRANDE PYRAMIDE — le chantier de Khéops, plateau de Gizeh, vers 2560 av. J.-C., une matinée de la saison de l'inondation.
//
// SYNOPSIS DE BOUCLE (44 s de scène, 70,4 s à l'écran avec TL.slow = 1,6)
//  0.0 –  0.8  un livre toilé bleu nuit, fermé, sous un projecteur : « La Grande Pyramide », l'hiéroglyphe akhet (l'horizon) à l'or
//  0.8 –  3.1  la couverture bascule ; la page de titre tourne : carte gravée du plateau, du Nil, du port et de Toura
//  3.1 –  4.4  on lit l'introduction : la scène qu'on va voir, en une phrase
//  3.9 –  5.9  la double page se dresse : ciel d'Égypte imprimé, le désert collé sur la page du sol
//  5.6 – 14.5  construction : les bancs de calcaire du plateau tombent en couches, le canal se déroule depuis le Nil,
//              les lointains se dressent avec les pyramides de Snéfrou à Dahchour, le soleil monte dans sa fente.
//              La pyramide s'élève ASSISE PAR ASSISE : chaque assise tombe à plat en croix, ses quatre faces de parement
//              blanc se relèvent à 51,8°, puis une dalle de calcaire local la referme ; la rampe de brique crue monte
//              en même temps qu'elle, tronçon par tronçon, avec ses escaliers et ses poteaux (rampe de Hatnoub).
//              Puis le quai, les maisons de brique crue, la boulangerie, les palmiers et les papyrus, l'assise en cours
//              sur la plate-forme, les traîneaux, la barque, les pantins.
// 14.5 – 27.0  l'action : une équipe de dix hommes hisse un bloc de parement sur la rampe. À l'avant du traîneau, un homme
//              verse de l'eau sur le sable (le sable mouillé glisse deux fois mieux) ; debout sur le bloc, un autre frappe
//              dans ses mains pour donner la cadence ; derrière, deux hommes portent un levier. Arrivé en haut (≈ 23),
//              le traîneau s'arrête, le bloc est poussé au levier dans sa place (24,4 – 25,4), tout le monde acclame.
//              Pendant ce temps, une barque à mât bipode apporte par le canal un bloc de Toura et amène sa voile au quai.
// 27.0 – 30.0  la page du sol se relève contre le ciel : chaque pièce se couche et s'aplatit au contact
// 29.6 – 37.0  épilogue : on lit le texte (la pyramide achevée, les bâtisseurs, le journal de Merer), page debout, de face
// 37.0 – 40.0  coupe sur sa gravure, à plat en dessous : le halage d'après la tombe de Djehoutihotep
// 40.4 – 43.0  la couverture revient d'un seul geste → livre fermé, raccord avec t = 0
//
// MICRO-ÉVÉNEMENTS : fumée du four et moules à pain en cloche dans les braises ; tailleurs de pierre qui frappent
// au maillet (éclats de calcaire) ; un scribe assis compte les blocs ; l'équipe suivante attend au pied de la rampe,
// l'un d'eux boit à la jarre ; le chef des travaux, pagne long et collier, monte l'escalier de la rampe ; un chien tesem
// poursuit des ibis le long du canal ; le marin amène la voile, les dockers saluent la barque.
//
// DOCUMENTATION ET ICONOGRAPHIE
//  · Peinture du colosse de Djehoutihotep (Deir el-Bersha, vers 1880 av. J.-C., relevé publié en 1864) : un homme
//    debout à l'avant du traîneau verse de l'eau devant les patins, un autre, debout sur le genou de la statue, frappe
//    dans ses mains pour la cadence ; les haleurs sur quatre rangs tirent des cordes attachées au traîneau, les cordes
//    d'arrimage passent sur des coussinets ; derrière, des hommes portent des pièces de bois et des jarres.
//    → reproduits : le verseur à l'avant, le batteur de cadence sur le bloc, les porteurs de levier, les coussinets.
//  · Étude de l'université d'Amsterdam (Fall et al., Phys. Rev. Lett. 2014) : le sable mouillé à bonne teneur réduit
//    de moitié la force de halage. → traînée de sable mouillé plus sombre qui suit le traîneau.
//  · Journal de Merer (papyrus de Ouadi el-Jarf, P. Tallet) : une équipe de 40 hommes achemine par bateau le calcaire
//    blanc de Toura jusqu'au port d'« Akhet-Khoufou ». → la barque et son bloc de Toura, le quai.
//  · Barque de Khéops (Grand Musée égyptien) et reliefs de l'Ancien Empire : coque longue aux extrémités relevées,
//    ombelles de papyrus, cabine, rames-gouvernails ; mât bipode des reliefs des mastabas (liberté d'artiste sur la voile).
//  · Rampe de Hatnoub (IFAO / Liverpool, 2018) : rampe centrale flanquée de deux escaliers et de trous de poteaux.
//    → les escaliers et les poteaux de la rampe. La forme exacte des rampes de Khéops reste débattue : la rampe droite
//    accolée à une face est une hypothèse de mise en scène.
//  · Mark Lehner (AERA), ville des bâtisseurs de Heit el-Ghurab : boulangeries aux moules en cloche, équipes nommées.
//  · Parement posé assise par assise avec le noyau ; noyau en calcaire local jaune, parement en calcaire fin de Toura.
import {
  THREE, V3, TL, timeline, LOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track, mod,
  world, G, paperMat, shade, jitter, flatPiece, cardPiece, shapeOf, shapeXZ, rect, circle, symBlob, blob, uvScale,
  group, onUpdate, dropIn, popUp, blockers, popupBook, groundPiece, contourHill, groundAt, grassTuft, scatter, makeHinge, rule,
  ribbon, skyTheatre, paperSmoke, bake, patches, footprints, rod, tornPiece, litter, ripples, origamiBird, puppet, actor, posePuppet,
  liveRope, crumpleGeo, popTree, run, bookShots, piedsPoses,
} from 'diorama';
import { dressEgyptian, jar, breadMould, sledge, oldBoat, mudHut } from './briques.js';
import meta from './diorama.json' with { type: 'json' };

timeline({});              // chronologie par défaut du livre : 44 s, jouée TL.slow = 1,6 fois plus lentement → 70,4 s
seed(25600);

// ---------------------------------------------------------------- le livre : gravures et emblème
function engraveMap(c, x, y, w, h, ink) {            // le plateau de Gizeh, le Nil, le port et les carrières de Toura
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.4;
  const nile = v => x + w * (.72 + .05 * Math.sin(v * 5.2) + .03 * Math.sin(v * 11));
  for (let yy = y + 4; yy < y + h; yy += 7) { const xa = nile((yy - y) / h); c.beginPath(); c.moveTo(xa - 26, yy); c.lineTo(xa + 26, yy); c.stroke(); }   // le fleuve hachuré
  c.lineWidth = 2.6; for (const o of [-28, 28]) { c.beginPath(); for (let v = 0; v <= 1.001; v += .02) { const px = nile(v) + o, py = y + v * h; v ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  // canal du Nil jusqu'au port, au pied du plateau
  const cy = y + h * .58; c.lineWidth = 2; c.beginPath(); c.moveTo(nile(.58) - 28, cy - 8); c.lineTo(x + w * .36, cy - 8); c.moveTo(nile(.58) - 28, cy + 8); c.lineTo(x + w * .36, cy + 8); c.stroke();
  c.lineWidth = 1; for (let xx = x + w * .36; xx < nile(.58) - 30; xx += 6) { c.beginPath(); c.moveTo(xx, cy - 6); c.lineTo(xx + 3, cy + 6); c.stroke(); }
  c.lineWidth = 2; c.strokeRect(x + w * .3, cy - 22, w * .07, 44);                                                    // bassin du port
  // le plateau : falaise dentelée
  c.lineWidth = 2.4; c.beginPath(); for (let k = 0; k <= 40; k++) { const px = x + w * (.04 + k / 40 * .5), py = y + h * (.66 + .02 * Math.sin(k * 1.7)); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  for (let k = 0; k < 40; k++) { const px = x + w * (.05 + k / 40 * .48); c.beginPath(); c.moveTo(px, y + h * .67); c.lineTo(px + 4, y + h * .7); c.stroke(); }
  // la pyramide en plan : carré et diagonales, et ses carrières
  const px = x + w * .26, py = y + h * .36, r = w * .1;
  c.lineWidth = 2.4; c.strokeRect(px - r, py - r, 2 * r, 2 * r); c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(px - r, py - r); c.lineTo(px + r, py + r); c.moveTo(px + r, py - r); c.lineTo(px - r, py + r); c.stroke();
  for (let k = 1; k < 5; k++) c.strokeRect(px - r * k / 5, py - r * k / 5, 2 * r * k / 5, 2 * r * k / 5);
  c.fillRect(x + w * .12, y + h * .52, w * .08, h * .05);                                                               // la ville des bâtisseurs
  // Toura, sur l'autre rive
  for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(x + w * .9, y + h * (.72 + k * .035), 6, Math.PI, 0); c.stroke(); }
  c.font = 'italic 30px Georgia, serif'; c.textAlign = 'center';
  c.fillText('Akhet-Khoufou', px, py - r - 18); c.fillText('Toura', x + w * .9, y + h * .69);
  c.font = 'italic 24px Georgia, serif'; c.fillText('port', x + w * .335, cy + 50); c.fillText('ville des bâtisseurs', x + w * .16, y + h * .62);
  c.save(); c.translate(nile(.25) + 2, y + h * .25); c.rotate(Math.PI / 2); c.fillStyle = '#efe6d3'; c.fillRect(-36, -22, 72, 30); c.fillStyle = ink; c.font = 'italic 30px Georgia, serif'; c.fillText('Nil', 0, 0); c.restore();
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engraveHauling(c, x, y, w, h, ink) {        // le halage, à la manière de la peinture de Djehoutihotep
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const gy = y + h * .82;
  // la pyramide au fond, en assises
  c.lineWidth = 1.6; const pcx = x + w * .78, pw = w * .36, ph = h * .58;
  c.beginPath(); c.moveTo(pcx - pw / 2, gy); c.lineTo(pcx, gy - ph); c.lineTo(pcx + pw / 2, gy); c.stroke();
  for (let k = 1; k < 16; k++) { const yy = gy - ph * k / 16, hw = pw / 2 * (1 - k / 16); c.beginPath(); c.moveTo(pcx - hw, yy); c.lineTo(pcx + hw, yy); c.stroke(); }
  // le sol et le sable mouillé
  c.lineWidth = 3; c.beginPath(); c.moveTo(x, gy); c.lineTo(x + w, gy); c.stroke();
  c.lineWidth = 1; for (let k = 0; k < 90; k++) { const px = x + ((k * 37) % 100) / 100 * w, py = gy + 6 + ((k * 53) % 100) / 100 * (h * .16); c.beginPath(); c.moveTo(px, py); c.lineTo(px + 10, py); c.stroke(); }
  // le traîneau, le bloc, le batteur de cadence, le verseur
  const sx = x + w * .12, bw = w * .16, bh = h * .2;
  c.lineWidth = 3; c.beginPath(); c.moveTo(sx, gy - 4); c.lineTo(sx + bw + 26, gy - 4); c.quadraticCurveTo(sx + bw + 38, gy - 6, sx + bw + 40, gy - 18); c.stroke();
  c.fillStyle = '#efe6d3'; c.fillRect(sx + 6, gy - 8 - bh, bw, bh); c.fillStyle = ink; c.lineWidth = 2.4; c.strokeRect(sx + 6, gy - 8 - bh, bw, bh);
  c.lineWidth = 2; for (const k of [.3, .7]) { c.beginPath(); c.moveTo(sx + 6 + bw * k, gy - 8); c.lineTo(sx + 6 + bw * k, gy - 8 - bh); c.stroke(); }
  const figure = (fx, fy, s, pose) => {                 // silhouette de profil en pagne, tournée vers la droite
    c.beginPath(); c.arc(fx + 2 * s, fy - 31 * s, 4.2 * s, 0, Math.PI * 2); c.fill();
    c.lineWidth = 3 * s; c.beginPath(); c.moveTo(fx, fy - 26 * s); c.lineTo(fx - 1 * s, fy - 12 * s); c.stroke();
    c.beginPath(); c.moveTo(fx - 4 * s, fy - 13 * s); c.lineTo(fx + 5 * s, fy - 13 * s); c.lineTo(fx + 6 * s, fy - 6 * s); c.lineTo(fx - 5 * s, fy - 6 * s); c.closePath(); c.stroke();   // pagne
    c.lineWidth = 2.4 * s; c.beginPath(); c.moveTo(fx - 2 * s, fy - 6 * s); c.lineTo(fx - 6 * s, fy); c.moveTo(fx + 2 * s, fy - 6 * s); c.lineTo(fx + 6 * s, fy); c.stroke();
    c.beginPath();
    if (pose === 'pull') { c.moveTo(fx, fy - 23 * s); c.lineTo(fx - 9 * s, fy - 17 * s); }
    if (pose === 'clap') { c.moveTo(fx, fy - 23 * s); c.lineTo(fx + 3 * s, fy - 40 * s); c.moveTo(fx, fy - 23 * s); c.lineTo(fx + 6 * s, fy - 39 * s); }
    if (pose === 'pour') { c.moveTo(fx, fy - 23 * s); c.lineTo(fx + 10 * s, fy - 20 * s); }
    c.stroke();
  };
  figure(sx + 6 + bw * .45, gy - 8 - bh, 1.1, 'clap');
  figure(sx + bw + 26, gy - 6, 1.05, 'pour');
  c.lineWidth = 1.4; c.beginPath(); for (let k = 0; k < 6; k++) { c.moveTo(sx + bw + 38 + k * 2, gy - 26 + k * 3.4); c.lineTo(sx + bw + 39 + k * 2, gy - 24 + k * 3.4); } c.stroke();   // l'eau versée
  // deux rangs de haleurs et leurs cordes
  for (const [row, dy] of [[0, 0], [1, -16]]) {
    c.lineWidth = 1.6; c.beginPath(); c.moveTo(sx + bw + 32, gy - 10 + dy * .3); c.lineTo(x + w * .66, gy - 19 + dy); c.stroke();
    for (let k = 0; k < 6; k++) figure(x + w * (.36 + k * .052) + row * 9, gy + dy * .35, .92 - row * .08, 'pull');
  }
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function emblemAkhet(c, cx, cy, r, col) {             // l'hiéroglyphe « akhet » : le soleil entre deux collines, dans un cartouche rond
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .92, 0, Math.PI * 2); c.stroke();
  const base = cy + r * .22;
  c.beginPath(); c.moveTo(cx - r * .68, base); c.quadraticCurveTo(cx - r * .5, cy - r * .42, cx - r * .2, base - r * .02); c.lineTo(cx + r * .2, base - r * .02); c.quadraticCurveTo(cx + r * .5, cy - r * .42, cx + r * .68, base); c.closePath(); c.fill();
  c.beginPath(); c.arc(cx, base - r * .2, r * .2, 0, Math.PI * 2); c.fill();
  c.lineWidth = r * .025; for (let k = 0; k < 9; k++) { const a = Math.PI + (k + .5) / 9 * Math.PI; c.beginPath(); c.moveTo(cx + Math.cos(a) * r * .3, base - r * .2 + Math.sin(a) * r * .3); c.lineTo(cx + Math.cos(a) * r * .5, base - r * .2 + Math.sin(a) * r * .5); c.stroke(); }
  c.lineWidth = r * .03; c.beginPath(); c.moveTo(cx - r * .7, base + r * .08); c.lineTo(cx + r * .7, base + r * .08); c.stroke();
  c.font = `italic ${Math.round(r * .17)}px Georgia, serif`; c.textAlign = 'center'; c.fillText('Akhet-Khoufou', cx, cy + r * .6);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre,
  // la page lue juste avant que la double page ne se dresse : ce qu'on va voir (140 signes au plus)
  intro: 'Sur le plateau de Gizeh, la pyramide monte assise par assise ; une équipe hisse un bloc sur la rampe, une barque accoste au quai.',
  cloth: meta.livre.toile, gold: meta.livre.or, ground: '#d9b77a', emblem: emblemAkhet, frontispiece: engraveMap,
  fin: {
    title: 'Épilogue',
    text: `Achevée vers 2560 av. J.-C., la pyramide de Khéops culmine à 146 mètres et compte quelque deux millions trois cent mille blocs. Pendant près de quatre mille ans, aucun édifice humain ne sera plus haut.

Ses bâtisseurs n'étaient pas des esclaves : des équipes organisées, logées et nourries de pain et de bière dans une ville voisine, dont on a retrouvé les boulangeries.

En 2013, au bord de la mer Rouge, on a découvert le journal de l'inspecteur Merer. Il y raconte comment ses quarante hommes acheminaient par le Nil le calcaire blanc de Toura jusqu'au chantier, qu'il nomme « Akhet-Khoufou », l'Horizon de Khéops.`,
    caption: 'Tombe de Djehoutihotep, vers 1880 av. J.-C. : un homme verse de l’eau devant le traîneau pour que le sable glisse mieux.',
    illustration: engraveHauling,
  },
});

// ---------------------------------------------------------------- palette
const SAND = ['#d6b06f', '#ddbb7e', '#cfa463', '#e3c48b'];
const LIME = ['#d8c49a', '#cdb68a', '#e2d2ac', '#c4a978'];
const CASING = '#efe8d6', MORTAR = '#c9b78f', CORE = ['#d4b47a', '#cba96c', '#dcbf87', '#c69f62'];
const MUD = '#9e7c55', MUDL = '#7e5f3f';
// marques d'équipe à l'ocre rouge (comme les graffitis de chantier des chambres de décharge) : signes simples
const MARKS = [
  [[-.012, -.002], [.012, -.002], [.012, .002], [-.012, .002]],
  [[-.01, -.01], [-.006, -.01], [.002, .006], [.01, -.01], [.014, -.01], [.003, .012], [.001, .012]],
  [[-.002, -.012], [.002, -.012], [.002, -.002], [.012, -.002], [.012, .002], [.002, .002], [.002, .012], [-.002, .012], [-.002, .002], [-.012, .002], [-.012, -.002], [-.002, -.002]],
];
const SKIN = ['#9a5a36', '#a8673d', '#8c5030', '#b0703f', '#965836'], HAIR = '#1d1512';

// ---------------------------------------------------------------- le désert, collé sur la page
const GROUND = symBlob(4.7, 3.25), DUNE = blob(-.1, .1, 4.1, 2.75, 120, .7, 7.1);
groundPiece({ pts: GROUND, color: '#b8925a', second: { pts: DUNE, color: '#dcbc80' } });
// où poser vraiment : sur la seconde couche (dessus à G), sinon sur la première (G − 0,008), et rien hors de la page
const inPoly = (x, z, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
const onPage = (x, z, r = .04) => [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].every(([a, b]) => inPoly(x + a, z + b, GROUND));
const seat = list => list.forEach(g => {
  if (!onPage(g.position.x, g.position.z)) g.removeFromParent();
  else if (Math.abs(g.position.y - G) < 1e-6 && !inPoly(g.position.x, g.position.z, DUNE)) g.position.y = G - .008;
});
// distance d'un point à une ligne brisée (chemins à dégager)
// hauteur d'appui réelle : la seconde couche (G) ou, hors d'elle, la première (G − 0,008)
const yG = (x, z) => { const y = groundAt(x, z); return Math.abs(y - G) < 1e-6 && !inPoly(x, z, DUNE) ? G - .008 : y; };
const distPath = (x, z, P) => { let d = 1e9; for (let i = 0; i + 1 < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1], dx = bx - ax, dz = bz - az, k = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); d = Math.min(d, Math.hypot(x - ax - k * dx, z - az - k * dz)); } return d; };

// ---------------------------------------------------------------- géométrie du chantier
const PX = 1.3, PZ = -1.7, B0 = 1.45, NC = 12, HC = .075, TANA = 1.2717, ANG = Math.atan(TANA);   // 51,84°, la pente de Khéops
const INSET = HC / TANA, SLANT = HC / Math.sin(ANG);
const hw = k => B0 - k * INSET, yAt = k => G + k * HC;
const TOPY = yAt(NC), TOPH = hw(NC);
const RZ = PZ, RW = .22, SLOPE = .25, XT = PX - TOPH, XF = XT - (TOPY - G) / SLOPE, RANG = Math.atan(SLOPE);
const rampY = x => G + clamp(x - XF, 0, XT - XF) * SLOPE;
const pathY = x => (x <= XF ? groundAt(x, RZ) : x >= XT ? TOPY : rampY(x));
// les pieds sur la chaussée : la bande de halage (1,8 mm) et la pente (le pied avant monte de 2,5 mm sur 1 cm)
const walkY = x => pathY(x) + (x > XF - .02 && x < XT + .03 ? .0042 : 0);
blockers.push({ x: PX, z: PZ, r: B0 * 1.42 });
for (let x = XF - .2; x < XT; x += .3) blockers.push({ x, z: RZ, r: .32 });
const inSite = (x, z, pad = 0) => (Math.abs(x - PX) < B0 + pad && Math.abs(z - PZ) < B0 + pad) || (x > XF - .5 - pad && x < XT && Math.abs(z - RZ) < RW + .1 + pad);

// ---------------------------------------------------------------- bancs de calcaire du plateau et dunes
contourHill(-4.0, -2.55, .55, 4, LIME, 6.2, { step: .045 });
contourHill(4.15, -2.45, .58, 5, LIME, 6.45, { step: .045 });
contourHill(-1.6, -3.35, .32, 2, SAND, 6.7);
contourHill(4.1, 1.05, .32, 2, SAND, 6.9);
patches(52, [-4.4, 4.4, -2.9, 2.2], ['#e4c68e', '#d5b073', '#e8d0a0', '#cfa766', '#efdcb2', '#d9b98a'], 7.0, { accept: (x, z) => (x / 4.3) ** 2 + (z / 2.9) ** 2 < 1 && !inSite(x, z, .05) });
ripples(-1.6, .2, 1.2, 8, 7.4, { color: '#c99d5e', rot: .2, gap: .055 });
ripples(3.3, -.4, .9, 6, 7.6, { color: '#c99d5e', rot: -.4 });
ripples(-3.6, .7, .8, 5, 7.8, { color: '#cfa466', rot: .5 });

// ---------------------------------------------------------------- le canal du Nil, au premier plan
const canal = ribbon([[-4.75, 3.0], [-2.4, 2.82], [0, 2.9], [2.4, 2.78], [4.75, 2.94]], {
  width: u => .36 + .04 * Math.sin(u * 13), color: '#3f7f95', t0: 6.8, t1: 8.8, waves: 40, flow: 2, waveSide: .8,
  waveCols: ['#8fc0cc', '#d8ecec'],
});
// berges de limon noir (kemet, « la terre noire ») en papier déchiré
const banks = [];
for (const side of [-1, 1]) {
  const pts = [];
  for (let k = 0; k <= 40; k++) { const u = k / 40, q = canal.curve.getPointAt(u), w = .36 + .04 * Math.sin(u * 13); pts.push([q.x, q.z + side * (w + .02)]); }
  for (let k = 40; k >= 0; k--) { const u = k / 40, q = canal.curve.getPointAt(u), w = .36 + .04 * Math.sin(u * 13); pts.push([q.x, q.z + side * (w + .1 + .03 * Math.sin(u * 23 + side))]); }
  const bank = tornPiece(pts, side < 0 ? '#5f4a36' : '#6a5440', .027); bank.position.y = G + .0004 - .021; world.add(bank); banks.push(bank);
  dropIn(bank, 7.9 + (side + 1) * .1, .5, .4, .03);
}

// ---------------------------------------------------------------- ciel d'Égypte, désert lointain, soleil haut
skyTheatre({
  t0: 8.0, skyGlow: .45, sky: ['#2a69a3', '#4a8cc2', '#80b2d3', '#c0dade', '#f1e3c0'], ranges: ['#dcc08a', '#cfac72', '#c19c62'], rangeH: [.2, .6],
  sun: { color: '#f8c74a', rays: '#f0a33c', pos: [3.4, 2.6] }, clouds: 2, cloudCol: ['#f6f1e6', '#ffffff'],
});
// les pyramides de Snéfrou, père de Khéops, à Dahchour : la Rhomboïdale et la Rouge, en cartes sur l'horizon
{
  uvScale(2);
  const bent = cardPiece(shapeOf([[-.42, 0], [-.235, .235], [0, .355], [.235, .235], [.42, 0]]), '#d9b884', .012);
  const red = cardPiece(shapeOf([[-.46, 0], [0, .41], [.46, 0]]), '#c99167', .012);
  for (const [m, x, t0] of [[bent, -2.75, 9.4], [red, -1.75, 9.6]]) {
    for (let k = 1; k < 6; k++) { const l = cardPiece(rect(-.4 + k * .04, .05 * k, .4 - k * .04, .05 * k + .004), shade(m.material[0].color.getHexString().padStart(7, '#'), .86), .013, null, { cut: false }); m.add(l); }
    m.position.set(x, .001, -4.22); world.add(m); bake(m); popUp(m, t0, .8);
  }
  uvScale(1);
}

// ---------------------------------------------------------------- LA PYRAMIDE, assise par assise
// Chaque assise : un patron en croix (4 faces trapézoïdales de parement) tombe à plat, ses faces se relèvent à 51,84°,
// puis une dalle de calcaire local (le noyau) la referme. Joints des blocs de parement en léger relief.
const T_COURSE = k => 8.3 + k * .3;
for (let k = 0; k < NC; k++) {
  const a = hw(k), b = hw(k + 1), t0 = T_COURSE(k);
  const net = new THREE.Group(); net.position.set(PX, yAt(k), PZ); world.add(net);
  const folds = [];
  for (let s = 0; s < 4; s++) {
    const nx = [1, 0, -1, 0][s], nz = [0, 1, 0, -1][s];
    const f = makeHinge(net, nx * a, 0, nz * a, nx, nz);
    uvScale(3);
    f.add(flatPiece(shapeOf([[-a, 0], [a, 0], [b, SLANT], [-b, SLANT]]), MORTAR, .011, null, { cut: false }));
    // blocs de parement : rangée décalée d'une assise à l'autre, teintes voisines, découpe à la main
    let x0 = -a - R(0, .09);
    while (x0 < a) {
      const x1 = x0 + R(.09, .15), v0 = .005, v1 = SLANT - .005;
      const hv = v => a - (a - b) * v / SLANT - .003;
      const p0 = [Math.max(x0 + .0025, -hv(v0)), v0], p1 = [Math.min(x1 - .0025, hv(v0)), v0], p2 = [Math.min(x1 - .0025, hv(v1)), v1], p3 = [Math.max(x0 + .0025, -hv(v1)), v1];
      if (p1[0] - p0[0] > .012 && p2[0] - p3[0] > .012) {
        const d = flatPiece(shapeOf([p0, p1, p2, p3]), jitter(CASING, .06), .002, null, { cut: true }); d.position.y = -.0024; f.add(d);
      }
      x0 = x1;
    }
    uvScale(1);
    bake(f); folds.push(f);
  }
  const FIN = Math.PI - ANG;
  dropIn(net, t0, .55, .5 + k * .02, .04);
  onUpdate(t => folds.forEach((f, i) => { f.rotation.x = FIN * easeInOut(life(t, t0 + .3 + i * .05, t0 + .85 + i * .05)); }));
  // la dalle du noyau, qui referme l'assise
  uvScale(3);
  const slab = flatPiece(rect(-(b - .013), -(b - .013), b - .013, b - .013), CORE[k % 4], .01); uvScale(1);
  slab.position.set(PX, yAt(k + 1) - .0105, PZ); world.add(slab);
  dropIn(slab, t0 + .85, .35, .3, .01);
}
// l'assise en cours, sur la plate-forme : parement blanc en bordure, noyau jaune à l'intérieur, une place vide pour le bloc hissé
const GAP = { x: 1.02, z: RZ + .14 };
{
  const rows = [];
  const row = (pts, col, t0, d = .088, h = .056) => {
    const g = new THREE.Group(); world.add(g); g.position.y = TOPY;
    uvScale(4);
    for (const [x, z, w, horiz] of pts) {
      const bx = new THREE.Mesh(new THREE.BoxGeometry(horiz ? w : d, h * R(.94, 1.0), horiz ? d : w, 1, 1, 1), paperMat(jitter(col, .07)));
      bx.position.set(x, bx.geometry.parameters.height / 2, z); g.add(bx);
      const top = flatPiece(rect(-(horiz ? w : d) / 2 + .006, -(horiz ? d : w) / 2 + .006, (horiz ? w : d) / 2 - .006, (horiz ? d : w) / 2 - .006), jitter(col, .05), .0015, null, { cut: true });
      top.position.set(x, bx.geometry.parameters.height + .0003, z); g.add(top);
      if (col === CASING && R() < .35) {          // marque d'équipe peinte à l'ocre rouge
        const mk = flatPiece(shapeOf(pick(MARKS)), '#a8402c', .0012, null, { cut: false }); mk.position.set(x + R(-.02, .02), bx.geometry.parameters.height + .0022, z + R(-.015, .015)); mk.rotation.y = R(0, 6); g.add(mk);
      }
    }
    uvScale(1);
    bake(g); rows.push(g); dropIn(g, t0, .45, .5, .02);
  };
  const run1 = (z, xa, xb, col, t0, skip = null) => { const pts = []; let x = xa; while (x < xb - .05) { const w = Math.min(R(.08, .13), xb - x); if ((!skip || Math.abs(x + w / 2 - skip) > .075) && (skip || R() > .12)) pts.push([x + w / 2, z + R(-.004, .004), w - .008, true]); x += w; } row(pts, col, t0); };
  const col1 = (x, za, zb, col, t0) => { const pts = []; let z = za; while (z < zb - .05) { const w = Math.min(R(.1, .13), zb - z); pts.push([x, z + w / 2, w - .006, false]); z += w; } row(pts, col, t0); };
  const e = TOPH - .012;
  run1(PZ + e - .05, PX - e, PX + e, CASING, 12.0);                 // bord sud : parement
  run1(PZ - e + .05, PX - e, PX + e, CASING, 12.1);                 // bord nord
  col1(PX + e - .05, PZ - e + .1, PZ + e - .1, CASING, 12.2);       // bord est
  col1(PX - e + .05, PZ - e + .1, RZ - .26, CASING, 12.25);        // bord ouest, ouvert devant la rampe
  col1(PX - e + .05, RZ + .26, PZ + e - .1, CASING, 12.3);
  run1(GAP.z, PX - e + .16, PX + .45, CORE[0], 12.35, GAP.x);      // la rangée qui attend le bloc
  run1(RZ + .28, PX - e + .16, PX + .58, CORE[1], 12.45);
  run1(RZ + .42, PX - e + .34, PX + .3, CORE[2], 12.5);
  run1(PZ - .56, PX - e + .14, PX + .6, CORE[3], 12.55);
  run1(PZ - .45, PX - e + .14, PX + .45, CORE[0], 12.6);
  run1(PZ - .34, PX - e + .3, PX + .2, CORE[1], 12.65);
  run1(RZ - .14, PX + .0, PX + .6, CORE[2], 12.7);
}

// ---------------------------------------------------------------- LA RAMPE de brique crue, qui monte avec la pyramide
// Six tronçons : flancs en lits de briques, chaussée de halage, deux escaliers latéraux et une rangée de poteaux de chaque côté.
{
  const NS = 6, segL = (XT - XF) / NS;
  for (let i = 0; i < NS; i++) {
    const x0 = XF + i * segL, x1 = x0 + segL + (i < NS - 1 ? .002 : 0), g = new THREE.Group(); world.add(g);
    uvScale(3);
    for (const s of [-1, 1]) {
      const side = cardPiece(shapeOf([[x0, G], [x1, G], [x1, rampY(x1)], [x0, rampY(x0)]]), shade(MUD, s > 0 ? 1 : .9), .012, null, { cut: false });
      side.position.z = RZ + s * RW; g.add(side);
      for (let yy = G + .022; yy < rampY(x1) - .006; yy += .022) {     // lits de briques
        const xa = Math.max(x0 + .004, XF + (yy + .006 - G) / SLOPE);
        if (x1 - .004 - xa < .02) continue;
        const l = cardPiece(rect(xa, yy, x1 - .004, yy + .0028), MUDL, .0012, null, { cut: false }); l.position.z = RZ + s * (RW + .0066); g.add(l);
        for (let xx = xa + ((yy * 97) % 1) * .03 + .02; xx < x1 - .01; xx += .045) { if (rampY(xx) < yy + .028) continue; const j = cardPiece(rect(xx, yy + .0028, xx + .0022, yy + .022), MUDL, .0012, null, { cut: false }); j.position.z = RZ + s * (RW + .0066); g.add(j); }
      }
    }
    // chaussée : limon tassé, puis les deux escaliers et leurs poteaux
    const top = flatPiece(rect(0, -RW, Math.hypot(segL, segL * SLOPE) + .003, RW), '#b89a6c', .008, null, { cut: false });
    top.position.set(x0, rampY(x0) - .008, RZ); top.rotation.z = RANG; g.add(top);
    const track = flatPiece(rect(.004, -.1, Math.hypot(segL, segL * SLOPE) - .001, .1), '#a98a5d', .0015, null, { cut: true });
    track.position.set(x0, rampY(x0) + .0003, RZ); track.rotation.z = RANG; g.add(track);
    for (let x = x0 + .025; x < x1 - .02; x += .05) for (const s of [-1, 1]) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(.05, .016, .085), paperMat(jitter('#b5946a', .05))); st.position.set(x, rampY(x) + .002, RZ + s * .165); g.add(st);
    }
    for (let x = x0 + .08; x < x1 - .02; x += .22) for (const s of [-1, 1]) rod(g, [x, rampY(x), RZ + s * .118], [x, rampY(x) + .048, RZ + s * .118], .0045, '#7a5a38');
    uvScale(1);
    bake(g); dropIn(g, 9.2 + i * .55, .55, .6, .03);
  }
}
// traînée de sable mouillé : révélée à mesure que le traîneau avance (le verseur mouille devant les patins)
const WET = [];
{
  for (let x = -2.1, i = 0; x < XT - .02; x += .075, i++) {
    const m = flatPiece(shapeOf(blob(0, 0, .05, .07, 24, .6)), pick(['#8c6d48', '#94744d', '#86673f']), .0015, null, { cut: true });
    m.position.set(x, rampY(x) + .0012 + (i % 2) * .002, RZ + R(-.02, .02)); m.rotation.z = RANG; world.add(m); WET.push({ m, x });
  }
}

// ---------------------------------------------------------------- les pantins égyptiens
function man({ skin = pick(SKIN), kilt = '#f1ebdc', collar = null, long = false, scale = R(.95, 1.04), hair = HAIR } = {}) {
  const p = puppet({ body: skin, body2: skin, shirt: skin, buttons: shade(skin, .92), legs: skin, shoes: shade(skin, .9), skin, hair, scale });
  dressEgyptian(p, { kilt, collar, long });
  return p;
}
const show = (p, t, t0) => { const a = life(t, t0, t0 + .6); p.g.visible = a > 0; p.g.scale.y = Math.max(.01, spring(a, 5, 12)) * p.s; return a; };

// ---------------------------------------------------------------- le traîneau et l'équipe de halage
const T0 = 14.8, T1 = 24.2, SX0 = -2.25, SX1 = GAP.x;
function trapz(u, e = .14) { const v = 1 / (1 - e); return u < e ? v * u * u / (2 * e) : u < 1 - e ? v * (u - e / 2) : 1 - v * (1 - u) ** 2 / (2 * e); }
const sledX = t => lerp(SX0, SX1, trapz(prog(t, T0, T1)));
const sledTilt = x => RANG * (1 - smooth(prog(x, XT - .09, XT + .06)));
const S = sledge({ block: CASING }); world.add(S.g);
for (const sz of [-1, 1]) { const mk = cardPiece(shapeOf(MARKS[1].map(([a, b]) => [a * 1.6, b * 1.6 + .04])), '#a8402c', .0008, null, { cut: false }); mk.position.z = sz * (.035 + .0019); S.block.add(mk); }
onUpdate(t => {
  const a = life(t, 12.9, 13.5), x = sledX(t);
  S.g.visible = a > 0;
  S.g.position.set(x, pathY(x) + .6 * (1 - easeOut(a)) + .0035, RZ); S.g.rotation.z = sledTilt(x);   // les patins glissent sur le sable mouillé, pas dedans
  // le bloc glisse au levier dans sa place
  const u = easeInOut(prog(t, 24.45, 25.4));
  S.block.position.z = (GAP.z - RZ) * u; S.block.position.y = S.H0 * (1 - smooth(prog(u, .8, 1))) - .0012 * smooth(prog(u, .8, 1));
});
// point monde d'un repère local du traîneau
const sledPoint = (t, lx, ly, lz) => { const x = sledX(t), r = sledTilt(x), c = Math.cos(r), s = Math.sin(r); return [x + lx * c - ly * s, pathY(x) + .0035 + lx * s + ly * c, RZ + lz]; };
// dix haleurs sur deux rangs
const haulers = [];
for (let j = 0; j < 5; j++) for (const s of [-1, 1]) {
  const p = man({ kilt: pick(['#f1ebdc', '#ebe2cc', '#f4efe2']) }); world.add(p.g);
  haulers.push({ p, off: .21 + j * .078 + (s > 0 ? .025 : 0), z: RZ + s * .055, ph: R(0, 6), t0: 13.3 + j * .1 + (s > 0 ? .05 : 0), row: s });
}
const handOf = (h, t) => { const x = sledX(t) + h.off; return [x - .018 * h.p.s, walkY(x) + .056 * h.p.s, h.z]; };
onUpdate(t => {
  const moving = t > T0 && t < T1;
  for (const h of haulers) {
    show(h.p, t, h.t0);
    const x = sledX(t) + h.off;
    h.p.g.position.set(x, walkY(x), h.z); h.p.g.rotation.y = 0;
    const cheer = t > 25.5 && t < 26.9;
    h.p.parcours = x; h.p.foulee = .4; posePuppet(h.p, t, moving ? 'push' : cheer ? 'cheer' : 'idle', h.ph);      // penchés en avant, les pieds plantés au sol
    if (!cheer) { h.p.arms[0].rotation.z = -.55 + (moving ? .08 * osc(step12(t), 9, h.ph) : 0); h.p.arms[1].rotation.z = -.42; }
  }
});
// cordes de halage : du nez du traîneau aux mains de chaque haleur, rang par rang
for (const s of [-1, 1]) {
  const row = haulers.filter(h => h.row === s), segs = row.map(() => liveRope(world, { r: .0016, color: '#c9ad78' }));
  onUpdate(t => {
    const a = life(t, 13.9, 14.2); let prev = sledPoint(t, S.front[0], S.front[1], s * .042);
    row.forEach((h, i) => { const q = handOf(h, t); segs[i].mesh.visible = a > 0; segs[i].set(prev, q); prev = q; });
  });
}
// le verseur debout à l'avant du traîneau, sa jarre ; le batteur de cadence debout sur le bloc
const pourer = man({ kilt: '#e9dfc7' }); world.add(pourer.g);
const pjar = jar('#a45a35', .9); pjar.position.set(.004, -.05, 0); pjar.rotation.z = -1.9; pourer.arms[1].add(pjar);
const clapper = man({ kilt: '#f4efe2', collar: '#d9b25a' }); world.add(clapper.g);
const CLAP = { x: 1.3, z: RZ };
onUpdate(t => {
  show(pourer, t, 13.6);
  const q = sledPoint(t, .065, S.H0 + .0015, 0), r = sledTilt(sledX(t));   // debout sur la dernière traverse (entre les patins, il n'y a rien sous ses pieds)
  pourer.g.position.set(q[0], q[1], q[2]); pourer.g.rotation.y = 0;
  posePuppet(pourer, t, 'idle'); pourer.arms[1].rotation.z = t > T0 && t < T1 + .2 ? 1.05 + .12 * osc(step12(t), 3) : .5; pourer.body.rotation.z = -.1;
  show(clapper, t, 13.7);
  const on = sledPoint(t, -.005, S.H0 + S.bh + .0045, 0), hop = prog(t, 23.9, 24.4);   // debout sur les cordes et les coussinets du bloc
  const x = lerp(on[0], CLAP.x, smooth(hop)), y = lerp(on[1], TOPY, smooth(hop)) + .17 * Math.sin(Math.PI * hop), z = lerp(on[2], CLAP.z, hop);   // il saute par-dessus le verseur
  clapper.g.position.set(x, y, z); clapper.g.rotation.y = hop > .5 ? Math.PI : 0;
  const clapping = (t > 14.4 && t < 23.9) || (t > 25.5 && t < 26.9);
  posePuppet(clapper, t, 'idle', 1.3);
  if (clapping && t < 23.9) { const c = osc(step12(t), 11); clapper.arms[0].rotation.z = 2.55 + .22 * c; clapper.arms[1].rotation.z = 2.85 - .22 * c; }
});
// l'eau versée : gouttes de papier bleu qui tombent du col de la jarre sur le sable
{
  const drops = [];
  for (let i = 0; i < 6; i++) { const d = cardPiece(circle(.0045), i % 2 ? '#7fb2cf' : '#a8d0e2', .002); d.userData.noShadow = true; d.userData.liquide = true; world.add(d); drops.push({ d, ph: i / 6 }); }   // les gouttes sont de l'eau
  onUpdate(t => {
    const on = t > T0 - .2 && t < T1, q = sledPoint(t, .119, S.H0 + .0485, 0), ts = step12(t);
    for (const k of drops) {
      const u = mod(cyc(ts, 70) + k.ph, 1);
      k.d.visible = on; k.d.position.set(q[0] + .02 * u, q[1] - .06 * u * u - .01, q[2] + .006 * Math.sin(k.ph * 9)); k.d.scale.set(1, 1 + u, 1);
    }
  });
  onUpdate(t => { const x = sledX(t); for (const w of WET) w.m.visible = t > T0 - .1 && w.x < x + .16; });
}
// derrière : deux hommes portent un levier sur l'épaule
{
  const pair = [man(), man()], beam = liveRope(world, { r: .0042, color: '#8a6440', segs: 6 });
  pair.forEach(p => world.add(p.g));
  onUpdate(t => {
    const xs = [sledX(t) - .2, sledX(t) - .33];
    pair.forEach((p, i) => { show(p, t, 13.8 + i * .1); p.g.position.set(xs[i], walkY(xs[i]), RZ + .02 * (i ? -1 : 1)); p.g.rotation.y = 0; p.parcours = xs[i]; posePuppet(p, t, t > T0 && t < T1 ? 'walk' : 'idle', i * 2.1); p.arms[0].rotation.z = 2.6; p.arms[1].rotation.z = 2.7; });
    beam.mesh.visible = pair[0].g.visible;
    beam.set([xs[0] + .02, walkY(xs[0]) + .135, RZ], [xs[1] - .07, walkY(xs[1]) + .13, RZ]);
  });
}
// en haut : deux hommes aux leviers poussent le bloc dans sa place
for (const [i, x] of [[0, .96], [1, 1.18]]) {   // 1,18 et non 1,09 : couché, son levier passait dans les jambes du verseur arrivé en haut
  const p = man(); world.add(p.g);
  const lever = new THREE.Group(); p.arms[1].add(lever); lever.position.y = -.046; rod(lever, [0, 0, 0], [0, .124, 0], .0035, '#8a6440');   // tenu dans la main : debout en attendant (il ne traverse plus la dalle), couché vers le bloc pour pousser
  onUpdate(t => {
    show(p, t, 13.4 + i * .1);
    const push = t > 24.3 && t < 25.5;
    p.g.position.set(x, TOPY, RZ - .115); p.g.rotation.y = -Math.PI / 2;
    posePuppet(p, t, push ? 'push' : t > 25.5 && t < 26.9 ? 'cheer' : 'idle', i * 2);
    lever.visible = !(t > 25.5 && t < 26.9); lever.rotation.z = push ? Math.PI - .25 : 0;
  });
}
// les marches latérales de la rampe (boîtes de 5 cm, dessus à rampY(centre) + 0,01) : on monte marche à marche,
// chaque pied (± 2,2 cm) sur le dessus de la marche qu'il survole
const STEPS = []; { const NS = 6, segL = (XT - XF) / NS; for (let i = 0; i < NS; i++) { const x0 = XF + i * segL, x1 = x0 + segL + (i < NS - 1 ? .002 : 0); for (let x = x0 + .025; x < x1 - .02; x += .05) STEPS.push(x); } }
const stepTop = x => { let y = groundAt(x, RZ + .165); for (const c of STEPS) if (Math.abs(x - c) <= .0255) y = Math.max(y, rampY(c) + .01); return x >= XT ? Math.max(y, TOPY) : y; };
const stairY = x => Math.max(stepTop(x - .022), stepTop(x), stepTop(x + .022)) + .002;   // la foulée du chef dépasse 1,2 cm : les deux pieds à ± 2,2 cm
// le chef des travaux, pagne long et collier, bâton à la main, monte l'escalier de la rampe
{
  const p = man({ kilt: '#f6f1e4', long: true, collar: '#d9b25a', scale: 1.06 }); world.add(p.g);
  const staff = new THREE.Group(); p.arms[1].add(staff); rod(staff, [0, .03, 0], [0, -.05, 0], .0022, '#6b4a2b');   // le bout du bâton reste au-dessus des marches
  const X = track([[0, -1.35], [15.2, -1.35], [22.4, .38], [27, .38]], smooth);
  onUpdate(t => {
    show(p, t, 13.5);
    const x = X(t), z = RZ + .165, moving = t > 15.2 && t < 22.4;
    p.g.position.set(x, stairY(x), z); p.g.rotation.y = moving ? 0 : t > 22.4 ? Math.PI : 0;
    p.parcours = x; posePuppet(p, t, moving ? 'walk' : t > 24.2 && t < 25.6 ? 'point' : 'idle', .7);
    if (!(t > 24.2 && t < 25.6)) p.arms[1].rotation.z = .25;
    piedsPoses(p, (x, z) => stepTop(x));   // l'orteil ne mord plus la marche suivante
  });
  p.g.userData.coulisses = { nom: 'Le chef des travaux', note: 'Pagne long, collier d’or et bâton de baguette : il monte l’escalier de la rampe.' };
}
// tailleurs de pierre sur la plate-forme : maillet de bois, éclats de calcaire
const chips = [];
function mason(x, z, face, t0, ph) {
  const p = man(); world.add(p.g);
  const mal = new THREE.Group(); p.arms[1].add(mal); rod(mal, [0, -.046, 0], [.02, -.06, 0], .0016, '#6b4a2b');
  const head = new THREE.Mesh(new THREE.CylinderGeometry(.0065, .0075, .016, 8), paperMat('#8a6440')); head.position.set(.024, -.062, 0); head.rotation.z = Math.PI / 2 + .5; mal.add(head);
  const yAt0 = () => groundAt(x, z);
  onUpdate(t => {
    show(p, t, t0);
    p.g.position.set(x, (x > XT ? TOPY : yAt0()), z); p.g.rotation.y = face;   // penché (pose reach), les pieds à plat
    posePuppet(p, t, 'reach', ph);
    const k = mod(cyc(step12(t), 90) + ph / 6, 1); p.arms[1].rotation.z = .7 + .9 * Math.max(0, Math.sin(k * Math.PI * 2));
  });
  for (let i = 0; i < 3; i++) {
    const c = flatPiece(shapeOf(blob(0, 0, .005, .004, 8, 1)), '#f4efe2', .002); c.userData.noShadow = true; world.add(c);
    chips.push({ c, x: x + Math.cos(face) * .055, z: z - Math.sin(face) * .055, y: () => (x > XT ? TOPY + .07 : yAt0() + .05), ph: ph + i * 2.1, t0, face });
  }
}
mason(.72, PZ + TOPH - .21, -Math.PI / 2, 13.2, 0);      // 5,5 cm en retrait : le maillet frappe la rangée de parement, il n'y entre pas
mason(.86, PZ + TOPH - .21, -Math.PI / 2, 13.25, 2.5);
mason(2.95, .55, Math.PI, 12.9, 4.1);
onUpdate(t => {
  const ts = step12(t);
  for (const k of chips) {
    const u = mod(cyc(ts, 90) + k.ph / 6, 1);
    k.c.visible = t > k.t0 + .6 && u > .1 && u < .6;
    const a = k.face + .8 * Math.sin(k.ph * 3);   // l'éclat part devant le tailleur, jamais vers lui
    k.c.position.set(k.x + .04 * Math.cos(a) * u, k.y() + .03 * Math.sin(u * Math.PI) * 1.4 - .04 * u, k.z - .04 * Math.sin(a) * u);
    k.c.rotation.y = k.ph + u * 6;
  }
});

// ---------------------------------------------------------------- au pied de la rampe : l'équipe suivante attend, le scribe compte
const SIT = .0015;   // assis par terre, sur le sable froissé
const S2 = sledge({ block: '#f1ecdf' }); S2.g.position.set(XF - .32, groundAt(XF - .32, RZ), RZ); world.add(S2.g); dropIn(S2.g, 12.7, .5, .6, .03);
{
  const rest = [[XF - .55, RZ - .2, 'sit'], [XF - .48, RZ + .2, 'idle'], [XF - .7, RZ + .05, 'drink']];
  rest.forEach(([x, z, mode], i) => {
    const p = man(), jj = new THREE.Group();
    if (mode === 'drink') { const j = jar('#b0643c', .8); j.position.set(.0125, -.029, 0); jj.add(j); jj.position.set(0, -.049, 0); p.arms[1].add(jj); }   // la main tient l'épaule de la jarre
    actor(p, [[0, [x, z]]], 13.0 + i * .12, {
      face: () => [XF, RZ], yAt: (x, z) => yG(x, z) + (mode === 'sit' ? SIT : 0),
      pose: () => (mode === 'drink' ? 'idle' : mode),
    });
    if (mode === 'drink') onUpdate(t => { const u = mod(cyc(t, 3), 1), b = smooth(clamp((u - .3) / .12)) * (1 - smooth(clamp((u - .86) / .12))), a = lerp(1.05, 2.05, b); p.arms[1].rotation.z = a; jj.rotation.z = lerp(0, 1.9, b) - a; });      // la jarre reste droite, monte, puis bascule vers la bouche
  });
}
// jarres d'eau sur leur support de bois, près du pied de la rampe
{
  const g = new THREE.Group(); world.add(g); g.position.set(XF - .75, groundAt(XF - .75, RZ + .42), RZ + .42);
  uvScale(4);
  for (let i = 0; i < 4; i++) { const j = jar(i % 2 ? '#a45a35' : '#b8703f', 1.1); j.position.set(-.075 + i * .05, .012, 0); g.add(j); }
  rod(g, [-.11, .012, -.022], [.11, .012, -.022], .003, '#7a5a38'); rod(g, [-.11, .012, .022], [.11, .012, .022], .003, '#7a5a38');
  for (const x of [-.1, .1]) for (const z of [-.022, .022]) rod(g, [x, 0, z], [x, .012, z], .003, '#7a5a38');
  uvScale(1); bake(g); dropIn(g, 12.4, .5, .5, .03);
}
// le scribe assis, sa palette et son rouleau de papyrus, sous une ombrelle de nattes
{
  const x = XF - .3, z = RZ + .55;
  const p = man({ kilt: '#f6f1e4', collar: '#d9b25a' });
  const roll = cardPiece(rect(-.004, -.06, .03, -.042), '#efe2b8', .003); roll.position.z = .008; p.arms[1].add(roll);   // tenu devant le corps, pas dans la cuisse
  actor(p, [[0, [x, z]]], 13.1, { face: () => [XF, RZ], pose: () => 'sit', yAt: (x, z) => yG(x, z) + SIT });
  onUpdate(t => { p.arms[1].rotation.z = 1.1 + .1 * osc(step12(t), 4); p.arms[0].rotation.z = .9; });
  const shade_ = new THREE.Group(); world.add(shade_); shade_.position.set(x, yG(x, z), z);
  for (const [dx, dz] of [[-.07, -.06], [.07, -.06], [-.07, .06], [.07, .06]]) rod(shade_, [dx, 0, dz], [dx, .16, dz], .0022, '#7a5a38');
  const mat = flatPiece(rect(-.09, -.08, .09, .08), '#c8ad74', .003); mat.position.y = .16; shade_.add(mat);
  for (let k = 0; k < 7; k++) { const l = flatPiece(rect(-.09 + k * .026, -.08, -.086 + k * .026, .08), '#9d8350', .0012, null, { cut: false }); l.position.y = .1632; shade_.add(l); }
  bake(shade_); dropIn(shade_, 12.3, .5, .5, .03);
  p.g.userData.coulisses = { nom: 'Le scribe', note: 'Assis en tailleur, collier d’or, le rouleau de papyrus en main.' };
}

// ---------------------------------------------------------------- le quai, la barque de Toura, les dockers
const QZ = 2.42, QX0 = -.2, QX1 = 2.3;
{
  const g = new THREE.Group(); world.add(g);
  uvScale(4);
  let x = QX0;
  while (x < QX1) {
    const w = R(.1, .14), b = new THREE.Mesh(new THREE.BoxGeometry(w - .005, .05, .09), paperMat(jitter('#e9dfc8', .06)));
    b.position.set(x + w / 2, G + .025, QZ); g.add(b); x += w;
  }
  for (let x2 = QX0 + .1; x2 < QX1; x2 += .55) rod(g, [x2, G + .05, QZ + .03], [x2, G + .095, QZ + .03], .007, '#6e5136');   // bittes d'amarrage
  uvScale(1); bake(g); dropIn(g, 9.6, .55, .6, .03);
}
const boat = oldBoat({ len: .92 }); world.add(boat.g); boat.yard.rotation.y = -.9;   // voile orientée au vent
boat.oars.forEach(o => o.rotation.z = -.75);   // les rames-gouvernails relevées : la pale effleure l'eau sans toucher le fond (1 cm d'eau)
// au milieu du chenal (hors des papyrus de la berge), elle ne serre le quai qu'à l'accostage
const boatZ = x => lerp(2.62, 2.74, smooth(prog(x, 1.3, 2.1)));
const BX = track([[0, 4.55], [14.6, 4.55], [21.0, 1.25], [TL.D, 1.25]], x => trapz(x, .3));
onUpdate(t => {
  const a = life(t, 12.2, 12.8), ts = step12(t), x = BX(t);
  boat.g.visible = a > 0;
  boat.g.position.set(x, canal.top - .005 + .5 * (1 - easeOut(a)), boatZ(x)); boat.g.rotation.y = Math.PI;
  boat.body.rotation.x = .02 * osc(ts, 3.3); boat.body.rotation.z = .012 * osc(ts, 2.1, 1); boat.body.position.y = .003 * osc(ts, 4);
  boat.sail.scale.y = Math.max(.08, 1 - .92 * easeInOut(prog(t, 21.0, 22.2)));
  boat.oars.forEach((o, i) => o.rotation.y = .1 * osc(ts, 1.2, i));
});
// équipage : le timonier aux rames-gouvernails, le marin qui amène la voile
{
  const helm = man({ kilt: '#e6dcc2' }), sailor = man();
  helm.g.position.set(-.4, boat.deckY, 0); sailor.g.position.set(.12, boat.deckY, .025);
  boat.body.add(helm.g, sailor.g);
  onUpdate(t => {
    posePuppet(helm, t, 'idle'); helm.arms[1].rotation.z = .9; helm.arms[0].rotation.z = .7;
    const lowering = t > 20.9 && t < 22.3;
    posePuppet(sailor, t, lowering ? 'climb' : t > 22.3 && t < 25 ? 'wave' : 'idle', 2);
    sailor.g.rotation.y = lowering ? Math.PI / 2 : 0;
  });
}
// les dockers sur le quai : ils attendent, saluent la barque, l'un tend la main vers l'amarre
for (const [i, x] of [[0, 1.05], [1, 1.45]]) {
  actor(man(), [[0, [x, QZ - .12 - i * .05]]], 12.9 + i * .1, {
    face: t => [BX(t), 2.62],
    pose: t => (t > 19.5 && t < 21.0 ? 'wave' : i === 0 && t > 21.0 && t < 23.5 ? 'reach' : 'idle'),
  });
}
footprints([[1.2, 2.2], [.2, 1.5], [-.9, .5], [-2.0, -.6], [-3.1, -1.25]], 12.2, { color: '#b38b52', span: 1.4 });

// ---------------------------------------------------------------- la boulangerie des bâtisseurs et un magasin
const bakery = mudHut({ x: -1.95, z: 1.1, w: .38, d: .27, h: .15, rot: .12, t0: 10.6 });
mudHut({ x: -.85, z: 1.55, w: .32, d: .24, h: .14, rot: -.2, t0: 11.0, wall: '#ad8a60', awning: false });
mudHut({ x: 3.15, z: 1.55, w: .3, d: .24, h: .14, rot: .35, t0: 11.3, wall: '#a2805a' });
{
  // le foyer devant la boulangerie : braises, moules à pain en cloche, jarres de bière
  const fx = -1.88, fz = 1.5, g = new THREE.Group(); world.add(g); g.position.set(fx, groundAt(fx, fz), fz);
  uvScale(4);
  const ash = flatPiece(shapeOf(blob(0, 0, .085, .065, 30, .8)), '#3b2b22', .003); g.add(ash);
  for (let i = 0; i < 9; i++) { const e = flatPiece(shapeOf(blob(0, 0, .016, .012, 10, 1)), pick(['#e2662c', '#f0a03c', '#c8432a']), .002); e.position.set(R(-.06, .06), .0034 + i * .0005, R(-.045, .045)); g.add(e); }
  for (let i = 0; i < 7; i++) { const m = breadMould('#9b4f2f', R(.9, 1.1)); const a = i / 7 * Math.PI * 2; m.position.set(Math.cos(a) * .045, .004, Math.sin(a) * .035); m.rotation.z = Math.PI; m.position.y = .034; g.add(m); }
  for (let i = 0; i < 3; i++) { const j = jar('#b56a3c', 1.25); j.position.set(.13 + i * .045, 0, -.07 + (i % 2) * .03); g.add(j); }
  uvScale(1); bake(g); dropIn(g, 12.1, .5, .5, .03);
  g.userData.coulisses = { nom: 'Le foyer du boulanger', note: 'Braises en confettis, moules à pain en cloche posés à l’envers, trois jarres de bière.' };
  paperSmoke(() => V3(fx, groundAt(fx, fz) + .05, fz), { t0: 12.6, count: 7, rise: .5, size: .03, color: '#efe9de', cycles: 9, drift: [.22, -.08] });
  actor(man({ kilt: '#e9dfc7' }), [[0, [fx - .12, fz + .05]]], 12.8, { face: () => [fx, fz], pose: () => 'reach' });
}
// le chantier des tailleurs de pierre, près du quai : blocs de Toura à dresser
{
  const g = new THREE.Group(); world.add(g);
  uvScale(4);
  for (const [x, z, r] of [[3.05, .55, .2], [3.2, .72, -.3], [2.75, .78, .5]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(.11, .072, .08, 2, 2, 2), paperMat(jitter('#f1ecdf', .04))); b.position.set(x, groundAt(x, z) + .0364, z); b.rotation.y = r; g.add(b);
  }
  uvScale(1); bake(g); dropIn(g, 12.0, .5, .5, .03);
  litter(70, [2.5, 3.5, .25, 1.05], 12.4, { colors: ['#f4efe2', '#e6dcc6', '#fbf8f0'], size: [.006, .014] });
}
litter(120, [-1.0, 3.6, -3.4, .2], 12.6, { colors: ['#e9dfc8', '#d8c49a', '#c4a978', '#f2ecdc'], size: [.006, .016], accept: (x, z) => !inSite(x, z, -.02) && inSite(x, z, .35) });

// ---------------------------------------------------------------- le premier plan : bois de traîneau, cordes, déblais, porteur d'eau
{
  // pile de madriers pour les traîneaux et les leviers, rouleaux de corde de fibre de palmier
  const g = new THREE.Group(), x = .25, z = .45; world.add(g); g.position.set(x, groundAt(x, z), z); g.rotation.y = .3;
  uvScale(4);
  for (let l = 0; l < 3; l++) for (let k = 0; k < 5 - l; k++) rod(g, [-.24, .0082 + l * .0137, -.034 + k * .0166 + l * .0083], [.24, .0082 + l * .0137, -.034 + k * .0166 + l * .0083], .0082, pick(['#8a6440', '#7a5a38', '#946c45']));
  for (const [cx, cz] of [[.33, .03], [.36, -.1]]) for (let k = 0; k < 4; k++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(.04 - k * .007, .005, 6, 24), paperMat('#c9ad78')); r.rotation.x = Math.PI / 2; r.position.set(cx, .005 + k * .0092, cz); g.add(r);
  }
  uvScale(1); bake(g); dropIn(g, 12.2, .5, .5, .03);
  blockers.push({ x, z, r: .25 });
}
{
  // déblais de taille : tas d'éclats de calcaire en boulettes de papier froissé, au pied du parement
  for (const [x, z, n, t0] of [[2.95, -.15, 9, 12.3], [-.35, -.05, 7, 12.45], [3.0, -2.3, 6, 12.55]]) {
    const g = new THREE.Group(); world.add(g); g.position.set(x, groundAt(x, z), z);
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(crumpleGeo(i % 4), paperMat(pick(['#e6d8b8', '#d8c49a', '#efe6d0']), { flatShading: true })); const r = R(0, .09), a = R(0, 6.28); m.scale.setScalar(R(.022, .04) * (1 - r * 4)); m.position.set(Math.cos(a) * r, m.scale.x * .7 + (.09 - r) * .16, Math.sin(a) * r * .8); m.rotation.set(R(0, 6), R(0, 6), R(0, 6)); g.add(m); }
    bake(g); dropIn(g, t0, .5, .5, .03);
  }
}
{
  // un porteur d'eau, palanche sur l'épaule et deux jarres, fait l'aller-retour entre le canal et la rampe
  const p = man({ kilt: '#e9dfc7' });
  const yoke = new THREE.Group(); p.body.add(yoke); yoke.position.set(0, .112, 0);
  rod(yoke, [-.085, 0, 0], [.085, 0, 0], .0026, '#7a5a38');
  for (const sx of [-1, 1]) { rod(yoke, [sx * .08, 0, 0], [sx * .08, -.05, 0], .0007, '#c9ad78'); const j = jar(sx > 0 ? '#a45a35' : '#b8703f', .9); j.position.set(sx * .08, -.095, 0); yoke.add(j); }
  actor(p, [[0, [.6, 2.15]], [14.6, [.6, 2.15]], [21.2, [-2.75, -1.05]], [22.6, [-2.75, -1.05]], [27, [-.75, .2]]], 12.9, {   // il revient à côté de la piste du second traîneau
    pose: (t, m) => { p.arms[0].rotation.z = 2.7; p.arms[1].rotation.z = .3; return m === 'run' ? 'walk' : m; },
  });
  onUpdate(t => { p.arms[0].rotation.z = 2.75; });
  p.g.userData.coulisses = { nom: 'Le porteur d’eau', note: 'Palanche de baguette sur l’épaule, deux jarres d’argile pendues à des fils.' };
}

// une seconde équipe tire sur le sable un bloc débarqué, du quai vers le pied de la rampe
{
  const A = [1.55, 2.12], B = [-1.25, .5], L = Math.hypot(B[0] - A[0], B[1] - A[1]), dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L, nx = -dz, nz = dx;
  const S3 = sledge({ block: '#f1ecdf' }); world.add(S3.g);
  const sAt = t => L * .78 * trapz(prog(t, 15.2, 26.2));
  const at = (s, side = 0) => [A[0] + dx * s + nx * side, A[1] + dz * s + nz * side];
  const team = [];
  for (let j = 0; j < 3; j++) for (const sd of [-1, 1]) { const p = man(); world.add(p.g); team.push({ p, off: .2 + j * .08 + (sd > 0 ? .02 : 0), sd, ph: R(0, 6) }); }
  const ropes = [-1, 1].map(() => [0, 1, 2].map(() => liveRope(world, { r: .0015, color: '#c9ad78' })));
  onUpdate(t => {
    const a = life(t, 13.2, 13.8), s = sAt(t), [x, z] = at(s), moving = t > 15.2 && t < 26.2;
    S3.g.visible = a > 0; S3.g.position.set(x, groundAt(x, z) + .4 * (1 - easeOut(a)) + .0004, z); S3.g.rotation.y = -Math.atan2(dz, dx);
    team.forEach(h => {
      show(h.p, t, 13.6 + h.off);
      const [hx, hz] = at(s + h.off, h.sd * .05);
      h.p.g.position.set(hx, groundAt(hx, hz), hz); h.p.g.rotation.y = -Math.atan2(dz, dx);
      h.p.parcours = s; h.p.foulee = .4; posePuppet(h.p, t, moving ? 'push' : 'idle', h.ph);
      h.p.arms[0].rotation.z = -.55; h.p.arms[1].rotation.z = -.42;
    });
    [-1, 1].forEach((sd, k) => {
      const row = team.filter(h => h.sd === sd); const [fx, fz] = at(s + S3.front[0], sd * .042); let prev = [fx, groundAt(fx, fz) + S3.front[1], fz];
      row.forEach((h, i) => { const [hx, hz] = at(s + h.off - .018, sd * .05), q = [hx, groundAt(hx, hz) + .056, hz]; ropes[k][i].mesh.visible = life(t, 14.0, 14.3) > 0; ropes[k][i].set(prev, q); prev = q; });
    });
  });
}

// ---------------------------------------------------------------- palmiers, papyrus, touffes du désert
const nVeg = world.children.length;
for (const [x, z, h, t0] of [[-4.3, 2.05, .62, 11.4], [-3.8, 2.35, .55, 11.55], [-4.05, 1.4, .5, 11.7], [3.95, 2.15, .6, 11.5], [4.35, 1.75, .52, 11.65], [3.5, 2.4, .48, 11.8], [-2.9, 2.25, .45, 11.9]]) {
  popTree(x, z, 'palm', t0, { h, colors: ['#5f8a3c', '#6f9a44', '#4f7a34'] });
  blockers.push({ x, z, r: .12 });
}
scatter(260, [-4.7, 4.7, 2.2, 3.5], (x, z) => grassTuft(x, z, 11.0 + (x + 4.7) / 9.4 * 1.6 + R(0, .25), { color: pick(['#5d8a3a', '#6f9a44', '#7aa34a', '#4f7c33']), h: R(.06, .11), w: R(.04, .07) }), {
  minDist: .07, pad: .02, accept: (x, z) => { const d = canal.dist(x, z); return (d > -.02 && d < .12) && !(x > QX0 - .1 && x < QX1 + .1 && z < 2.6); },
});
const desertTufts = scatter(70, [-4.4, 4.4, -2.9, 2.1], (x, z) => grassTuft(x, z, 11.6 + R(0, 1), { color: pick(['#a29a5a', '#8e8a4e', '#b3a464']), h: R(.03, .05), w: R(.04, .06) }), {
  minDist: .3, pad: .05, accept: (x, z) => (x / 4.3) ** 2 + (z / 2.9) ** 2 < 1 && !inSite(x, z, .3) && canal.dist(x, z) > .3,
});
seat(world.children.slice(nVeg));
// les papyrus plantés sur une berge de limon : posés sur son dessus (pas dedans)
{
  const rc = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0); banks.forEach(b => b.updateMatrixWorld(true));
  for (const g of world.children.slice(nVeg)) { rc.set(new THREE.Vector3(g.position.x, 1, g.position.z), down); const h = rc.intersectObjects(banks, true)[0]; if (h && h.point.y > g.position.y) g.position.y = h.point.y; }
}
// chemins dégagés : la navette du porteur d'eau (palanche ± 10 cm) et la piste du second traîneau (équipe ± 12 cm)
{
  const carrier = [[.6, 2.15], [-2.75, -1.05], [-.75, .2]], A = [1.55, 2.12], B = [-1.25, .5], L = Math.hypot(B[0] - A[0], B[1] - A[1]), e = (.78 * L + .5) / L;
  const sledLane = [A, [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e]];
  desertTufts.forEach(g => { if (g.parent && (distPath(g.position.x, g.position.z, carrier) < .14 || distPath(g.position.x, g.position.z, sledLane) < .16)) g.removeFromParent(); });
  // la barque passe au ras de la berge entre x = 0,8 et 5 : les papyrus sous sa coque et ses rames (± 10 cm) sont retirés
  world.children.slice(nVeg).forEach(g => { const x = g.position.x, z = g.position.z; if (x > .75 && x < 5.05 && Math.abs(z - boatZ(clamp(x, 1.25, 4.55))) < .14) g.removeFromParent(); });
}

// ---------------------------------------------------------------- un chien tesem et des ibis au-dessus du canal
actor(puppet({ body: '#d9a25a', legs: '#b98245' }, 'dog'), [
  [0, [-1.2, 2.18]], [17.0, [-1.2, 2.18]], [20.2, [-3.4, 2.2]], [21.0, [-3.6, 2.12]], [24.5, [-3.6, 2.12]], [26.5, [-2.6, 1.9]],
], 12.6, { face: () => [-4.5, 2.6], yAt: (x, z) => (groundAt(x, z) > G + 1e-6 || inPoly(x, z, DUNE) ? groundAt(x, z) : G - .008) });   // hors de la seconde couche, le sable est à G − 0,008
for (let i = 0; i < 3; i++) {
  const b = origamiBird(i === 1 ? '#f2ede2' : '#fbf8f0', .85); world.add(b.g);
  const n = i === 2 ? -2 : 2, r = .7 + i * .25, cx = -2.4 + i * .5, cz = 2.6, y0 = .55 + i * .12;
  onUpdate(t => {
    const p = life(t, 12.8 + i * .3, 13.8 + i * .3), a = cyc(t, n) * Math.PI * 2 + i * 2.1;
    b.g.visible = p > 0;
    b.g.position.set(cx + Math.cos(a) * r, y0 + 2.5 * (1 - easeOut(p)) + .03 * osc(t, 1.5, i), cz + Math.sin(a) * r * .35);
    b.g.rotation.set(0, -a - Math.sign(n) * Math.PI / 2, -Math.sign(n) * .25);
    b.flap(t, i * 1.3, 7 + i);
  });
  if (i === 1) b.g.userData.coulisses = { nom: 'Un ibis', note: 'Origami : un carré blanc plié, les ailes qui battent au-dessus du canal.' };
}

// ---------------------------------------------------------------- lumière : matinée claire, soleil haut et chaud
Object.assign(LOOK, { key: '#ffe6bd', keyDir: [-5.5, 8.0, 6.0], hemi: '#e0e4ec', rim: '#c4d4ff', bg: '#14100c', keyI: 5.0, hemiI: .5, rimI: .9, glow: .2 });

// ---------------------------------------------------------------- l'envers du décor : pièces montrées dans l'atelier (./diorama coulisses)
S.g.userData.coulisses = { nom: 'Le traîneau et son bloc', note: 'Patins de bois, bloc de Toura blanc marqué à l’ocre rouge par son équipe.', t: 24.3 };
boat.g.userData.coulisses = { nom: 'La barque de Toura', note: 'Proue en ombelle de papyrus, mât bipode, voile entre vergue et bôme, deux rames-gouvernails et deux marins.', t: 19 };

// ---------------------------------------------------------------- découpage en plans (temps de scène)
const SXa = sledX(17.4), SXb = sledX(19.8);
// le livre (fermé, ouverture, introduction, double page qui se dresse ; page de fin, gravure, fermeture) est cadré
// par bookShots() ; les plans de la scène vont de livre.opening.at(-1).t[1] (6,4) à TL.read[0] (29,6)
const livre = bookShots();
run({
  title: meta.titre, subtitle: meta.sousTitre,
  shots: [
    ...livre.opening,
    { t: [livre.opening.at(-1).t[1], 9.4], from: livre.opening.at(-1).to, to: [[0.3, 3.4, 8.6], [.2, .8, -1.2]] },    // le plateau, le canal, le ciel
    // coupe : la pyramide monte assise par assise, la rampe avec elle
    { t: [9.4, 12.6], from: [[4.4, 2.0, 3.4], [1.0, .45, -1.6]], to: [[3.9, 1.7, 2.8], [1.0, .45, -1.6]] },
    // coupe : la rampe, le traîneau et l'équipe qui se lèvent
    { t: [12.6, 14.9], from: [[-3.1, .95, 1.0], [-2.3, .3, -1.6]], to: [[-2.95, .9, .85], [-2.25, .32, -1.6]] },
    // coupe : au ras de la rampe, le verseur et le batteur de cadence
    { t: [14.9, 17.4], from: [[-2.0, .52, -1.02], [-2.15, .38, -1.7]], to: [[-1.92, .54, -1.04], [-2.07, .4, -1.7]] },
    // coupe : travelling latéral à la vitesse du traîneau
    { t: [17.4, 19.8], from: [[SXa + .5, rampY(SXa) + .32, -.75], [SXa + .1, rampY(SXa) + .08, -1.7]], to: [[SXb + .5, rampY(SXb) + .32, -.75], [SXb + .1, rampY(SXb) + .08, -1.7]], ease: x => x },
    // coupe : contrechamp depuis le canal, la barque arrive à quai et amène sa voile
    { t: [19.8, 22.4], from: [[1.98, .42, 3.95], [1.3, .3, 2.55]], to: [[1.88, .4, 3.85], [1.3, .3, 2.55]] },
    // coupe : plan d'ensemble du chantier
    { t: [22.4, 24.0], from: [[-1.6, 2.3, 3.6], [.5, .5, -1.0]], to: [[-1.45, 2.2, 3.4], [.5, .55, -1.0]] },
    // coupe : sur la plate-forme, le bloc poussé dans sa place, acclamations
    { t: [24.0, 27.0], from: [[.3, 1.5, -.95], [1.08, .95, -1.68]], to: [[.36, 1.46, -1.02], [1.08, .95, -1.66]] },
    // coupe : de profil, la page se relève et presse le décor
    { t: [27.0, TL.read[0]], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    // la page de fin, sa gravure, la couverture qui revient
    ...livre.ending,
  ],
});
