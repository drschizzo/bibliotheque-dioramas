// Briques propres à ce diorama : nappe de papier épaisse (coque), mer en rangs de cartes découpées, gerbes d'écume, pluie, gravures.
import { THREE, world, group, onUpdate, paperMat, shade, cyc, step12, life, spring, clamp, lerp, prog, G, seed, R } from 'diorama';

// surface courbe f(u, v) → [x, y, z] en papier d'épaisseur ep (bordés de coque, dôme, voile) : deux faces et leur tranche
export function nappe(f, nu, nv, ep, color) {
  const P = [], N = [], uv = [], I = [], e = 1e-3, W = nv + 1, a = new THREE.Vector3(), b = new THREE.Vector3();
  const pt = (u, v) => new THREE.Vector3(...f(u, v));
  for (const sg of [1, -1]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, v = j / nv, p = pt(u, v);
    a.copy(pt(Math.min(1, u + e), v)).sub(pt(Math.max(0, u - e), v)); b.copy(pt(u, Math.min(1, v + e))).sub(pt(u, Math.max(0, v - e)));
    const n = a.clone().cross(b); if (n.lengthSq() < 1e-16) n.set(0, 1, 0); n.normalize().multiplyScalar(sg);
    P.push(p.x + n.x * ep / 2, p.y + n.y * ep / 2, p.z + n.z * ep / 2); N.push(n.x, n.y, n.z); uv.push(u * 1.5, v * .5);
  }
  const K = (nu + 1) * W;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = i * W + j; I.push(q, q + W, q + 1, q + 1, q + W, q + W + 1, K + q, K + q + 1, K + q + W, K + q + 1, K + q + W + 1, K + q + W); }
  const bord = (p, q) => I.push(p, q, K + p, q, K + q, K + p, p, K + p, q, q, K + p, K + q);
  for (let i = 0; i < nu; i++) { bord(i * W, (i + 1) * W); bord(i * W + nv, (i + 1) * W + nv); }
  for (let j = 0; j < nv; j++) { bord(j, j + 1); bord(nu * W + j, nu * W + j + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I);
  const m = new THREE.Mesh(g, paperMat(color)); m.castShadow = m.receiveShadow = true; return m;
}

// un rang de mer : longue carte debout dont la crête ondule, avec un liseré d'écume collé devant.
// haut(x, z, ts) → hauteur de la crête et part d'écume ; les hauteurs changent 12 fois par seconde (stop-motion).
const mats = new Map(), mat = c => mats.get(c) || (mats.set(c, paperMat(c)), mats.get(c));
const ECUME = paperMat('#e6eef0', { side: THREE.DoubleSide });
export function rangDeMer(x0, x1, z, color, t0, haut) {
  const n = Math.max(4, Math.round((x1 - x0) / .04)), ep = .011, y0 = G - .012, P = [], N = [], UV = [], I = [], FP = [], FN = [], FU = [], FI = [];
  for (let i = 0; i <= n; i++) {
    const x = lerp(x0, x1, i / n);
    P.push(x, y0, ep / 2, x, .1, ep / 2, x, .1, ep / 2, x, .1, -ep / 2, x, .1, -ep / 2, x, y0, -ep / 2);
    N.push(0, .25, .97, 0, .25, .97, 0, 1, 0, 0, 1, 0, 0, .25, -.97, 0, .25, -.97); for (let k = 0; k < 6; k++) UV.push(x * .5, (k % 2) * .1 + z);
    FP.push(x, .1, ep / 2 + .003, x, .1, ep / 2 + .003); FN.push(0, .4, .9, 0, .4, .9); FU.push(x, 0, x, .05);
    if (i < n) { const a = i * 6, b = a + 6; for (const k of [0, 2, 4]) I.push(a + k, b + k, a + k + 1, a + k + 1, b + k, b + k + 1); const c = i * 2; FI.push(c, c + 2, c + 1, c + 1, c + 2, c + 3); }
  }
  // bouts fermés : la tranche de la carte
  I.push(0, 1, 5, 5, 1, 4); { const a = n * 6; I.push(a, a + 5, a + 1, a + 5, a + 4, a + 1); }
  const geo = (p, q, uv, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(i); return g; };
  const g = group(); g.position.z = z; g.userData.liquide = true;
  const corps = new THREE.Mesh(geo(P, N, UV, I), mat(color)), ecume = new THREE.Mesh(geo(FP, FN, FU, FI), ECUME);
  corps.castShadow = corps.receiveShadow = ecume.receiveShadow = true; for (const m of [corps, ecume]) { m.userData.liquide = true; m.frustumCulled = false; g.add(m); }
  const A = corps.geometry.attributes.position, F = ecume.geometry.attributes.position; let vu = null;
  onUpdate(t => {
    const p = life(t, t0, t0 + .9); g.visible = p > 0; if (!g.visible) return;
    const k = Math.max(.02, spring(p, 5, 9)), ts = step12(t), cle = ts + '|' + k; if (cle === vu) return; vu = cle;
    for (let i = 0; i <= n; i++) {
      const x = lerp(x0, x1, i / n), [h, e, dx] = haut(x, z, ts), y = y0 + (h - y0) * k, b = i && i < n ? dx : 0;
      for (const q of [1, 2, 3, 4]) { A.setY(i * 6 + q, y); A.setX(i * 6 + q, x + b); }
      F.setXYZ(i * 2, x + b, y - (.004 + .034 * e) * k, ep / 2 + .003); F.setXYZ(i * 2 + 1, x + b, y + .0015, ep / 2 + .003);
    }
    A.needsUpdate = F.needsUpdate = true; corps.geometry.computeBoundingSphere(); corps.geometry.computeBoundingBox(); ecume.geometry.computeBoundingSphere(); ecume.geometry.computeBoundingBox();
  });
  return g;
}

// gerbe d'écume : gouttes de papier qui sautent en cloche au pied d'un rocher, n fois par boucle
export function gerbe(x, y, z, { n = 14, ph = 0, h = .42, l = .2, nb = 16, t0, force = () => 1 }) {
  const g = group(); g.position.set(x, y, z); g.userData.noContact = true; const L = [];
  const s = new THREE.Shape(); s.moveTo(0, .02); s.quadraticCurveTo(.012, 0, .007, -.009); s.quadraticCurveTo(0, -.015, -.007, -.009); s.quadraticCurveTo(-.012, 0, 0, .02);
  const geo = new THREE.ExtrudeGeometry(s, { depth: .002, bevelEnabled: false, curveSegments: 6 }); const M = [paperMat('#f4f8f8'), paperMat('#c9dfe6')];
  for (let i = 0; i < nb; i++) { const m = new THREE.Mesh(geo, M[i % 2]); m.castShadow = true; g.add(m); L.push({ m, a: R(-1, 1), b: R(-.5, 1), v: R(.45, 1), s: R(.7, 1.7), r: R(-.1, .1) }); }
  onUpdate(t => {
    const u0 = (cyc(step12(t), n) + ph) % 1, on = life(t, t0, t0 + .1) * force(t); g.visible = on > 0; if (!g.visible) return;
    for (const q of L) { const u = u0 / .5 + q.r; q.m.visible = u > 0 && u < 1; if (!q.m.visible) continue;
      q.m.position.set(q.a * l * u, h * on * q.v * 4 * u * (1 - u), q.b * l * u); q.m.rotation.set(0, q.a, -q.a * 1.4 * (u - .2) + (u > .5 ? Math.PI * .8 : 0)); q.m.scale.setScalar(q.s * (1 - .5 * u)); }
  });
  return g;
}

// la pluie : minces lamelles de papier calque qui tombent en biais
export function pluie(n, t0, t1, zone, force = () => 1) {
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(.0022, .085, .0012), paperMat('#b9d2e4', { emissive: new THREE.Color('#8fb4d0'), emissiveIntensity: .35 }), n), L = [];
  m.frustumCulled = false; Object.assign(m.userData, { noContact: true, noZCheck: true, noShadow: true, noAudit: true }); world.add(m);
  for (let i = 0; i < n; i++) L.push([R(zone[0], zone[1]), R(zone[2], zone[3]), R(0, 1), 26 + Math.floor(R(0, 9)), i / n]);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -.32), p = new THREE.Vector3(), s = new THREE.Vector3();
  onUpdate(t => {
    const k = prog(t, t0, t0 + 1.2) * (1 - prog(t, t1, t1 + 1)) * force(t); m.visible = k > 0; if (!m.visible) return; const ts = step12(t);
    L.forEach(([x, z, ph, c, r], i) => { const u = (cyc(ts, c) + ph) % 1, y = 3.0 * (1 - u) + .22; p.set(x - (1 - u) * -.95 * -1 - .4, y, z); s.setScalar(r < k ? 1 : .0001); m.setMatrixAt(i, M.compose(p, q, s)); });
    m.instanceMatrix.needsUpdate = true;
  });
  return m;
}

// ---------------------------------------------------------------- gravures à l'encre et emblème
const CREME = '#efe6d3';
function phare(c, x, y, h, ink, clair = CREME) {      // (x, y) : pied de la tour
  const w = h * .15; c.fillStyle = clair; c.strokeStyle = ink; c.lineWidth = Math.max(1.6, h * .009);
  c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w * .62, y - h * .74); c.lineTo(x + w * .62, y - h * .74); c.lineTo(x + w, y); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = ink; for (const [a, b] of [[.17, .33], [.5, .64]]) { const l = v => w * (1 - .38 * v / .74); c.beginPath(); c.moveTo(x - l(a), y - h * a); c.lineTo(x - l(b), y - h * b); c.lineTo(x + l(b), y - h * b); c.lineTo(x + l(a), y - h * a); c.fill(); }
  c.fillRect(x - w * .95, y - h * .765, w * 1.9, h * .025); c.fillStyle = clair; c.fillRect(x - w * .45, y - h * .88, w * .9, h * .115); c.strokeRect(x - w * .45, y - h * .88, w * .9, h * .115);
  c.fillStyle = ink; c.beginPath(); c.moveTo(x - w * .62, y - h * .88); c.quadraticCurveTo(x, y - h * 1.02, x + w * .62, y - h * .88); c.fill(); c.fillRect(x - 1.5, y - h * 1.03, 3, h * .1);
}
const houle = (c, x, y, w, amp, n, ph = 0) => { c.beginPath(); for (let i = 0; i <= 120; i++) { const u = i / 120, a = u * n * Math.PI * 2 + ph, px = x + u * w, py = y - amp * Math.pow(.5 + .5 * Math.cos(a), 1.8); i ? c.lineTo(px, py) : c.moveTo(px, py); } };
export function graveTempete(c, x, y, w, h, ink) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.6;
  for (let k = 0; k < 70; k++) { const px = x + ((k * 61) % 100) / 100 * w * 1.1, py = y + ((k * 37) % 100) / 100 * h * .62; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 16, py + 46); c.stroke(); }
  const lx = x + w * .3, ly = y + h * .74;
  c.fillStyle = CREME; c.beginPath(); c.moveTo(lx, ly - h * .52); c.lineTo(x + w, y + h * .22); c.lineTo(x + w, y + h * .52); c.fill(); c.lineWidth = 1.2; for (let k = 0; k <= 6; k++) { c.beginPath(); c.moveTo(lx, ly - h * .52); c.lineTo(x + w, y + h * (.22 + .05 * k)); c.stroke(); }
  c.fillStyle = ink; c.beginPath(); c.moveTo(lx - w * .24, y + h); c.lineTo(lx - w * .17, ly + 14); c.lineTo(lx - w * .09, ly - 4); c.lineTo(lx + w * .1, ly); c.lineTo(lx + w * .19, ly + 24); c.lineTo(lx + w * .27, y + h); c.fill();
  phare(c, lx, ly, h * .6, ink);
  const bx = x + w * .77, by = y + h * .7; c.save(); c.translate(bx, by); c.rotate(-.16); c.fillStyle = ink; c.beginPath(); c.moveTo(-w * .11, -12); c.quadraticCurveTo(0, 6, w * .12, -26); c.quadraticCurveTo(w * .09, 26, w * .05, 32); c.lineTo(-w * .08, 32); c.closePath(); c.fill(); c.fillRect(-w * .06, -46, w * .06, 42); c.lineWidth = 3; c.beginPath(); c.moveTo(w * .03, 0); c.lineTo(w * .03, -92); c.lineTo(w * .11, -22); c.moveTo(w * .03, -92); c.lineTo(-w * .02, -46); c.stroke(); c.restore();
  for (let k = 0; k < 7; k++) { const yy = y + h * (.76 + k * .04); houle(c, x, yy, w, h * .05, 4 + k * .5, k * 1.9); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.fillStyle = CREME; c.fill(); houle(c, x, yy, w, h * .05, 4 + k * .5, k * 1.9); c.lineWidth = 2.6; c.stroke(); for (let q = 0; q < 26; q++) { const px = x + ((q * 41 + k * 17) % 100) / 100 * w; c.lineWidth = 1.2; c.beginPath(); c.moveTo(px, yy + 8); c.quadraticCurveTo(px + 14, yy + 3, px + 30, yy + 9); c.stroke(); } }
  c.restore(); c.save(); c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(x, y, w, h); c.restore();
}
export function graveMatin(c, x, y, w, h, ink) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = c.fillStyle = ink;
  const sx = x + w * .66, sy = y + h * .52; c.lineWidth = 1.5; for (let k = 0; k < 44; k++) { const a = Math.PI + k / 43 * Math.PI; c.beginPath(); c.moveTo(sx + Math.cos(a) * h * .15, sy + Math.sin(a) * h * .15); c.lineTo(sx + Math.cos(a) * h * (k % 2 ? .5 : .36), sy + Math.sin(a) * h * (k % 2 ? .5 : .36)); c.stroke(); }
  c.lineWidth = 2.4; c.beginPath(); c.arc(sx, sy, h * .12, Math.PI, 0); c.stroke();
  c.lineWidth = 1.6; for (let k = 0; k < 26; k++) { const yy = sy + 4 + k * k * .55 + k * 3; if (yy > y + h) break; for (let q = 0; q < 9; q++) { const px = x + ((q * 29 + k * 13) % 100) / 100 * w; c.beginPath(); c.moveTo(px, yy); c.lineTo(px + 30 + (q * 17) % 60, yy); c.stroke(); } }
  const lx = x + w * .22, ly = y + h * .66; c.beginPath(); c.moveTo(x, y + h * .84); c.lineTo(x, y + h * .7); c.lineTo(lx - w * .1, ly); c.lineTo(lx + w * .1, ly); c.lineTo(lx + w * .17, y + h * .75); c.lineTo(x + w * .52, y + h * .755); c.lineTo(x + w * .52, y + h * .84); c.fill();
  phare(c, lx, ly, h * .56, ink);
  const bx = x + w * .66, by = y + h * .79; c.fillStyle = ink; c.beginPath(); c.moveTo(bx - w * .12, by - 16); c.quadraticCurveTo(bx, by, bx + w * .13, by - 28); c.quadraticCurveTo(bx + w * .1, by + 26, bx + w * .06, by + 34); c.lineTo(bx - w * .09, by + 34); c.closePath(); c.fill(); c.fillRect(bx - w * .07, by - 52, w * .07, 46);
  c.lineWidth = 3; c.beginPath(); c.moveTo(bx + w * .03, by); c.lineTo(bx + w * .03, by - 104); c.lineTo(bx + w * .12, by - 26); c.moveTo(bx + w * .03, by - 104); c.lineTo(bx - w * .03, by - 52); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(bx - w * .12, by - 12); c.quadraticCurveTo(bx - w * .15, by + 8, x + w * .5, y + h * .752); c.stroke();
  for (const [k, px] of [[1, .44], [.72, .475]]) { const X = x + w * px, Y = y + h * .755, s = 44 * k; c.beginPath(); c.arc(X, Y - s, s * .17, 0, 7); c.fill(); c.beginPath(); c.moveTo(X - s * .2, Y); c.lineTo(X - s * .12, Y - s * .8); c.lineTo(X + s * .12, Y - s * .8); c.lineTo(X + s * .2, Y); c.fill(); }      // le père et la fille
  c.lineWidth = 2; for (const [a, b] of [[.42, .16], [.5, .22], [.85, .14]]) { const X = x + w * a, Y = y + h * b; c.beginPath(); c.moveTo(X - 16, Y - 6); c.quadraticCurveTo(X - 6, Y - 9, X, Y); c.quadraticCurveTo(X + 6, Y - 9, X + 16, Y - 6); c.stroke(); }
  c.restore(); c.save(); c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(x, y, w, h); c.restore();
}
export function emblemePhare(c, cx, cy, r, col) {
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .93, 0, 7); c.stroke();
  const y = cy + r * .42, h = r * 1.15, w = h * .13, ly = y - h * .8;
  for (const s of [1, -1]) for (let k = 0; k < 5; k++) { const a = (-.24 + k * .12); c.lineWidth = r * .02; c.beginPath(); c.moveTo(cx + s * r * .16, ly + a * r * .2); c.lineTo(cx + s * r * (.74 - Math.abs(k - 2) * .05), ly + a * r * 1.1); c.stroke(); }
  c.lineWidth = r * .028; c.beginPath(); c.moveTo(cx - w, y); c.lineTo(cx - w * .6, y - h * .7); c.lineTo(cx + w * .6, y - h * .7); c.lineTo(cx + w, y); c.closePath(); c.stroke();
  for (const [a, b] of [[.16, .32], [.48, .6]]) { const l = v => w * (1 - .4 * v / .7); c.beginPath(); c.moveTo(cx - l(a), y - h * a); c.lineTo(cx - l(b), y - h * b); c.lineTo(cx + l(b), y - h * b); c.lineTo(cx + l(a), y - h * a); c.fill(); }
  c.fillRect(cx - w, y - h * .73, w * 2, h * .03); c.strokeRect(cx - w * .45, y - h * .87, w * .9, h * .14); c.beginPath(); c.moveTo(cx - w * .7, y - h * .87); c.quadraticCurveTo(cx, y - h * 1.05, cx + w * .7, y - h * .87); c.fill();
  c.lineWidth = r * .03; for (let k = 0; k < 3; k++) { houle(c, cx - r * (.66 - k * .12), y + r * (.12 + k * .13), r * (1.32 - k * .24), r * .09, 4 - k * .5, k * 2); c.stroke(); }
  c.restore();
}
