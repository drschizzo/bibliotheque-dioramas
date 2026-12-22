// L'ÉCLAIR DE 22 H 04 — Cedar Bend, petite ville américaine imaginaire, un soir d'orage de 1955.
// Fan art : un clin d'œil en papier à « Retour vers le futur » (1985). La ville, les personnages et la machine sont
// inventés (aucun personnage, véhicule, nom ou logo du film) ; les clins d'œil : une horloge, un orage, 22 h 04,
// une machine bricolée qui disparaît en laissant deux traînées de feu, et qui revient.
//
// RÉCIT EN TROIS TEMPS (lisible sans paroles)
//  situation  : à la tombée de la nuit, Edna Mayhew, inventrice, prépare sa « Comète », un coupé turquoise coiffé
//               d'une bobine de cuivre et d'un mât à boule de laiton. Le jeune Tommy, son assistant, montre l'horloge.
//  péripétie  : l'orage monte, un cerf-volant s'élève du mât (l'expérience de Franklin, 1752, comme paratonnerre).
//               Edna démarre et file sur la grand-rue ; à 22 h 04 la foudre frappe le cerf-volant.
//  chute      : la voiture disparaît dans un éclair, ne laissant que deux traînées de feu ; les aiguilles de l'horloge
//               s'affolent puis se figent sur 22 h 04 ; le cerf-volant retombe sur le toit du diner. Quelques secondes
//               plus tard, un éclair au bout de la rue : la Comète revient, Edna salue.
//
// SYNOPSIS DE BOUCLE (44 s de scène, 70,4 s à l'écran avec TL.slow = 1,6)
//  0.0 –  0.8  livre toilé bordeaux, fermé : titre et horloge frappée de l'éclair, à l'or
//  0.8 –  3.1  la couverture bascule ; page de titre : gravure de la grand-rue et de son hôtel de ville
//  3.1 –  4.4  on lit l'introduction : la grand-rue, l'orage, l'inventrice et son cerf-volant
//  3.9 –  5.9  la double page se dresse : ciel d'orage imprimé, la ville collée sur la page du sol
//  5.6 – 14.5  construction : la chaussée se déroule, trottoirs et parvis tombent, la lune sort de sa fente, nuages
//              sur languettes, maisons du quartier et château d'eau ; la tour de l'horloge se lève et son toit se
//              referme, l'hôtel de ville se plie autour, puis cinéma, quincaillerie, barbier, diner, disquaire,
//              pharmacie ; station-service et pompes ; poteaux, fils et feu tricolore ; kiosque, arbres, réverbères ;
//              la Comète s'assemble roue par roue ; les pantins se lèvent. La nuit tombe (13,8 → 14,8).
// 14.5 – 27.0  le récit : 15,4 le cerf-volant monte ; 16,6 premier éclair lointain ; 17,0 Tommy montre l'horloge ;
//              17,4 Edna monte en voiture ; 18,8 départ ; 19,9 second éclair ; 21,55 la foudre ; 21,6 disparition,
//              traînées de feu ; 21,6 – 24,0 aiguilles affolées ; 21,7 – 23,9 le cerf-volant retombe sur le diner ;
//              22,0 les habitants sortent ; 25,0 éclair au bout de la rue, la Comète revient et s'arrête (26,4)
// 27.0 – 30.0  la page du sol se relève contre le ciel en pressant la ville
// 29.6 – 37.0  on lit la page de fin (« Fin »), page debout, de face
// 37.0 – 40.0  coupe sur sa gravure, à plat en dessous : l'horloge arrêtée sur 22 h 04
// 40.4 – 43.0  la couverture revient d'un geste → livre fermé, raccord avec t = 0
//
// MICRO-ÉVÉNEMENTS : enseigne de barbier qui tourne ; feu tricolore suspendu qui change ; pigeons en origami sur le fil
// qui s'envolent sur le toit de la mairie à l'éclair ; le chien qui court après la voiture ; un journal soulevé par
// le passage de la Comète ; le lecteur du banc ; le pompiste qui se gratte la tête ; fumée des cheminées ; l'aiguille
// du cadran de vitesse (gradué jusqu'à 88) ; la plaque « DEMAIN » ; l'affiche du cinéma « Demain, c'est hier ».
//
// ICONOGRAPHIE : cartes postales de grand-rues américaines des années 1950 (Curbside Classic : Madison, Grand Lake,
// Harvard Square…) → façades de brique à corniche et parapet, vitrines basses, stores, enseignes en drapeau, feu
// suspendu à un câble au-dessus du carrefour, poteaux et fils le long des trottoirs, voitures bicolores à ailerons.
// Library of Congress, archive John Margolies (Roadside America) → diners à bandes de couleur, pompes à globe lumineux,
// marquises de cinéma à ampoules. Détails repris des images : le feu suspendu au câble, l'enseigne de cinéma en
// drapeau au-dessus de la marquise, les pompes à globe, la voiture bicolore à ailerons, les poteaux à traverse.
import {
  THREE, V3, TL, timeline, LOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track, mod,
  world, G, BOOK, paperMat, shade, jitter, flatPiece, cardPiece, shapeOf, shapeXZ, rect, circle, symBlob, blob, uvScale,
  group, onUpdate, dropIn, blockers, hillLayers, popupBook, groundPiece, groundAt, groundUnder, foldHouse, grassTuft, scatter, popTree,
  ribbon, skyTheatre, paperSmoke, bake, patches, rod, curvedCard, tornPiece, litter, paperFlag, origamiBird, puppet, actor, posePuppet,
  makeHinge, crumpleGeo, foilMat, liveRope, foldedPeak, run, bookShots,
} from 'diorama';
import { printedPlane, printedDisc, printedMat, hingeUp, building, glowMatFor, awning } from './briques.js';
import meta from './diorama.json' with { type: 'json' };

timeline({});
seed(19551104);
const HALF = Math.PI / 2, TAU = Math.PI * 2;
// la bande du bord : hors de la couche « second » du sol, la page n'est qu'à G − 0,008 (le sol de base fait 14 mm,
// la couche 8 mm de plus). Un arbre ou une touffe posé là avec groundAt flottait de 8 mm (./diorama contacts) : on le
// pose à la vraie hauteur ; à cheval sur le bord déchiré de la couche, on le rentre dedans (sinon il s'y enfonce).
// Les arbres, eux, sont toujours rentrés sur la couche (trois étaient même hors du sol, à 2,4 cm au-dessus de la page).
const inPoly = (x, z, pts) => { let a = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) a = !a; } return a; };
function onSecond(pieces, sec, foot = .045, pull = false) {
  let cx = 0, cz = 0; sec.forEach(([x, z]) => { cx += x; cz += z; }); cx /= sec.length; cz /= sec.length;
  const ring = (x, z) => Array.from({ length: 8 }, (_, k) => [x + foot * Math.cos(k * Math.PI / 4), z + foot * Math.sin(k * Math.PI / 4)]);
  for (const g of pieces) {
    if (!g) continue;
    let { x, z } = g.position; if (groundAt(x, z) > G) continue;
    const n = ring(x, z).filter(([a, b]) => inPoly(a, b, sec)).length;
    if (n === 8) continue;
    if (!pull && n === 0 && !inPoly(x, z, sec)) { g.position.y = G - .008; continue; }
    for (let k = 0; k < 300 && ring(x, z).some(([a, b]) => !inPoly(a, b, sec)); k++) { x += (cx - x) * .01; z += (cz - z) * .01; }
    g.position.x = x; g.position.z = z; g.position.y = groundAt(x, z);
  }
}
// marque « pas un solide » (./diorama contacts) pour ce qu'un bâtisseur ajoute au monde sans le renvoyer
const nonSolide = f => { const n0 = world.children.length, r = f(); world.children.slice(n0).forEach(o => o.userData.noContact = true); return r; };
const T = { night0: 13.8, night1: 14.8, kite0: 15.4, kite1: 17.4, flash1: 16.6, point: 17.0, board: 18.0, go: 18.8, flash2: 19.9, strike: 21.55, gone: 21.62, spin1: 24.0, back: 25.0, stop: 26.4 };

// ---------------------------------------------------------------- dessins du livre (encre et or)
const SERIF = 'Georgia, "Times New Roman", serif';
const handAt = (cx, cy, a, L) => [cx + Math.sin(a) * L, cy - Math.cos(a) * L];
function boltPath(c, x0, y0, x1, y1, w) {          // éclair en zigzag, plein
  const pts = [[0, 0], [.42, .38], [.3, .42], [.78, .8], [.62, .83], [1, 1]], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
  const P = (u, v) => [x0 + (x1 - x0) * u - uy * v * w, y0 + (y1 - y0) * u + ux * v * w];
  c.beginPath(); c.moveTo(...P(0, 0));
  [[.38, 1], [.34, .1], [.78, 1.1], [.74, .2], [1, 0], [.62, -.9], [.66, 0], [.24, -1], [.28, -.1]].forEach(([u, v]) => c.lineTo(...P(u, v)));
  c.closePath(); c.fill();
}
function clockFace(c, cx, cy, r, ink, { roman = true, hm = [10, 4], paper = null } = {}) {
  c.save(); c.strokeStyle = c.fillStyle = ink;
  if (paper) { c.fillStyle = paper; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill(); c.fillStyle = ink; }
  c.lineWidth = r * .05; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke();
  c.lineWidth = r * .015; c.beginPath(); c.arc(cx, cy, r * .9, 0, TAU); c.stroke(); c.beginPath(); c.arc(cx, cy, r * .66, 0, TAU); c.stroke();
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU, l = k % 5 ? .04 : .09; c.lineWidth = k % 5 ? r * .01 : r * .025; c.beginPath(); c.moveTo(...handAt(cx, cy, a, r * .9)); c.lineTo(...handAt(cx, cy, a, r * (.9 - l))); c.stroke(); }
  if (roman) {
    const R_ = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    c.font = `${Math.round(r * .15)}px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    R_.forEach((s, k) => { const [x, y] = handAt(cx, cy, k / 12 * TAU, r * .73); c.save(); c.translate(x, y); c.rotate(k / 12 * TAU); c.fillText(s, 0, 0); c.restore(); });
  }
  const [h, m] = hm, am = m / 60 * TAU, ah = (h + m / 60) / 12 * TAU;
  c.lineCap = 'round';
  c.lineWidth = r * .06; c.beginPath(); c.moveTo(cx, cy); c.lineTo(...handAt(cx, cy, ah, r * .45)); c.stroke();
  c.lineWidth = r * .035; c.beginPath(); c.moveTo(cx, cy); c.lineTo(...handAt(cx, cy, am, r * .72)); c.stroke();
  c.beginPath(); c.arc(cx, cy, r * .05, 0, TAU); c.fill();
  c.restore();
}
function emblemClock(c, cx, cy, r, col) {            // médaillon : l'horloge à 22 h 04 traversée par l'éclair
  c.save(); c.strokeStyle = c.fillStyle = col;
  c.lineWidth = r * .03; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .93, 0, TAU); c.stroke();
  clockFace(c, cx, cy - r * .08, r * .58, col, { roman: false });
  boltPath(c, cx + r * .5, cy - r * .78, cx - r * .38, cy + r * .5, r * .13);
  c.font = `italic ${Math.round(r * .17)}px ${SERIF}`; c.textAlign = 'center'; c.fillText('1955', cx, cy + r * .76);
  c.restore();
}
function engraveTown(c, x, y, w, h, ink) {           // la grand-rue de Cedar Bend, en élévation, sous l'orage
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.6;
  const gy = y + h * .78;
  for (let yy = y + 6; yy < y + h * .5; yy += 9) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }     // ciel en trame
  c.fillStyle = '#efe6d3';
  for (const [cx, cy, s] of [[.2, .14, 1], [.55, .1, 1.3], [.85, .18, .9]]) { c.beginPath(); for (let k = 0; k < 6; k++) c.arc(x + w * (cx - .08 * s + k * .03 * s), y + h * cy + (k % 2) * 6, 26 * s, Math.PI, 0); c.fill(); c.stroke(); }
  c.fillStyle = ink; boltPath(c, x + w * .62, y + h * .16, x + w * .7, y + h * .42, 14);
  // hôtel de ville et sa tour
  const hx = x + w * .5, tw = w * .1;
  c.fillStyle = '#efe6d3'; c.fillRect(hx - tw / 2, y + h * .3, tw, gy - y - h * .3); c.strokeRect(hx - tw / 2, y + h * .3, tw, gy - y - h * .3);
  c.beginPath(); c.moveTo(hx - tw * .6, y + h * .3); c.lineTo(hx, y + h * .2); c.lineTo(hx + tw * .6, y + h * .3); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(hx, y + h * .2); c.lineTo(hx, y + h * .15); c.stroke();
  clockFace(c, hx, y + h * .38, tw * .34, ink, { roman: false, paper: '#efe6d3' });
  c.fillRect(hx - w * .2, y + h * .5, w * .4, gy - y - h * .5); c.strokeRect(hx - w * .2, y + h * .5, w * .4, gy - y - h * .5);
  c.beginPath(); c.moveTo(hx - w * .12, y + h * .5); c.lineTo(hx, y + h * .44); c.lineTo(hx + w * .12, y + h * .5); c.closePath(); c.fill(); c.stroke();
  for (let k = 0; k < 4; k++) { const px = hx - w * .09 + k * w * .06; c.beginPath(); c.moveTo(px, y + h * .52); c.lineTo(px, gy); c.stroke(); }
  // façades de la grand-rue
  [[.02, .14, .55], [.17, .14, .46], [.71, .13, .6], [.85, .13, .52]].forEach(([fx, fw, fy]) => {
    c.strokeRect(x + w * fx, y + h * fy, w * fw, gy - y - h * fy);
    for (let k = 0; k < 3; k++) c.strokeRect(x + w * (fx + .02 + k * .04), y + h * (fy + .05), w * .022, h * .05);
    c.fillRect(x + w * (fx + .01), gy - h * .1, w * (fw - .02), h * .015);
  });
  // la chaussée, la voiture et son cerf-volant
  c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, gy); c.lineTo(x + w, gy); c.stroke();
  c.lineWidth = 1.2; for (let k = 0; k < 14; k++) { c.beginPath(); c.moveTo(x + w * k / 14, gy + h * .1); c.lineTo(x + w * (k + .5) / 14, gy + h * .1); c.stroke(); }
  const cx0 = x + w * .26, cy0 = gy + h * .08;
  c.beginPath(); c.moveTo(cx0 - 40, cy0); c.lineTo(cx0 - 38, cy0 - 14); c.quadraticCurveTo(cx0 - 10, cy0 - 30, cx0 + 18, cy0 - 16); c.lineTo(cx0 + 42, cy0 - 12); c.lineTo(cx0 + 42, cy0); c.closePath(); c.fill();
  for (const dx of [-24, 26]) { c.fillStyle = '#efe6d3'; c.beginPath(); c.arc(cx0 + dx, cy0, 9, 0, TAU); c.fill(); c.fillStyle = ink; c.beginPath(); c.arc(cx0 + dx, cy0, 9, 0, TAU); c.stroke(); }
  c.beginPath(); c.moveTo(cx0 - 14, cy0 - 26); c.lineTo(cx0 - 14, cy0 - 52); c.stroke();
  const kx = x + w * .14, ky = y + h * .4; c.beginPath(); c.moveTo(cx0 - 14, cy0 - 52); c.quadraticCurveTo(kx + 30, ky + 60, kx, ky + 22); c.stroke();
  c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx + 14, ky + 16); c.lineTo(kx, ky + 44); c.lineTo(kx - 14, ky + 16); c.closePath(); c.fill();
  c.font = `italic 30px ${SERIF}`; c.textAlign = 'center'; c.fillText('Cedar Bend', x + w * .5, y + h * .96);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engraveStopped(c, x, y, w, h, ink) {        // page de fin : l'horloge arrêtée, et le cerf-volant sur le toit
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const cx = x + w * .5, cy = y + h * .46, r = Math.min(w, h) * .34;
  c.lineWidth = 1.4; for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; c.beginPath(); c.moveTo(...handAt(cx, cy, a, r * 1.08)); c.lineTo(...handAt(cx, cy, a, r * (1.25 + (k % 3) * .08))); c.stroke(); }
  clockFace(c, cx, cy, r, ink, { roman: true, paper: '#efe6d3' });
  c.lineWidth = 1.2; c.beginPath(); c.moveTo(cx + r * .2, cy - r * .5); c.lineTo(cx + r * .35, cy - r * .2); c.lineTo(cx + r * .3, cy + r * .1); c.moveTo(cx + r * .35, cy - r * .2); c.lineTo(cx + r * .6, cy - r * .1); c.stroke();   // vitre fêlée
  for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(cx - r * .7 + k * 18, cy - r * 1.05 - k * 16, 10 + k * 4, Math.PI * .2, Math.PI * 1.4); c.stroke(); }    // fumée
  const kx = x + w * .84, ky = y + h * .14;
  c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx + 16, ky + 16); c.lineTo(kx, ky + 46); c.lineTo(kx - 16, ky + 16); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(kx, ky + 46); c.bezierCurveTo(kx - 10, ky + 70, kx + 20, ky + 80, kx + 4, ky + 104); c.stroke();
  c.font = `italic 28px ${SERIF}`; c.textAlign = 'center'; c.fillText('22 h 04', cx, y + h * .95);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}

popupBook({
  title: meta.titre, subtitle: meta.sousTitre,
  // la page lue juste avant que la double page ne se dresse : ce qu'on va voir (140 signes au plus)
  intro: "Sur la grand-rue d'une petite ville, l'orage monte. Une inventrice lance sa voiture bricolée et attend que la foudre frappe son cerf-volant.",
  cloth: meta.livre.toile, gold: meta.livre.or, ground: '#6f7b5f', emblem: emblemClock, frontispiece: engraveTown,
  fin: {
    title: 'Fin',
    text: `Deux traînées de feu fumaient encore sur la grand-rue quand la Comète reparut au bout de Main Street, le pare-brise constellé de confettis d'une fête qui n'avait pas encore eu lieu. Edna Mayhew n'était partie que quelques secondes.

L'horloge de l'hôtel de ville, elle, ne s'est jamais remise en marche. Ses aiguilles marquent toujours 22 h 04, et les habitants de Cedar Bend ont fini par l'aimer ainsi.

Tommy retrouva le cerf-volant le lendemain sur le toit du diner, la ficelle encore tiède. Il le garda : on ne sait jamais quand il faudra repartir.`,
    caption: 'Un clin d’œil de papier à « Retour vers le futur » (1985). La ville, ses habitants et la machine sont inventés.',
    illustration: engraveStopped,
  },
});

// ---------------------------------------------------------------- le sol de la ville, collé sur la page
const sec = blob(0, .1, 4.15, 2.85, 120, .7, 8.1);
groundPiece({ pts: symBlob(4.6, 3.2), color: '#4f5d38', second: { pts: sec, color: '#64733f' } });

// ---------------------------------------------------------------- Main Street : la chaussée se déroule, trottoirs et parvis
const ST = { z: .62, hw: .3, x0: -4.35, x1: 4.35 };
const street = ribbon([[ST.x0, ST.z], [-1.5, ST.z], [1.5, ST.z], [ST.x1, ST.z]], { width: () => ST.hw, color: '#46474f', t0: 6.0, t1: 7.6, thick: .012 });
hillLayers.push({ pts: [[ST.x0, ST.z - ST.hw], [ST.x1, ST.z - ST.hw], [ST.x1, ST.z + ST.hw], [ST.x0, ST.z + ST.hw]], top: street.top });
const STY = street.top;
const LANE = .76;                                    // la Comète roule vers +x sur la voie sud
// pavés de trottoir (dalles à joints), bordure plus claire, et parvis de l'hôtel de ville
function pavement(x0, x1, z0, z1, col, t0, joint = .14) {
  const g = group(); const y = G - .002, th = .011;
  g.add(flatPiece(shapeXZ([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]), col, th));
  uvScale(3);
  for (let x = x0 + joint; x < x1 - .02; x += joint) { const j = flatPiece(shapeXZ([[x - .003, z0 + .004], [x + .003, z0 + .004], [x + .003, z1 - .004], [x - .003, z1 - .004]]), shade(col, .78), .0012, null, { cut: false }); j.position.y = th + .0003; g.add(j); }
  uvScale(1);
  g.position.y = y; bake(g); dropIn(g, t0, .5, .6, .03);
  hillLayers.push({ pts: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], top: y + th + .0016 });
  return y + th;
}
const SWN = pavement(-4.15, 4.15, .05, ST.z - ST.hw, '#b3ada1', 7.0);
const SWS = pavement(-4.15, 4.15, ST.z + ST.hw, 1.17, '#b3ada1', 7.25);
pavement(-.66, .66, -.42, .05, '#c2b9a6', 7.5, .12);
// ligne médiane en tirets et passage piéton devant la mairie
{
  const g = group();
  for (let x = -4.15; x < 4.15; x += .2) { if (Math.abs(x) < .3) continue; const d = flatPiece(rect(x, -.005, x + .1, .005), '#e3cf84', .0014, null, { cut: false }); d.position.set(0, STY + .0003, ST.z); g.add(d); }
  for (const x of [-.28, .28]) { const d = flatPiece(rect(x - .012, -ST.hw + .01, x + .012, ST.hw - .01), '#ece6d6', .0014, null, { cut: false }); d.position.set(0, STY + .0003, ST.z); g.add(d); }
  for (const x of [-2.1, 2.9]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, .0016, 20), paperMat('#2f3036')); m.position.set(x, STY + .0011, ST.z + .14); g.add(m); }   // regards d'égout
  bake(g); onUpdate(t => { g.visible = t > 7.75; });
}

// ---------------------------------------------------------------- ciel d'orage : lune pâle dans sa fente, nuages sombres
skyTheatre({
  t0: 7.0, skyGlow: .3, sky: ['#1c2038', '#2c3154', '#464a70', '#6f6a88', '#a98c9a'], ranges: ['#343a5a', '#454b6a'], rangeH: [.25, .65],
  sun: { color: '#efe4c4', rays: null, pos: [-3.3, 2.5] }, clouds: 7, cloudCol: ['#565a74', '#787b92'],
});

// ---------------------------------------------------------------- le quartier derrière la grand-rue
const houses = [[-3.65, -1.6, .15, '#d9c9a3', '#5a4848'], [-2.45, -2.35, -.12, '#b9c7cf', '#3f4a5a'], [-1.25, -1.75, .08, '#e0b9a0', '#4f3f3f'],
  [1.3, -1.8, -.1, '#cdd3b0', '#5a4848'], [2.5, -2.35, .14, '#e6d7b4', '#3f4a5a'], [3.6, -1.55, -.2, '#c9b3c6', '#4f3f3f']];
houses.forEach(([x, z, rot, wall, roof], i) => {
  const hs = foldHouse({ x, z, w: .34, d: .3, h: .19, rh: .12, wall, roof, rot, t0: 8.3 + i * .18, door: '#6b4632' });
  if (i % 2 === 0) paperSmoke(t => hs.chimneyTop(), { t0: 10.6 + i * .2, count: 6, rise: .45, size: .026, color: '#cfcfd6', cycles: 8, drift: [.28, .05] });
});
// château d'eau sur ses quatre pieds, cuve imprimée au nom de la ville
{
  const wx = -.2, wz = -2.75, g = group(); g.position.set(wx, groundAt(wx, wz), wz);
  const legs = group(g); uvScale(4);
  for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    rod(legs, [a * .1, 0, b * .1], [a * .055, .62, b * .055], .007, '#6e6a66');
    rod(legs, [a * .1, .005, b * .1], [a * .1, .005, b * .1 + .001], .016, '#6e6a66');
  }
  for (const y of [.18, .4]) { const k = 1 - y / .62 * .45; for (const [a, b, c2, d] of [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]]) rod(legs, [a * .1 * k, y, b * .1 * k], [c2 * .1 * k, y, d * .1 * k], .0025, '#5e5a56'); }
  rod(legs, [.06, .03, .06], [.06, .6, .06], .003, '#8f8a84');    // échelle
  uvScale(1);
  bake(legs);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .16, 40, 1, true), printedMat(.82, .16, (c, W, H) => {
    c.fillStyle = '#bfc4c6'; c.fillRect(0, 0, W, H); c.fillStyle = '#a7adb0'; for (let k = 0; k < 12; k++) c.fillRect(k * W / 12, 0, 2, H);
    c.fillStyle = '#2d3e57'; c.font = `bold ${Math.round(H * .34)}px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('CEDAR BEND', W * .25, H * .5); c.fillText('CEDAR BEND', W * .75, H * .5);
  }, { px: 1024 }));
  tank.position.y = .7; tank.castShadow = true; g.add(tank);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(.13, 40), paperMat('#9ea3a6')); bottom.rotation.x = HALF; bottom.position.y = .62; g.add(bottom);
  const lid = new THREE.Mesh(new THREE.ConeGeometry(.145, .09, 40), paperMat('#7f8c8f', { flatShading: true })); lid.position.y = .825; lid.castShadow = true; g.add(lid);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(.012, 12, 8), paperMat('#7f8c8f')); ball.position.y = .875; g.add(ball);
  const top = group(g); [tank, bottom, lid, ball].forEach(m => top.add(m));
  dropIn(legs, 9.0, .6, .8, .05); dropIn(top, 9.5, .6, .9, .04);
  blockers.push({ x: wx, z: wz, r: .2 });
  g.userData.coulisses = { nom: 'Le château d’eau', note: 'Quatre pieds de fil croisillonnés, une échelle, la cuve imprimée « CEDAR BEND » sous son couvercle conique.' };
}

// ---------------------------------------------------------------- la tour de l'horloge
const TW = { x: 0, z: -.72, s: .24, H: .84 };
const towerG = group(); towerG.position.set(TW.x, groundUnder(TW.x, TW.z, .3) + .001, TW.z);
const STONE = '#d9c7a1', STONE2 = shade(STONE, .82), SLATE = ['#3e4558', '#4a5266'];
let clockHands = null;
for (let i = 0; i < 4; i++) {
  const a = i * HALF, s = TW.s, th = .01, ww = i % 2 ? s - 2 * th : s, d = s / 2 - th / 2;
  hingeUp(towerG, Math.sin(a) * d, 0, Math.cos(a) * d, a, 8.4 + [0, .15, .3, .1][i], c => {
    const L = k => th / 2 + .0006 + k * .0026;
    c.add(cardPiece(rect(-ww / 2, 0, ww / 2, TW.H), STONE, th));
    const dec = (shp, col, k, t = .0016) => { const m = cardPiece(shp, col, t, null, { cut: false }); m.position.z = L(k) + t / 2 - .0008; c.add(m); return m; };
    dec(rect(-ww / 2, 0, ww / 2, .06), STONE2, 0, .004);                                     // soubassement
    for (let y = .08; y < .5; y += .06) for (const sx of [-1, 1]) dec(rect(sx * ww / 2 - (sx > 0 ? .03 : -.0), y, sx * ww / 2 + (sx > 0 ? 0 : .03), y + .028), STONE2, 0, .003);   // chaînage d'angle
    for (const y of [.5, .71, .82]) dec(rect(-ww / 2 - .004, y, ww / 2 + .004, y + .014), shade(STONE, .7), 0, .006);   // corniches en saillie
    // abat-sons du beffroi : deux baies cintrées sombres, lames claires
    for (const sx of [-.05, .05]) {
      const arch = shapeOf([[sx - .03, .735], [sx + .03, .735], [sx + .03, .775], ...Array.from({ length: 7 }, (_, k) => [sx + .03 * Math.cos(k / 6 * Math.PI), .775 + .03 * Math.sin(k / 6 * Math.PI)]), [sx - .03, .775]]);
      dec(arch, '#231f2b', 0);
      for (let k = 0; k < 4; k++) dec(rect(sx - .026, .742 + k * .011, sx + .026, .746 + k * .011), '#8d8676', 1, .0012);
    }
    if (i === 0) {                                                                            // le cadran sur la grand-rue
      dec(rect(-.1, .52, .1, .705), '#efe3c4', 0);
      const face = printedDisc(.074, (cc, W) => { clockFace(cc, W / 2, W / 2, W * .47, '#2a211b', { roman: true, paper: '#f4ecd8', hm: [0, 0] }); cc.fillStyle = '#f4ecd8'; cc.beginPath(); cc.arc(W / 2, W / 2, W * .2, 0, TAU); cc.fill(); });
      face.position.set(0, .612, L(1) + .0005); c.add(face);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(.076, .004, 8, 48), foilMat('#c9a441', { metal: .8 })); rim.position.set(0, .612, L(1) + .002); c.add(rim);
      const hands = new THREE.Group(); hands.position.set(0, .612, L(2) + .003); c.add(hands);
      uvScale(6);
      const mk = (pts, z) => { const g = new THREE.Group(); const m = cardPiece(shapeOf(pts), '#1d1a1f', .0016, null, { cut: false }); m.position.z = z; g.add(m); hands.add(g); return g; };
      const hourH = mk([[-.0045, -.01], [.0045, -.01], [.003, .03], [.0065, .036], [0, .046], [-.0065, .036], [-.003, .03]], 0);
      const minH = mk([[-.003, -.014], [.003, -.014], [.002, .056], [0, .066], [-.002, .056]], .0022);
      uvScale(1);
      const pin = new THREE.Mesh(new THREE.SphereGeometry(.0045, 10, 6), foilMat('#c9a441')); pin.position.z = .004; hands.add(pin);
      clockHands = { hourH, minH };
      return [hands];
    }
    const ocu = dec(circle(.04, 0, .612), '#efe3c4', 0); dec(circle(.028, 0, .612), '#000', 1, .0016).material = [glowMatFor(0xffd890), glowMatFor(0xffd890)];
    return [];
  });
}
// toit pyramidal en ardoise : quatre triangles qui se referment, puis le paratonnerre et la girouette
{
  const g = new THREE.Group(); g.position.y = TW.H + .002; towerG.add(g);
  const ap = TW.s / 2 + .012, hp = .2, slant = Math.hypot(ap, hp), fin = Math.PI - Math.atan2(hp, ap), folds = [];
  for (let i = 0; i < 4; i++) {
    const a = i * HALF, f = makeHinge(g, Math.sin(a) * ap, 0, Math.cos(a) * ap, Math.sin(a), Math.cos(a));
    f.add(flatPiece(shapeOf([[-ap, 0], [ap, 0], [0, slant]]), SLATE[i % 2], .008));
    for (let r = 0; r < 4; r++) { const y0 = r * slant / 5 + .01, k0 = 1 - y0 / slant, k1 = 1 - (y0 + .012) / slant; const b = flatPiece(shapeOf([[-ap * k0 + .004, y0], [ap * k0 - .004, y0], [ap * k1 - .004, y0 + .012], [-ap * k1 + .004, y0 + .012]]), shade(SLATE[i % 2], .75), .002, null, { cut: false }); b.position.y = -.0025; f.add(b); }
    bake(f); folds.push(f);
  }
  onUpdate(t => { g.visible = t > 9.5; folds.forEach((f, i) => f.rotation.x = fin * easeInOut(life(t, 9.5 + i * .1, 10.4 + i * .1))); });
  const rodG = new THREE.Group(); rodG.position.y = TW.H + hp; towerG.add(rodG);
  rod(rodG, [0, -.01, 0], [0, .16, 0], .0028, '#c9a441', { metal: true });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(.009, 12, 8), foilMat('#d8b25c', { metal: .85 })); ball.position.y = .1; rodG.add(ball);
  const vane = new THREE.Group(); vane.position.y = .125; rodG.add(vane);                 // girouette en coq de laiton
  uvScale(6); vane.add(cardPiece(shapeOf([[-.035, -.004], [.03, -.004], [.045, 0], [.03, .004], [-.02, .004], [-.03, .016], [-.04, .016]]), '#b8913a', .002)); uvScale(1);
  for (const [a, l] of [[0, 'N'], [HALF, 'E']]) rod(rodG, [Math.cos(a) * -.025, .085, Math.sin(a) * -.025], [Math.cos(a) * .025, .085, Math.sin(a) * .025], .0012, '#c9a441', { metal: true });
  onUpdate(t => { const p = life(t, 10.7, 11.2); rodG.visible = p > 0; rodG.scale.y = Math.max(.01, spring(p)); vane.rotation.y = .6 + .25 * osc(step12(t), .8); });
}
blockers.push({ x: TW.x, z: TW.z, r: .2 });

// ---------------------------------------------------------------- l'hôtel de ville (brique rouge, portique à fronton)
const HALL = { x: 0, z: -.695, w: 1.15, d: .55, h: .34 };
building(world, {
  ...HALL, parapet: .03, wall: '#a9533c', t0: 9.3, upper: true, vent: false,
  hole: [TW.x - HALL.x - TW.s / 2 - .004, TW.x - HALL.x + TW.s / 2 + .004, TW.z - HALL.z - TW.s / 2 - .004, TW.z - HALL.z + TW.s / 2 + .004],
  front: (c, L) => {
    for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) {     // hautes fenêtres du rez-de-chaussée
      const wx = sx * (.36 + k * .12);
      const fr = cardPiece(rect(wx - .03, .05, wx + .03, .17), '#e9e1cf', .0016, null, { cut: false }); fr.position.z = L(0); c.add(fr);
      const gl = cardPiece(rect(wx - .023, .057, wx + .023, .163), '#000', .0016, glowMatFor(0xffd27f), { cut: false }); gl.position.z = L(1); c.add(gl);
    }
    const door = cardPiece(rect(-.05, 0, .05, .16), '#5a3426', .0016, null, { cut: false }); door.position.z = L(0); c.add(door);
    const fan = cardPiece(shapeOf(Array.from({ length: 9 }, (_, k) => [.05 * Math.cos(k / 8 * Math.PI), .16 + .05 * Math.sin(k / 8 * Math.PI)])), '#000', .0016, glowMatFor(0xffd27f), { cut: false }); fan.position.z = L(0); c.add(fan);
    return [];
  },
});
// portique : quatre colonnes, entablement imprimé, fronton — se dresse d'un bloc devant la façade
const HF = HALL.z + HALL.d / 2;
hingeUp(world, 0, G + .009 + .036 + .0005, HF + .065, 0, 10.4, c => {
  uvScale(4);
  for (const x of [-.25, -.11, .11, .25]) { rod(c, [x, 0, 0], [x, .27, 0], .014, '#ece3cf'); const cap = cardPiece(rect(x - .02, .265, x + .02, .278), '#e3d8c0', .03); c.add(cap); const base = cardPiece(rect(x - .02, 0, x + .02, .012), '#e3d8c0', .03); c.add(base); }
  c.add(cardPiece(rect(-.31, .278, .31, .325), '#ece3cf', .03));
  const frieze = printedPlane(.5, .03, (cc, W, H) => { cc.fillStyle = '#ece3cf'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#3b2f28'; cc.font = `${Math.round(H * .7)}px ${SERIF}`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText('HÔTEL  DE  VILLE', W / 2, H * .55); }, { px: 1024 });
  frieze.position.set(0, .3, .0155); c.add(frieze);
  c.add(cardPiece(shapeOf([[-.34, .325], [.34, .325], [0, .43]]), '#e6dcc6', .03));
  const tymp = cardPiece(shapeOf([[-.27, .336], [.27, .336], [0, .416]]), '#d6c9ad', .002, null, { cut: false }); tymp.position.z = .0165; c.add(tymp);
  const ocu = cardPiece(circle(.022, 0, .368), '#3b2f28', .002, null, { cut: false }); ocu.position.z = .018; c.add(ocu);
  const roofP = flatPiece(rect(-.33, 0, .33, .065), '#4b4748', .006); roofP.position.set(0, .325, 0); c.add(roofP);   // toit du portique, jusqu'à la façade
  uvScale(1);
  return [frieze];
}, { dur: .8 });
// podium du portique et trois marches de pierre
{
  const top0 = G - .002 + .011 + .0004;
  const pod = flatPiece(rect(-.36, -(HF + .1), .36, -HF), '#d3c8b3', .036); pod.position.y = top0; world.add(pod); dropIn(pod, 9.9, .4, .4, .02);
  for (let k = 0; k < 3; k++) {
    const st = flatPiece(rect(-.34 + k * .02, -(HF + .1 + .04 * (3 - k)), .34 - k * .02, -(HF + .1)), shade('#d3c8b3', 1 - k * .05), .012);
    st.position.y = top0 + k * .012 + .0003 * k; world.add(st); dropIn(st, 10.0 + k * .08, .4, .4, .02);
  }
  hillLayers.push({ pts: [[-.36, HF], [.36, HF], [.36, HF + .1], [-.36, HF + .1]], top: top0 + .036 });
}
paperFlag(-.5, -.3, 11.4, { colors: ['#b8372c', '#f2ede2', '#b8372c', '#f2ede2', '#b8372c', '#f2ede2', '#2d3e6e'], vertical: false, w: .15, h: .09, pole: .56, cycles: 40, dir: 0 });

// ---------------------------------------------------------------- les façades de la grand-rue
const FZ = .045;
function shopFront(c, L, { w, h, sign, signBg, signInk, glass = 0xffd28a, awn, t0, door = '#3a2a24' }) {
  const keep = [];
  for (const sx of [-1, 1]) {                                                      // deux vitrines et leur soubassement
    const x0 = sx < 0 ? -w / 2 + .03 : .06, x1 = sx < 0 ? -.06 : w / 2 - .03;
    const fr = cardPiece(rect(x0 - .006, .02, x1 + .006, .14), '#2d2a2a', .0016, null, { cut: false }); fr.position.z = L(0); c.add(fr);
    const gl = cardPiece(rect(x0, .03, x1, .134), '#000', .0016, glowMatFor(glass), { cut: false }); gl.position.z = L(1); c.add(gl);
    const mu = cardPiece(rect((x0 + x1) / 2 - .002, .03, (x0 + x1) / 2 + .002, .134), '#2d2a2a', .0016, null, { cut: false }); mu.position.z = L(2); c.add(mu);
    const kick = cardPiece(rect(x0 - .006, 0, x1 + .006, .02), shade('#2d2a2a', 1.4), .003); kick.position.z = L(0) + .001; c.add(kick);
  }
  const dr = cardPiece(rect(-.04, 0, .04, .15), door, .0016, null, { cut: false }); dr.position.z = L(0); c.add(dr);
  const dg = cardPiece(rect(-.028, .075, .028, .135), '#000', .0016, glowMatFor(glass), { cut: false }); dg.position.z = L(1); c.add(dg);
  const knob = cardPiece(circle(.004, .028, .07), '#d8b25c', .0016, null, { cut: false }); knob.position.z = L(2); c.add(knob);
  const sg = printedPlane(w * .86, .042, (cc, W, H) => {
    cc.fillStyle = signBg; cc.fillRect(0, 0, W, H); cc.strokeStyle = signInk; cc.lineWidth = H * .06; cc.strokeRect(H * .08, H * .08, W - H * .16, H - H * .16);
    cc.fillStyle = signInk; cc.font = `bold ${Math.round(H * .56)}px ${SERIF}`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText(sign, W / 2, H * .54);
  }, { px: 1024 });
  const board = cardPiece(rect(-w * .44, .2 - .025, w * .44, .2 + .025), shade(signBg, .7), .004); board.position.z = L(0) + .001; c.add(board);
  sg.position.set(0, .2, L(1) + .002); c.add(sg); keep.push(sg);
  if (awn) keep.push(awning(c, { y: .175, z: L(0) + .002, w: w * .86, depth: .075, slope: .5, cols: awn, t0 }));
  return keep;
}
building(world, { x: -3.55, z: FZ - .22, w: .62, d: .44, h: .34, upperY: .245, wall: '#93483a', t0: 9.6,
  front: (c, L) => shopFront(c, L, { w: .62, h: .34, sign: 'QUINCAILLERIE', signBg: '#1f3b5a', signInk: '#efe6d3', awn: ['#2f5d4a', '#efe6d3'], t0: 10.6 }) });
building(world, { x: -1.55, z: FZ - .2, w: .5, d: .4, h: .33, upperY: .245, wall: '#7f8f6a', t0: 9.9,
  front: (c, L) => {
    const keep = shopFront(c, L, { w: .5, h: .33, sign: 'BARBIER', signBg: '#efe6d3', signInk: '#7a2b2b', awn: null, t0: 0 });
    // enseigne de barbier : cylindre rayé qui tourne sur sa potence
    const pole = new THREE.Group(); pole.position.set(.17, .06, L(0) + .022); c.add(pole);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .085, 20), printedMat(.07, .085, (cc, W, H) => {
      cc.fillStyle = '#f2ede2'; cc.fillRect(0, 0, W, H);
      for (let k = -6; k < 10; k++) { cc.fillStyle = k % 2 ? '#b8372c' : '#2d4e8a'; cc.beginPath(); cc.moveTo(k * W / 4, H); cc.lineTo(k * W / 4 + W / 8, H); cc.lineTo(k * W / 4 + W / 8 + W, 0); cc.lineTo(k * W / 4 + W, 0); cc.closePath(); cc.fill(); }
    }, { px: 256 }));
    cyl.position.y = .05; pole.add(cyl);
    for (const y of [.004, .096]) { const cap = new THREE.Mesh(new THREE.SphereGeometry(.013, 14, 8), foilMat('#d8dbe0')); cap.scale.y = .5; cap.position.y = y; pole.add(cap); }
    rod(pole, [0, .05, -.02], [0, .05, 0], .002, '#2d2a2a');
    onUpdate(t => { cyl.rotation.y = -cyc(step12(t), 24) * TAU; });
    return [...keep, pole];
  } });
building(world, { x: 2.45, z: FZ - .21, w: .55, d: .42, h: .34, upperY: .245, wall: '#5e8191', t0: 10.5,
  front: (c, L) => shopFront(c, L, { w: .55, h: .34, sign: 'DISQUES · RADIOS', signBg: '#efe6d3', signInk: '#b8372c', awn: ['#d9a43a', '#efe6d3'], t0: 11.3 }) });
building(world, { x: 3.4, z: FZ - .22, w: .56, d: .44, h: .36, upperY: .255, wall: '#c2ac83', t0: 10.8,
  front: (c, L) => shopFront(c, L, { w: .56, h: .36, sign: 'PHARMACIE · SODAS', signBg: '#2d4e8a', signInk: '#f2ede2', awn: ['#b8372c', '#efe6d3'], t0: 11.6 }) });

// le cinéma Rialto : façade jaune Art déco, marquise à ampoules, enseigne en drapeau
building(world, { x: -2.6, z: FZ - .25, w: .62, d: .5, h: .42, parapet: .07, wall: '#d4ad5a', t0: 9.3, upper: false,
  front: (c, L) => {
    const keep = [];
    const ent = cardPiece(rect(-.12, 0, .12, .14), '#000', .0016, glowMatFor(0xffc070), { cut: false }); ent.position.z = L(0); c.add(ent);
    for (const x of [-.06, 0, .06]) { const m = cardPiece(rect(x - .002, 0, x + .002, .14), '#7a2b2b', .0016, null, { cut: false }); m.position.z = L(1); c.add(m); }
    // bandes verticales Art déco
    for (const x of [-.23, -.17, .17, .23]) { const b = cardPiece(rect(x - .01, .26, x + .01, .45), shade('#d4ad5a', .78), .003); b.position.z = L(0) + .0005; c.add(b); }
    const poster = (x, title, sub, bg) => {
      const fr = cardPiece(rect(x - .045, .015, x + .045, .135), '#2d2a2a', .0016, null, { cut: false }); fr.position.z = L(0); c.add(fr);
      const pp = printedPlane(.078, .108, (cc, W, H) => {
        cc.fillStyle = bg; cc.fillRect(0, 0, W, H); cc.fillStyle = '#f4ecd8'; cc.textAlign = 'center';
        cc.font = `bold ${Math.round(W * .13)}px ${SERIF}`; title.split('|').forEach((s, k) => cc.fillText(s, W / 2, H * (.2 + k * .12)));
        cc.beginPath(); cc.arc(W / 2, H * .62, W * .2, 0, TAU); cc.fill(); cc.fillStyle = bg; boltPath(cc, W * .6, H * .45, W * .4, H * .8, W * .06);
        cc.fillStyle = '#f4ecd8'; cc.font = `${Math.round(W * .085)}px ${SERIF}`; cc.fillText(sub, W / 2, H * .93);
      }, { px: 256 });
      pp.position.set(x, .075, L(1) + .0008); c.add(pp); keep.push(pp);
    };
    poster(-.2, "L'HOMME|QUI ARRIVAIT|DEMAIN", 'EN COULEURS', '#2d4e8a');
    poster(.2, 'ORAGE|SUR LA|VILLE', 'CE SOIR', '#7a2b2b');
    // marquise : boîte en saillie au-dessus de l'entrée, texte imprimé et rangée d'ampoules ; se déplie
    const mq = new THREE.Group(); mq.position.set(0, .17, L(0) + .002); c.add(mq);
    const box = new THREE.Group(); mq.add(box);
    box.add(cardPiece(rect(-.24, 0, .24, .07), '#7a2b2b', .006));                                 // dos
    const top = flatPiece(rect(-.25, -.1, .25, 0), '#5a1f22', .006); top.position.y = .07; box.add(top);
    const bot = flatPiece(rect(-.24, -.095, .24, 0), '#e8d9b0', .004); bot.position.y = -.002; box.add(bot);
    for (const s of [-1, 1]) { const sd = cardPiece(rect(0, 0, .095, .07), '#7a2b2b', .006); sd.rotation.y = -HALF; sd.position.x = s * .24; box.add(sd); }
    const txt = printedPlane(.46, .058, (cc, W, H) => {
      cc.fillStyle = '#f4ecd8'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#1d1a1f'; cc.textAlign = 'center'; cc.textBaseline = 'middle';
      cc.font = `bold ${Math.round(H * .32)}px Arial, sans-serif`; cc.fillText('CE SOIR · 22 H', W / 2, H * .3); cc.fillText("DEMAIN, C'EST HIER", W / 2, H * .72);
    }, { px: 1024, glow: '#fff1c8' });
    txt.position.set(0, .035, .099); box.add(txt);
    const bulbM = glowMatFor(0xffe2a0);
    for (let k = 0; k < 15; k++) for (const y of [.004, .066]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.0035, 8, 6), bulbM); b.position.set(-.225 + k * .032, y, .1); box.add(b); }
    bake(box, { skip: [txt] });
    onUpdate(t => { const p = life(t, 10.9, 11.6); mq.visible = p > 0; mq.rotation.x = -HALF * (1 - spring(p, 4, 9)); });
    keep.push(mq);
    // enseigne en drapeau RIALTO, qui pivote comme une porte
    const blade = new THREE.Group(); blade.position.set(0, .27, L(0) + .003); c.add(blade);
    const bi = new THREE.Group(); blade.add(bi);
    bi.add(cardPiece(shapeOf([[0, 0], [.1, 0], [.11, .2], [.06, .26], [0, .24]]), '#7a2b2b', .006));
    const draw = (cc, W, H) => { cc.fillStyle = '#7a2b2b'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#f9e3a6'; cc.font = `bold ${Math.round(W * .52)}px Arial, sans-serif`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; 'RIALTO'.split('').forEach((s, k) => cc.fillText(s, W / 2, H * (.1 + k * .16))); };
    for (const s of [1, -1]) { const f = printedPlane(.06, .2, draw, { px: 128, glow: '#ffd27a' }); f.position.set(.05, .11, s * .0035); if (s < 0) f.rotation.y = Math.PI; bi.add(f); }
    bake(bi, { skip: bi.children.filter(m => m.geometry.type === 'PlaneGeometry') });
    onUpdate(t => { const p = life(t, 11.1, 11.7); blade.visible = p > 0; blade.rotation.y = -HALF * spring(p, 4, 9); });
    keep.push(blade);
    return keep;
  } });

// le diner de Lou : bandes rouges, longue rangée de fenêtres, enseigne au néon sur le toit
const DIN = { x: 1.35, z: FZ - .18, w: .8, d: .36, h: .18 };
const din = building(world, { ...DIN, parapet: .03, wall: '#cdd4d6', side: '#b9c1c4', t0: 10.2, upper: false, roof: '#6a6f73', vent: false,
  front: (c, L) => {
    for (const [y0, y1] of [[.0, .028], [.145, .162]]) { const b = cardPiece(rect(-DIN.w / 2, y0, DIN.w / 2, y1), '#b8372c', .0016, null, { cut: false }); b.position.z = L(0); c.add(b); }
    const st = cardPiece(rect(-DIN.w / 2, .034, DIN.w / 2, .04), '#e9ecee', .0016, null, { cut: false }); st.position.z = L(0); c.add(st);
    const gl = cardPiece(rect(-DIN.w / 2 + .03, .055, DIN.w / 2 - .03, .132), '#000', .0016, glowMatFor(0xfff0c8), { cut: false }); gl.position.z = L(0); c.add(gl);
    for (let k = 0; k <= 12; k++) { const x = -DIN.w / 2 + .03 + k * (DIN.w - .06) / 12; const m = cardPiece(rect(x - .003, .055, x + .003, .132), '#e9ecee', .0016, null, { cut: false }); m.position.z = L(1); c.add(m); }
    const dr = cardPiece(rect(-.035, 0, .035, .135), '#b8372c', .0016, null, { cut: false }); dr.position.z = L(1); c.add(dr);
    const dg = cardPiece(rect(-.025, .06, .025, .125), '#000', .0016, glowMatFor(0xfff0c8), { cut: false }); dg.position.z = L(2); c.add(dg);
    const sg = printedPlane(.22, .028, (cc, W, H) => { cc.fillStyle = '#e9ecee'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#b8372c'; cc.font = `italic bold ${Math.round(H * .7)}px ${SERIF}`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText('Chez Lou', W / 2, H * .55); }, { px: 512 });
    sg.position.set(0, .2, L(2) + .005); c.add(sg);
    return [sg];
  } });
{ // enseigne au néon sur deux montants
  const g = group(); g.position.set(DIN.x - .12, groundUnder(DIN.x, DIN.z, DIN.w, DIN.d) + .001 + DIN.h + .006, DIN.z + .06);
  uvScale(4); for (const x of [-.13, .13]) rod(g, [x, 0, 0], [x, .05, 0], .003, '#3a3a40'); uvScale(1);
  const board = printedPlane(.34, .075, (cc, W, H) => {
    cc.fillStyle = '#1d1a24'; cc.fillRect(0, 0, W, H); cc.strokeStyle = '#ff7a6a'; cc.lineWidth = H * .05; cc.strokeRect(H * .1, H * .1, W - H * .2, H - H * .2);
    cc.fillStyle = '#ffd9a0'; cc.font = `bold ${Math.round(H * .58)}px Arial, sans-serif`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText('DINER · 24 H', W / 2, H * .56);
  }, { px: 512, glow: '#ffb27a' });
  board.position.y = .087; g.add(board);
  const back = cardPiece(rect(-.172, .049, .172, .126), '#2b2833', .004); back.position.z = -.003; g.add(back);
  onUpdate(t => { const p = life(t, 11.0, 11.5); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); });
}

// ---------------------------------------------------------------- la station-service (de l'autre côté de la rue)
{
  const gx = -3.25, gz = 1.8;
  building(world, { x: gx, z: gz, w: .46, d: .3, h: .17, rot: Math.PI, parapet: .04, wall: '#efe9dc', side: '#e1dbcd', t0: 11.0, upper: false, vent: false,
    front: (c, L) => {
      const gd = cardPiece(rect(-.2, 0, -.04, .13), '#c9c3b5', .0016, null, { cut: false }); gd.position.z = L(0); c.add(gd);
      for (let k = 0; k < 5; k++) { const l = cardPiece(rect(-.2, .02 + k * .024, -.04, .023 + k * .024), '#a9a395', .0016, null, { cut: false }); l.position.z = L(1); c.add(l); }
      const of = cardPiece(rect(.02, .04, .19, .12), '#000', .0016, glowMatFor(0xfff0c8), { cut: false }); of.position.z = L(0); c.add(of);
      const band = cardPiece(rect(-.23, .14, .23, .17), '#b8372c', .0016, null, { cut: false }); band.position.z = L(0); c.add(band);
      const sg = printedPlane(.36, .024, (cc, W, H) => { cc.fillStyle = '#b8372c'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#f2ede2'; cc.font = `bold ${Math.round(H * .68)}px Arial, sans-serif`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText('GARAGE · STATION', W / 2, H * .55); }, { px: 1024 });
      sg.position.set(0, .155, L(1) + .001); c.add(sg);
      return [sg];
    } });
  // îlot et deux pompes à globe lumineux
  const isl = flatPiece(rect(-.32, -.05, .32, .05), '#c8c1b2', .014); isl.position.set(gx, G - .002, 1.42); world.add(isl); dropIn(isl, 11.4, .4, .4, .02);
  hillLayers.push({ pts: [[gx - .32, 1.37], [gx + .32, 1.37], [gx + .32, 1.47], [gx - .32, 1.47]], top: G + .0125 });
  [-.15, .15].forEach((dx, i) => {
    const p = group(); p.position.set(gx + dx, G + .012, 1.42);
    const body = new THREE.Mesh(new THREE.BoxGeometry(.045, .12, .036), paperMat(i ? '#2d4e8a' : '#b8372c')); body.position.y = .06; body.castShadow = true; p.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(.05, .02, .04), paperMat('#efe9dc')); head.position.y = .128; p.add(head);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(.019, 16, 10), glowMatFor(0xfff4d8)); globe.position.y = .155; p.add(globe);
    const dial = printedPlane(.03, .03, (cc, W, H) => { cc.fillStyle = '#f4ecd8'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#1d1a1f'; cc.font = `bold ${Math.round(H * .22)}px Arial`; cc.textAlign = 'center'; cc.fillText('GALLONS', W / 2, H * .3); cc.fillText('0 2 4', W / 2, H * .62); cc.fillText('¢ 29', W / 2, H * .9); }, { px: 128 });
    dial.position.set(0, .085, -.0185); dial.rotation.y = Math.PI; p.add(dial);
    const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.023, .08, 0), V3(.04, .04, 0), V3(.034, .012, .01), V3(.026, .06, .018)]), 16, .0025, 6), paperMat('#1d1a1f')); p.add(hose);
    dropIn(p, 11.6 + i * .15, .5, .5, .03);
  });
  // panneau rond ESSENCE sur son mât
  const sp = group(); sp.position.set(-3.8, groundAt(-3.8, 1.3), 1.3);
  uvScale(4); rod(sp, [0, 0, 0], [0, .44, 0], .006, '#3a3a40'); uvScale(1);
  for (const s of [1, -1]) { const d = printedDisc(.06, (cc, W) => { cc.fillStyle = '#efe9dc'; cc.beginPath(); cc.arc(W / 2, W / 2, W / 2, 0, TAU); cc.fill(); cc.fillStyle = '#b8372c'; cc.beginPath(); cc.arc(W / 2, W / 2, W * .44, 0, TAU); cc.fill(); cc.fillStyle = '#efe9dc'; cc.font = `bold ${Math.round(W * .17)}px Arial`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText('ESSENCE', W / 2, W / 2); }, { px: 256, glow: '#ffc8a0' }); d.position.set(0, .48, s * .004); if (s < 0) d.rotation.y = Math.PI; sp.add(d); }
  const rimD = cardPiece(circle(.063), '#3a3a40', .006); rimD.position.y = .48; sp.add(rimD);
  onUpdate(t => { const p = life(t, 11.8, 12.3); sp.visible = p > 0; sp.scale.y = Math.max(.01, spring(p)); });
  // pneus empilés et bidons d'huile au pied du garage
  const st = group(); st.position.set(gx + .28, G, 1.62);
  for (let k = 0; k < 3; k++) { const tyre = new THREE.Mesh(new THREE.TorusGeometry(.024, .011, 8, 20), paperMat('#232327')); tyre.rotation.x = HALF; tyre.position.y = .011 + k * .021; st.add(tyre); }
  for (let k = 0; k < 3; k++) { const can = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .03, 12), paperMat(['#2d4e8a', '#d9a43a', '#b8372c'][k])); can.position.set(.06 + (k % 2) * .025, .015 + (k > 1 ? .03 : 0), (k > 1 ? .012 : 0) - .01 * k); st.add(can); }
  bake(st); dropIn(st, 12.0, .4, .4, .02);
}

// ---------------------------------------------------------------- poteaux, fils et feu tricolore suspendu
const WIRE_Y = .42, poles = [[-3.05, .11], [-1.0, .11], [1.0, .11], [3.05, .11]], south = [-1.0, 1.12];
function pole(x, z, t0) {
  const g = group(); g.position.set(x, groundAt(x, z), z);
  uvScale(4);
  rod(g, [0, 0, 0], [0, WIRE_Y + .05, 0], .007, '#6b5236');
  const arm = cardPiece(rect(-.07, WIRE_Y - .008, .07, WIRE_Y + .008), '#5a442e', .012); arm.rotation.y = HALF; g.add(arm);
  for (const dz of [-.055, .055]) { const ins = new THREE.Mesh(new THREE.CylinderGeometry(.004, .005, .012, 8), paperMat('#e8e4da')); ins.position.set(0, WIRE_Y + .014, dz); g.add(ins); }
  uvScale(1);
  bake(g);
  onUpdate(t => { const p = life(t, t0, t0 + .5); g.visible = p > 0; g.rotation.z = (1 - spring(p, 4, 10)) * -HALF; });
}
poles.forEach(([x, z], i) => pole(x, z, 11.2 + i * .1));
pole(...south, 11.6);
function sagWire(parent, a, b, sag, r = .0011, col = '#1d1a1f') {
  const pts = []; for (let k = 0; k <= 10; k++) { const u = k / 10; pts.push(V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - sag * 4 * u * (1 - u), lerp(a[2], b[2], u))); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 5), paperMat(col)); parent.add(m); return pts;
}
const wires = group();
for (let i = 0; i < poles.length - 1; i++) for (const dz of [-.055, .055]) {
  const [x0, z0] = poles[i], [x1, z1] = poles[i + 1];
  sagWire(wires, [x0, groundAt(x0, z0) + WIRE_Y + .018, z0 + dz], [x1, groundAt(x1, z1) + WIRE_Y + .018, z1 + dz], .05);
}
const span = sagWire(wires, [-1.0, groundAt(-1, .11) + WIRE_Y + .008, .11], [-1.0, groundAt(...south) + WIRE_Y + .008, 1.12], .04);
bake(wires); onUpdate(t => { wires.visible = t > 12.0; });
// le feu : boîte verte suspendue, trois feux par face, cycle vert → orange → rouge
const light = group(); light.position.set(-1.0, groundAt(-1, .11) + WIRE_Y + .008 - .04 - .045, ST.z);
{
  const box = new THREE.Mesh(new THREE.BoxGeometry(.03, .085, .03), paperMat('#2f4a35')); light.add(box);
  rod(light, [0, .04, 0], [0, .046, 0], .002, '#1d1a1f');
  const cols = [0xff3a2a, 0xffb02a, 0x4aff7a], mats = cols.map(c => new THREE.MeshStandardMaterial({ color: 0x1c1a1e, emissive: new THREE.Color(c), emissiveIntensity: 0, roughness: .5 }));
  for (const [ax, rot] of [[1, 0], [-1, Math.PI], [0, HALF], [0, -HALF]]) for (let k = 0; k < 3; k++) {
    const l = new THREE.Mesh(new THREE.CircleGeometry(.0085, 14), mats[k]); const vis = new THREE.Group(); vis.rotation.y = rot + HALF; light.add(vis);
    l.position.set(0, .026 - k * .026, .0158); vis.add(l);
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(.0098, .0098, .008, 12, 1, true, 0, Math.PI), paperMat('#25302a')); hood.rotation.x = HALF; hood.position.set(0, .026 - k * .026 + .001, .019); vis.add(hood);
  }
  onUpdate(t => { light.visible = t > 12.1; const ph = mod(t, 6), on = ph < 2.5 ? 2 : ph < 3.3 ? 1 : 0; mats.forEach((m, k) => m.emissiveIntensity = k === on ? 2.2 : 0); });
}

// ---------------------------------------------------------------- le square : pelouse, allée, kiosque, bancs, réverbères
{
  const lawn = blob(1.2, 2.15, 2.4, .8, 120, .6, 3.3).map(([x, z]) => [x, Math.max(z, 1.27)]);
  const m = tornPiece(lawn, '#5f8040', .004); m.position.y = G; world.add(m); dropIn(m, 6.6, .6, .6, .1);
  hillLayers.push({ pts: lawn, top: G + .0045 });
  const path = [[-.3, 1.27], [.15, 1.27], [1.1, 1.75], [2.2, 1.95], [2.3, 2.15], [1.0, 1.98], [-.05, 1.45]];
  const pm = tornPiece(path, '#cdbf9c', .0022); pm.position.y = G + .0048; world.add(pm); dropIn(pm, 7.0, .5, .5, .05);
  hillLayers.push({ pts: path, top: G + .0075 });
}
// kiosque à musique : socle octogonal, huit colonnettes, toit rouge en patron qui se referme
{
  const kx = 2.75, kz = 2.15, base = G + .0045;
  const g = group(); g.position.set(kx, base, kz);
  const oct = n => Array.from({ length: 8 }, (_, k) => [Math.cos(k / 8 * TAU + Math.PI / 8) * n, Math.sin(k / 8 * TAU + Math.PI / 8) * n]);
  g.add(flatPiece(shapeOf(oct(.27)), '#e8e1d2', .03));
  const ring = flatPiece(shapeOf(oct(.275)), '#b8372c', .006); ring.position.y = .012; g.add(ring);
  uvScale(4);
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + Math.PI / 8, x = Math.cos(a) * .24, z = Math.sin(a) * .24; rod(g, [x, .03, z], [x, .2185, z], .006, '#f1ece0');   // jusqu'au pan : le toit repose dessus
    rod(g, [x, .196, z], [Math.cos((k + 1) / 8 * TAU + Math.PI / 8) * .24, .196, Math.sin((k + 1) / 8 * TAU + Math.PI / 8) * .24], .005, '#b8372c');   // sablière
    const a2 = (k + 1) / 8 * TAU + Math.PI / 8; if (k !== 2) rod(g, [x, .07, z], [Math.cos(a2) * .24, .07, Math.sin(a2) * .24], .0025, '#f1ece0'); }
  uvScale(1);
  bake(g); dropIn(g, 11.4, .5, .6, .03);
  foldedPeak(kx, kz, .32, .14, 8, ['#b8372c', '#efe6d3'], 11.8, { skirt: null, band: null, snow: false, y: base + .2 });
  blockers.push({ x: kx, z: kz, r: .35 });
}
function bench(x, z, rot, t0) {
  const g = group(); g.position.set(x, groundAt(x, z), z); g.rotation.y = rot;
  uvScale(5);
  for (let k = 0; k < 3; k++) { const s = flatPiece(rect(-.08, -.01 - k * .014, .08, -.002 - k * .014), '#8a5a3a', .006); s.position.y = .04; g.add(s); }
  for (let k = 0; k < 2; k++) { const b = cardPiece(rect(-.08, .055 + k * .016, .08, .066 + k * .016), '#8a5a3a', .006); b.position.z = -.045; b.rotation.x = -.15; g.add(b); }
  for (const sx of [-.07, .07]) { const l = cardPiece(shapeOf([[-.036, 0], [-.036, .0395], [.036, .0395], [.0465, .086], [.0545, .086], [.0505, .06], [.045, .036], [.046, 0], [.039, 0], [.037, .033], [-.03, .033], [-.03, 0]]), '#2d2a2a', .006); l.position.set(sx, 0, 0); l.rotation.y = HALF; g.add(l); }   // joues : pied, assise et dossier d'un seul tenant
  uvScale(1); bake(g); dropIn(g, t0, .4, .4, .02);
}
bench(.45, 1.42, Math.PI, 12.0);      // tourné vers la rue
 bench(1.75, 1.42, 0, 12.1);
function lamppost(x, z, t0) {
  const g = group(); g.position.set(x, groundAt(x, z), z);
  uvScale(4);
  rod(g, [0, 0, 0], [0, .3, 0], .0045, '#2f4a35');
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(.01, .014, .03, 10), paperMat('#2f4a35')); foot.position.y = .015; g.add(foot);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(.022, .02, 8), paperMat('#2f4a35')); cap.position.y = .345; g.add(cap);
  uvScale(1);
  const lan = new THREE.Mesh(new THREE.CylinderGeometry(.016, .011, .034, 8), glowMatFor(0xffe0a0)); lan.position.y = .318; g.add(lan);
  onUpdate(t => { const p = life(t, t0, t0 + .5); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); });
}
[-1.85, -.3, .8, 2.2, 3.6].forEach((x, i) => lamppost(x, 1.145, 11.4 + i * .08));
[-4.0, 2.0, 4.0].forEach((x, i) => lamppost(x, .14, 11.7 + i * .08));
// cabine téléphonique
{
  const g = group(); g.position.set(.1, groundAt(.1, 1.36), 1.36); g.rotation.y = .15;
  const body = new THREE.Mesh(new THREE.BoxGeometry(.06, .16, .06), paperMat('#d9d2c0')); body.position.y = .08; body.castShadow = true; g.add(body);
  for (const [ax, rot] of [[0, 0], [0, HALF], [0, Math.PI], [0, -HALF]]) { const pv = new THREE.Group(); pv.rotation.y = rot; g.add(pv); const w = cardPiece(rect(-.022, .05, .022, .13), '#000', .0016, glowMatFor(0xfff0c8), { cut: false }); w.position.z = .0312; pv.add(w); }
  const sg = printedPlane(.056, .014, (cc, W, H) => { cc.fillStyle = '#2d4e8a'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#f2ede2'; cc.font = `bold ${Math.round(H * .7)}px Arial`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText('TÉLÉPHONE', W / 2, H * .55); }, { px: 256 });
  sg.position.set(0, .148, .0315); g.add(sg);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(.068, .008, .068), paperMat('#2d4e8a')); roof.position.y = .164; g.add(roof);
  dropIn(g, 12.1, .45, .5, .02);
  blockers.push({ x: .1, z: 1.36, r: .08 });
}
// arbres du square et des arrière-cours
[[-.6, 2.3, 'round'], [.4, 2.6, 'round'], [1.6, 2.65, 'round'], [3.8, 1.65, 'round'], [-1.2, 2.0, 'round'], [3.6, 2.6, 'pine'],
 [-3.9, -.95, 'round'], [-1.9, -1.2, 'pine'], [-.9, -1.15, 'round'], [.95, -1.2, 'round'], [1.9, -1.4, 'pine'], [3.95, -.9, 'round'],
 [-3.1, -2.6, 'pine'], [-.95, -2.6, 'pine'], [.7, -2.7, 'round'], [3.2, -2.5, 'pine'], [-4.0, 2.2, 'pine'], [-2.3, 2.5, 'round']].map(([x, z, k], i) => {
  blockers.push({ x, z, r: .18 });
  if (k === 'round') return popTree(x, z, k, 10.6 + i * .07, { colors: ['#4f7a3c', '#5e8a45', '#46703a'] });
  return popTree(x, z, k, 10.6 + i * .07);
}).forEach(g => onSecond([g], sec, .1, true));
// pelouse : touffes, massifs de fleurs, et le collage du sol
onSecond(scatter(140, [-4.3, 4.3, -3.0, 3.0], (x, z) => grassTuft(x, z, 11.0 + (x + 4.3) / 8.6 * 1.4 + R(0, .2), { color: pick(['#6f8a46', '#7d9850', '#5e7a3c', '#8aa05a']), h: R(.03, .06), w: R(.04, .07) }), {
  minDist: .13, pad: .03,
  accept: (x, z) => (x / 4.35) ** 2 + (z / 3.0) ** 2 < 1 && !(z > -.48 && z < 1.22) && !(z < -.4 && z > -1.0 && Math.abs(x) < 4.2) && !(Math.abs(x + 3.25) < .45 && z > 1.2 && z < 2.05),
}), sec, .035);
patches(40, [-4.3, 4.3, -3.0, 3.0], ['#5a6a3a', '#6e7c45', '#4c5b33', '#7a8550', '#5f6f40'], 6.3, { size: [.12, .32], accept: (x, z) => (x / 4.2) ** 2 + (z / 2.9) ** 2 < 1 && !(z > -1.05 && z < 1.25) });
litter(70, [-4.2, 4.2, -2.9, 2.9], 9.0, { colors: ['#8d8473', '#a99f8b', '#6f6a5f', '#c9bfa9'], size: [.006, .014], accept: (x, z) => (x / 4.1) ** 2 + (z / 2.8) ** 2 < 1 && !(z > -1.05 && z < 1.25) });

// ---------------------------------------------------------------- LA COMÈTE (avant = +x) : coupé bricolé, bobine de cuivre, mât et cerf-volant
const TEAL = '#3f9c95', CREAM = '#efe4c8', CHROME = '#d5d9dc', COPPER = '#c87a3c';
const carG = group(), car = group(carG);
const wheels = [];
let needle = null, edna2 = null;
{
  const chrome = foilMat(CHROME, { metal: .75, rough: .3 });
  // caisse : profil latéral découpé, épaisseur = largeur de la voiture ; passages de roues en arc
  const prof = [[-.188, .046], [-.176, .03]];
  const arch = cx => { for (let k = 0; k <= 10; k++) { const a = Math.PI - k / 10 * Math.PI; prof.push([cx + .041 * Math.cos(a), .032 + .041 * Math.sin(a)]); } };
  arch(-.115); arch(.115);
  prof.push([.172, .03], [.19, .047], [.188, .07], [.172, .082], [.065, .088], [-.07, .089], [-.15, .087], [-.182, .08], [-.192, .064]);
  const shell = group(car), cabin = group(car), coilG = group(car), mastG = group(car), dialG = group(car), cables = group(car);
  uvScale(3);
  shell.add(cardPiece(shapeOf(prof), TEAL, .136));
  // flanc : lance crème, filet chromé, portières, poignées, éclair jaune sur la portière
  for (const s of [1, -1]) {
    const z = s * .068;
    const spear = cardPiece(shapeOf([[.175, .068], [.06, .072], [-.12, .072], [-.183, .067], [-.178, .058], [-.12, .057], [.03, .056], [.16, .06]]), CREAM, .0016, null, { cut: false }); spear.position.z = z + s * .0009; shell.add(spear);
    const strip = cardPiece(rect(-.18, .0755, .18, .078), CHROME, .0016, null, { cut: false }); strip.position.z = z + s * .0035; shell.add(strip);
    for (const x of [.06, -.065]) { const dl = cardPiece(rect(x - .0008, .032, x + .0008, .087), shade(TEAL, .6), .0016, null, { cut: false }); dl.position.z = z + s * .0025; shell.add(dl); }
    const hdl = cardPiece(rect(-.05, .079, -.038, .082), CHROME, .0016, null, { cut: false }); hdl.position.z = z + s * .0052; shell.add(hdl);
    const bp = cardPiece(shapeOf([[.022, .052], [.004, .038], [.012, .038], [-.006, .022], [.02, .041], [.011, .041], [.028, .052]]), '#e8b931', .0016, null, { cut: false }); bp.position.set(-.012, 0, z + s * .0035); shell.add(bp);
    // ailerons arrière et feux rouges
    const fin = cardPiece(shapeOf([[-.192, .074], [-.12, .086], [-.15, .092], [-.186, .102]]), CREAM, .007); fin.position.z = s * .061; shell.add(fin);
    const tl = cardPiece(circle(.0075), '#000', .003, glowMatFor(0xff3a2a), { cut: false }); tl.rotation.y = -HALF; tl.position.set(-.194, .074, s * .052); shell.add(tl);
    // phares chromés
    const hl = cardPiece(circle(.0115), '#000', .003, glowMatFor(0xfff2c8), { cut: false }); hl.rotation.y = HALF; hl.position.set(.1935, .066, s * .048); shell.add(hl);
    const hr = new THREE.Mesh(new THREE.TorusGeometry(.012, .0022, 6, 20), chrome); hr.rotation.y = HALF; hr.position.set(.1925, .066, s * .048); shell.add(hr);
    // rétroviseur et échappement
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .03, 10), paperMat('#3a3a40')); ex.rotation.z = HALF; ex.position.set(-.195, .032, s * .04); shell.add(ex);
  }
  // pare-chocs chromés, butoirs, calandre à barreaux, ornement de capot
  for (const sx of [1, -1]) {
    rod(shell, [sx * .196, .044, -.072], [sx * .196, .044, .072], .0065, CHROME, { metal: true });
    for (const z of [-.035, .035]) { const g2 = new THREE.Mesh(new THREE.SphereGeometry(.007, 10, 8), chrome); g2.position.set(sx * .203, .048, z); shell.add(g2); }
  }
  const gr = cardPiece(rect(-.04, .052, .04, .07), '#24242a', .003); gr.rotation.y = HALF; gr.position.x = .19; shell.add(gr);
  for (let k = 0; k < 9; k++) rod(shell, [.1925, .053, -.036 + k * .009], [.1925, .069, -.036 + k * .009], .0012, CHROME, { metal: true });
  const orn = new THREE.Mesh(new THREE.ConeGeometry(.005, .022, 8), chrome); orn.rotation.z = -HALF; orn.position.set(.165, .092, 0); shell.add(orn);
  // plaque arrière DEMAIN
  const plate = printedPlane(.05, .02, (cc, W, H) => { cc.fillStyle = '#f2d24a'; cc.fillRect(0, 0, W, H); cc.strokeStyle = '#1d1a1f'; cc.lineWidth = H * .08; cc.strokeRect(2, 2, W - 4, H - 4); cc.fillStyle = '#1d1a1f'; cc.font = `bold ${Math.round(H * .62)}px Arial`; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillText('DEMAIN', W / 2, H * .55); }, { px: 256 });
  plate.rotation.y = -HALF; plate.position.set(-.1935, .055, 0); car.add(plate);
  // habitacle ouvert : pavillon crème sur montants, pare-brise et lunette en cellophane, banquette, volant
  cabin.add(cardPiece(shapeOf([[.03, .13], [-.04, .137], [-.075, .133], [-.07, .128], [-.04, .131], [.03, .124]]), CREAM, .12));
  for (const s of [1, -1]) {
    rod(cabin, [.064, .087, s * .056], [.03, .128, s * .056], .0038, CREAM);
    rod(cabin, [-.022, .087, s * .058], [-.022, .132, s * .058], .003, CREAM);
    const cp = cardPiece(shapeOf([[-.07, .131], [-.08, .126], [-.142, .09], [-.095, .088], [-.064, .1]]), CREAM, .005); cp.position.z = s * .057; cabin.add(cp);
  }
  const seat = cardPiece(rect(-.06, .07, .02, .1), '#7a2b2b', .11); seat.rotation.z = .12; seat.position.x = -.04; cabin.add(seat);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(.016, .0022, 6, 20), paperMat('#1d1a1f')); sw.rotation.y = HALF; sw.rotation.x = .5; sw.position.set(.04, .105, .03); cabin.add(sw);
  rod(cabin, [.052, .09, .03], [.04, .105, .03], .0018, '#1d1a1f');
  // bobine de cuivre sur le toit (hélice de fil), sur deux étriers
  const helix = []; for (let k = 0; k <= 280; k++) { const u = k / 280, a = u * 16 * TAU; helix.push(V3(-.05 + u * .085, .158 + Math.sin(a) * .017, Math.cos(a) * .017)); }
  const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix), 900, .0018, 5), foilMat(COPPER, { metal: .85, rough: .32 })); coil.castShadow = true; coilG.add(coil);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(.0115, .0115, .092, 16), paperMat('#2d2a2a')); core.rotation.z = HALF; core.position.set(-.0075, .158, 0); coilG.add(core);
  for (const x of [-.056, .041]) { const cap = cardPiece(circle(.021), '#5a3426', .005); cap.rotation.y = HALF; cap.position.set(x, .158, 0); coilG.add(cap); const br = cardPiece(rect(-.006, .134, .006, .16), '#4a4a50', .03); br.position.x = x; coilG.add(br); }
  // mât télescopique à boule de laiton et isolateurs en porcelaine
  rod(mastG, [-.07, .134, 0], [-.07, .34, 0], .0032, '#c9a441', { metal: true });
  for (const y of [.17, .21, .25]) { const ins = new THREE.Mesh(new THREE.CylinderGeometry(.0068, .0068, .009, 12), paperMat('#f1ece0')); ins.position.set(-.07, y, 0); mastG.add(ins); }
  const mball = new THREE.Mesh(new THREE.SphereGeometry(.0095, 14, 10), foilMat('#d8b25c', { metal: .85 })); mball.position.set(-.07, .345, 0); mastG.add(mball);
  const mfoot = new THREE.Mesh(new THREE.CylinderGeometry(.009, .012, .012, 12), paperMat('#4a4a50')); mfoot.position.set(-.07, .138, 0); mastG.add(mfoot);
  // cadran de vitesse sur la malle, gradué jusqu'à 88
  dialG.position.set(-.155, .093, 0); dialG.rotation.z = .9;
  const dial = printedDisc(.03, (cc, W) => {
    cc.fillStyle = '#f4ecd8'; cc.beginPath(); cc.arc(W / 2, W / 2, W / 2, 0, TAU); cc.fill(); cc.strokeStyle = cc.fillStyle = '#1d1a1f'; cc.textAlign = 'center'; cc.textBaseline = 'middle';
    for (let k = 0; k <= 11; k++) { const a = -2.3 + k / 11 * 4.6; cc.lineWidth = W * .02; cc.beginPath(); cc.moveTo(...handAt(W / 2, W / 2, a, W * .44)); cc.lineTo(...handAt(W / 2, W / 2, a, W * .36)); cc.stroke(); }
    cc.font = `bold ${Math.round(W * .1)}px Arial`; [0, 22, 44, 66, 88].forEach((v, k) => { const [x, y] = handAt(W / 2, W / 2, -2.3 + k / 4 * 4.6, W * .27); cc.fillStyle = v === 88 ? '#b8372c' : '#1d1a1f'; cc.fillText(v, x, y); });
    cc.strokeStyle = '#b8372c'; cc.lineWidth = W * .05; cc.beginPath(); cc.arc(W / 2, W / 2, W * .4, -HALF + 1.6, -HALF + 2.3); cc.stroke();
  }, { px: 256 });
  dial.rotation.y = -HALF; dialG.add(dial);
  const drim = new THREE.Mesh(new THREE.TorusGeometry(.031, .0028, 6, 24), chrome); drim.rotation.y = -HALF; dialG.add(drim);
  needle = new THREE.Group(); needle.position.x = -.0015; needle.rotation.y = -HALF; dialG.add(needle);
  needle.add(cardPiece(shapeOf([[-.0012, 0], [.0012, 0], [0, .024]]), '#b8372c', .0012, null, { cut: false }));
  // câbles de la bobine au cadran
  for (const [z, col] of [[.012, '#b8372c'], [-.012, '#1d1a1f']]) {
    const c3 = new THREE.CatmullRomCurve3([V3(-.052, .172, z), V3(-.085, .164, z * 1.5), V3(-.12, .126, z * 1.8), V3(-.15, .1, z)]);
    cables.add(new THREE.Mesh(new THREE.TubeGeometry(c3, 16, .0019, 5), paperMat(col)));
  }
  uvScale(1);
  // vitres en cellophane (non cuites : transparentes)
  const cello = new THREE.MeshPhysicalMaterial({ color: 0xcfe6f0, transparent: true, opacity: .22, roughness: .15, side: THREE.DoubleSide, depthWrite: false });
  const wsg = new THREE.PlaneGeometry(.112, .053); wsg.rotateY(HALF);
  const ws = new THREE.Mesh(wsg, cello); ws.position.set(.047, .1075, 0); ws.rotation.z = .69; ws.userData.noShadow = true; ws.userData.noZCheck = true; cabin.add(ws);
  bake(shell); bake(cabin, { skip: [ws] }); bake(coilG); bake(mastG); bake(dialG, { skip: [dial, needle] }); bake(cables);
  // habitacle rehaussé de moitié : la conductrice y est assise, buste et tête, au lieu d'être noyée dans la carrosserie
  const hausse = (g, k, d) => { const h = new THREE.Group(); h.scale.y = k; h.position.y = d; h.add(...g.children); g.add(h); };
  hausse(cabin, 1.5, -.0435); hausse(coilG, 1, .022); hausse(mastG, .897, .0356);
  // roues : pneu, flanc blanc, enjoliveur et écrous ; elles tournent dans un groupe intérieur
  for (const [x, z] of [[.115, .062], [.115, -.062], [-.115, .062], [-.115, -.062]]) {
    const w = group(car); w.position.set(x, .032, z);
    const spin = group(w);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, .024, 24), paperMat('#232327')); tire.rotation.x = HALF; spin.add(tire);
    const s = Math.sign(z);
    const ww = new THREE.Mesh(new THREE.RingGeometry(.016, .026, 24), paperMat('#f1ece0')); ww.position.z = s * .0122; if (s < 0) ww.rotation.y = Math.PI; spin.add(ww);
    const hub = new THREE.Mesh(new THREE.CircleGeometry(.0155, 20), chrome); hub.position.z = s * .0128; if (s < 0) hub.rotation.y = Math.PI; spin.add(hub);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(.006, 10, 6), chrome); dome.scale.z = .5; dome.position.z = s * .013; spin.add(dome);
    for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.0018, 6, 4), paperMat('#3a3a40')); b.position.set(Math.cos(k / 5 * TAU) * .01, Math.sin(k / 5 * TAU) * .01, s * .0135); spin.add(b); }
    wheels.push({ w, spin });
  }
  // assemblage : roues, caisse, habitacle, bobine, mât, cadran, câbles
  wheels.forEach((wh, i) => dropIn(wh.w, 12.2 + i * .1, .45, .35, .03));
  dropIn(shell, 12.65, .55, .45, .03); dropIn(cabin, 12.95, .5, .4, .02); dropIn(coilG, 13.2, .5, .35, .02);
  onUpdate(t => { const p = life(t, 13.45, 13.95); mastG.visible = p > 0; mastG.scale.y = Math.max(.01, spring(p)); });
  dropIn(dialG, 13.55, .35, .25, .01);
  onUpdate(t => { cables.visible = t > 13.9; plate.visible = t > 12.9; });
}
// Edna au volant (assise, un peu plus petite pour tenir sous le pavillon)
const EDNA = { body: '#efece4', body2: '#e3ded2', shirt: '#7a3b3b', legs: '#3f3f4a', hair: '#e6e3dc', skin: '#ecc8a8', shoes: '#5a3a2a', dress: true, belt: '#cfc8b6' };
function goggles(p) {
  const h = p.g.userData.head; if (!h) return;
  for (const s of [1, -1]) {
    const strap = cardPiece(rect(-.019, .0125, .016, .0165), '#4a3022', .0012, null, { cut: false }); strap.position.z = s * .0036; h.add(strap);
    const lens = cardPiece(circle(.0055, .011, .0145), '#c9a441', .0016, null, { cut: false }); lens.position.z = s * .0046; h.add(lens);
    const gl = cardPiece(circle(.0035, .011, .0145), '#1d2a3a', .0012, null, { cut: false }); gl.position.z = s * .0058; h.add(gl);
  }
}
{
  const p = puppet({ ...EDNA, scale: .62 }); goggles(p); car.add(p.g);      // assise, la tête sous le pavillon
  p.g.position.set(-.004, .07, .03); edna2 = p;
  const assise = new THREE.Mesh(new THREE.BoxGeometry(.044, .024, .044), paperMat('#7a2b2b')); assise.position.set(-.004, .0578, .03); car.add(assise); p.banquette = assise;      // la banquette avant
}

// ---------------------------------------------------------------- trajectoire de la Comète
const CX0 = -3.05, CXV = 1.2, CXR0 = -4.35, CXR1 = -1.85;
function carX(t) {
  if (t < T.go) return CX0;
  if (t < T.strike + .07) return lerp(CX0, CXV, Math.pow(prog(t, T.go, T.strike + .07), 1.8));
  return lerp(CXR0, CXR1, easeOut(prog(t, T.back, T.stop)));
}
const carOn = t => t < T.gone || t >= T.back;
function passTime(x) { let a = T.go, b = T.strike + .07; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; if (carX(m) < x) a = m; else b = m; } return a; }
onUpdate(t => {
  const x = carX(t), v = (carX(t + .05) - carX(t - .05)) / .1;
  carG.visible = carOn(t);
  carG.position.set(x, STY, LANE);
  car.rotation.z = t > T.go && t < T.go + .5 ? .03 * Math.sin(prog(t, T.go, T.go + .5) * Math.PI) : t > T.stop - .3 && t < T.stop + .3 ? -.025 * Math.sin(prog(t, T.stop - .3, T.stop + .3) * Math.PI) : 0;
  car.position.y = t > T.go && t < T.strike ? .0015 * Math.abs(osc(step12(t), 30)) : 0;
  // roues : angle = distance parcourue / rayon
  const dist = t < T.back ? x - CX0 : x - CXR0;
  wheels.forEach(w => w.spin.rotation.z = -dist / .032);
  needle.rotation.z = -2.3 + clamp(Math.abs(v) / 2.6, 0, 1) * 4.6 * (t < T.strike + .1 ? 1 : 0);
  if (edna2) { edna2.siege = true; edna2.g.visible = edna2.banquette.visible = t >= T.board; posePuppet(edna2, t, (t > T.stop && t < 27.2) || (t > T.board + .3 && t < T.go - .1) ? 'point' : 'sit'); }
});
blockers.push({ x: CX0, z: LANE, r: .25 });

// ---------------------------------------------------------------- le cerf-volant (rouge et jaune), sa ficelle et sa queue à nœuds
const kite = group(), kiteIn = group(kite);
{
  uvScale(4);
  const W = .075, U = .06, D = .15;
  [[[0, U], [-W, 0], [0, 0]], [[0, U], [0, 0], [W, 0]], [[-W, 0], [0, -D], [0, 0]], [[0, 0], [0, -D], [W, 0]]].forEach((tri, k) => kiteIn.add(cardPiece(shapeOf(tri), ['#c0392b', '#e8b931', '#e8b931', '#c0392b'][k], .0022)));
  rod(kiteIn, [0, U, .002], [0, -D, .002], .0018, '#8a6a46'); rod(kiteIn, [-W, 0, .002], [W, 0, .002], .0018, '#8a6a46');
  uvScale(1);
  bake(kiteIn);
}
const tail = group(kite);
const bows = [];
for (let k = 0; k < 6; k++) { const b = cardPiece(shapeOf([[-.012, -.007], [0, -.001], [.012, -.007], [.012, .007], [0, .001], [-.012, .007]]), k % 2 ? '#efe6d3' : '#2d4e8a', .0016); tail.add(b); bows.push(b); }
const tailRope = liveRope(world, { r: .0008, color: '#efe6d3' });
const tether = liveRope(world, { r: .0011, color: '#efe6d4' });
const MAST = V3(-.07, .345, 0);
const kiteFly = t => { const x = carX(t), ts = step12(t); return V3(x - .5 - .06 * osc(ts, 1.3), 1.22 + .05 * osc(ts, 1.7, 1), LANE - .16 + .04 * osc(ts, 1.1, 2)); };
// (il se pose 7 cm plus loin du bord du toit : sa queue pendait par-dessus le parapet, dans la façade)
const KS = kiteFly(T.strike), KR = V3(DIN.x + .22, groundUnder(DIN.x, DIN.z, DIN.w, DIN.d) + .001 + DIN.h + .006 + .004, DIN.z - .12);
function kiteState(t) {
  const mt = V3(carX(t), STY, LANE).add(MAST);
  if (t < T.kite0) return { p: mt, up: 0, vis: false };
  // (il part 17 cm au-dessus de la boule du mât : à la boule même, sa pointe et sa queue entraient dans le pavillon)
  if (t < T.kite1) { const u = easeOut(prog(t, T.kite0, T.kite1)); return { p: mt.clone().add(V3(0, .17, 0)).lerp(kiteFly(t), u), up: u, vis: true, teth: true }; }
  if (t < T.strike + .05) return { p: kiteFly(t), up: 1, vis: true, teth: true };
  const u = prog(t, T.strike + .15, 23.9), e = easeInOut(u);
  // (les rebonds et le roulis au-dessus du toit, pas dedans : il y entrait de 5 mm juste avant de s'y poser)
  const p = KS.clone().lerp(KR, e); p.y += .25 * Math.sin(u * Math.PI) * (1 - u) + .03 * Math.abs(Math.sin(u * 14)) * (1 - u)
    + .08 * Math.abs(Math.sin(.4 * Math.sin(u * 9) * (1 - u))) + .05 * Math.abs(Math.sin(.5 * Math.sin(u * 7) * (1 - u)));
  return { p, up: 1 - u, vis: true, teth: false, fall: u };
}
onUpdate(t => {
  const s = kiteState(t), ts = step12(t);
  kite.visible = s.vis; tailRope.mesh.visible = s.vis;
  kite.position.copy(s.p);
  if (s.fall === undefined) kite.rotation.set(-.35 * s.up, .25 * osc(ts, 1.2), .2 * osc(ts, 2.1));
  else { const f = s.fall; kite.rotation.set(lerp(-.35, -HALF, easeOut(f)) + .4 * Math.sin(f * 9) * (1 - f), .3 * Math.sin(f * 5) * (1 - f) + .6 * f, .5 * Math.sin(f * 7) * (1 - f)); }
  // queue : chaque nœud suit en ondulant (gestes en temps saccadé)
  kite.updateMatrixWorld(true);
  const q0 = V3(0, -.15, 0).applyMatrix4(kite.matrixWorld);
  let prev = q0;
  bows.forEach((b, k) => { const p = V3(.012 * k * osc(ts, 5, k * .7), -.17 - k * .035, .01 * osc(ts, 4, k)); if (s.fall !== undefined) p.multiplyScalar(lerp(1, .6, s.fall)); b.position.copy(p); b.rotation.z = .4 * osc(ts, 6, k); });
  tail.rotation.set(0, 0, 0);
  const last = V3().copy(bows[5].position).applyMatrix4(kite.matrixWorld);
  tailRope.set([q0.x, q0.y, q0.z], [last.x, last.y, last.z]);
  tether.mesh.visible = !!s.teth && carOn(t);
  if (tether.mesh.visible) { const m = V3(carX(t), STY + car.position.y, LANE).add(MAST); tether.set([m.x, m.y, m.z], [s.p.x, s.p.y - .02, s.p.z]); }
  tether.mesh.material.emissive.set(t > T.strike - .02 && t < T.gone ? '#fff2b0' : '#000000');
});

// ---------------------------------------------------------------- la foudre : éclair en papier doré, puis l'éclair de la disparition
const boltMat = paperMat('#fff4c8', { emissive: new THREE.Color('#fff0b0'), emissiveIntensity: 2.2 });
function boltCard(x0, y0, x1, y1, w, n, sd) {
  const pts = [], back = []; seed(sd);
  for (let k = 0; k <= n; k++) {
    const u = k / n, jx = k && k < n ? (k % 2 ? 1 : -1) * R(.08, .17) : 0, x = lerp(x0, x1, u) + jx, y = lerp(y0, y1, u), ww = w * (1 - .6 * u);
    pts.push([x + ww, y]); back.unshift([x - ww, y + (k % 2 ? .02 : -.02)]);
  }
  const m = cardPiece(shapeOf([...pts, ...back]), '#fff4c8', .004, boltMat, { cut: false }); m.userData.noShadow = true; m.castShadow = false; return m;
}
const bolt = group();
bolt.add(boltCard(KS.x - .55, 3.3, KS.x, KS.y + .02, .03, 7, 77));
bolt.add(boltCard(KS.x - .35, 2.4, KS.x - .75, 1.7, .018, 4, 78));
bolt.position.z = KS.z; bolt.children.forEach(b => b.position.z = 0);
onUpdate(t => { const k = step12(t); bolt.visible = (k > T.strike - .04 && k < T.strike + .06) || (k > T.strike + .1 && k < T.strike + .2); });
// éclairs lointains (même papier, plus fins, au fond)
[[T.flash1, -2.6, -2.0], [T.flash2, 2.8, -2.4]].forEach(([tf, x, z], i) => {
  const g = group(); g.add(boltCard(x + .3, 3.4, x, 1.6, .02, 7, 90 + i)); g.position.z = z;
  onUpdate(t => { const k = step12(t); g.visible = k > tf - .02 && k < tf + .12; });
});
// éclat de la disparition et du retour : boulettes de papier de soie lumineuses qui gonflent, puis paillettes dorées qui retombent
const flashMat = paperMat('#eaf2ff', { emissive: new THREE.Color('#cfe0ff'), emissiveIntensity: 3, flatShading: true });
// (les boulettes sont de la lumière : « pas un solide » ; au retour, les paillettes partent sur les côtés de la
//  voiture qui réapparaît et retombent de part et d'autre de sa voie : elle naissait autour d'elles, puis roulait dedans)
function burst(cx, cz, t0, sd, ring = 0) {
  seed(sd);
  const g = group(); g.position.set(cx, STY, cz); g.userData.noContact = true;
  const balls = []; for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(crumpleGeo(k % 4), flashMat); m.userData.noShadow = true; m.castShadow = false; m.position.set(R(-.08, .08), R(.04, .12), R(-.05, .05)); g.add(m); balls.push(m); }
  onUpdate(t => { const u = prog(t, t0, t0 + .35); g.visible = u > 0 && u < 1; balls.forEach((b, k) => b.scale.setScalar(Math.max(.001, .1 * Math.sin(u * Math.PI) * (1 + .4 * (k % 3))))); });
  // paillettes : trajectoire balistique, puis posées sur la chaussée
  const sp = [];
  for (let k = 0; k < 24; k++) {
    const m = flatPiece(rect(-.006, -.004, .006, .004), pick(['#d8b25c', '#e8c87a', '#c9a441', '#f1ece0']), .0012, null, { cut: false });
    const a = R(0, TAU), r = R(.12, .45), vy = R(.6, 1.1), land = V3(Math.max(-4.25, cx + Math.cos(a) * r), 0, clamp(cz + Math.sin(a) * r * .6, ST.z - ST.hw + .02, ST.z + ST.hw - .02));
    const side = Math.sin(a) < 0 ? -1 : 1;
    if (ring) land.z = clamp(cz + side * (.12 + Math.abs(Math.sin(a)) * r * .6), ST.z - ST.hw + .02, ST.z + ST.hw - .01);
    world.add(m); sp.push({ m, a, land, vy, rot: R(0, 6), lay: (k % 6) * .0004, from: [cx, cz + side * .12 * ring] });
  }
  onUpdate(t => sp.forEach(s => {
    const u = prog(t, t0, t0 + .9); s.m.visible = u > 0;
    const y = STY + .0004 + s.lay + Math.max(0, .18 * 4 * u * (1 - u) * s.vy);
    s.m.position.set(lerp(s.from[0], s.land.x, u), y, lerp(s.from[1], s.land.z, u)); s.m.rotation.set(u < 1 ? u * 9 : 0, s.rot, u < 1 ? u * 7 : 0);
  }));
}
burst(CXV, LANE, T.gone - .05, 501); burst(CXR0, LANE, T.back - .08, 502, 1);
seed(1955);

// ---------------------------------------------------------------- deux traînées de feu, puis la trace brûlée
const FLAMES = { x0: -.35, x1: CXV - .03, n: 20, end0: 25.0, end1: 25.8 };
const fireMats = ['#d8452b', '#f2892c', '#ffd25a'].map((c, k) => paperMat(c, { emissive: new THREE.Color(c), emissiveIntensity: [1.2, 1.6, 2.2][k] }));
const flameShape = (h, w) => shapeOf([[-w, 0], [w, 0], [w * .95, h * .25], [w * .85, h * .5], [w * 1.05, h * .74], [w * .5, h * .52], [w * .25, h], [-w * .05, h * .6], [-w * .35, h * .84], [-w * .5, h * .48], [-w * .95, h * .64], [-w * .8, h * .34], [-w, h * .14]]);
for (const dz of [-.052, .052]) {
  for (let k = 0; k < FLAMES.n; k++) {
    const x = lerp(FLAMES.x0, FLAMES.x1, k / (FLAMES.n - 1)), tp = passTime(x + .22);   // derrière la voiture (au passage de son centre, la flamme sortait à travers la caisse)
    const g = group(); g.position.set(x + R(-.01, .01), STY + .001, LANE + dz);
    const inner = group(g);
    for (const ry of [0, HALF]) for (let l = 0; l < 3; l++) {
      const hold = new THREE.Group(); hold.rotation.y = ry; inner.add(hold);
      const m = cardPiece(flameShape(.085 * (1 - l * .26) * (.8 + .4 * ((k * 7 + l) % 5) / 4), .026 * (1 - l * .25)), '#f2892c', .0012, fireMats[l], { cut: false });
      m.position.z = (l - 1) * .0016; m.castShadow = false; m.userData.noShadow = true; hold.add(m);
    }
    const ph = R(0, 6);
    onUpdate(t => {
      const on = prog(t, tp, tp + .12) * (1 - prog(t, FLAMES.end0 + k * .02, FLAMES.end1 + k * .02));
      g.visible = on > 0 && t < FLAMES.end1 + .5 && t >= tp;
      const ts = step12(t);
      inner.scale.set(1, Math.max(.01, on * (.75 + .3 * osc(ts, 11, ph + k))), 1);
      inner.rotation.y = .5 * osc(ts, 3, ph);
    });
    // trace brûlée sous la flamme : chaque tronçon sur sa couche
    const seg = (FLAMES.x1 - FLAMES.x0) / (FLAMES.n - 1);
    const sc = flatPiece(rect(-seg / 2 - .002, -.009, seg / 2 + .002, .009), k % 2 ? '#2b2522' : '#332b26', .0012, null, { cut: false });
    sc.position.set(x, STY + .0003 + (k % 2) * .0006, LANE + dz); world.add(sc);
    onUpdate(t => { sc.visible = t >= tp; });
  }
}
paperSmoke(t => V3(.1, STY, LANE), { t0: T.gone, count: 7, rise: .5, size: .028, color: '#5d5a62', cycles: 20, drift: [.15, -.1], on: t => prog(t, T.gone, T.gone + .3) * (1 - prog(t, 25.0, 25.9)) });
paperSmoke(t => V3(.85, STY, LANE), { t0: T.gone, count: 7, rise: .45, size: .026, color: '#6a6670', cycles: 18, drift: [.1, -.15], on: t => prog(t, T.gone, T.gone + .3) * (1 - prog(t, 25.0, 25.9)) });
// la fumée qui sort de l'horloge foudroyée
paperSmoke(t => V3(TW.x + .05, towerG.position.y + .62, TW.z + TW.s / 2 + .03), { t0: T.gone, count: 5, rise: .3, size: .02, color: '#7a7680', cycles: 16, drift: [.12, .05], on: t => prog(t, T.gone, T.gone + .2) * (1 - prog(t, 24.4, 25.0)) });

// ---------------------------------------------------------------- l'horloge : 21 h 58 → 22 h 04, puis les aiguilles s'affolent et se figent
onUpdate(t => {
  if (!clockHands) return;
  const m = -2 + 6 * prog(t, 14.5, T.strike);                                     // minutes après 22 h
  const u = prog(step12(t), T.gone, T.spin1), extra = -720 * easeInOut(u);        // douze heures à rebours, par saccades : retour exact sur 22 h 04
  const mm = m + extra;
  clockHands.minH.rotation.z = -mm / 60 * TAU;
  clockHands.hourH.rotation.z = -(10 + mm / 60) / 12 * TAU;
});

// ---------------------------------------------------------------- les pigeons du fil, qui s'envolent à la foudre
[-.62, -.5, -.36].forEach((x, i) => {
  const uw = (x + 1) / 2;
  const b = origamiBird(i === 1 ? '#d9d6d0' : '#b8bcc6', .3); world.add(b.g);
  if (i === 1) b.g.userData.coulisses = { nom: 'Un pigeon', note: 'Origami : un carré plié, envolé du fil à la foudre et reposé sur le toit de la mairie.' };
  // (posé sur le fil : à + .01, il flottait 1 cm au-dessus)
  const w0 = V3(x, groundAt(-1, .11) + WIRE_Y + .018 - .05 * 4 * uw * (1 - uw) - .001, .11 + .055), dest = V3([-.45, -.3, .35][i], towerG.position.y + HALL.h + .008 + .01, HALL.z - .1 + (i % 2) * .08);
  onUpdate(t => {
    b.g.visible = t > 12.2;
    const u = prog(t, T.strike + .1 + i * .08, 23.0 + i * .1);
    if (u <= 0 || u >= 1) { b.g.position.copy(u >= 1 ? dest : w0); b.g.rotation.set(0, i * .8 - .4, 0); b.flap(0, 0, 9); return; }
    const p = w0.clone().lerp(dest, easeInOut(u)); p.y += .5 * Math.sin(u * Math.PI);
    b.g.position.copy(p); b.g.rotation.set(0, Math.atan2(-(dest.z - w0.z), dest.x - w0.x), -.2); b.flap(t, i * 1.3, 12);
  });
});

// ---------------------------------------------------------------- le journal soulevé par le passage de la Comète
{
  const tp = passTime(-1.1), land = V3(.95, groundAt(.95, 1.36) + .0008, 1.36);
  const sh = printedPlane(.07, .05, (cc, W, H) => {
    cc.fillStyle = '#efe9dc'; cc.fillRect(0, 0, W, H); cc.fillStyle = '#1d1a1f'; cc.textAlign = 'center'; cc.font = `bold ${Math.round(H * .13)}px ${SERIF}`; cc.fillText('LA GAZETTE DE CEDAR BEND', W / 2, H * .17);
    cc.fillRect(W * .05, H * .22, W * .9, 2); cc.font = `bold ${Math.round(H * .11)}px ${SERIF}`; cc.fillText('ORAGE ATTENDU CE SOIR', W / 2, H * .36);
    for (let k = 0; k < 9; k++) cc.fillRect(W * (.06 + (k % 3) * .31), H * (.46 + Math.floor(k / 3) * .14), W * .26, 3);
  }, { px: 256 });
  sh.userData.noZCheck = true; world.add(sh);
  const p0 = V3(-1.3, SWS + .001, 1.0);
  onUpdate(t => {
    sh.visible = t > 13.4;
    const u = prog(t, tp, tp + 2.2);
    const p = p0.clone().lerp(land, easeOut(u)); p.y = lerp(p0.y, land.y, u) + .25 * Math.sin(Math.min(1, u * 1.2) * Math.PI) * (1 - u * .5);
    if (u >= 1) p.y = land.y;
    const ax = u > 0 && u < 1 ? 2.2 * Math.sin(u * 8) * (1 - u) : 0, az = u > 0 && u < 1 ? 1.5 * Math.sin(u * 6) * (1 - u) : 0;
    p.y += .043 * Math.min(1, Math.abs(Math.sin(ax)) + Math.abs(Math.sin(az)));   // penché, son coin ne passe pas sous l'herbe (il y entrait de 7 mm)
    sh.position.copy(p);
    sh.rotation.set(-HALF + ax, az, u * 4);   // (il tourne à plat : autour de y, une fois posé il restait de biais, à moitié dans l'herbe)
  });
}

// ---------------------------------------------------------------- les pantins
// Edna, à pied, avant de monter en voiture
{
  const p = puppet(EDNA); goggles(p);
  actor(p, [[0, [-3.3, 1.02]], [14.8, [-3.3, 1.02]], [15.6, [-2.85, 1.02]], [16.6, [-2.85, 1.02]], [17.4, [-3.05, .99]], [T.board, [-3.0, .97]]], 13.5, {
    face: t => t < 16.6 ? [-3.05, LANE] : [-3.0, .5], pose: (t, m) => t > 15.0 && t < 15.5 ? 'point' : t > 15.7 && t < 16.5 ? 'reach' : m,
  });
  // penchée vers la voiture (« reach »), son pied arrière entrait de 5 mm dans le trottoir : on la relève d'autant
  const inv = new THREE.Matrix4(), M = new THREE.Matrix4(), v = new THREE.Vector3();
  onUpdate(t => {
    if (!p.g.visible || !p.g.parent || t < 15.6 || t > 16.6) return;
    p.g.updateMatrixWorld(true); inv.copy(p.g.parent.matrixWorld).invert();
    let lift = 0;
    p.g.traverse(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position; M.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(M); if (v.y < p.g.position.y + .02) lift = Math.max(lift, groundAt(v.x, v.z) + .0008 - v.y); } });
    p.g.position.y += lift;
  });
  onUpdate(t => { if (t >= T.board) p.g.visible = false; });
}
// Tommy, veste moutarde et jean : montre l'horloge, salue, court vers le feu, puis vers la voiture qui revient
actor(puppet({ body: '#d9a43a', body2: '#cf9a33', shirt: '#e9e3d6', legs: '#3b5b8c', hair: '#6b4022', shoes: '#efe9dc' }), [
  [0, [-2.5, 1.04]], [22.2, [-2.5, 1.04]], [23.0, [-.55, 1.03]], [25.4, [-.55, 1.03]], [26.4, [-1.6, 1.04]],
], 13.7, {
  face: t => t < T.point ? [-3.05, LANE] : t < T.go ? [0, -.6] : t < 22 ? [carX(t), LANE] : t < 25.2 ? [.4, LANE] : [carX(t), LANE],
  pose: (t, m) => t > T.point && t < T.board ? 'point' : t > T.board + .4 && t < T.go + .8 ? 'wave' : t > T.strike && t < 22.15 ? 'cheer' : t > 26.4 && t < 27 ? 'cheer' : m,
});
// le chien de Tommy court après la voiture
actor(puppet({ body: '#b9874a', legs: '#6b4a2e' }, 'dog'), [
  [0, [-2.3, 1.1]], [T.go + .1, [-2.3, 1.1]], [20.6, [-.75, 1.08]], [25.5, [-.75, 1.08]], [26.5, [-1.35, 1.09]],
], 13.8, { face: t => t < 25 ? [1.2, LANE] : [carX(t), LANE] });
// l'agent de police fait sa ronde, puis montre les traînées de feu
actor(puppet({ body: '#2c3a55', legs: '#24304a', hat: 'kepi', hatColor: '#1f2a40', buttons: '#d9c27a', belt: '#1a1a1a' }), [
  // (il contourne le couple du cinéma par le bord du trottoir : il traversait le jeune homme)
  [0, [-3.95, .2]], [14.7, [-3.95, .2]], [16.75, [-2.95, .3]], [18.1, [-2.3, .3]], [19.0, [-1.9, .2]], [22.2, [-1.9, .2]], [23.4, [-.75, .24]],
], 13.6, { face: t => [.4, LANE], pose: (t, m) => t > T.strike + .1 && t < 22.2 ? 'point' : t > 23.4 && t < 26.6 ? 'point' : m });
// le couple du cinéma, sous la marquise
actor(puppet({ body: '#d98aa0', body2: '#cf7f95', legs: '#e6c8b0', dress: true, hair: '#8a5a2a', shoes: '#7a2b2b' }), [[0, [-2.72, .18]]], 13.4, {
  face: t => t < T.go ? [-2.5, .2] : [carX(t), LANE], pose: (t, m) => t > T.strike + .05 && t < 23.0 ? 'cheer' : m });
actor(puppet({ body: '#5a4a3c', legs: '#3a3230', hat: 'cap', hatColor: '#3a3230', hair: '#2b1d14' }), [[0, [-2.5, .2]]], 13.45, {
  face: t => t < T.go ? [-2.72, .18] : [carX(t), LANE], pose: (t, m) => t > T.strike + .05 && t < 23.4 ? 'point' : m });
// la serveuse et le cuisinier sortent du diner
actor(puppet({ body: '#8fc6c2', body2: '#84bab6', legs: '#e6c8b0', dress: true, belt: '#f2ede2', hair: '#c9772f', shoes: '#f2ede2' }), [
  [0, [DIN.x - .02, .07]], [22.0, [DIN.x - .02, .07]], [22.8, [DIN.x - .2, .25]]], 13.5, { face: () => [.4, LANE], pose: (t, m) => t > 22.8 && t < 24.6 ? 'cheer' : m });
actor(puppet({ body: '#f2ede2', legs: '#5a5a62', hat: 'cap', hatColor: '#f2ede2', mustache: '#3a2a20', hair: '#3a2a20' }), [
  // (1,5 cm plus loin de la façade : en se tournant, son bras y entrait)
  [0, [DIN.x + .15, .085]], [22.2, [DIN.x + .15, .085]], [23.0, [DIN.x + .2, .26]]], 13.55, { face: () => [.6, LANE], pose: (t, m) => t > 23.0 && t < 25 ? 'point' : m });
// le barbier sur le pas de sa porte
actor(puppet({ body: '#f2ede2', legs: '#3a3a42', hair: '#1a1410', mustache: '#1a1410' }), [[0, [-1.62, .16]], [21.8, [-1.62, .16]], [22.6, [-1.45, .27]]], 13.5, {
  face: t => t < T.go ? [-2.5, 1.0] : [carX(t), LANE], pose: (t, m) => t > 22.6 && t < 24.2 ? 'cheer' : m });
// le pompiste, devant ses pompes : il se gratte la tête
actor(puppet({ body: '#e9e5da', legs: '#2d4e8a', hat: 'cap', hatColor: '#b8372c', belt: '#2d2a2a' }), [[0, [-3.25, 1.3]]], 13.6, {
  face: t => [carX(t) + (t > T.gone ? 2 : 0), LANE], pose: (t, m) => t > T.strike + .2 && t < 23.5 ? 'salute' : t > T.back && t < 26.5 ? 'point' : m });
// le lecteur du banc
{
  const p = puppet({ body: '#7b6a54', legs: '#3a3a42', hat: 'cap', hatColor: '#4a3f33', hair: '#9a9590' });
  p.g.position.set(.45, groundAt(.45, 1.42) + .0465, 1.402); p.g.rotation.y = HALF; world.add(p.g);
  const paper = cardPiece(rect(-.022, -.016, .022, .016), '#efe9dc', .0012); paper.position.set(.003, -.047, .004); paper.rotation.y = HALF * .9; p.arms[1].add(paper);
  p.g.userData.coulisses = { nom: 'Le lecteur du banc', note: 'Pantin assis en casquette, son journal de papier à la main ; il le lève à la foudre.' };
  onUpdate(t => { const a = life(t, 13.7, 14.3); p.g.visible = a > 0; p.g.scale.y = Math.max(.01, spring(a)) * p.s; posePuppet(p, t, 'sit'); p.arms[1].rotation.z = t > T.strike + .1 && t < 23.0 ? 2.4 : 1.2; p.arms[0].rotation.z = 1.1; });
}

// ---------------------------------------------------------------- lumière : crépuscule pendant la construction, nuit d'orage, éclairs
const DUSK = { key: '#ffc893', keyDir: [-6.5, 5.2, 5.5], hemi: '#c9bdd6', rim: '#9fb0ff', bg: '#16121a', keyI: 4.4, hemiI: .5, rimI: .9, glow: .55 };
const NIGHT = { key: '#9fb0ff', keyDir: [-4.5, 7.5, 6.0], hemi: '#56608f', rim: '#7e93ff', bg: '#0b0c14', keyI: 2.2, hemiI: .45, rimI: 1.3, glow: 1.35 };
Object.assign(LOOK, { ...DUSK, spotI: 5.2 });
const mixC = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString();
function look(t) {
  const n = smooth(prog(t, T.night0, T.night1)) * (1 - smooth(prog(t, 26.0, 27.2)));
  const L = {}; for (const k of ['key', 'hemi', 'rim', 'bg']) L[k] = mixC(DUSK[k], NIGHT[k], n);
  for (const k of ['keyI', 'hemiI', 'rimI', 'glow']) L[k] = lerp(DUSK[k], NIGHT[k], n);
  L.keyDir = DUSK.keyDir.map((v, i) => lerp(v, NIGHT.keyDir[i], n));
  // éclairs : la lumière bleu-blanc claque sur la ville
  const k = step12(t), fl = [[T.flash1, .6], [T.flash2, .7], [T.strike, 1.6], [T.back - .05, .8]].reduce((a, [tf, s]) => Math.max(a, (k > tf - .02 && k < tf + .1 ? s : 0) + (k > tf + .14 && k < tf + .2 ? s * .6 : 0)), 0);
  if (fl > 0) { L.key = mixC(L.key, '#dfe6ff', .7); L.keyI += 3.2 * fl; L.hemiI += .25 * fl; L.keyDir = [1.5, 9, 2]; }
  return L;
}

// ---------------------------------------------------------------- l'envers du décor : pièces montrées dans l'atelier (./diorama coulisses)
carG.userData.coulisses = { nom: 'La Comète', note: 'Coupé turquoise et crème découpé d’un profil, bobine de fil de cuivre sur le toit, mât à boule de laiton ; Edna au volant.' };
towerG.userData.coulisses = { nom: 'La tour de l’horloge', note: 'Quatre murs de pierre levés sur charnières, toit d’ardoise replié en pyramide, aiguilles figées sur 22 h 04.' };
kite.userData.coulisses = { nom: 'Le cerf-volant', note: 'Quatre triangles rouges et jaunes sur deux baguettes croisées, une queue de nœuds bleus et blancs.', t: 19 };
light.userData.coulisses = { nom: 'Le feu tricolore', note: 'Boîte de carton vert suspendue au câble, douze pastilles qui s’allument tour à tour sous leurs visières.' };
din.g.userData.coulisses = { nom: 'Le diner de Lou', note: 'Façade gris clair à bandes rouges, longue rangée de fenêtres lumineuses, enseigne en italique.' };

// ---------------------------------------------------------------- caméra : découpage en plans (temps de scène)
// le livre (fermé, ouverture, introduction, double page qui se dresse ; page de fin, gravure, fermeture) est cadré
// par bookShots() ; les plans de la scène vont de livre.opening.at(-1).t[1] (6,4) à TL.read[0] (29,6)
const livre = bookShots();
// (x, z, dx, dz), sans toucher au tirage. Vérifié par ./diorama contacts <nom> --ancrages
run({
  title: meta.titre, subtitle: meta.sousTitre, look,
  shots: [
    ...livre.opening,
    { t: [livre.opening.at(-1).t[1], 9.0], from: livre.opening.at(-1).to, to: [[0.3, 3.0, 7.6], [0, .5, -.8]] },  // la rue se déroule, le quartier tombe
    { t: [9.0, 11.0], from: [[1.5, 1.2, 2.7], [0, .45, -.7]], to: [[1.28, 1.1, 2.45], [0, .45, -.7]] },             // la tour et la mairie se plient
    { t: [11.0, 12.4], from: [[-1.6, .9, 3.2], [-3.0, .3, 1.2]], to: [[-1.72, .86, 3.08], [-3.0, .3, 1.2]] },      // station-service, poteaux
    { t: [12.4, 14.6], from: [[-2.35, .42, 1.75], [-3.05, .13, .76]], to: [[-2.48, .38, 1.64], [-3.05, .13, .76]] }, // la Comète s'assemble
    { t: [14.6, 17.2], from: [[-1.0, 1.25, 3.6], [-2.6, .75, .6]], to: [[-1.1, 1.35, 3.8], [-2.6, .85, .55]] },     // la nuit, le cerf-volant monte
    { t: [17.2, 18.9], from: [[-2.3, .27, 1.78], [-2.85, .14, .8]], to: [[-2.34, .26, 1.7], [-2.85, .14, .8]] }, // au ras du trottoir : Tommy
    { t: [18.9, 21.3], from: [[-2.3, 1.0, 3.2], [-2.5, .2, .76]], to: [[0.5, 1.0, 3.2], [0.3, .2, .76]], ease: x => x },  // travelling : la Comète file
    { t: [21.3, 23.0], from: [[0.9, 1.5, 4.3], [0.8, .95, .3]], to: [[0.95, 1.6, 4.5], [0.8, .95, .3]] },          // la foudre
    { t: [23.0, 24.4], from: [[0.28, .66, .25], [0, .62, -.6]], to: [[0.22, .645, .15], [0, .62, -.6]] },           // l'horloge s'affole
    { t: [24.4, 25.9], from: [[1.6, .34, 2.0], [-.8, .12, .4]], to: [[1.52, .33, 1.93], [-.85, .12, .4]] },        // les traînées de feu ; l'éclair au bout de la rue
    { t: [25.9, 27.4], from: [[-0.9, .45, 2.2], [-1.8, .14, .85]], to: [[-1.0, .42, 2.1], [-1.8, .14, .85]] },       // la Comète est revenue
    { t: [27.4, TL.read[0]], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] }, // la page presse la ville
    ...livre.ending,                                                                                                  // la page de fin, sa gravure, la couverture qui revient
  ],
});
