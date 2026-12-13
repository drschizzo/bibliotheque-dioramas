// Briques de « L'Intérieur d'une cellule » : parois d'organites en coupe (sacs, anneaux, capsules dont la tranche
// coupée au cutter est d'une autre couleur), perles de papier (ribosomes, acides aminés), ruban d'ARN imprimé qui se
// déroule et glisse, étiquettes imprimées sur languette, cartes qui se dressent depuis le sol.
import { THREE, TEX, life, spring, onUpdate, flatPiece, cardPiece, rect, paperMat, shade, bake, mod } from 'diorama';

const HALF = Math.PI / 2;

// ---------------------------------------------------------------- papier imprimé (encre absorbée par les fibres)
export function printedMat(w, h, draw, { px = 512, rough = .86, repeat = false } = {}) {
  const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.max(8, Math.round(px * h / w));
  const c = cv.getContext('2d'); draw(c, cv.width, cv.height);
  c.globalCompositeOperation = 'multiply'; c.drawImage(TEX.albedoCanvas, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  if (repeat) { tx.wrapS = THREE.RepeatWrapping; }
  return new THREE.MeshPhysicalMaterial({ map: tx, normalMap: TEX.normal, normalScale: new THREE.Vector2(.45, .45), roughness: rough, sheen: .3, sheenColor: new THREE.Color(0xfff6e8), side: THREE.DoubleSide });
}

// ---------------------------------------------------------------- contours au sol (points [x, z])
// contour fermé d'un sac ou d'un tube aplati autour d'une ligne médiane : bord gauche, bout arrondi, bord droit, bout
// arrondi. hw peut être une fonction de u ∈ [0, 1] (bords renflés de l'appareil de Golgi).
export function tubeOutline(mid, hw, capN = 8) {
  const n = mid.length, H = typeof hw === 'function' ? hw : () => hw, L = [], Rr = [], T = [];
  for (let i = 0; i < n; i++) {
    const a = mid[Math.max(0, i - 1)], b = mid[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; T.push([tx, tz]);
    const w = H(i / (n - 1));
    L.push([mid[i][0] - tz * w, mid[i][1] + tx * w]); Rr.push([mid[i][0] + tz * w, mid[i][1] - tx * w]);
  }
  // bout arrondi autour de l'extrémité i : de +N à -N en passant par s·T (s = +1 au bout, -1 au début)
  const cap = (i, s) => {
    const [cx, cz] = mid[i], [tx, tz] = T[i], nx = -tz, nz = tx, w = H(i / (n - 1)), out = [];
    for (let k = 1; k < capN; k++) { const a = Math.PI * k / capN, c = Math.cos(a) * s, sn = Math.sin(a) * s; out.push([cx + (nx * c + tx * sn) * w, cz + (nz * c + tz * sn) * w]); }
    return out;
  };
  return [...L, ...cap(n - 1, 1), ...Rr.reverse(), ...cap(0, -1)];
}
// anneau elliptique (ou cercle) : points [x, z]
export function ellipsePts(cx, cz, rx, rz, n = 64, wob = null) {
  const pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = wob ? 1 + wob(a) : 1; pts.push([cx + Math.cos(a) * rx * k, cz + Math.sin(a) * rz * k]); }
  return pts;
}
const toShape = pts => new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
const toPath = pts => new THREE.Path(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
const area = pts => { let a = 0; for (let i = 0; i < pts.length; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[(i + 1) % pts.length]; a += x0 * z1 - x1 * z0; } return a / 2; };
const orient = (pts, ccw) => ((area(pts) > 0) === ccw ? pts : [...pts].reverse());

// paroi debout de hauteur h entre deux contours (outer, inner = trou) : les flancs prennent la couleur `col`, la tranche
// coupée du dessus prend `cut` (la coupe de la maquette se lit d'un coup d'œil). Base en y = 0.
export function wallPiece(outer, inner, h, col, cut) {
  const sh = toShape(orient(outer, true)); if (inner) sh.holes.push(toPath(orient(inner, false)));
  const m = flatPiece(sh, col, h);
  m.material = [paperMat(cut || shade(col, 1.25)), paperMat(col)];
  return m;
}
// plancher plat (contour [x, z]) d'épaisseur th
export function floorPiece(pts, col, th = .004) { return flatPiece(toShape(orient(pts, true)), col, th); }

// ---------------------------------------------------------------- perles (géométries partagées)
const beadGeos = new Map();
export function beadGeo(r, detail = 1) {
  const k = r.toFixed(4) + '/' + detail;
  if (!beadGeos.has(k)) beadGeos.set(k, new THREE.IcosahedronGeometry(r, detail));
  return beadGeos.get(k);
}
export function bead(parent, x, y, z, r, col, detail = 1) {
  const m = new THREE.Mesh(beadGeo(r, detail), paperMat(col)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}

// ---------------------------------------------------------------- ruban imprimé le long d'un chemin (ARN messager)
// pts : Vector3 (le ruban est couché, sa largeur à l'horizontale). Le motif se répète tous les `period` de longueur.
// Renvoie { mesh, n, reveal(u), slide(du) } : reveal déroule le ruban depuis son début, slide fait glisser l'impression.
export function printedStrip(pts, w, mat, { period = .12, thick = .0025, under = null } = {}) {
  const n = pts.length, pos = [], uv = [], idx = []; let s = 0;
  for (let i = 0; i < n; i++) {
    if (i) s += pts[i].distanceTo(pts[i - 1]);
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l * w / 2, nz = tx / l * w / 2;
    pos.push(pts[i].x + nx, pts[i].y, pts[i].z + nz, pts[i].x - nx, pts[i].y, pts[i].z - nz);
    uv.push(s / period, 0, s / period, 1);
    if (i < n - 1) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, mat); mesh.castShadow = mesh.receiveShadow = true;
  const grp = new THREE.Group(); grp.add(mesh);
  let low = null;
  if (under) {         // l'épaisseur du papier : une seconde bande plus sombre, juste dessous et un peu plus large
    const g2 = g.clone(); const p2 = g2.attributes.position;
    for (let i = 0; i < p2.count; i += 2) {
      const ax = p2.getX(i), az = p2.getZ(i), bx = p2.getX(i + 1), bz = p2.getZ(i + 1), mx = (ax + bx) / 2, mz = (az + bz) / 2;
      p2.setXYZ(i, mx + (ax - mx) * 1.12, p2.getY(i) - thick, mz + (az - mz) * 1.12); p2.setXYZ(i + 1, mx + (bx - mx) * 1.12, p2.getY(i + 1) - thick, mz + (bz - mz) * 1.12);
    }
    low = new THREE.Mesh(g2, paperMat(under)); low.castShadow = low.receiveShadow = true; grp.add(low);
  }
  return {
    g: grp, n, length: s,
    reveal(u) { const k = Math.max(0, Math.min(n - 1, Math.floor(u * (n - 1)))) * 6; g.setDrawRange(0, k); if (low) low.geometry.setDrawRange(0, k); grp.visible = k > 0; },
    slide(du) { mat.map.offset.x = mod(-du / period, 1); },
  };
}

// ---------------------------------------------------------------- cartes qui se dressent
// carte (ou groupe) debout dans son repère local (x le long de la base, y vers le haut) ; couchée vers +z avant t0,
// elle se redresse sur sa charnière avec un rebond de carton. Renvoie le support (à placer et orienter).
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
  // languette : deux petits pieds de carton pliés
  for (const sx of [-1, 1]) { const f = cardPiece(rect(-.006, 0, .006, .034 * size), shade(paper, .9), .003); f.position.set(sx * W * .32, 0, 0); g.add(f); }
  return { g, W, H: H + .03 * size };
}
