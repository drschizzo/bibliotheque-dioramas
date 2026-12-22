// La Machine à deviner les mots — comment fonctionne un grand modèle de langage (famille « science »).
//
// POINT DE VUE DE LA MAQUETTE : un modèle de langage de type GPT (Transformer « décodeur seul ») devient un meuble de
// carton. Un socle rose (le plongement : chaque jeton devient une carte de nombres, plus l'onde de sa position), six
// plateaux (six couches : un bord orange pour l'attention, une petite boîte bleue par mot pour le réseau de neurones de
// chaque place, des molettes de laiton pour les paramètres), une tablette verte au sommet (les probabilités du mot
// suivant). Chaque mot occupe une colonne ; sur chaque étage, sa carte-vecteur se retourne quand le calcul y passe.
// Code couleur repris de la figure 1 de Vaswani et al. (2017) : plongement rose, attention orange, réseau bleu,
// probabilités vertes. Nombres : bleu = négatif, orange = positif (carte de chaleur).
// Échelle : aucune ; c'est un schéma en volume. 6 couches au lieu de 96 (GPT-3), 8 nombres par carte au lieu de 12 288.
//
// RÉFÉRENCES REGARDÉES
//  - Vaswani et al., « Attention Is All You Need », 2017, figure 1 (blocs empilés « N× », couleurs, « Positional
//    Encoding » dessiné comme une petite sinusoïde → l'onde imprimée sur chaque carte de la ligne 0 et sur le socle) ;
//    figures 3 à 5 : l'attention dessinée comme des traits entre les mots, plus épais quand le poids est fort, une
//    couleur par tête (→ les fils de papier orange et violets, d'épaisseur variable) ; masque causal : un mot ne
//    regarde que ceux qui le précèdent (→ les fils partent toujours vers la gauche).
//  - Brown et al., 2020 (GPT-3) : 175 milliards de paramètres, 96 couches, vecteurs de 12 288, 300 milliards de jetons.
//  - OpenAI, centre d'aide : un jeton ≈ 4 caractères ≈ 3/4 de mot en anglais.
//
// SYNOPSIS DE BOUCLE — timeline({ pages: [30, 36] }) → 88,9 s de scène, ≈ 2 min 22 à l'écran (TL.slow = 1,6)
//  0.0 –  3.1  le livre fermé (toile bleu ardoise, titre à l'or), la couverture, la page de titre (gravure : l'étagère)
//  3.1 –  3.9  on lit l'introduction : ce qu'on va voir, en une phrase
//  PAGE 1 « Apprendre »            ouverture 3.9 · construction 5.6 – 14.5 · pressage 30.9 – 33.9
//   construction : seconde couche du sol (vert tableau d'école), collage de papiers, le ciel de nuit étoilé ; quatre
//   tourillons de laiton montent du socle rose, les six plateaux descendent un à un le long des tourillons, les cartes
//   vides se dressent, la tablette verte se pose ; les piles de livres tombent, le livre ouvert se déplie ; le chevalet
//   et son tableau « erreur » se dressent ; la savante et le bibliothécaire se lèvent, les étiquettes aussi.
//   action : trois lectures. Une phrase sort du livre ouvert, mot après mot, et vole jusqu'au pied de la machine ; le
//   dernier mot est caché (carte « ? »). Les cartes se retournent étage par étage, les fils d'attention se tendent, les
//   barres vertes se dressent : la machine devine. On retourne la carte cachée (« lait ») : la flèche rouge de l'erreur
//   redescend la machine et fait tourner les molettes de chaque étage (rétropropagation) ; la savante pique un point
//   plus bas sur la courbe de l'erreur. Lecture 1 : « pain » en tête, « lait » à 8 % ; lecture 2 : 31 % ; lecture 3 : 72 %.
//   verso : « La machine a lu… » ; page de chapitre II « Répondre ».
//  PAGE 2 « Répondre »             ouverture 38.5 · construction 40.2 – 49.1 · pressage 71.5 – 74.5
//   construction : sol violet ardoise, ciel d'aube ; la même machine (huit places) ; une machine à écrire géante ; la
//   roue du tirage sur son chevalet ; le tapis du chien ; la corbeille de brouillons froissés ; les pantins.
//   action : 49.2 la dactylo tape « Le chien dort sur le » : la bande sort de la machine à écrire, se découpe en
//   jetons, qui volent à leurs places (52.4). Cycle A (52.7) : plongement, six couches, fils d'attention du dernier
//   mot, barres (tapis 55 %, lit 18 %…), la roue tourne et s'arrête sur « tapis » ; le porteur l'apporte à la place 6.
//   Cycle B (59.6) : seule la nouvelle colonne se calcule (les autres sont gardées en mémoire) → « du ».
//   Cycle C (64.0) : → « couloir » (22 % seulement : on tire au sort, on ne prend pas toujours le plus probable).
//   Chaque mot tiré est posé à la place suivante (6, 7, 8), au bout de la phrase.
//  74.1 – 81.9  on lit la page de fin « Comment ça marche ? », debout
//  81.9 – 84.9  sa gravure, à plat ;  85.3 – 87.9 la couverture ramasse toutes les pages → livre fermé (jusqu'à 88.9)
//
// MICRO-ÉVÉNEMENTS : une grue de papier s'échappe du livre ouvert et tourne au-dessus des piles ; le bibliothécaire
// pousse son chariot de livres ; un livre au sommet d'une pile s'ouvre et se referme ; la savante lève le bras quand
// la courbe descend ; la dactylo s'étire ; le chien dort sur son tapis, se lève quand « tapis » sort, puis se recouche ;
// l'éclair de la roue qui s'arrête ; la vapeur du thé de la dactylo ; un brouillon froissé dans la corbeille.
import {
  THREE, V3, TL, timeline, LOOK, seed, R, pick, clamp, lerp, prog, smooth, easeInOut, easeOut, spring, step12, cyc, osc, life, track,
  world, G, paperMat, shade, jitter, flatPiece, cardPiece, shapeOf, rect, circle, symBlob, blob, uvScale, crumpleGeo,
  group, onUpdate, dropIn, blockers, popupBook, page, groundPiece, groundAt, skyTheatre, paperSmoke, bake, patches, rod,
  litter, origamiBird, puppet, actor, posePuppet, rule, run, foilMat, bookShots,
} from 'diorama';
import meta from './diorama.json' with { type: 'json' };
import {
  INK, SERIF, printedMat, printedCard, standUp, label, tile, TILE, threadSet, shelf, SL, vectorCards, wheelDraw, disc, barStrip, numCol,
} from './briques.js';

timeline({ pages: [30, 36] });
seed(2017);
const HALF = Math.PI / 2;
// pantins agrandis (× 3, à l'échelle de la machine) : la tranche des cheveux du moteur affleure celle de la tête ;
// invisible à l'image, mais zcheck la compte à cette taille → exclue du contrôle
const big = p => { p.g.traverse(o => { if (o.isMesh) o.userData.noZCheck = true; }); return p; };

// ---------------------------------------------------------------- gravures du livre
function inkStack(c, x, y, w, h, ink, { arcs = true, n = 6 } = {}) {      // l'étagère des couches, à la plume
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const cols = 5, bw = w / (cols + 1), rh = h / (n + 2);
  c.lineWidth = 2.4; c.strokeRect(x, y + rh * .6, w, h - rh * .6);
  for (let r = 0; r <= n; r++) {
    const yy = y + h - (r + 1) * rh;
    c.lineWidth = 2; c.beginPath(); c.moveTo(x, yy + rh * .82); c.lineTo(x + w, yy + rh * .82); c.stroke();
    for (let k = 0; k < cols; k++) {
      const xx = x + bw * (k + .5) + bw * .1; c.lineWidth = 1.4; c.strokeRect(xx, yy + rh * .3, bw * .8, rh * .5);
      for (let j = 0; j < 4; j++) { c.globalAlpha = .35 + .15 * ((k + j + r) % 3); c.fillRect(xx + bw * (.08 + j * .18), yy + rh * .4, bw * .13, rh * .14); c.fillRect(xx + bw * (.08 + j * .18), yy + rh * .6, bw * .13, rh * .14); }
      c.globalAlpha = 1;
    }
    if (arcs && r > 0) {
      c.lineWidth = 1.2; const last = cols - 1, ax = x + bw * (last + .9);
      for (let k = 0; k < last; k++) { const bx = x + bw * (k + .9); c.beginPath(); c.moveTo(ax, yy + rh * .3); c.quadraticCurveTo((ax + bx) / 2, yy + rh * .3 - rh * (.12 + .05 * (last - k)), bx, yy + rh * .3); c.stroke(); }
    }
  }
  c.restore();
}
function frontispiece(c, x, y, w, h, ink) {        // la machine entre les livres et la roue
  c.save(); c.strokeStyle = c.fillStyle = ink;
  for (let yy = y + 8; yy < y + h * .78; yy += 12) { c.lineWidth = .8; c.globalAlpha = .45; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }
  c.globalAlpha = 1;
  c.fillStyle = '#efe6d3'; c.fillRect(x + w * .3, y + h * .08, w * .4, h * .74); c.fillStyle = ink;
  inkStack(c, x + w * .3, y + h * .08, w * .4, h * .74, ink);
  c.lineWidth = 2; for (let s = 0; s < 4; s++) for (let b = 0; b < 6 - s; b++) { const bx = x + w * (.04 + s * .055), by = y + h * (.8 - b * .045); c.strokeRect(bx, by, w * .05, h * .04); }
  const wx = x + w * .84, wy = y + h * .5, wr = w * .1; c.lineWidth = 2.5; c.beginPath(); c.arc(wx, wy, wr, 0, Math.PI * 2); c.stroke();
  [0, .55, .9, 1.25, 1.6].forEach(a => { c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a * Math.PI * 2 / 1.6 * .5 + 1) * wr, wy + Math.sin(a * Math.PI * 2 / 1.6 * .5 + 1) * wr); c.stroke(); });
  c.beginPath(); c.moveTo(wx - wr * .7, y + h * .82); c.lineTo(wx, wy); c.lineTo(wx + wr * .7, y + h * .82); c.stroke();
  c.beginPath(); c.moveTo(wx, wy - wr - 2); c.lineTo(wx - 8, wy - wr - 18); c.lineTo(wx + 8, wy - wr - 18); c.closePath(); c.fill();
  c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + h * .84); c.lineTo(x + w, y + h * .84); c.stroke();
  c.font = `italic 30px ${SERIF}`; c.textAlign = 'center';
  c.fillText('lire', x + w * .13, y + h * .93); c.fillText('calculer', x + w * .5, y + h * .93); c.fillText('tirer', x + w * .84, y + h * .93);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function finIllustration(c, x, y, w, h, ink) {      // schéma du Transformer décodeur, d'après la figure 1 de 2017
  c.save(); c.strokeStyle = c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle';
  const cx = x + w * .5, bw = w * .44, box = (yy, hh, txt, fill) => {
    c.fillStyle = fill; c.fillRect(cx - bw / 2, yy, bw, hh); c.fillStyle = ink; c.lineWidth = 2; c.strokeRect(cx - bw / 2, yy, bw, hh);
    c.font = `italic ${Math.round(hh * .42)}px ${SERIF}`; c.fillText(txt, cx, yy + hh / 2);
  };
  const arrow = (y0, y1) => { c.lineWidth = 2; c.beginPath(); c.moveTo(cx, y0); c.lineTo(cx, y1 + 6); c.stroke(); c.beginPath(); c.moveTo(cx, y1); c.lineTo(cx - 6, y1 + 10); c.lineTo(cx + 6, y1 + 10); c.closePath(); c.fill(); };
  const H = h / 9;
  box(y + h - H * 1.1, H * .8, 'jetons', '#f3d9cf'); arrow(y + h - H * 1.1, y + h - H * 1.75);
  box(y + h - H * 2.55, H * .8, 'plongement + position', '#f0c9cf'); arrow(y + h - H * 2.55, y + h - H * 3.05);
  c.lineWidth = 2.5; c.strokeRect(cx - bw / 2 - 16, y + h - H * 6.35, bw + 32, H * 3.2);
  box(y + h - H * 4.0, H * .8, 'attention masquée', '#f6d7b8'); arrow(y + h - H * 4.0, y + h - H * 4.5);
  box(y + h - H * 5.45, H * .8, 'réseau de chaque mot', '#cfe0ef');
  c.font = `italic ${Math.round(H * .5)}px ${SERIF}`; c.textAlign = 'left'; c.fillText('× 96', cx + bw / 2 + 26, y + h - H * 4.75);
  c.textAlign = 'center'; arrow(y + h - H * 6.35, y + h - H * 6.95);
  box(y + h - H * 7.75, H * .8, 'probabilités du mot suivant', '#d5e6cf'); arrow(y + h - H * 7.75, y + h - H * 8.4);
  c.font = `italic ${Math.round(H * .45)}px ${SERIF}`; c.fillText('tirage → nouveau jeton', cx, y + H * .35);
  c.lineWidth = 1.6; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(cx + bw / 2 + 4, y + H * .35); c.quadraticCurveTo(x + w * .98, y + h * .5, cx + bw / 2 + 4, y + h - H * .7); c.stroke(); c.setLineDash([]);
  c.restore();
}
function emblem(c, cx, cy, r, col) {               // médaillon : une ligne de cartes et leurs fils d'attention
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .92, 0, Math.PI * 2); c.stroke();
  const n = 5, bw = r * .26, x0 = cx - (n - 1) / 2 * bw * 1.25;
  for (let k = 0; k < n; k++) { c.lineWidth = r * .02; c.strokeRect(x0 + k * bw * 1.25 - bw / 2, cy, bw, bw * .7); }
  for (let k = 0; k < n - 1; k++) { c.lineWidth = r * (.012 + .008 * k); const ax = x0 + (n - 1) * bw * 1.25, bx = x0 + k * bw * 1.25; c.beginPath(); c.moveTo(ax, cy - 2); c.quadraticCurveTo((ax + bx) / 2, cy - r * (.15 + .1 * (n - 1 - k)), bx, cy - 2); c.stroke(); }
  c.font = `italic ${Math.round(r * .2)}px ${SERIF}`; c.textAlign = 'center'; c.fillText('?', cx, cy + r * .58);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre, cloth: meta.livre.toile, gold: meta.livre.or, ground: '#a9b59a',
  intro: 'Une machine de papier à six étages apprend en lisant des piles de livres, puis elle répond en devinant le mot suivant, un mot après l’autre.',
  emblem, frontispiece,
  fin: {
    title: 'Comment ça marche ?',
    text: `Un modèle de langage ne fait qu’une chose : deviner le morceau de texte suivant. Pour répondre, il devine un jeton, le tire au sort parmi les plus probables, l’ajoute à la phrase et recommence, des centaines de fois.

La maquette a six couches, des cartes de huit nombres et dix molettes par étage. GPT-3 (2020) a 96 couches, des vecteurs de 12 288 nombres et 175 milliards de paramètres, réglés en lisant 300 milliards de jetons ; un jeton vaut environ trois quarts de mot. Les mots, les numéros et les pourcentages de la maquette sont inventés pour l’exemple, et seuls les fils du dernier mot sont montrés.

L’attention vient d’un article de 2017, « Attention Is All You Need » : à chaque couche, chaque mot regarde ceux qui le précèdent et y puise ce qui l’éclaire. Le modèle ne garde pas les livres qu’il a lus : tout ce qu’il en a appris tient dans le réglage de ses molettes.`,
    caption: 'Le Transformer décodeur, d’après la figure 1 de Vaswani et al. (2017).',
    illustration: finIllustration,
  },
});

// petits outils communs
const placeOn = (o, x, z, y = 0) => { o.position.set(x, groundAt(x, z) + y, z); world.add(o); return o; };
function appear(o, t0, dur = .5) { onUpdate(t => { const p = life(t, t0, t0 + dur); o.visible = p > 0; o.scale.y = Math.max(.01, spring(p, 5, 12)); }); return o; }
const flashMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c8').multiplyScalar(4) });
// une carte (jeton) qui suit des segments de vol : [{ t: [a, b], A: [x, y, z, rx, ry], B: [...], h }] ; cachée avant le
// premier segment et, si hideAfter, après le dernier. rx = 0 debout, -π/2 couchée à plat.
function flight(o, segs, { hideAfter = false, hideBefore = true } = {}) {
  world.add(o);
  onUpdate(t => {
    const s0 = segs[0], sN = segs[segs.length - 1];
    o.visible = !(hideBefore && t < s0.t[0]) && !(hideAfter && t > sN.t[1]);
    let s = s0; for (const q of segs) if (t >= q.t[0]) s = q;
    if (s.fn && t >= s.t[0] && t < s.t[1]) { const q = s.fn(t); o.position.set(q[0], q[1], q[2]); o.rotation.set(q[3], q[4], 0); return; }
    const u = easeInOut(prog(t, s.t[0], s.t[1])), A = s.A, B = s.B;
    o.position.set(lerp(A[0], B[0], u), lerp(A[1], B[1], u) + (s.h || 0) * 4 * u * (1 - u), lerp(A[2], B[2], u));
    o.rotation.set(lerp(A[3], B[3], u), lerp(A[4] || 0, B[4] || 0, u), (s.spin || 0) * Math.sin(u * Math.PI));
  });
  return o;
}
const TY = G + TILE.h / 2 + .001;                        // hauteur du centre d'un jeton debout
const LY = G + TILE.th / 2 + .001;                       // jeton couché à plat

// ---------------------------------------------------------------- étagère animée : programme d'un passage
// Pour une étagère S et ses cartes C : calcule la colonne `cols` (places) étage par étage à partir de t0, tend les fils
// d'attention du mot `last` vers ceux qui le précèdent. Renvoie la date de fin et les objets à replier.
function forwardPass(S, C, { cols, last, t0, dRow = .22, dCol = .04, weights, colors = ['#d9742f', '#7d58a6'], tDown = 1e9, tThread = tDown }) {
  for (let r = 0; r < S.rows; r++) for (const k of cols) C[r][k].userData.flips.push([t0 + r * dRow + (k - cols[0]) * dCol, tDown]);
  const threads = [];
  for (let r = 1; r < S.rows; r++) {
    const yTop = S.rowY(r) + SL.cardH + .005, arcs = [];     // les fils partent du bord haut des cartes
    for (let k = 0; k < last; k++) {
      const w = weights(r, k), d = last - k;
      arcs.push({ a: [S.sx(last) - .02, yTop, S.cardZ], b: [S.sx(k) + .02, yTop, S.cardZ], h: Math.min(.12, .03 + .022 * d), r: .0016 + .005 * w });
    }
    const ts = threadSet(S.g, arcs, colors[r % 2]), ta = t0 + r * dRow - .05;
    onUpdate(t => ts.reveal(prog(t, ta, ta + .35) * (1 - prog(t, tThread, tThread + .25))));
    threads.push(ts);
  }
  return t0 + (S.rows - 1) * dRow + .4;
}
// barres des probabilités sur la tablette verte : se dressent à t0, se couchent à t1
function probBars(S, items, t0, t1 = 1e9, col = '#e2b03c') {
  const sp = .5, g = new THREE.Group(); g.position.set(0, S.topY, 0); S.g.add(g);
  const bars = items.map(([w, p], i) => {
    const x = (i - (items.length - 1) / 2) * sp;
    const b = cardPiece(rect(-.1, 0, .1, 1), i ? col : shade(col, 1.08), .008); b.position.set(x, 0, -.05); g.add(b);
    const cap = cardPiece(rect(-.11, 0, .11, .014), shade(col, .7), .012); g.add(cap);
    return { b, cap, h: Math.max(.03, p * 1.15), x };
  });
  const strip = barStrip(items, sp); strip.position.set(0, .037, S.D / 2 - .03); for (const x of [-1, 0, 1]) { const pat = cardPiece(shapeOf([[-.03, 0], [.012, 0], [-.012, .052]]), '#4f8a52', .01); pat.rotation.y = -HALF; pat.position.set(x * (items.length - 1) / 2 * sp * .9, 0, S.D / 2 - .024); g.add(pat); } strip.rotation.x = -.35; g.add(strip);
  onUpdate(t => {
    const on = life(t, t0, t0 + .2) * (1 - life(t, t1, t1 + .3)); g.visible = on > 0;
    strip.scale.y = Math.max(.01, on);
    bars.forEach(({ b, cap, h, x }, i) => {
      const k = spring(life(t, t0 + .1 + i * .07, t0 + .7 + i * .07), 4.5, 10) * (1 - life(t, t1, t1 + .3));
      b.scale.y = Math.max(.001, h * k); b.visible = k > 0; cap.visible = k > 0; cap.position.set(x, h * k, -.05);
    });
  });
  return g;
}

// =====================================================================================================================
// PAGE 1 — APPRENDRE
// =====================================================================================================================
const P1 = page(1, { end: { title: 'La machine a beaucoup lu', text: 'Des milliards de phrases plus tard, ses molettes sont réglées et ne bougeront plus. Maintenant, quelqu’un lui écrit.' } });
{
  const b = P1.build[0];
  groundPiece({ pts: symBlob(4.7, 3.25), color: '#3f5c4d', second: { pts: blob(-.1, .2, 3.95, 2.6, 120, .7, 4.2), color: '#4f6d5b' } });
  patches(40, [-4.2, 4.2, -2.4, 2.9], ['#58776a', '#476656', '#5f7f6d', '#3c584a', '#6a8574'], b + .5, { accept: (x, z) => (x / 4.0) ** 2 + (z / 2.75) ** 2 < 1 });
  skyTheatre({
    t0: b + 1.0, skyGlow: .3, sky: ['#18223d', '#26365d', '#3d5480', '#6f7fa0', '#b8b3ad'], ranges: ['#3d3a52', '#4a4560'], rangeH: [.25, .65],
    stars: 160, washes: false, sun: { color: '#f2e6bf', rays: null, pos: [-2.7, 2.5] }, clouds: 2, cloudCol: ['#7c86a3', '#9aa2ba'],
  });

  // --- la machine (cinq places)
  const S = shelf(world, { cx: 0, cz: -1.55, slots: 5 });
  S.parts.knobs.forEach(({ kn }) => { kn.position.z += .004; });   // la molette tournait 2 mm dans le bord orange : posée contre lui
  S.g.userData.coulisses = { nom: 'La machine à deviner', note: 'Socle rose du plongement, six plateaux-couches (bord orange de l’attention, boîtes bleues du réseau, molettes de laiton), tablette verte des probabilités, cartes-vecteurs recto verso.', t: 29 };
  const T1 = { base: b + 1.6, rods: b + 2.0, tray: r => b + 2.5 + r * .32, top: b + 4.6 };
  dropIn(S.parts.base, T1.base, .6, .8, 0);
  appear(S.parts.frame, T1.rods, .7);
  S.parts.trays.forEach((tg, r) => dropIn(tg, T1.tray(r), .55, 1.2, 0));
  dropIn(S.parts.top, T1.top, .55, 1.0, 0);
  const C = vectorCards(S, [], (r, k) => (r ? T1.tray(r - 1) + .45 : T1.base + .6) + k * .05);
  blockers.push({ x: 0, z: -1.55, r: 1.4 }, { x: 0, z: -.85, r: 1.0 });

  // --- les livres : le corpus
  const books = [];
  const BOOKC = ['#8f2f2a', '#2f4f7a', '#6b5a2e', '#2d5e4a', '#7a3d63', '#a8683a', '#384152', '#9a8a5a'];
  function book(w, d, h, col) {
    const g = new THREE.Group();
    const cov = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), paperMat(col)); cov.castShadow = cov.receiveShadow = true; g.add(cov);
    const pg = new THREE.Mesh(new THREE.BoxGeometry(w * .94, h * .8, d * .96), paperMat('#efe6d0')); pg.position.set(w * .025, 0, 0); g.add(pg);
    for (const s of [-1, 1]) { const band = new THREE.Mesh(new THREE.BoxGeometry(.006, h * 1.02, d * .2), paperMat(shade(col, .7))); band.position.set(-w / 2 - .001, 0, s * d * .28); g.add(band); }
    return g;
  }
  const stacks = [[-3.7, -1.3, 7], [-3.25, -1.75, 9], [-3.9, -.45, 5], [-3.35, -.85, 8], [-2.85, -1.45, 6], [-3.55, .35, 4], [-2.95, -.35, 5], [-2.6, -2.05, 7], [-3.95, -2.05, 6]];
  stacks.forEach(([x, z, n], si) => {
    const sg = new THREE.Group(); let y = 0;
    for (let i = 0; i < n; i++) {
      const w = R(.26, .36), d = R(.18, .24), h = R(.03, .055), bk = book(w, d, h, pick(BOOKC));
      bk.position.set(R(-.02, .02), y + h / 2, R(-.02, .02)); bk.rotation.y = R(-.25, .25); y += h; sg.add(bk);
    }
    bake(sg); placeOn(sg, x, z); sg.rotation.y = R(0, 3);
    dropIn(sg, b + 3.0 + si * .15, .6, 1.0, .1); books.push(sg);
    blockers.push({ x, z, r: .25 });
  });
  // un livre au sommet d'une pile qui s'ouvre et se referme (couverture sur charnière)
  {
    const [x, z] = [-2.95, -.35], hTop = .28;
    const lidG = new THREE.Group(); placeOn(lidG, x, z, 0);
    const base = book(.3, .21, .04, '#2f4f7a'); base.position.y = hTop + .02; lidG.add(base);
    const hinge = new THREE.Group(); hinge.position.set(-.15, hTop + .042, 0); lidG.add(hinge);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(.3, .006, .21), paperMat('#7a3d63')); lid.position.x = .15; lid.castShadow = true; hinge.add(lid);
    onUpdate(t => { const p = life(t, b + 4.5, b + 5); lidG.visible = p > 0 && t > b + 3.9; hinge.rotation.z = Math.max(0, osc(step12(t), 1.3)) ** 3 * 1.1; });
  }
  // le livre ouvert d'où sortent les phrases
  const OB = [-2.25, .25];
  {
    const og = new THREE.Group(); placeOn(og, OB[0], OB[1]); og.rotation.y = .15;
    const text = (c, w, h) => {
      c.fillStyle = '#f1e8d3'; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(42,33,27,.75)';
      for (let l = 0; l < 14; l++) { let xx = w * .1; while (xx < w * .9) { const ww = w * R(.04, .14); if (xx + ww < w * .9) c.fillRect(xx, h * (.1 + l * .058), ww, h * .018); xx += ww + w * .025; } }
    };
    const pm = printedMat(.36, .5, text, { px: 256 });
    const cover = flatPiece(rect(-.39, -.27, .39, .27), '#8f2f2a', .014); og.add(cover);
    const leaves = [];
    for (const s of [-1, 1]) {
      const h = new THREE.Group(); h.position.set(0, .016, 0); og.add(h);
      const blockM = new THREE.Mesh(new THREE.BoxGeometry(.36, .025, .5), [paperMat('#efe6d0'), paperMat('#efe6d0'), pm, paperMat('#efe6d0'), paperMat('#efe6d0'), paperMat('#efe6d0')]);
      blockM.position.set(s * .185, .012, 0); blockM.castShadow = blockM.receiveShadow = true; h.add(blockM);
      leaves.push([h, s]);
    }
    onUpdate(t => {
      const p = life(t, b + 4.6, b + 5.4); og.visible = p > 0;
      leaves.forEach(([h, s]) => { h.rotation.z = -s * (HALF * .9) * (1 - spring(p, 4, 9)) + s * .05; });
    });
    blockers.push({ x: OB[0], z: OB[1], r: .45 });
  }

  // --- le tableau de l'erreur, sur son chevalet
  const CH = [2.25, -.95];
  const board = new THREE.Group(); placeOn(board, CH[0], CH[1]); board.rotation.y = -.35;
  {
    const W = .78, H = .56, curve = [[.1, .12], [.16, .2], [.22, .3], [.3, .36], [.38, .44], [.46, .48], [.52, .52]];
    const draw = (c, w, h) => {
      c.fillStyle = '#f2e9d4'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(42,33,27,.18)'; c.lineWidth = 1; for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo(w * i / 12, h * .12); c.lineTo(w * i / 12, h * .86); c.stroke(); } for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(w * .08, h * (.12 + i * .1)); c.lineTo(w * .96, h * (.12 + i * .1)); c.stroke(); }
      c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(w * .08, h * .1); c.lineTo(w * .08, h * .86); c.lineTo(w * .96, h * .86); c.stroke();
      c.fillStyle = INK; c.font = `italic ${Math.round(h * .08)}px ${SERIF}`; c.textAlign = 'left'; c.fillText('erreur', w * .1, h * .08);
      c.textAlign = 'right'; c.fillText('phrases lues →', w * .95, h * .95);
      c.strokeStyle = '#b8342a'; c.lineWidth = 2.5; c.setLineDash([5, 5]); c.beginPath(); curve.forEach(([u, v], i) => { const xx = w * (.08 + u * .88), yy = h * (.1 + v * .76); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }); c.stroke(); c.setLineDash([]);
    };
    const bd = printedCard(W, H, .012, draw, paperMat('#c9b896'), '#e7dcc4', { px: 512 }); bd.position.set(0, .3 + H / 2, 0); bd.rotation.x = -.12; board.add(bd);
    const frame = new THREE.Group(); board.add(frame);
    // les montants passent derrière la feuille (ils barraient le texte), la tablette la porte par-dessous
    for (const x0 of [-.3, .3]) rod(frame, [x0, 0, .054], [x0 * .55, .9, -.0545], .01, '#8a5f3a');
    rod(frame, [0, 0, -.3], [0, .88, -.058], .01, '#8a5f3a'); rod(frame, [-.17, .87, -.051], [.17, .87, -.051], .009, '#8a5f3a');
    rod(frame, [-.4, .291, .033], [.4, .291, .033], .012, '#8a5f3a');
    bake(frame);
    appear(board, b + 6.0, .7);
    board.userData.coulisses = { nom: 'Le tableau de l’erreur', note: 'Chevalet en tourillons, papier quadrillé imprimé, trois attaches parisiennes rouges reliées par un fil : l’erreur baisse à chaque lecture.' };
    blockers.push({ x: CH[0], z: CH[1], r: .5 });
    // trois points piqués (attaches parisiennes rouges) et le fil qui les relie : l'erreur baisse
    const pts = [[.6, .62], [.7, .74], [.8, .8]].map(([u, v]) => [-W / 2 + u * W * .88 + W * .04, .3 + H - (.1 + v * .76) * H]);
    const brad = new THREE.SphereGeometry(.014, 14, 8), zf = y => .0066 + (.3 + H / 2 - y) * Math.tan(.12);   // face de la feuille, inclinée
    board.userData.pts = pts.map(([x, y]) => { const m = new THREE.Mesh(brad, new THREE.MeshStandardMaterial({ color: 0xb8342a, metalness: .5, roughness: .4 })); m.position.set(x, y - .012, zf(y - .012) + .004); m.castShadow = true; board.add(m); return m; });
    board.userData.links = [];
    // le fil s'arrête au bord de chaque attache (il la traversait de part en part)
    const cut = (a, b, da, db) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); const p = (x, y) => [x, y, zf(y) + .004]; return [p(a[0] + dx / l * da, a[1] + dy / l * da), p(b[0] - dx / l * db, b[1] - dy / l * db)]; };
    for (let i = 0; i < pts.length - 1; i++) board.userData.links.push(rod(board, ...cut([pts[i][0], pts[i][1] - .012], [pts[i + 1][0], pts[i + 1][1] - .012], .015, .015), .004, '#b8342a'));
    // dernier point du pointillé imprimé → premier point piqué
    board.userData.links.unshift(rod(board, ...cut([-W / 2 + W * (.08 + .52 * .88), .3 + H - (.1 + .52 * .76) * H - .012], [pts[0][0], pts[0][1] - .012], 0, .015), .004, '#b8342a'));
  }

  // --- les pantins : la savante au tableau, le bibliothécaire et son chariot
  const sav = big(puppet({ body: '#7a2f3a', body2: '#6a2832', legs: '#2f2b30', hair: '#2b1d14', shirt: '#efe6d3', dress: true, scale: 3 }));
  const pointT = [];
  sav.g.userData.coulisses = { nom: 'La savante', note: 'Robe bordeaux : elle pique sur le tableau un point plus bas à chaque lecture.', t: 29 };
  actor(sav, [[0, [1.75, -.62]]], b + 7.2, { face: () => [CH[0], CH[1]], pose: t => (pointT.some(a => t > a - .4 && t < a + .5) ? 'point' : pointT.some(a => t > a + .5 && t < a + 1.2) ? 'cheer' : 'idle') });
  const cart = new THREE.Group();
  {
    const box = new THREE.Mesh(new THREE.BoxGeometry(.3, .12, .18), paperMat('#7a5a3a')); box.position.y = .12; box.castShadow = true; cart.add(box);
    for (let i = 0; i < 5; i++) { const bk = book(.045, .15, .13, BOOKC[i]); bk.position.set(-.11 + i * .055, .245, 0); cart.add(bk); }
    for (const x of [-.11, .11]) for (const z of [-.08, .08]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .012, 16), paperMat('#3a3330')); w.rotation.x = HALF; w.position.set(x, .035, z); cart.add(w); }
    rod(cart, [-.15, .16, -.08], [-.25, .3, -.08], .006, '#3a3330'); rod(cart, [-.15, .16, .08], [-.25, .3, .08], .006, '#3a3330'); rod(cart, [-.25, .3, -.09], [-.25, .3, .09], .006, '#3a3330');
    bake(cart);
  }
  world.add(cart);
  const libPath = [[0, [-2.4, 1.55]], [b + 9.5, [-2.4, 1.55]], [b + 16, [1.3, 1.75]], [b + 18, [1.3, 1.75]], [b + 23.5, [-1.9, 1.5]]];
  const libPos = track(libPath, x => x);
  actor(big(puppet({ body: '#3e5266', legs: '#2c2a2e', hair: '#5a4030', hat: 'cap', hatColor: '#2b3440', scale: 3 })), libPath, b + 7.6, {
    pose: (t, m) => (m === 'walk' ? 'push' : m), face: () => [0, -1.5],
  });
  onUpdate(t => {
    const p = life(t, b + 7.6, b + 8.2); cart.visible = p > 0; cart.scale.y = Math.max(.01, spring(p));
    const q0 = libPos(t), q1 = libPos(t + .1), vx = q1[0] - q0[0], vz = q1[1] - q0[1];
    const dir = Math.hypot(vx, vz) > .001 ? Math.atan2(vz, vx) : (t > b + 17 ? Math.PI : 0);
    cart.position.set(q0[0] + Math.cos(dir) * .36, groundAt(q0[0], q0[1]), q0[1] + Math.sin(dir) * .345); cart.rotation.y = -dir + Math.PI;
  });

  // --- une grue de papier s'échappe du livre ouvert et tourne au-dessus des piles
  {
    const bird = origamiBird('#f1ead8', 1.5); world.add(bird.g);
    onUpdate(t => {
      const t0 = b + 10.6, p = life(t, t0, t0 + 1.5), a = cyc(t, 3) * Math.PI * 2;
      bird.g.visible = p > 0;
      const cx = -3.0, cz = -.6, r = .75, y = 1.0 + .08 * osc(t, 2);
      const ox = cx + Math.cos(a) * r, oz = cz + Math.sin(a) * r * .7;
      bird.g.position.set(lerp(OB[0], ox, easeOut(p)), lerp(.25, y, easeOut(p)), lerp(OB[1], oz, easeOut(p)));   // .25 : elle naît au-dessus des pages (à .1 ses ailes entraient dans le livre)
      bird.g.rotation.set(0, -a - HALF, -.25);
      bird.flap(t, 0, 9);
    });
  }
  // brouillons et papiers épars
  const n0 = world.children.length;
  litter(70, [-4.2, 4.2, -2.4, 2.8], b + 1.4, { colors: ['#efe6d0', '#e8c7a8', '#d9c7a0', '#cfd8c4', '#f2dccf'], size: [.012, .03], accept: (x, z) => (x / 4) ** 2 + (z / 2.7) ** 2 < 1 && Math.hypot(x, z + 1.4) > 1.5 });
  {   // pas de papiers sous les roues du chariot (elles les traversaient) : on retire ceux de son passage, une fois tirés
    const cartAt = []; for (let t = b + 7.6; t < b + 24; t += .05) { const q0 = libPos(t), q1 = libPos(t + .1), vx = q1[0] - q0[0], vz = q1[1] - q0[1], dir = Math.hypot(vx, vz) > .001 ? Math.atan2(vz, vx) : (t > b + 17 ? Math.PI : 0); cartAt.push([q0[0] + Math.cos(dir) * .34, q0[1] + Math.sin(dir) * .34]); }
    world.children.slice(n0).forEach(m => { if (cartAt.some(([x, z]) => Math.hypot(m.position.x - x, m.position.z - z) < .24)) m.removeFromParent(); });
  }

  // --- étiquettes
  const lab = (txt, x, z, ry, t0, y = 0) => { const L = label(txt, { size: 1.3 }); const o = standUp(world, L.g, t0); o.position.set(x, groundAt(x, z) + y, z); o.rotation.y = ry; return o; };
  lab('livres', -3.3, .75, .25, b + 6.4);
  lab('couches', -1.55, -1.05, .2, b + 6.6);
  lab('molettes', 1.48, -.85, -.3, b + 6.8);
  lab('phrase à trous', 1.2, -.5, -.15, b + 7.0);

  // --- trois lectures
  const SENT = [
    { words: [['Le', 1102], ['chat', 8823], ['boit', 30514], ['du', 1185]], probs: [.08, .27, .17, .26, .22] },
    { words: [['Le', 1102], ['veau', 41207], ['boit', 30514], ['du', 1185]], probs: [.31, .36, .14, .10, .09] },
    { words: [['L’', 372], ['enfant', 9341], ['boit', 30514], ['du', 1185]], probs: [.72, .06, .15, .04, .03] },
  ];
  const VOC = ['lait', 'pain', 'thé', 'vélo', 'ciel'];
  const CYC = [14.6, 19.9, 24.6];
  const slotP = (k, y = TY) => [S.worldX(k), y, -.88];
  const bookP = i => [OB[0] + .05 + (i - 2) * .02, G + .06, OB[1], -HALF, 0];
  // flèche rouge de l'erreur, qui redescend le long du montant droit
  const arrow = cardPiece(shapeOf([[-.05, .07], [-.02, .07], [-.02, .14], [.02, .14], [.02, .07], [.05, .07], [0, 0]]), '#c0392b', .012);
  const arrowG = new THREE.Group(); arrowG.add(arrow); world.add(arrowG);
  const SIG = [];
  SENT.forEach((s, ci) => {
    const c = CYC[ci], f = ci ? 1 : 1.15, last = ci === 2;
    const endT = last ? 1e9 : CYC[ci + 1] - .6;
    // les mots sortent du livre et volent à leurs places ; à la fin de la lecture, ils se replient sur place
    // (revenus ensemble au livre, ils convergeaient et se traversaient en vol puis s'empilaient au même endroit)
    const fold = tk => onUpdate(t => { if (last || t < endT) return; const k = Math.max(.01, 1 - smooth(prog(t, endT, endT + .45))); tk.scale.setScalar(k); tk.position.y -= (1 - k) * TILE.h / 2; });
    s.words.forEach(([w, id], i) => {
      const tk = tile(w, id), a0 = c + i * .14 * f, a1 = a0 + .75 * f, B = [...slotP(i), 0, 0];
      const segs = [{ t: [a0, a1], A: bookP(i), B, h: .5, spin: .3 }];
      if (!last) segs.push({ t: [endT, endT + .45], A: B, B });
      flight(tk, segs, { hideAfter: !last }); fold(tk);
    });
    // le mot caché, retourné face « ? »
    {
      const qback = (c2, w, h) => { c2.fillStyle = '#d8b25c'; c2.fillRect(0, 0, w, h); c2.strokeStyle = INK; c2.lineWidth = h * .04; c2.strokeRect(h * .08, h * .08, w - h * .16, h - h * .16); c2.fillStyle = INK; c2.font = `italic ${Math.round(h * .62)}px ${SERIF}`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillText('?', w / 2, h * .54); };
      const tk = tile('lait', 25603, { back: qback });
      const a0 = c + 4 * .14 * f, a1 = a0 + .75 * f, tr = c + 3.2 * f, P = slotP(4);
      const segs = [{ t: [a0, a1], A: [...bookP(4).slice(0, 3), -HALF, Math.PI], B: [...P, 0, Math.PI], h: .5 }, { t: [tr, tr + .45], A: [...P, 0, Math.PI], B: [...P, 0, 2 * Math.PI], h: .08 }];
      if (!last) segs.push({ t: [endT, endT + .45], A: [...P, 0, 2 * Math.PI], B: [...P, 0, 2 * Math.PI] });
      flight(tk, segs, { hideAfter: !last }); fold(tk);
    }
    // le calcul monte, la machine devine
    const W = [[.5, .2, .9, .6], [.3, .5, .8, .7], [.2, .8, .5, .9], [.4, .6, .9, .5], [.6, .9, .4, .7], [.2, .9, .6, .8]];
    forwardPass(S, C, { cols: [0, 1, 2, 3], last: 3, t0: c + 1.0 * f, dRow: .22 * f, weights: (r, k) => W[r - 1][k] * (ci === 0 ? .55 : 1), tDown: last ? 1e9 : endT, tThread: last ? 1e9 : endT });
    probBars(S, VOC.map((w, i) => [w, s.probs[i]]), c + 2.75 * f, last ? 1e9 : endT);
    // l'erreur redescend : la flèche rouge, les molettes tournent étage par étage
    const s0 = c + 3.55 * f, s1 = s0 + .9 * f;
    SIG.push([s0, s1]); pointT.push(s1 + .15);
    S.parts.knobs.forEach(({ kn, r }) => { (kn.userData.turns ||= []).push(s0 + (S.rows - 1 - r) / S.rows * (s1 - s0)); });
    // un point plus bas sur la courbe
    const pt = board.userData.pts[ci], lk = board.userData.links[ci];
    onUpdate(t => { const p = life(t, s1 + .15, s1 + .45); pt.visible = p > 0; pt.scale.setScalar(Math.max(.01, spring(p))); lk.visible = p > 0; lk.scale.y = Math.max(.01, p); });
  });
  onUpdate(t => {
    let on = 0, y = S.topY;
    for (const [a, z] of SIG) if (t >= a - .2 && t <= z + .3) { on = 1; y = lerp(S.topY + .1, S.rowY(0) + .1, easeInOut(prog(t, a, z))); }
    arrowG.visible = on > 0; arrowG.position.set(S.W / 2 + .1, y, -1.55 + S.D / 2 + .02);
    arrowG.rotation.y = -.3;
    for (const { kn } of S.parts.knobs) { let r0 = kn.userData.r0; for (const a of kn.userData.turns || []) r0 += kn.userData.dr * easeInOut(prog(t, a, a + .35)) * .6; kn.rotation.z = r0; }
  });
}

// =====================================================================================================================
// PAGE 2 — RÉPONDRE
// =====================================================================================================================
function chapIllu(c, x, y, w, h, ink) {             // la roue du tirage et la phrase qui s'allonge
  c.save(); c.strokeStyle = c.fillStyle = ink;
  const cx = x + w * .5, cy = y + h * .4, r = Math.min(w, h) * .3, parts = [.55, .18, .12, .09, .06];
  let a = -Math.PI / 2;
  parts.forEach((p, i) => { c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, a, a + p * Math.PI * 2); c.closePath(); c.stroke();
    if (i % 2 === 0) { c.save(); c.clip(); c.lineWidth = 1; for (let k = -r; k < r; k += 7) { c.beginPath(); c.moveTo(cx + k, cy - r); c.lineTo(cx + k + r, cy + r); c.stroke(); } c.restore(); }
    a += p * Math.PI * 2; });
  c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(cx, cy - r - 4); c.lineTo(cx - 10, cy - r - 24); c.lineTo(cx + 10, cy - r - 24); c.closePath(); c.fill();
  const words = ['Le', 'chien', 'dort', 'sur', 'le', '…'], bw = w / 7.2;
  words.forEach((wd, i) => { const bx = x + w * .04 + i * bw * 1.12, by = y + h * .82; c.lineWidth = 2; c.strokeRect(bx, by, bw, h * .1); c.font = `italic ${Math.round(h * .05)}px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(wd, bx + bw / 2, by + h * .05); });
  c.restore();
}
const P2 = page(2, { ground: '#b4a9c2', title: 'Répondre', text: 'Un mot à la fois : deviner, tirer au sort, l’ajouter à la phrase, recommencer.', illustration: chapIllu });
{
  const b = P2.build[0];
  groundPiece({ pts: symBlob(4.7, 3.25), color: '#47496a', second: { pts: blob(.1, .15, 3.95, 2.6, 120, .7, 9.1), color: '#565a7c' }, t0: b });
  patches(40, [-4.2, 4.2, -2.4, 2.9], ['#5e6286', '#4c5072', '#666a8c', '#43466a', '#6f6f8f'], b + .5, { accept: (x, z) => (x / 4.0) ** 2 + (z / 2.75) ** 2 < 1 });
  skyTheatre({
    t0: b + 1.0, skyGlow: .4, sky: ['#2f4a78', '#55709c', '#9aa7c0', '#e2c3a6', '#f3d7a8'], ranges: ['#6a6080', '#7d6f8c'], rangeH: [.25, .6],
    sun: { color: '#f3b35a', rays: '#e58b45', pos: [-2.6, 2.3] }, clouds: 3, cloudCol: ['#efe3d6', '#f7ece0'],
  });

  // --- la machine (huit places)
  const S = shelf(world, { cx: 0, cz: -1.55, slots: 8 });
  S.parts.knobs.forEach(({ kn }) => { kn.position.z += .004; });   // contre le bord orange, pas dedans
  const T2 = { base: b + 1.6, rods: b + 2.0, tray: r => b + 2.5 + r * .3, top: b + 4.4 };
  dropIn(S.parts.base, T2.base, .6, .8, 0);
  appear(S.parts.frame, T2.rods, .7);
  S.parts.trays.forEach((tg, r) => dropIn(tg, T2.tray(r), .55, 1.2, 0));
  dropIn(S.parts.top, T2.top, .55, 1.0, 0);
  const WORDS = ['Le', 'chien', 'dort', 'sur', 'le', 'tapis', 'du', 'couloir'];
  const C = vectorCards(S, WORDS, (r, k) => (r ? T2.tray(r - 1) + .45 : T2.base + .6) + k * .04);
  blockers.push({ x: 0, z: -1.55, r: 1.9 }, { x: 0, z: -.85, r: 1.6 });
  const slotP = (k, y = TY) => [S.worldX(k), y, -.88];

  // --- la machine à écrire géante et la dactylo
  const TW = [-2.95, -.35];
  {
    const g = new THREE.Group(); placeOn(g, TW[0], TW[1]); g.rotation.y = .25;
    const body = new THREE.Mesh(new THREE.BoxGeometry(.56, .16, .4), paperMat('#2f3438')); body.position.y = .08; g.add(body);
    const hood = new THREE.Mesh(new THREE.BoxGeometry(.5, .08, .2), paperMat('#3a4045')); hood.position.set(0, .2, -.08); hood.rotation.x = -.35; g.add(hood);
    const platen = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .66, 20), paperMat('#1e2124')); platen.rotation.z = HALF; platen.position.set(0, .27, -.16); g.add(platen);
    for (const s of [-1, 1]) { const joue = new THREE.Mesh(new THREE.BoxGeometry(.022, .15, .11), paperMat('#2f3438')); joue.position.set(s * .275, .225, -.15); g.add(joue); }   // les deux joues qui portent le rouleau
    for (const s of [-1, 1]) { const knob = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .03, 18), paperMat('#c9b48a')); knob.rotation.z = HALF; knob.position.set(s * .35, .27, -.16); g.add(knob); }
    const sheet = cardPiece(rect(-.2, 0, .2, .28), '#f4ecda', .004); sheet.position.set(0, .29, -.2); sheet.rotation.x = -.2; g.add(sheet);
    uvScale(5);
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9 - row; i++) {
      const k = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .012, 14), paperMat('#efe6d0')); k.position.set(-.2 + i * .05 + row * .025, .17 + row * .025, .12 - row * .05); g.add(k);
      rod(g, [k.position.x, k.position.y - .006, k.position.z], [k.position.x, .14, k.position.z - .02], .004, '#55595e', { metal: true });
    }
    uvScale(1);
    g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    bake(g); dropIn(g, b + 5.0, .7, 1.0, .05);
    g.userData.coulisses = { nom: 'La machine à écrire géante', note: 'Carton noir, rouleau et molettes, vingt-quatre touches sur leurs tiges : c’est là qu’on tape la question.' };
    blockers.push({ x: TW[0], z: TW[1], r: .45 });
  }
  // la tasse de thé de la dactylo, posée sur un tabouret
  {
    const g = new THREE.Group(); placeOn(g, -3.55, .25);
    for (const [x, z] of [[-.06, -.06], [.06, -.06], [-.06, .06], [.06, .06]]) rod(g, [x, 0, z], [x * .8, .16, z * .8], .008, '#8a5f3a');
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .02, 20), paperMat('#a8744a')); top.position.y = .17; g.add(top);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(.04, .033, .06, 18, 1, true), paperMat('#f1ece2')); cup.position.y = .21; g.add(cup);
    const tea = new THREE.Mesh(new THREE.CircleGeometry(.038, 18), paperMat('#8a5a2e')); tea.rotation.x = -HALF; tea.position.y = .232; g.add(tea);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(.018, .005, 6, 14, Math.PI), paperMat('#f1ece2')); handle.position.set(.042, .21, 0); handle.rotation.z = -HALF; g.add(handle);
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    bake(g); dropIn(g, b + 6.6, .5, .8, .05);
    paperSmoke(() => V3(-3.55, .25, .25), { t0: b + 7.2, count: 5, rise: .35, size: .022, color: '#f4efe6', cycles: 14, drift: [.05, -.02] });
  }
  const typ = big(puppet({ body: '#2f6a6a', body2: '#285c5c', legs: '#2d2a30', hair: '#6a3a22', dress: true, shirt: '#f2e6d0', scale: 3 }));
  typ.g.userData.coulisses = { nom: 'La dactylo', note: 'Robe sarcelle et col crème, cheveux auburn : elle tape « Le chien dort sur le ».' };
  const A = 49.2;
  actor(typ, [[0, [-2.95, .2]]], b + 7.0, {
    face: () => [TW[0], TW[1] - .5],
    // bras tendus vers les touches ('reach', penchée, lui plongeait la main dans le sol)
    pose: t => (t > A && t < A + 1.5 ? 'photo' : t > A + 1.8 && t < A + 2.8 ? 'cheer' : t > 57.0 && t < 58.5 ? 'point' : 'idle'),
  });

  // --- la phrase tapée : la bande sort, se découpe en jetons, qui volent à leurs places
  const PROMPT = [['Le', 1102], ['chien', 14822], ['dort', 27139], ['sur', 3961], ['le', 375]];
  PROMPT.forEach(([w, id], i) => {
    const tk = tile(w, id);
    const sx = -2.45 + i * (TILE.w + .01), z = .02, out = A + .2 + i * .26, cut = A + 1.6, fly = A + 2.0 + i * .16;
    const mouth = [-2.8, LY, -.07, -HALF, 0];   // la bande sort au ras de la machine (à -.18 elle naissait dans son corps)
    flight(tk, [
      { t: [out, out + .3], A: mouth, B: [sx, LY, z, -HALF, 0], h: .1 },   // sauté par-dessus les jetons déjà sortis (il glissait au travers)
      { t: [cut, cut + .35], A: [sx, LY, z, -HALF, 0], B: [sx + (i - 2) * .05, LY, z + .02, -HALF, 0] },
      { t: [fly, fly + .8], A: [sx + (i - 2) * .05, LY, z + .02, -HALF, 0], B: [...slotP(i), 0, 0], h: .55, spin: .25 },
    ]);
  });
  // ciseaux qui passent le long de la bande (le découpage en jetons)
  {
    const sc = new THREE.Group(); world.add(sc);
    for (const s of [-1, 1]) {
      const bl = cardPiece(shapeOf([[0, -.008], [.16, -.002], [.16, .002], [0, .008]]), '#a9b0b8', .004); bl.material = [foilMat('#b8c0c8', { metal: .8 }), foilMat('#9aa2aa', { metal: .8 })]; bl.rotation.z = s * .12; sc.add(bl);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.025, .007, 8, 18), paperMat('#c0392b')); ring.position.set(-.03, s * .025, 0); sc.add(ring);
    }
    onUpdate(t => {
      const u = prog(t, A + 1.45, A + 2.0); sc.visible = u > 0 && u < 1;
      sc.position.set(lerp(-2.35, -1.0, u), G + .05, .02); sc.rotation.set(HALF * .9, 0, 0);
      sc.children[0].rotation.z = .12 + .2 * Math.abs(osc(step12(t), 9)); sc.children[1].rotation.z = -.12 - .2 * Math.abs(osc(step12(t), 9));
    });
  }

  // --- la roue du tirage, sur son chevalet
  const WH = [2.75, -.55], WY = .78, WR = .44;
  const wheel = new THREE.Group(); placeOn(wheel, WH[0], WH[1]); wheel.rotation.y = -.42;
  const hub = new THREE.Group(); hub.position.set(0, WY, .045); wheel.add(hub);   // .045 : les disques passent devant les montants avant
  {
    const fr = new THREE.Group(); wheel.add(fr);
    for (const s of [-1, 1]) { rod(fr, [s * .32, 0, .05], [0, WY, -.02], .014, '#8a5f3a'); rod(fr, [s * .32, 0, -.2], [0, WY, -.02], .012, '#7a5232'); }
    rod(fr, [-.22, .25, .02], [.22, .25, .02], .01, '#8a5f3a');
    // l'axe s'arrête contre le premier disque (il les traversait) ; l'index est tenu par un potelet à droite de la roue,
    // hors du chemin des disques qui descendent se poser (l'ancienne tige coupait les disques en diagonale)
    rod(fr, [0, WY, -.04], [0, WY, .041], .012, '#c99e4f', { metal: true });
    const ptr = cardPiece(shapeOf([[-.05, .07], [.05, .07], [0, -.04]]), '#c0392b', .01); ptr.position.set(0, WY + WR + .02, .085); fr.add(ptr);
    rod(fr, [0, WY + WR + .06, .085], [WR + .1, WY + WR + .06, .085], .006, '#8a5f3a'); rod(fr, [WR + .1, WY + WR + .06, .085], [WR + .1, 0, .085], .008, '#8a5f3a');
    const box = new THREE.Mesh(new THREE.BoxGeometry(.4, .1, .22), paperMat('#6b4a32')); box.position.set(0, .05, .24); box.castShadow = box.receiveShadow = true; fr.add(box);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(.32, .004, .03), paperMat('#1a1412')); slot.position.set(0, .101, .24); fr.add(slot);
    bake(fr); appear(fr, b + 5.6, .7);
  }
  blockers.push({ x: WH[0], z: WH[1], r: .55 });
  wheel.userData.coulisses = { nom: 'La roue du tirage', note: 'Trois disques imprimés empilés sur un axe de laiton, un par mot tiré : chaque secteur a la taille de sa probabilité.' };
  const CYCLES = [
    { c: 52.7, rows: .26, items: [['tapis', .55], ['lit', .18], ['canapé', .12], ['sol', .09], ['coussin', .06]], pick: 0, word: ['tapis', 21877] },
    { c: 59.6, rows: .18, items: [['du', .46], [',', .21], ['.', .17], ['de', .09], ['en', .07]], pick: 0, word: ['du', 1185] },
    { c: 64.0, rows: .16, items: [['salon', .38], ['couloir', .22], ['bureau', .16], ['grenier', .13], ['garage', .11]], pick: 1, word: ['couloir', 17644] },
  ];
  // le jeton porté à bout de bras : il suit le porteur (même trajectoire), un peu devant lui et à hauteur de poitrine,
// tenu côté spectateur (+.09 en z) : plus près, il passait dans les mains et le corps du pantin
  let carrierPos = null;
  // la carte reste devant lui, côté public, d'un bout à l'autre de la marche ; arrivé, il la lance par-dessus sa tête
  const tenue = dest => { const dx = dest[0] - HOME[0], dz = dest[1] - HOME[1], l = Math.hypot(dx, dz); return [dx / l * .07, dz / l * .07 + .15]; };
  function carried(t, go, from, dest) {
    const q = carrierPos(t), o = tenue(dest), k = smooth(prog(t, go, go + .25)), x = q[0] + o[0], z = q[1] + o[1], y = groundAt(q[0], q[1]) + .3;
    return [lerp(from[0], x, k), lerp(from[1], y, k), lerp(from[2], z, k) + .2 * Math.sin(k * Math.PI), 0, lerp(-.42, 0, k)];   // passe devant le porteur, pas à travers
  }
  const WCOL = ['#e8b84a', '#d9742f', '#7d9cc4', '#8fb07a', '#c78aa6'];
  // un éclair de lumière, pas du papier
  const flash = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 8), flashMat); flash.userData.noShadow = true; flash.userData.noContact = true; hub.add(flash); flash.position.set(0, WR + .03, .05);
  const discs = [], spins = [];
  // le porteur et ses allers-retours
  const HOME = [2.2, -.02];
  const carrierKeys = [[0, HOME]];
  const yellow = cardPiece(shapeOf([[-.05, 0], [.05, 0], [0, -.09]]), '#f0c040', .006);
  const cursor = new THREE.Group(); cursor.add(yellow); world.add(cursor);
  const curKeys = [[0, 4]];
  CYCLES.forEach((cy, ci) => {
    const c = cy.c, k = 4 + ci;
    const cols = ci === 0 ? [0, 1, 2, 3, 4] : [k];
    if (ci) curKeys.push([c - .6, k - 1], [c - .2, k]);
    // poids d'attention : le dernier mot regarde surtout « dort » et « sur », puis « tapis » et « le », puis « chien »…
    const focus = [[.3, .5, .9, .8, 0], [.2, .4, .6, .3, .8, 0], [.3, .9, .4, .2, .5, .9, 0]][ci];
    const eT = forwardPass(S, C, { cols, last: k, t0: c, dRow: cy.rows, dCol: .05, weights: (r, j) => clamp(focus[j] * (.6 + .4 * Math.sin(r * 2.1 + j)), .05, 1), tThread: ci < 2 ? CYCLES[ci + 1].c - .3 : 1e9 });
    const tb = eT + .05, tEnd = ci < 2 ? CYCLES[ci + 1].c - .2 : 1e9;
    probBars(S, cy.items, tb, tEnd);
    // une nouvelle roue imprimée se pose sur l'axe, puis tourne et s'arrête sur le mot tiré
    // chaque disque posé contre le précédent
    const d = disc(WR, wheelDraw(cy.items, WCOL)); d.position.z = ci * .009; hub.add(d); discs.push(d);
    const t0d = tb + .1, s0 = tb + .5, s1 = s0 + (ci ? 1.1 : 1.4);
    let a = 0; for (let i = 0; i < cy.pick; i++) a += cy.items[i][1]; a += cy.items[cy.pick][1] / 2;
    const finalRot = a * Math.PI * 2 + Math.PI * 2 * (3 + ci);    // le secteur est à a·2π du haut, dans le sens horaire : on tourne d'autant en sens direct
    spins.push({ d, t0d, s0, s1, finalRot, prev: ci ? spins[ci - 1] : null });
    // le jeton tiré sort de la boîte, le porteur l'apporte à sa place
    const pop = s1 + .15, go = pop + .35, arrive = go + 1.25, put = arrive + .1, back = arrive + .6;
    const k1 = k + 1;                                  // le mot tiré s'ajoute au bout de la phrase, à la place suivante
    const dest = [S.worldX(k1), -.55];
    // après la pose, il rentre près de la roue ; la dernière fois, il s'écarte d'un pas pour laisser lire la phrase
    carrierKeys.push([go, HOME], [arrive, dest], [back, dest], ci < 2 ? [back + 1.0, HOME] : [back + .7, [dest[0] + .5, -.42]]);
    const tk = tile(...cy.word);
    const boxTop = (() => { const v = V3(0, .1035 + TILE.h / 2, .24).applyAxisAngle(V3(0, 1, 0), -.42); return [WH[0] + v.x, groundAt(...WH) + v.y, WH[1] + v.z]; })();
    // il jaillit de la fente en se dépliant (il montait de l'intérieur de la boîte et du livre)
    onUpdate(t => tk.scale.setScalar(Math.max(.01, smooth(life(t, pop - .3, pop)))));
    flight(tk, [
      { t: [pop - .3, pop], A: [...boxTop, 0, -.42], B: [...boxTop, 0, -.42] },
      { t: [go, arrive], A: [...boxTop, 0, -.42], B: [dest[0] + tenue(dest)[0], groundAt(...dest) + .3, dest[1] + tenue(dest)[1], 0, 0], fn: t => carried(t, go, boxTop, dest) },
      { t: [put, put + .5], A: [dest[0] + tenue(dest)[0], groundAt(...dest) + .3, dest[1] + tenue(dest)[1], 0, 0], B: [...slotP(k1), 0, 0], h: .68 },
    ]);
    onUpdate(t => { if (t < go) tk.position.y -= (1 - tk.scale.y) * TILE.h / 2; });   // il grandit debout sur la fente, sans flotter
    flash.userData.t = (flash.userData.t || []).concat([s1]);
    cy.times = { pop, s1, arrive };
  });
  onUpdate(t => {
    // disques : chacun reste visible au-dessus du précédent ; seul le dernier posé tourne
    spins.forEach(({ d, t0d, s0, s1, finalRot, prev }) => {
      const p = life(t, t0d, t0d + .4); d.visible = p > 0;
      d.position.y = .5 * (1 - easeOut(p));
      d.rotation.z = finalRot * easeOut(prog(t, s0, s1));
    });
    const ft = (flash.userData.t || []).find(a => t > a - .02 && t < a + .35);
    flash.visible = ft !== undefined; if (ft !== undefined) flash.scale.setScalar(.4 + 1.6 * (1 - prog(t, ft, ft + .35)));
  });
  carrierPos = track(carrierKeys, x => x);
  actor(big(puppet({ body: '#a8452f', body2: '#94402c', legs: '#2f2b30', hair: '#1a1410', hat: 'cap', hatColor: '#2a3a52', scale: 3 })), carrierKeys, b + 7.3, {
    yAt: (x, z) => groundAt(x, z) + .004,   // à cette taille, le coin des pieds plongeait de 7 mm dans le sol à chaque pas
    face: t => (t > CYCLES[2].times.arrive + .9 ? [S.worldX(4), -.88] : [WH[0], WH[1]]),
    pose: (t, m) => (CYCLES.some(cy => t > cy.times.pop + .3 && t < cy.times.arrive + .05) ? 'carry' : t > CYCLES[2].times.arrive + 1.5 && t < CYCLES[2].times.arrive + 2.6 ? 'cheer' : m),
  });
  const curPos = track(curKeys, easeInOut);
  onUpdate(t => {
    const p = life(t, 52.3, 52.7); cursor.visible = p > 0;
    cursor.position.set(S.worldX(0) + curPos(t) * SL.dx, S.topY - .03 + .03 * (1 - spring(p)), -1.55 + S.D / 2 + .035);
  });

  // --- le chien endormi sur son tapis
  {
    const rugDraw = (c, w, h) => {
      c.fillStyle = '#a3452f'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e9c46a'; c.lineWidth = h * .05; c.strokeRect(h * .1, h * .1, w - h * .2, h - h * .2);
      c.fillStyle = '#2f4f7a'; for (let i = 0; i < 5; i++) { const x = w * (.2 + i * .15), y = h / 2; c.beginPath(); c.moveTo(x, y - h * .2); c.lineTo(x + w * .05, y); c.lineTo(x, y + h * .2); c.lineTo(x - w * .05, y); c.closePath(); c.fill(); }
      c.strokeStyle = '#e9dcc0'; c.lineWidth = 3; for (let i = 0; i < 26; i++) { c.beginPath(); c.moveTo(w * i / 25, 0); c.lineTo(w * i / 25, h * .05); c.moveTo(w * i / 25, h); c.lineTo(w * i / 25, h * .95); c.stroke(); }
    };
    const rug = new THREE.Mesh(new THREE.BoxGeometry(.7, .006, .42), [paperMat('#a3452f'), paperMat('#a3452f'), printedMat(.7, .42, rugDraw, { px: 512 }), paperMat('#a3452f'), paperMat('#a3452f'), paperMat('#a3452f')]);
    rug.receiveShadow = true; rug.castShadow = true; placeOn(rug, 2.55, 1.25, .004); rug.rotation.y = -.2; appear(rug, b + 6.2, .5);
    const tapisT = CYCLES[0].times.pop;
    const dog = puppet({ body: '#d9a441', legs: '#8a5d32', scale: 2.5 }, 'dog');
    dog.g.userData.coulisses = { nom: 'Le chien sur son tapis', note: 'Pantin à attaches parisiennes, couché sur le flanc ; il se lève quand la roue tire « tapis ».' };
    const asleep = t => t < tapisT + .2 || t > tapisT + 2.8;
    actor(dog, [[0, [2.45, 1.25]], [tapisT + .3, [2.45, 1.25]], [tapisT + 1.0, [2.75, 1.1]], [tapisT + 1.6, [2.55, 1.35]], [tapisT + 2.2, [2.45, 1.25]]], b + 7.6, {
      yAt: (x, z) => groundAt(x, z) + .008, face: t => (t < tapisT ? [3, 1.25] : [WH[0], WH[1]]),
      pose: (t, m) => (asleep(t) ? 'idle' : m),
    });
    onUpdate(t => {   // endormi, il se couche sur le flanc ; il se relève (en deux temps) quand « tapis » sort de la roue
      const k = 1 - smooth(prog(t, tapisT + .05, tapisT + .35)) + smooth(prog(t, tapisT + 2.6, tapisT + 3.0));
      dog.body.rotation.x = -HALF * .9 * Math.min(1, k); dog.body.position.y += .006 * Math.min(1, k);
    });
    blockers.push({ x: 2.55, z: 1.25, r: .45 });
  }
  // --- la corbeille de brouillons froissés
  {
    const g = new THREE.Group(); placeOn(g, -1.85, 1.35);
    const pts = []; for (let i = 0; i <= 6; i++) pts.push(new THREE.Vector2(.09 + i * .008, i * .03));
    const bin = new THREE.Mesh(new THREE.LatheGeometry(pts, 14, 0, Math.PI * 2), paperMat('#8a6d52', { flatShading: true, side: THREE.DoubleSide })); bin.castShadow = true; g.add(bin);
    { const m = new THREE.Mesh(crumpleGeo(5), paperMat('#e6dcc6')); m.scale.set(.118, .07, .118); m.position.y = .1; g.add(m); }     // la corbeille est pleine : les derniers brouillons reposent sur les autres
    for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(crumpleGeo(i), paperMat('#f2ead8')); m.scale.setScalar(.055); m.position.set(R(-.04, .04), .17 + i * .02, R(-.04, .04)); g.add(m); }
    bake(g); dropIn(g, b + 6.9, .5, .8, .05);
    const ball = new THREE.Mesh(crumpleGeo(7), paperMat('#f4eddc')); ball.scale.setScalar(.06); ball.castShadow = true; world.add(ball);
    const bp = ball.geometry.attributes.position, bv = new THREE.Vector3();
    const low = () => { let m = 1; for (let i = 0; i < bp.count; i++) m = Math.min(m, bv.fromBufferAttribute(bp, i).applyEuler(ball.rotation).y * .06); return -m; };   // du centre au point le plus bas
    onUpdate(t => {   // un brouillon froissé lancé par la dactylo, qui rate la corbeille puis roule
      const a = A + 2.9, u = prog(t, a, a + .9); ball.visible = t > a;
      const x = lerp(-2.7, -1.6, u), z = lerp(.15, 1.15, u), y = G + .06 + .7 * 4 * u * (1 - u) * (u < 1 ? 1 : 0);
      const roll = prog(t, a + .9, a + 1.5);
      ball.rotation.set(u * 6 + roll * 4, u * 3, 0);
      const bx = x + .2 * easeOut(roll), bz = z + .1 * easeOut(roll);
      ball.position.set(bx, y + u * (groundAt(bx, bz) + low() - G - .06), bz);   // une fois retombé, il roule posé sur le sol (il flottait de 11 mm)
    });
    blockers.push({ x: -1.85, z: 1.35, r: .3 });
  }
  litter(60, [-4.2, 4.2, -2.4, 2.8], b + 1.4, { colors: ['#efe6d0', '#e8c7a8', '#d9c7e0', '#cfd0e4', '#f2dccf'], size: [.012, .03], accept: (x, z) => (x / 4) ** 2 + (z / 2.7) ** 2 < 1 && Math.hypot(x, z + 1.4) > 1.9 });

  // --- étiquettes
  const lab = (txt, x, z, ry, t0) => { const L = label(txt, { size: 1.3 }); const o = standUp(world, L.g, t0); o.position.set(x, groundAt(x, z), z); o.rotation.y = ry; return o; };
  lab('jetons', -2.05, .45, .15, b + 7.6);
  lab('plongement', -2.0, -1.2, .35, b + 7.8);
  lab('tirage', 2.95, .05, -.4, b + 8.0);
  {   // « attention » et « probabilités » sont posées sur l'étagère, à gauche
    lab('attention', 1.95, -1.3, -.3, b + 8.2);
    const L2 = label('probabilités', { size: 1.0 }), o2 = standUp(S.g, L2.g, b + 8.4); o2.position.set(S.W / 2 - .28, S.topY, .1); o2.rotation.y = -.2;
  }
}

// ---------------------------------------------------------------- lumière : lampe de bureau chaude
Object.assign(LOOK, { key: '#fff0d8', keyDir: [-5.5, 7.5, 6.0], hemi: '#d6dcef', rim: '#c4d2ff', bg: '#14110f', keyI: 4.4, hemiI: .5, rimI: .9, glow: 0 });

// ---------------------------------------------------------------- caméra
const WIDE = [[0.4, 4.8, 12.0], [0, 2.3, -1.7]];
const READ0 = [[0.3, 6.0, 10.4], [0, 2.3, -2.3]], READ1 = [[0.3, 6.3, 10.8], [0, 2.2, -2.2]];
const P = [P1, P2];
const livre = bookShots();
run({
  title: meta.titre, subtitle: meta.sousTitre,
  // le livre (fermé, ouverture, introduction, première double page qui se dresse ; page de fin, gravure, fermeture)
  // est cadré par bookShots() ; les plans de la scène vont de livre.opening.at(-1).t[1] (6,4) à TL.read[0]
  shots: [
    ...livre.opening,
    // page 1 : la construction
    { t: [6.4, 10.4], from: livre.opening.at(-1).to, to: [[0.2, 3.6, 8.6], [0, 1.1, -1.4]] },
    { t: [10.4, 14.6], from: [[-1.6, 1.7, 3.6], [-2.6, .3, -.6]], to: [[-1.1, 1.5, 3.2], [-2.4, .3, -.4]] },
    // lecture 1 : les mots s'envolent, le calcul monte, la machine devine, l'erreur redescend
    { t: [14.6, 16.4], from: [[-1.3, 1.1, 2.6], [-1.3, .25, -.5]], to: [[-.9, 1.0, 2.4], [-.8, .25, -.7]] },
    { t: [16.4, 19.9], from: [[0.2, 1.7, 3.6], [0, 1.25, -1.5]], to: [[0.3, 2.3, 3.5], [0, 1.75, -1.5]] },
    // lecture 2 : gros plan au ras des cartes, puis la savante au tableau
    { t: [19.9, 22.7], from: [[-.75, 1.0, .5], [.1, .75, -1.5]], to: [[-.6, 1.25, .45], [.1, 1.05, -1.5]] },
    { t: [22.7, 24.6], from: [[1.5, .6, .9], [2.2, .55, -.95]], to: [[1.35, .62, .8], [2.15, .58, -.95]] },
    // lecture 3 : plan d'ensemble de profil, puis le tableau qui confirme
    { t: [24.6, 28.0], from: [[3.4, 2.0, 2.6], [0, 1.0, -1.2]], to: [[3.0, 2.0, 3.0], [-.2, 1.0, -1.2]] },
    { t: [28.0, 30.6], from: [[-2.4, .7, 2.8], [-.8, .5, -.4]], to: [[-2.1, .8, 2.9], [-.4, .55, -.5]] },
    { t: [30.6, 34.2], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    { t: [34.2, P2.open[0] - .1], from: READ0, to: READ1 },
    // page 2 : la construction
    { t: [P2.open[0] - .1, P2.build[0] + 3.2], from: READ1, to: WIDE },
    { t: [P2.build[0] + 3.2, 45.6], from: WIDE, to: [[0.2, 3.6, 8.6], [0, 1.1, -1.4]] },
    { t: [45.6, 49.0], from: [[-1.2, 1.6, 3.4], [-2.6, .3, -.3]], to: [[-1.5, 1.4, 3.1], [-2.5, .3, -.2]] },
    // la phrase tapée, découpée, envolée
    { t: [49.0, 52.6], from: [[-1.4, .9, 1.9], [-2.2, .25, -.2]], to: [[-.9, .95, 2.1], [-1.4, .3, -.5]] },
    // cycle A : le calcul monte, de face, puis les fils en gros plan
    { t: [52.6, 54.4], from: [[0.0, .9, 2.4], [-.3, .9, -1.5]], to: [[0.0, 1.3, 2.3], [-.3, 1.3, -1.5]] },
    { t: [54.4, 57.0], from: [[4.6, 2.5, 3.7], [1.5, 1.35, -1.0]], to: [[4.4, 2.3, 3.4], [1.6, 1.2, -.9]] },
    { t: [57.0, 59.4], from: [[2.4, .7, 2.2], [1.9, .45, -.5]], to: [[1.9, .7, 2.0], [1.2, .4, -.7]] },
    // cycle B : plan d'ensemble frontal
    { t: [59.4, 63.8], from: [[0.4, 2.6, 5.8], [.3, 1.2, -1.2]], to: [[0.6, 2.4, 5.2], [.5, 1.1, -1.2]] },
    // cycle C : contrechamp sur la roue, puis le porteur au ras du sol
    { t: [63.8, 66.6], from: [[3.6, 1.4, 1.9], [1.8, 1.2, -1.0]], to: [[3.4, 1.2, 1.7], [2.2, .9, -.7]] },
    { t: [66.6, P2.press[0] + .1], from: [[2.3, .62, 1.5], [1.6, .36, -.7]], to: [[1.4, .75, 1.9], [.5, .34, -.85]] },     // le porteur pose « couloir », puis la phrase entière
    // de profil, la dernière page se relève et presse le décor
    { t: [P2.press[0] + .1, TL.read[0]], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    // la page de fin, sa gravure, la couverture qui revient
    ...livre.ending,
  ],
});
