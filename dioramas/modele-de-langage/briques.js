// Briques de « La Machine à deviner les mots » : papier imprimé (cartes, jetons, étiquettes), cartes-vecteurs qui
// se retournent, fils d'attention qui se tendent, étagère des couches du Transformer, roue du tirage au sort.
// printedMat, label et standUp reprennent les briques de « L'Intérieur d'une cellule » (même auteur, MIT).
import { THREE, TEX, life, spring, onUpdate, cardPiece, flatPiece, rect, circle, shapeOf, paperMat, edgeMat, shade, bake, rod, R, V3 } from 'diorama';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const HALF = Math.PI / 2;
export const INK = '#2a211b';
export const SERIF = 'Georgia, "Times New Roman", serif';

// ---------------------------------------------------------------- papier imprimé (encre absorbée par les fibres)
export function printedMat(w, h, draw, { px = 512, rough = .86 } = {}) {
  const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.max(8, Math.round(px * h / w));
  const c = cv.getContext('2d'); draw(c, cv.width, cv.height);
  c.globalCompositeOperation = 'multiply'; c.drawImage(TEX.albedoCanvas, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  return new THREE.MeshPhysicalMaterial({ map: tx, normalMap: TEX.normal, normalScale: new THREE.Vector2(.45, .45), roughness: rough, sheen: .3, sheenColor: new THREE.Color(0xfff6e8) });
}

// carte imprimée recto verso : un seul objet (boîte fine), tranches en carton clair. front/back : fonctions de dessin
// (c, w, h) ou matériaux déjà faits. Repère : centrée, face avant vers +z.
export function printedCard(w, h, th, front, back, edge = '#efe4cc', { px = 256 } = {}) {
  const em = edgeMat(edge);
  const fm = front.isMaterial ? front : printedMat(w, h, front, { px });
  const bm = back.isMaterial ? back : printedMat(w, h, back, { px });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, th), [em, em, em, em, fm, bm]);
  m.castShadow = m.receiveShadow = true; return m;
}

// ---------------------------------------------------------------- étiquettes et cartes qui se dressent
export function standUp(parent, obj, t0, dur = .6, dir = 1) {
  const outer = new THREE.Group(); parent.add(outer);
  const holder = new THREE.Group(); outer.add(holder); holder.add(obj);
  onUpdate(t => { const p = life(t, t0, t0 + dur); outer.visible = p > 0; holder.rotation.x = dir * HALF * (1 - spring(p, 4.5, 10)); });
  return outer;
}
// étiquette : petite carte crème imprimée à l'encre sur deux pieds de carton. Repère : base au sol, face vers +z.
export function label(text, { h = .085, ink = INK, paper = '#f2e8d2', size = 1 } = {}) {
  const fontPx = 58;
  const cvm = document.createElement('canvas').getContext('2d'); cvm.font = `italic ${fontPx}px ${SERIF}`;
  const tw = cvm.measureText(text).width;
  const H = h * size, W = H * (tw / fontPx * .78 + .9);
  const g = new THREE.Group();
  const draw = (c, cw, ch) => {
    c.fillStyle = paper; c.fillRect(0, 0, cw, ch);
    c.strokeStyle = ink; c.lineWidth = ch * .035; c.strokeRect(ch * .09, ch * .09, cw - ch * .18, ch - ch * .18);
    c.fillStyle = ink; c.font = `italic ${Math.round(ch * .56)}px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cw / 2, ch * .54);
  };
  const mat = printedMat(W, H, draw, { px: 512 });
  const card = printedCard(W, H, .004, mat, mat, paper); card.position.y = .03 * size + H / 2; g.add(card);
  for (const sx of [-1, 1]) { const f = cardPiece(rect(-.006, 0, .006, .034 * size), shade(paper, .9), .003); f.position.set(sx * W * .32, 0, -.004); g.add(f); }
  return { g, W, H: H + .03 * size };
}

// ---------------------------------------------------------------- ce qui s'imprime sur les cartes
const CREAM = '#f3ead6';
// couleur d'un nombre : bleu (négatif) ↔ crème ↔ orange brûlé (positif), comme une carte de chaleur imprimée
export function numCol(v) {
  const a = new THREE.Color('#f1e6cf'), b = new THREE.Color(v < 0 ? '#2a5797' : '#c9501d');
  return '#' + a.lerp(b, Math.min(1, .25 + .9 * Math.sqrt(Math.abs(v)))).getHexString();
}
// une carte-vecteur : 2 rangées de 4 pastilles (8 nombres) ; en ligne 0, le mot et sa position (petite sinusoïde)
export function vecDraw(vals, { word = null, pos = null } = {}) {
  return (c, w, h) => {
    c.fillStyle = CREAM; c.fillRect(0, 0, w, h);
    const top = pos != null ? h * .34 : h * .1;
    if (pos != null) {
      c.fillStyle = INK; c.font = `italic ${Math.round(h * .24)}px ${SERIF}`; c.textBaseline = 'middle'; c.textAlign = 'left'; if (word) c.fillText(word, w * .07, h * .18);
      c.strokeStyle = '#b3475a'; c.lineWidth = h * .025; c.beginPath();                     // l'encodage de position : une onde par place
      for (let i = 0; i <= 24; i++) { const x = w * (.66 + .28 * i / 24), y = h * (.18 - .08 * Math.sin(i / 24 * Math.PI * 2 * (1 + pos * .5))); i ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.stroke();
    }
    const cw = (w * .86) / 4, chh = (h - top - h * .1) / 2;
    vals.forEach((v, i) => {
      const x = w * .07 + (i % 4) * cw, y = top + Math.floor(i / 4) * chh;
      c.fillStyle = numCol(v); c.fillRect(x + cw * .08, y + chh * .1, cw * .84, chh * .8);
      c.strokeStyle = 'rgba(42,33,27,.55)'; c.lineWidth = h * .012; c.strokeRect(x + cw * .08, y + chh * .1, cw * .84, chh * .8);
    });
    c.strokeStyle = INK; c.lineWidth = h * .03; c.strokeRect(h * .03, h * .03, w - h * .06, h - h * .06);
  };
}
// dos d'une carte pas encore calculée : cases vides en pointillés
export const blankDraw = (c, w, h) => {
  c.fillStyle = '#e8dcc2'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(42,33,27,.4)'; c.lineWidth = h * .012; c.setLineDash([h * .03, h * .03]);
  const top = h * .1, cw = (w * .86) / 4, chh = (h - top - h * .1) / 2;
  for (let i = 0; i < 8; i++) { const x = w * .07 + (i % 4) * cw, y = top + Math.floor(i / 4) * chh; c.strokeRect(x + cw * .08, y + chh * .1, cw * .84, chh * .8); }
  c.setLineDash([]); c.strokeStyle = 'rgba(42,33,27,.6)'; c.lineWidth = h * .03; c.strokeRect(h * .03, h * .03, w - h * .06, h - h * .06);
};
// jeton : un mot (ou un morceau de mot) et son numéro dans le vocabulaire
export function tileDraw(word, id, { paper = '#f0c2b4', ink = INK } = {}) {
  return (c, w, h) => {
    c.fillStyle = paper; c.fillRect(0, 0, w, h);
    c.strokeStyle = ink; c.lineWidth = h * .03; c.strokeRect(h * .06, h * .06, w - h * .12, h - h * .12);
    c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `italic ${Math.round(h * (word.length > 6 ? .4 : .46))}px ${SERIF}`; c.fillText(word, w / 2, h * .42);
    if (id != null) { c.font = `${Math.round(h * .15)}px ${SERIF}`; c.globalAlpha = .7; c.fillText('n° ' + id, w / 2, h * .8); c.globalAlpha = 1; }
  };
}
export const TILE = { w: .3, h: .13, th: .012 };
export function tile(word, id, opts = {}) {
  const back = (c, w, h) => { c.fillStyle = shade(opts.paper || '#f0c2b4', .9); c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(42,33,27,.35)'; c.lineWidth = h * .02; for (let x = -h; x < w; x += h * .18) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + h, 0); c.stroke(); } };
  return printedCard(TILE.w, TILE.h, TILE.th, tileDraw(word, id, opts), opts.back || back, opts.paper || '#f0c2b4', { px: 256 });
}

// ---------------------------------------------------------------- fils d'attention
// Un faisceau de fils de papier torsadé, fusionné en un seul objet, qui se tend fil après fil (reveal 0 → 1).
// arcs : [{ a: [x, y, z], b: [x, y, z], h, r }] ; le fil part de a (le mot qui regarde) et retombe en b.
export function threadSet(parent, arcs, color) {
  const geos = arcs.map(({ a, b, h, r }) => {
    const A = V3(...a), B = V3(...b), M = A.clone().add(B).multiplyScalar(.5); M.y += h * 2;
    return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A, M, B), 24, r, 5, false);
  });
  const g = mergeGeometries(geos), total = g.index.count;
  const m = new THREE.Mesh(g, paperMat(color)); m.userData.noShadow = true; m.userData.noZCheck = true; parent.add(m);
  return { m, reveal(u) { const k = Math.floor(Math.max(0, Math.min(1, u)) * total / 3) * 3; g.setDrawRange(0, k); m.visible = k > 0; } };
}

// ---------------------------------------------------------------- l'étagère des couches
// La pile du Transformer en meuble de carton : un socle rose (le plongement, avec l'onde de position de chaque place),
// six plateaux (une couche chacun : bord orange = attention, petites boîtes bleues = le réseau de chaque mot), une
// tablette verte au sommet (les probabilités). Sur chaque étage, une carte-vecteur par place.
export const SL = { dx: .36, rowH: .34, base: .14, cardW: .24, cardH: .15, layers: 6 };
export function shelf(parent, { cx, cz, slots, knobs = 10 }) {
  const g = new THREE.Group(); g.position.set(cx, 0, cz); parent.add(g);
  const W = slots * SL.dx + .34, D = .62, rows = SL.layers + 1;
  const sx = k => (k - (slots - 1) / 2) * SL.dx, rowY = r => SL.base + r * SL.rowH, topY = rowY(rows);
  const parts = { base: new THREE.Group(), trays: [], top: new THREE.Group(), frame: new THREE.Group(), knobs: [] };
  g.add(parts.base, parts.top, parts.frame);
  // socle : le plongement (rose), façade imprimée des numéros de place et de leur onde
  {
    const front = (c, w, h) => {
      c.fillStyle = '#d98d9a'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(60,20,30,.5)'; c.lineWidth = 2; c.strokeRect(4, 4, w - 8, h - 8);
      for (let k = 0; k < slots; k++) {
        const x = w * (.5 + sx(k) / W);
        c.fillStyle = INK; c.font = `italic ${Math.round(h * .36)}px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(k + 1), x - w * .03, h * .52);
        c.strokeStyle = '#6a1f33'; c.lineWidth = 2.4; c.beginPath();
        for (let i = 0; i <= 20; i++) { const xx = x + w * (.005 + .035 * i / 20), yy = h * (.52 - .2 * Math.sin(i / 20 * Math.PI * 2 * (1 + k * .5))); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
        c.stroke();
      }
    };
    const fm = printedMat(W, SL.base, front, { px: 1024 }), sm = paperMat('#d98d9a'), tm = paperMat('#e3a2ad');
    const box = new THREE.Mesh(new THREE.BoxGeometry(W, SL.base, D), [sm, sm, tm, sm, fm, sm]); box.position.y = SL.base / 2; box.castShadow = box.receiveShadow = true;
    parts.base.add(box);
    const lip = flatPiece(rect(-W / 2 - .02, -D / 2 - .02, W / 2 + .02, D / 2 + .02), '#b86f7e', .01); lip.position.y = 0; parts.base.add(lip);
  }
  // plateaux : une couche du Transformer chacun
  for (let r = 1; r < rows; r++) {
    const tg = new THREE.Group(); tg.position.y = rowY(r); g.add(tg);
    const plate = flatPiece(rect(-W / 2, -D / 2, W / 2, D / 2), '#8a7a68', .02); plate.position.y = -.02; tg.add(plate);
    const lipF = cardPiece(rect(-W / 2, -.026, W / 2, .012), '#e08a48', .008); lipF.position.set(0, 0, D / 2 + .004); tg.add(lipF);      // attention
    const lipB = cardPiece(rect(-W / 2, -.026, W / 2, .03), '#5f8fbf', .008); lipB.position.set(0, 0, -D / 2 - .004); tg.add(lipB);     // réseau
    for (let k = 0; k < slots; k++) {                                     // le petit réseau de neurones de chaque place : une boîte pliée
      const b = new THREE.Mesh(new THREE.BoxGeometry(.17, .07, .1), paperMat(k % 2 ? '#6f9ccb' : '#6593c4')); b.position.set(sx(k), .035, -.19); b.castShadow = b.receiveShadow = true; tg.add(b);
      const flap = flatPiece(rect(-.085, -.05, .085, .05), '#86afd6', .004); flap.position.set(sx(k), .0705, -.19); tg.add(flap);
      for (const s of [-1, 1]) rod(tg, [sx(k) + s * .05, .03, -.135], [sx(k) + s * .05, .03, -.07], .004, '#d6ad55', { metal: false });   // les deux tubes qui relient la boîte à la carte
    }
    const tm = bake(tg); if (tm) tm.castShadow = false;       // l'étagère ne plonge pas ses cartes dans le noir
    parts.trays.push(tg);
    if (knobs) {                                                           // les molettes : les paramètres de la couche
      for (let i = 0; i < knobs; i++) {
        const kn = new THREE.Group(); kn.position.set(-W / 2 + .12 + i * (W - .24) / (knobs - 1), -.007, D / 2 + .012); tg.add(kn);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(.017, .019, .012, 16), new THREE.MeshStandardMaterial({ color: 0xc9a14e, metalness: .8, roughness: .32 }));
        cyl.rotation.x = HALF; kn.add(cyl);
        const notch = new THREE.Mesh(new THREE.BoxGeometry(.004, .016, .004), new THREE.MeshStandardMaterial({ color: 0x3a2b1c, roughness: .6 })); notch.position.set(0, .007, .0075); kn.add(notch);
        kn.rotation.z = R(-1.2, 1.2); kn.userData.r0 = kn.rotation.z; kn.userData.dr = R(.25, .7) * (R() < .5 ? -1 : 1);
        parts.knobs.push({ kn, r: r - 1 });
      }
    }
  }
  // tablette des probabilités (verte), au sommet
  {
    const plate = flatPiece(rect(-W / 2, -D / 2, W / 2, D / 2), '#6fa36b', .024); plate.position.y = topY - .024; parts.top.add(plate);
    const lipF = cardPiece(rect(-W / 2, -.03, W / 2, .015), '#4f8a52', .008); lipF.position.set(0, topY, D / 2 + .004); parts.top.add(lipF);
    const topM = bake(parts.top); if (topM) topM.castShadow = false;
  }
  // montants : quatre tourillons de laiton, contreventements de carton sur les côtés, panneau gravé à gauche
  for (const x of [-W / 2 + .02, W / 2 - .02]) for (const z of [-D / 2 + .02, D / 2 - .02]) rod(parts.frame, [x, SL.base - .004, z], [x, topY - .004, z], .011, '#c99e4f', { metal: true, segs: 10 });
  for (const x of [-W / 2 + .005, W / 2 - .005]) for (let r = 0; r < rows; r++) {
    const y0 = rowY(r), y1 = rowY(r + 1) - .02;
    const s = cardPiece(rect(-.012, 0, .012, Math.hypot(y1 - y0, D - .08)), '#7a6a58', .006); s.rotation.y = HALF; s.position.set(x, y0, (r % 2 ? 1 : -1) * (D / 2 - .04));
    s.rotation.x = (r % 2 ? -1 : 1) * Math.atan2(D - .08, y1 - y0); parts.frame.add(s);
  }
  {
    const side = (c, w, h) => {
      c.fillStyle = '#efe4cc'; c.fillRect(0, 0, w, h); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12);
      c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let r = 1; r < rows; r++) {
        const y = h * (1 - (rowY(r) + SL.rowH * .45 - SL.base) / (topY - SL.base));
        c.font = `italic ${Math.round(w * .2)}px ${SERIF}`; c.fillText('couche', w / 2, y - w * .14); c.font = `${Math.round(w * .34)}px ${SERIF}`; c.fillText(String(r), w / 2, y + w * .14);
      }
    };
    const H = topY - SL.base, pw = .2;
    const p = printedCard(pw, H, .006, side, paperMat('#d8cbb2'), '#efe4cc', { px: 256 });
    p.rotation.y = -HALF; p.position.set(-W / 2 - .0045, SL.base + H / 2, 0); parts.frame.add(p);
  }
  bake(parts.frame, { skip: [] });
  return { g, W, D, sx, rowY, topY, rows, slots, parts, cardZ: .02, worldX: k => cx + sx(k) };
}

// cartes-vecteurs d'une étagère : rows × slots cartes, chacune recto (calculée) / verso (vide), qui se retournent.
// flips[r][k] = [[tUp, tDown], ...] : la carte montre son recto de tUp à tDown.
export function vectorCards(S, words, appear) {
  const blank = printedMat(SL.cardW, SL.cardH, blankDraw, { px: 192 });
  const cards = [];
  for (let r = 0; r < S.rows; r++) {
    const row = [];
    for (let k = 0; k < S.slots; k++) {
      const base = Array.from({ length: 8 }, () => R(-1, 1));
      const vals = base.map(v => Math.max(-1, Math.min(1, v * (.6 + .4 * Math.cos(r * 1.3 + k)) + R(-.5, .5) * r / S.rows)));
      const front = vecDraw(vals, r === 0 ? { word: words[k] || null, pos: k } : {});
      const m = printedCard(SL.cardW, SL.cardH, .005, front, blank, '#efe4cc', { px: 192 });
      m.userData.noShadow = true;                         // carte fine : pas d'auto-ombrage (acné)
      const pivot = new THREE.Group(); pivot.position.set(S.sx(k), S.rowY(r) + SL.cardH / 2 + .004, S.cardZ); S.g.add(pivot); pivot.add(m);
      pivot.userData.flips = []; pivot.userData.t0 = appear(r, k);
      row.push(pivot);
    }
    cards.push(row);
  }
  onUpdate(t => {
    for (const row of cards) for (const p of row) {
      let f = 0;
      for (const [a, b] of p.userData.flips) f = Math.max(f, spring(life(t, a, a + .4), 5, 12) * (1 - life(t, b, b + .3)));
      p.rotation.y = Math.PI * (1 - f);
      const a = life(t, p.userData.t0, p.userData.t0 + .5); p.visible = a > 0; p.scale.y = Math.max(.01, spring(a, 5, 12));
    }
  });
  return cards;
}

// roue du tirage : disque imprimé de secteurs proportionnels aux probabilités, mots écrits en rayon
export function wheelDraw(items, cols) {
  return (c, w, h) => {
    const cx = w / 2, cy = h / 2, r = w / 2 - 4;
    c.fillStyle = '#f2e8d2'; c.fillRect(0, 0, w, h);
    let a = -HALF;
    items.forEach(([word, p], i) => {
      const da = p * Math.PI * 2;
      c.fillStyle = cols[i % cols.length]; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, a, a + da); c.closePath(); c.fill();
      c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
      c.save(); c.translate(cx, cy); c.rotate(a + da / 2); c.fillStyle = INK; c.textAlign = 'right'; c.textBaseline = 'middle';
      c.font = `italic ${Math.round(r * (p > .1 ? .15 : .11))}px ${SERIF}`; c.fillText(word, r * .9, 0);
      c.font = `${Math.round(r * .08)}px ${SERIF}`; c.globalAlpha = .75; c.fillText(Math.round(p * 100) + ' %', r * .9, r * .11); c.globalAlpha = 1;
      c.restore();
      a += da;
    });
    c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, r - 2, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#c99e4f'; c.beginPath(); c.arc(cx, cy, r * .08, 0, Math.PI * 2); c.fill();
  };
}
export function disc(r, draw, th = .008) {
  const g = new THREE.Group();
  const face = new THREE.Mesh(new THREE.CircleGeometry(r, 64), printedMat(2 * r, 2 * r, draw, { px: 512 })); face.position.z = th / 2 + .0004; g.add(face);
  const body = cardPiece(circle(r), '#e9dcc2', th, null, { cut: false }); g.add(body);
  face.receiveShadow = true; face.userData.noZCheck = true;
  return g;
}
// barres des probabilités et leur bandeau imprimé (un seul objet pour les 5 mots)
export function barStrip(items, spacing) {
  const W = spacing * items.length, H = .07;
  const draw = (c, w, h) => {
    c.fillStyle = '#f2e8d2'; c.fillRect(0, 0, w, h);
    items.forEach(([word, p], i) => {
      const x = w * (i + .5) / items.length; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `italic ${Math.round(h * .46)}px ${SERIF}`; c.fillText(word, x, h * .38);
      c.font = `${Math.round(h * .28)}px ${SERIF}`; c.globalAlpha = .75; c.fillText(Math.round(p * 100) + ' %', x, h * .78); c.globalAlpha = 1;
      if (i) { c.strokeStyle = 'rgba(42,33,27,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * i / items.length, h * .15); c.lineTo(w * i / items.length, h * .85); c.stroke(); }
    });
    c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(3, 3, w - 6, h - 6);
  };
  return printedCard(W, H, .005, draw, paperMat('#d8cbb2'), '#efe4cc', { px: 1024 });
}
