// Briques du « Moteur de la Ford T » : volumes de fonte en coupe (tranche peinte d'une autre couleur, comme une maquette
// de musée ouverte au cutter), demi-tuyaux ouverts où l'on voit passer les gaz, cames et ressorts en papier, étiquettes
// imprimées sur languette, cartes qui se dressent depuis le sol.
import { THREE, TEX, life, spring, onUpdate, cardPiece, rect, paperMat, shade } from 'diorama';

const HALF = Math.PI / 2;

// ---------------------------------------------------------------- papier imprimé (encre absorbée par les fibres)
export function printedMat(w, h, draw, { px = 512, rough = .86 } = {}) {
  const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.max(8, Math.round(px * h / w));
  const c = cv.getContext('2d'); draw(c, cv.width, cv.height);
  c.globalCompositeOperation = 'multiply'; c.drawImage(TEX.albedoCanvas, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  return new THREE.MeshPhysicalMaterial({ map: tx, normalMap: TEX.normal, normalScale: new THREE.Vector2(.45, .45), roughness: rough, sheen: .3, sheenColor: new THREE.Color(0xfff6e8), side: THREE.DoubleSide });
}

// ---------------------------------------------------------------- volume en coupe
// section (THREE.Shape dans le plan XY, trous compris) extrudée de z = z0 (face coupée, devant) à z = z1 < z0.
// Les deux faces planes prennent `cap` (la tranche coupée au cutter), les flancs prennent `side` (la fonte peinte).
const capMats = new Map();
const matOf = col => { if (typeof col !== 'string') return col; if (!capMats.has(col)) capMats.set(col, paperMat(col)); return capMats.get(col); };
// tranche hachurée (comme sur une planche de dessin industriel) : lignes à 45° tous les 1/n d'unité, en coordonnées du plan
export function hatchMat(col, ink, { n = 14, px = 256 } = {}) {
  const cv = document.createElement('canvas'); cv.width = cv.height = px; const c = cv.getContext('2d');
  c.fillStyle = col; c.fillRect(0, 0, px, px); c.strokeStyle = ink; c.lineWidth = px / n * .16;
  for (let k = -n; k <= 2 * n; k++) { const o = k * px / n; c.beginPath(); c.moveTo(o, px); c.lineTo(o + px, 0); c.stroke(); }
  c.globalCompositeOperation = 'multiply'; c.drawImage(TEX.albedoCanvas, 0, 0, px, px); c.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8;
  return new THREE.MeshPhysicalMaterial({ map: tx, normalMap: TEX.normal, normalScale: new THREE.Vector2(.45, .45), roughness: .86, sheen: .3, sheenColor: new THREE.Color(0xfff6e8) });
}
export function sectionSolid(shape, z0, z1, cap, side) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth: z0 - z1, bevelEnabled: false, curveSegments: 18 });
  geo.translate(0, 0, z1);
  const m = new THREE.Mesh(geo, [matOf(cap), matOf(side)]); m.castShadow = m.receiveShadow = true;
  return m;
}
// rectangle (x0, y0) – (x1, y1) en chemin (pour les trous d'une section)
export function rectPath(x0, y0, x1, y1, P = THREE.Path) { const p = new P(); p.moveTo(x0, y0); p.lineTo(x1, y0); p.lineTo(x1, y1); p.lineTo(x0, y1); p.closePath(); return p; }
export function polyPath(pts, P = THREE.Path) { const p = new P(); pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); return p; }

// ---------------------------------------------------------------- demi-tuyau ouvert vers +z, le long d'une polyligne du plan XY (à z fixé)
// Dehors : la fonte (`out`) ; dedans : la tranche (`inn`) ; aux coudes, des quarts de sphère. Renvoie le groupe et la
// longueur, et `at(s)` : le point de l'axe à l'abscisse s (pour faire glisser les gaz dedans).
export function halfPipe(parent, pts, r, out, inn) {
  const g = new THREE.Group(); parent.add(g);
  const mo = paperMat(out), mi = paperMat(inn); mi.side = THREE.BackSide;
  const segs = []; let L = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (const [mat, rr] of [[mo, r], [mi, r * .94]]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, len, 18, 1, true, HALF, Math.PI), mat); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]);
      m.rotation.z = -Math.atan2(b[0] - a[0], b[1] - a[1]); m.castShadow = m.receiveShadow = true; g.add(m);
    }
    segs.push({ a, b, L0: L, len }); L += len;
  }
  for (let i = 1; i < pts.length - 1; i++) {
    for (const [mat, rr] of [[mo, r], [mi, r * .94]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(rr, 16, 10, Math.PI, Math.PI), mat); m.position.set(pts[i][0], pts[i][1], pts[i][2]); m.castShadow = true; g.add(m); }
  }
  const at = s => {
    const q = segs.find(sg => s <= sg.L0 + sg.len) || segs[segs.length - 1], u = Math.min(1, Math.max(0, (s - q.L0) / q.len));
    return [q.a[0] + (q.b[0] - q.a[0]) * u, q.a[1] + (q.b[1] - q.a[1]) * u, q.a[2]];
  };
  return { g, L, at };
}
const m0 = (a, b) => -Math.atan2(b[0] - a[0], b[1] - a[1]);

// ---------------------------------------------------------------- came : profil d'un cercle de base et d'un bossage
// lift(δ) ∈ [0, 1] pour un écart angulaire δ au nez de la came (|δ| < w : 0 ailleurs)
export const camBump = (d, w) => { const a = Math.abs(((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI); return a < w ? .5 + .5 * Math.cos(Math.PI * a / w) : 0; };
// forme de la came (nez vers +y à rotation nulle)
export function camShape(rb, lift, w, n = 72) {
  const s = new THREE.Shape();
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r = rb + lift * camBump(a, w); const x = Math.sin(a) * r, y = Math.cos(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  return s;
}

// ---------------------------------------------------------------- ressort hélicoïdal en fil de papier roulé
export function coilSpring(r, h, turns, wire, col) {
  const pts = []; const n = turns * 24;
  for (let k = 0; k <= n; k++) { const u = k / n, a = u * turns * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, u * h, Math.sin(a) * r)); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, wire, 5), paperMat(col)); m.castShadow = true;
  return m;
}

// ---------------------------------------------------------------- cartes qui se dressent
// carte (ou groupe) debout dans son repère local (x le long de la base, y vers le haut) ; couchée avant t0, elle se
// redresse sur sa charnière avec un rebond de carton. Renvoie le support (à placer et orienter).
export function standUp(parent, obj, t0, dur = .6, dir = 1) {
  const outer = new THREE.Group(); parent.add(outer);
  const holder = new THREE.Group(); outer.add(holder); holder.add(obj);
  onUpdate(t => { const p = life(t, t0, t0 + dur); outer.visible = p > 0; holder.rotation.x = dir * HALF * (1 - spring(p, 4.5, 10)); });
  return outer;
}

// étiquette : petite carte crème imprimée à l'encre sur une languette pliée. Repère : base au sol, face vers +z.
export function label(text, { w = null, h = .085, ink = '#2a211b', paper = '#f2e8d2', size = 1 } = {}) {
  const fontPx = 58;
  const cvm = document.createElement('canvas').getContext('2d'); cvm.font = `italic ${fontPx}px Georgia, serif`;
  const tw = cvm.measureText(text).width;
  const H = h * size, W = w ?? H * (tw / fontPx * .78 + .9);
  const g = new THREE.Group();
  const card = cardPiece(rect(-W / 2, 0, W / 2, H), paper, .004); card.position.y = .03 * size; g.add(card);
  const draw = (c, cw, ch) => {
    c.fillStyle = paper; c.fillRect(0, 0, cw, ch);
    c.strokeStyle = ink; c.lineWidth = ch * .035; c.strokeRect(ch * .09, ch * .09, cw - ch * .18, ch - ch * .18);
    c.fillStyle = ink; c.font = `italic ${Math.round(ch * .56)}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cw / 2, ch * .54);
  };
  const mat = printedMat(W, H, draw, { px: 768 });
  for (const sgn of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(W * .985, H * .97), mat); p.position.set(0, .03 * size + H / 2, sgn * .0024); if (sgn < 0) p.rotation.y = Math.PI; p.receiveShadow = true; g.add(p); }
  for (const sx of [-1, 1]) { const f = cardPiece(rect(-.006, 0, .006, .034 * size), shade(paper, .9), .003); f.position.set(sx * W * .32, 0, 0); g.add(f); }
  return { g, W, H: H + .03 * size };
}

// plaque imprimée (enseigne, cadran) : plan double face, dessin canvas
export function printedPlane(w, h, draw, opts) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), printedMat(w, h, draw, opts)); m.receiveShadow = true; m.castShadow = true; return m;
}
export function printedDisc(r, draw, opts) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64), printedMat(2 * r, 2 * r, draw, opts));
  m.geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = v; });
  m.receiveShadow = true; m.castShadow = true; return m;
}
