// Briques du « Mont-Saint-Michel » : architecture médiévale en patrons de papier.
// Murailles crénelées qui se dressent sur leurs charnières, tours rondes en facettes qui s'ouvrent comme une fleur
// à l'envers, bâtisses à charnières (maisons à colombages, abbatiale, Merveille) dont chaque mur reçoit son décor
// collé en couches, chevet polygonal, arcs-boutants, herse, bombardes, barques et nef, pèlerins au chapeau à coquille.
// (hingeUp et block repris de « Kiyomizu-dera au printemps ».)
import {
  THREE, R, pick, lerp, clamp, prog, life, spring, easeInOut, easeOut, osc, cyc, step12, V3,
  onUpdate, cardPiece, flatPiece, rect, circle, shapeOf, paperMat, shade, jitter, bake, uvScale, rod,
  makeHinge, puppet, group, groundAt, glowMat, dropIn, world, blockers,
} from 'diorama';

const HALF = Math.PI / 2;

// ---------------------------------------------------------------- outils de patron
// carte qui se dresse sur sa charnière : build(c) remplit la carte debout (x le long de la charnière, y vers le haut,
// +z vers l'extérieur) ; couchée vers l'extérieur avant t0. Renvoie { outer, holder, c }.
export function hingeUp(parent, x, y, z, rotY, t0, build, { dur = .75, dir = 1 } = {}) {
  const outer = new THREE.Group(); outer.position.set(x, y, z); outer.rotation.y = rotY; parent.add(outer);
  const holder = new THREE.Group(); outer.add(holder);
  const c = new THREE.Group(); holder.add(c);
  const keep = build(c) || [];
  bake(c, { skip: keep });
  onUpdate(t => { const p = life(t, t0, t0 + dur); holder.visible = p > 0; holder.rotation.x = dir * HALF * (1 - spring(p, 4.5, 10)); });
  return { outer, holder, c };
}
// décor collé sur une carte debout d'épaisseur th : couche k (chaque pièce sur son propre plan, jamais deux au même)
export const onCard = th => k => th / 2 + .0011 + k * .0013;
// rotation y qui envoie l'axe x local de A vers B ; renvoie aussi le sens de la normale locale +z
const dirOf = (A, B) => { const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz); return { rot: Math.atan2(-dz, dx), L, nx: -dz / L, nz: dx / L }; };

// ---------------------------------------------------------------- pierre de granit
export const GRANITE = ['#b9b2a2', '#c4bdab', '#ada797', '#c9c2b1'];
// assises et pierres de taille d'une face (x ∈ [x0, x1], y ∈ [y0, y1]) : quelques lignes d'assise, des moellons plus
// sombres ou plus clairs ; add(shape, couleur, couche)
function ashlar(add, x0, x1, y0, y1, col, { course = .028, stones = .5, k = 0 } = {}) {
  for (let y = y0 + course; y < y1 - .006; y += course) add(rect(x0 + .002, y - .0008, x1 - .002, y + .0008), shade(col, .8), k);
  for (let y = y0 + .004; y < y1 - course * .8; y += course) {
    for (let x = x0 + R(.004, .03); x < x1 - .03; x += R(.03, .07)) {
      if (R() > stones) continue;
      const w = R(.016, .03); add(rect(x, y + .0024, Math.min(x1 - .003, x + w), y + course - .0024), jitter(shade(col, pick([.9, 1.07, .94])), .03), k + 1);
    }
  }
}

// ---------------------------------------------------------------- murailles
// pan de muraille crénelée debout sur la ligne A → B (y = pied), qui se dresse vers l'extérieur `out` ([nx, nz]).
// Merlons, assises, archères, chemin de ronde (cordon) ; s'appuie sur la charnière à t0.
export function wallRun(parent, A, B, y, h, t0, { col = GRANITE[0], th = .022, out = null, slits = true, merlon = .024, gap = .016, mh = .024, dur = .8 } = {}) {
  let d = dirOf(A, B);
  if (out && d.nx * out[0] + d.nz * out[1] < 0) { [A, B] = [B, A]; d = dirOf(A, B); }
  const L = d.L;
  return hingeUp(parent, A[0], y, A[1], d.rot, t0, c => {
    const pts = [[0, 0], [L, 0], [L, h]];
    const n = Math.max(1, Math.floor((L - gap) / (merlon + gap))), pitch = (L - gap) / n;
    for (let i = n - 1; i >= 0; i--) { const xa = gap + i * pitch, xb = xa + pitch - gap; pts.push([xb, h], [xb, h + mh], [xa, h + mh], [xa, h]); }
    pts.push([0, h]);
    c.add(cardPiece(shapeOf(pts), col, th));
    const z = onCard(th);
    for (const sg of [1, -1]) {
      const add = (shp, cc, k) => { const m = cardPiece(shp, cc, .0014, null, { cut: false }); m.position.z = sg * z(k); c.add(m); };
      ashlar(add, 0, L, 0, h, col, { k: 1 });
      add(rect(0, h - .007, L, h - .002), shade(col, 1.1), 0);                       // cordon sous le parapet
      if (slits && sg > 0) for (let i = 0; i < n; i++) { const xm = gap + i * pitch + (pitch - gap) / 2; add(rect(xm - .0018, h + .004, xm + .0018, h + mh - .006), '#2a2622', 3); }
    }
    if (slits) for (let x = .05; x < L - .03; x += .09) { const m = cardPiece(rect(x - .002, h * .35, x + .002, h * .35 + .03), '#2a2622', .0014, null, { cut: false }); m.position.z = z(3); c.add(m); }
    c.userData.encastre = true;     // les tours sont bâties dans le rempart
  }, { dur });
}
// tour ronde : n facettes de pierre qui se dressent toutes ensemble (fleur qui se referme), chacune portant son merlon,
// puis un plancher de bois qui tombe dedans ; toit conique en option (renvoyé : { topY, r }).
export function roundTower(parent, x, z, y, r, h, t0, { col = GRANITE[1], n = 10, crenel = true, band = true, dur = .8 } = {}) {
  const th = .016, edge = 2 * r * Math.sin(Math.PI / n) + .002;
  blockers.push({ x, z, r: r * 1.3 });
  for (let i = 0; i < n; i++) {
    const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, am = (a0 + a1) / 2;
    const ap = r * Math.cos(Math.PI / n);                    // apothème : face extérieure de la facette
    const cx = x + Math.cos(am) * ap, cz = z + Math.sin(am) * ap;
    const tx = -Math.sin(am), tz = Math.cos(am);             // tangente
    const A = [cx - tx * edge / 2, cz - tz * edge / 2], B = [cx + tx * edge / 2, cz + tz * edge / 2];
    let dd = dirOf(A, B), AA = A, BB = B;
    if (dd.nx * Math.cos(am) + dd.nz * Math.sin(am) < 0) { AA = B; BB = A; dd = dirOf(AA, BB); }
    const L = dd.L;
    hingeUp(parent, AA[0], y, AA[1], dd.rot, t0 + (i % 2) * .05, c => {
      const pts = crenel ? [[0, 0], [L, 0], [L, h], [L * .78, h], [L * .78, h + .024], [L * .22, h + .024], [L * .22, h], [0, h]] : [[0, 0], [L, 0], [L, h], [0, h]];
      c.add(cardPiece(shapeOf(pts), jitter(col, .02), th));
      const zz = onCard(th);
      const add = (shp, cc, k) => { const m = cardPiece(shp, cc, .0014, null, { cut: false }); m.position.z = zz(k); c.add(m); };
      for (let yy = .03; yy < h - .01; yy += .03) add(rect(.001, yy - .0008, L - .001, yy + .0008), shade(col, .8), 0);
      if (R() < .6) add(rect(L / 2 - .002, h * R(.3, .6), L / 2 + .002, h * .3 + .03), '#2a2622', 1);    // archère
      if (band) {                                                                                         // mâchicoulis : corbeaux sous le parapet
        add(rect(0, h - .016, L, h - .004), shade(col, 1.08), 1);
        for (let k = 0; k < 2; k++) add(rect(L * (k + .25) / 2 - .003, h - .03, L * (k + .25) / 2 + .003, h - .016), shade(col, .9), 2);
      }
      const m = cardPiece(shapeOf(pts), shade(col, .9), .0014, null, { cut: false }); m.position.z = -th / 2 - .0011; c.add(m);   // revers intérieur
    }, { dur });
  }
  // plancher (ou sommet du toit) qui ferme la tour vue d'en haut
  const fl = flatPiece(circle(r * .96), '#8a6f52', .006); fl.position.set(x, y + h - .02, z); parent.add(fl);
  dropIn(fl, t0 + dur + .05, .4, .5, .02);
  return { topY: y + h, r };
}

// ---------------------------------------------------------------- bâtisse à charnières
// Repris du patron de foldHouse (pignons en ±z, longs pans en ±x, toit à deux pans qui se rabattent), avec un décor
// propre à chaque mur : deco(side, add, L, h) où side ∈ 'front' | 'back' (pignons, largeur w) | 'right' | 'left'
// (longs pans, longueur d) ; add(shape, couleur, couche, matériau) colle une pièce sur la face extérieure.
// Renvoie { g, w, d, h, rh, chimneyTop() }.
export function batisse({ x, z, y = null, w = .2, d = .2, h = .18, rh = .12, wall = '#efe1c9', roof = '#b85a3f', rot = 0, t0, parent = world,
  deco = null, shingles = true, chimney = false, chimneyCol = '#9c958a', glow = 0xffa850, block = true, eave = .025, roofTh = .012, drop = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  g.position.set(x, y ?? groundAt(x, z), z); g.rotation.y = rot;
  if (block) blockers.push({ x, z, r: Math.max(w, d) * .75 });
  const thick = .011, gm = glowMat(glow);
  g.add(flatPiece(rect(-w / 2, -d / 2, w / 2, d / 2), '#a59a88', .004));
  const walls = [], roofs = [], roofHolders = [];
  const mkAdd = fold => (shp, col, k = 0, m) => { const p = flatPiece(shp, col, .0016, m === 'glow' ? gm : m, { cut: false }); p.position.y = -.002 - k * .0024; fold.add(p); return p; };
  for (const sgn of [1, -1]) {
    const f = makeHinge(g, 0, 0, sgn * d / 2, 0, sgn), mm = .0006;
    f.add(flatPiece(shapeOf([[-w / 2 + mm, 0], [w / 2 - mm, 0], [w / 2 - mm, h], [0, h + rh], [-w / 2 + mm, h]]), wall, thick));
    if (deco) deco(sgn > 0 ? 'front' : 'back', mkAdd(f), w, h, rh);
    walls.push(f);
  }
  const Lr = Math.hypot(w / 2, rh) + eave, beta = Math.atan2(rh, w / 2);
  for (const sgn of [1, -1]) {
    const f = makeHinge(g, sgn * w / 2, 0, 0, sgn, 0);
    f.add(flatPiece(rect(-d / 2 + .0006, 0, d / 2 - .0006, h), wall, thick));
    if (deco) deco(sgn > 0 ? 'right' : 'left', mkAdd(f), d, h);
    walls.push(f);
    if (rh > 0) {
      const rh_ = new THREE.Group(); rh_.position.set(0, 0, -h); f.add(rh_); roofHolders.push(rh_);
      const rf = new THREE.Group(); rh_.add(rf);
      const rw = d + eave * 2;
      rf.add(flatPiece(rect(-rw / 2, -eave, rw / 2, Lr), roof, roofTh));
      if (shingles) {
        const dark = shade(roof, .72), rows = Math.max(3, Math.round(Lr / .035));
        for (let j = 0; j < rows; j++) {
          const y0 = -eave + j * ((Lr + eave) / rows), y1 = y0 + (Lr + eave) / rows + .006, nS = Math.max(4, Math.round(rw / .028)), sw = rw / nS;
          const pts = [[-rw / 2, y1], [-rw / 2, y0 + .006]];
          for (let s2 = 0; s2 < nS; s2++) { const xa = -rw / 2 + s2 * sw; pts.push([xa + .001, y0], [xa + sw - .001, y0], [xa + sw, y0 + .006]); }
          pts.push([rw / 2, y0 + .006], [rw / 2, y1]);
          const m = flatPiece(shapeOf(pts), j % 2 ? roof : dark, .0018, null, { cut: false }); m.position.y = -.002 - (rows - j) * .0022; rf.add(m);
        }
      }
      roofs.push(rf);
    }
  }
  roofs.forEach(f => bake(f)); walls.forEach(f => bake(f, { skip: roofHolders }));
  let chim = null;
  if (chimney) { chim = new THREE.Mesh(new THREE.BoxGeometry(.026, .07, .026), paperMat(chimneyCol)); chim.position.set(w * .22, h + rh * .7, -d * .2); chim.castShadow = true; g.add(chim); }
  if (drop) dropIn(g, t0 - .6, .55, .6, .06);
  else onUpdate(t => { g.visible = t >= t0 - .05; });
  onUpdate(t => {
    walls.forEach((f, i) => f.rotation.x = HALF * spring(life(t, t0 + i * .1, t0 + .75 + i * .1), 6, 9));
    roofs.forEach((f, i) => f.rotation.x = (HALF - beta) * easeInOut(life(t, t0 + .9 + i * .14, t0 + 1.5 + i * .14)));
    if (chim) { const cp = life(t, t0 + 1.6, t0 + 1.95); chim.visible = cp > 0; chim.scale.y = Math.max(.001, spring(cp)); chim.position.y = h + rh * .5 + .035 * chim.scale.y; }
  });
  const chimneyTop = () => { const v = V3(w * .22, h + rh * .5 + .075, -d * .2); v.applyAxisAngle(V3(0, 1, 0), rot); return v.add(g.position); };
  return { g, w, d, h, rh, chimneyTop };
}

// fenêtre en arc brisé (lancette) : x centre, y bas, largeur, hauteur
export const lancet = (x, y, w, h) => { const pts = [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h - w * .7]]; for (let i = 1; i < 8; i++) { const a = i / 8; pts.push([x + w / 2 * Math.cos(a * Math.PI / 2) ** .8 * (1 - a * .0), y + h - w * .7 + w * .7 * Math.sin(a * Math.PI / 2)]); } pts.push([x, y + h]); for (let i = 7; i > 0; i--) { const a = i / 8; pts.push([x - w / 2 * Math.cos(a * Math.PI / 2) ** .8, y + h - w * .7 + w * .7 * Math.sin(a * Math.PI / 2)]); } pts.push([x - w / 2, y + h - w * .7]); return shapeOf(pts); };
// arc en plein cintre (porte, arcade)
export const archShape = (x, y, w, h) => { const pts = [[x - w / 2, y], [x + w / 2, y]]; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; pts.push([x + Math.cos(a) * w / 2, y + h - w / 2 + Math.sin(a) * w / 2]); } return shapeOf(pts); };

// décor de maison à colombages : sablières, poteaux, écharpes en croix de Saint-André, fenêtres à meneaux qui
// s'allument, porte ; deux niveaux (rez-de-chaussée de granit, étage en pan de bois)
export function colombage(timber = '#4a3426', stone = GRANITE[2], { stoneBase = true } = {}) {
  return (side, add, L, h, rh = 0) => {
    const x0 = -L / 2 + .003, x1 = L / 2 - .003, mid = stoneBase ? h * .42 : 0, tw = .0045;
    if (stoneBase) { add(rect(x0, 0, x1, mid), stone, 0); for (let y = .02; y < mid - .005; y += .02) add(rect(x0 + .002, y - .0007, x1 - .002, y + .0007), shade(stone, .78), 1); }
    add(rect(x0, mid, x1, mid + tw), timber, 2); add(rect(x0, h - tw, x1, h), timber, 2);             // sablières
    const n = Math.max(2, Math.round(L / .045));
    for (let i = 0; i <= n; i++) { const xx = lerp(x0 + tw / 2, x1 - tw / 2, i / n); add(rect(xx - tw / 2, mid, xx + tw / 2, h), timber, 2); }
    for (let i = 0; i < n; i++) {
      const xa = lerp(x0, x1, i / n), xb = lerp(x0, x1, (i + 1) / n);
      if (i % 2 === 0 && L > .1) {                                                                       // fenêtre à meneau
        const wx = (xa + xb) / 2, wy = mid + (h - mid) * .3;
        add(rect(wx - .011, wy, wx + .011, wy + (h - mid) * .42), '#000', 1, 'glow');
        add(rect(wx - .0012, wy, wx + .0012, wy + (h - mid) * .42), timber, 3);
        add(rect(wx - .014, wy - .003, wx + .014, wy), shade(timber, 1.2), 3);
      } else {                                                                                            // croix de Saint-André
        const ym = mid + tw, yM = h - tw, a = shapeOf([[xa + tw, ym], [xa + tw * 2, ym], [xb - tw, yM], [xb - tw * 2, yM]]), b = shapeOf([[xb - tw, ym], [xb - tw * 2, ym], [xa + tw, yM], [xa + tw * 2, yM]]);
        add(a, timber, 3); add(b, shade(timber, 1.1), 4);
      }
    }
    if (side === 'front' && rh > 0) {                                                                     // pignon en pan de bois
      add(shapeOf([[-tw, h], [tw, h], [tw, h + rh - .01], [-tw, h + rh - .01]]), timber, 3);
      add(shapeOf([[x0 + .01, h + .002], [x0 + .01 + tw, h + .002], [0, h + rh - .004], [-tw, h + rh - .006]]), timber, 4);
    }
    if (side === 'front' || side === 'right') {                                                          // porte (ou échoppe) au rez-de-chaussée
      const dx = side === 'front' ? 0 : L * .2;
      if (stoneBase) { add(archShape(dx, 0, .026, Math.min(.05, mid * .95)), '#3b2a20', 2); add(rect(dx - .0008, 0, dx + .0008, Math.min(.05, mid * .95) - .013), '#2a1d16', 3); }
    }
  };
}

// ---------------------------------------------------------------- chevet polygonal (abside) à grandes verrières
// demi-polygone de n facettes autour de (x, z) dans la direction `dir` (rad), rayon r, hauteur h ; fenêtres flamboyantes
export function apse(parent, x, z, y, r, h, dir, t0, { col = GRANITE[1], n = 5, dur = .75 } = {}) {
  const th = .012, edge = 2 * r * Math.sin(Math.PI / (2 * n)) + .002;
  for (let i = 0; i < n; i++) {
    const am = dir - HALF + (i + .5) / n * Math.PI, ap = r * Math.cos(Math.PI / (2 * n));
    const cx = x + Math.cos(am) * ap, cz = z + Math.sin(am) * ap, tx = -Math.sin(am), tz = Math.cos(am);
    let A = [cx - tx * edge / 2, cz - tz * edge / 2], B = [cx + tx * edge / 2, cz + tz * edge / 2], dd = dirOf(A, B);
    if (dd.nx * Math.cos(am) + dd.nz * Math.sin(am) < 0) { [A, B] = [B, A]; dd = dirOf(A, B); }
    const L = dd.L;
    hingeUp(parent, A[0], y, A[1], dd.rot, t0 + i * .07, c => {
      c.add(cardPiece(rect(0, 0, L, h), col, th));
      const zz = onCard(th), add = (shp, cc, k, m) => { const p = cardPiece(shp, cc, .0014, m, { cut: false }); p.position.z = zz(k); c.add(p); };
      for (let yy = .03; yy < h; yy += .03) add(rect(.001, yy - .0008, L - .001, yy + .0008), shade(col, .8), 0);
      add(lancet(L / 2, h * .38, L * .5, h * .55), '#000', 1, glowMat(0xffb868));
      add(rect(L / 2 - .0012, h * .38, L / 2 + .0012, h * .38 + h * .45), shade(col, 1.05), 2);         // meneau
      for (const yy of [.6, .75]) add(rect(L * .26, h * yy, L * .74, h * yy + .002), shade(col, 1.05), 2);   // réseau
      add(lancet(L / 2, h * .12, L * .35, h * .2), '#000', 1, glowMat(0xffb868));                     // triforium ajouré
    }, { dur });
  }
}
// arc-boutant : demi-arc de carton qui va d'une culée à pinacle (posée en (x, z)) jusqu'au mur situé dans la direction
// (wx, wz) ; la carte, perpendiculaire au mur, se dresse sur sa base
export function flyingButtress(parent, x, z, y, len, h, wx, wz, t0, { col = GRANITE[0] } = {}) {
  return hingeUp(parent, x, y, z, Math.atan2(-wz, wx), t0, c => {
    const th = .008, pts = [];
    const pw = .028, ph = h * 1.12;
    // culée et pinacle
    pts.push([-pw / 2, 0], [pw / 2, 0]);
    // intrados de l'arc (bas), du pied de la culée vers le mur
    for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([pw / 2 + u * (len - pw / 2), h * .45 + h * .35 * Math.sin(u * HALF)]); }
    pts.push([len, h * .92]);
    for (let i = 10; i >= 0; i--) { const u = i / 10; pts.push([pw / 2 + u * (len - pw / 2), h * .62 + h * .3 * u]); }
    pts.push([pw / 2, ph], [0, ph + .045], [-pw / 2, ph]);
    c.add(cardPiece(shapeOf(pts), col, th));
    for (const sg of [1, -1]) { const m = cardPiece(shapeOf([[-pw / 2 + .004, ph - .002], [pw / 2 - .004, ph - .002], [0, ph + .036]]), shade(col, 1.1), .0014, null, { cut: false }); m.position.z = sg * (th / 2 + .0011); c.add(m); }
  }, { dur: .6, dir: 1 });
}

// ---------------------------------------------------------------- herse de la porte
export function portcullis(col = '#3b2c22') {
  const g = new THREE.Group(), th = .003;
  for (let i = 0; i <= 4; i++) { const x = -.022 + i * .011; g.add(cardPiece(shapeOf([[x - .0018, -.006], [x + .0018, -.006], [x + .0018, .06], [x - .0018, .06]]), col, th, null, { cut: false })); const s = cardPiece(shapeOf([[x - .0018, -.006], [x + .0018, -.006], [x, -.011]]), '#55565a', th, null, { cut: false }); g.add(s); }
  for (let j = 0; j < 4; j++) { const m = cardPiece(rect(-.025, .004 + j * .015, .025, .008 + j * .015), shade(col, 1.15), th, null, { cut: false }); m.position.z = th; g.add(m); }
  return g;
}
// bombarde de fer forgé (« Michelette ») : douelles cerclées sur un affût de bois
export function bombard(len = .14, r = .016) {
  const g = new THREE.Group();
  const iron = paperMat('#47484c'), hoop = paperMat('#2f3033');
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.05, len, 12, 1, false), iron); tube.rotation.z = HALF; tube.position.y = r + .012; tube.castShadow = true; g.add(tube);
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(r * .78, r * .78, len * .38, 12), iron); ch.rotation.z = HALF; ch.position.set(-len * .66, r * .78 + .012, 0); ch.castShadow = true; g.add(ch);
  for (let k = 0; k < 7; k++) { const h = new THREE.Mesh(new THREE.TorusGeometry(r * 1.06, .0022, 5, 18), hoop); h.rotation.y = HALF; h.position.set(-len / 2 + .008 + k * (len - .016) / 6, r + .012, 0); g.add(h); }
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(r * .7, 14), paperMat('#121214')); mouth.rotation.y = HALF; mouth.position.set(len / 2 + .0005, r + .012, 0); g.add(mouth);
  for (const x of [-len * .55, len * .15]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.022, .014, r * 2.6), paperMat('#7b5a3c')); b.position.set(x, .007, 0); b.castShadow = true; g.add(b); }
  return g;
}

// ---------------------------------------------------------------- bateaux
// barque de pêche : coque en deux bordés cintrés, varangues, bancs, avirons ; avant = +x
export function barque(col = '#5b3e2b', s = 1) {
  const g = new THREE.Group(), L = .2 * s, B = .055 * s, H = .03 * s;
  uvScale(4);
  for (const sg of [1, -1]) {
    const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14, x = -L / 2 + u * L; pts.push([x, H * (.15 + .6 * Math.pow(2 * u - 1, 4))]); }
    for (let i = 14; i >= 0; i--) { const u = i / 14, x = -L / 2 + u * L; pts.push([x * (1 - .12 * Math.pow(2 * u - 1, 2)), H * (1 + .35 * Math.pow(2 * u - 1, 2))]); }
    const side = cardPiece(shapeOf(pts), sg > 0 ? col : shade(col, .85), .004); side.position.z = sg * B / 2 * .8; side.rotation.x = -sg * .28; g.add(side);
    const strake = cardPiece(rect(-L * .42, H * .9, L * .42, H * .98), shade(col, 1.35), .0016, null, { cut: false }); strake.position.z = sg * (B / 2 * .8 + .0035); strake.rotation.x = -sg * .28; g.add(strake);
  }
  const bottom = flatPiece(shapeOf([[-L * .45, 0], [L * .48, 0], [L * .45, B * .22], [-L * .42, B * .32], [-L * .42, -B * .32], [L * .45, -B * .22]].map(([a, b]) => [a, b])), shade(col, .7), .004); bottom.position.y = H * .12; g.add(bottom);
  for (const x of [-L * .2, L * .12]) { const th = flatPiece(rect(x - .008 * s, -B * .42, x + .008 * s, B * .42), '#a68057', .004); th.position.y = H * .7; g.add(th); }
  rod(g, [-L * .1, H * 1.05, B * .5], [L * .3, H * .5, -B * .2], .0022 * s, '#b99467');
  uvScale(1);
  return g;
}
// nef à un mât : coque bombée, château arrière, mât, vergue et voile ferlée, haubans ; avant = +x
export function nef(s = 1) {
  const g = new THREE.Group(), L = .5 * s, B = .14 * s, H = .1 * s, col = '#5a3c27';
  uvScale(4);
  for (const sg of [1, -1]) {
    const pts = []; for (let i = 0; i <= 18; i++) { const u = i / 18, x = -L / 2 + u * L; pts.push([x, H * (.05 + .5 * Math.pow(2 * u - 1, 4))]); }
    pts.push([L / 2 + .02 * s, H * 1.2]);
    for (let i = 18; i >= 0; i--) { const u = i / 18, x = -L / 2 + u * L; pts.push([x * .94, H * (1 + .45 * Math.pow(2 * u - 1, 2))]); }
    const side = cardPiece(shapeOf(pts), sg > 0 ? col : shade(col, .85), .006); side.position.z = sg * B / 2 * .75; side.rotation.x = -sg * .3; g.add(side);
    for (let k = 0; k < 3; k++) { const st = cardPiece(rect(-L * .44, H * (.45 + k * .22), L * .44, H * (.47 + k * .22)), shade(col, 1.3), .0016, null, { cut: false }); st.position.z = sg * (B / 2 * .75 + .0045); st.rotation.x = -sg * .3; g.add(st); }
  }
  const deck = flatPiece(rect(-L * .42, -B * .36, L * .42, B * .36), '#a88458', .006); deck.position.y = H * .8; g.add(deck);
  const castle = new THREE.Mesh(new THREE.BoxGeometry(L * .22, H * .45, B * .72), paperMat('#7a5236')); castle.position.set(-L * .32, H * 1.12, 0); castle.castShadow = true; g.add(castle);
  const rail = cardPiece(rect(-L * .43, H * 1.34, -L * .21, H * 1.42), '#c9a46a', .003); rail.position.z = B * .36; g.add(rail);
  rod(g, [0, H * .8, 0], [0, H * 4.2, 0], .006 * s, '#8a6644');
  rod(g, [-L * .3, H * 3.6, 0], [L * .3, H * 3.6, 0], .004 * s, '#8a6644');                                // vergue
  const sail = new THREE.Mesh(new THREE.CylinderGeometry(.012 * s, .012 * s, L * .56, 10), paperMat('#e8ddc4')); sail.rotation.z = HALF; sail.position.y = H * 3.53; g.add(sail);   // voile ferlée
  for (const sg of [1, -1]) { rod(g, [0, H * 4.0, 0], [-L * .1, H * .95, sg * B * .45], .0012, '#5b5146'); rod(g, [0, H * 4.0, 0], [L * .2, H * .95, sg * B * .42], .0012, '#5b5146'); }
  rod(g, [0, H * 4.1, 0], [L * .52, H * 1.2, 0], .0012, '#5b5146');                                       // étai
  const flag = cardPiece(shapeOf([[0, 0], [.07 * s, -.012 * s], [0, -.028 * s]]), '#b63a2e', .002); flag.position.set(0, H * 4.2 + .03 * s, 0); g.add(flag);
  const cross = cardPiece(rect(.012 * s, -.016 * s, .03 * s, -.012 * s), '#f1e9d8', .0012, null, { cut: false }); cross.position.set(0, H * 4.2 + .03 * s, .0018); g.add(cross);
  uvScale(1);
  return { g, flag };
}

// ---------------------------------------------------------------- pèlerins
// miquelot : pantin à grand chapeau rabattu orné d'une coquille, bourdon (bâton ferré) dans la main avant, besace
export function pilgrim(o = {}) {
  const p = puppet({ ...o, hat: null }, 'person');
  const head = p.g.userData.head;
  uvScale(6);
  if (o.wide !== false) {
    const hc = o.hatColor || '#3d3530';
    const hat = cardPiece(shapeOf([[-.036, .006], [-.02, .013], [-.016, .028], [.0, .032], [.016, .027], [.02, .013], [.04, .011], [.042, .005], [.03, .003], [-.03, .002]]), hc, .0045); hat.position.z = .001; head.add(hat);
    for (const sg of [1, -1]) {
      const sh = new THREE.Group(); sh.position.set(.004, .018, sg * .0042); head.add(sh);
      const shell = cardPiece(shapeOf([[-.0055, .0055], [-.003, .0075], [0, .008], [.003, .0075], [.0055, .0055], [.002, -.002], [-.002, -.002]]), '#f1e8d6', .0012, null, { cut: false }); sh.add(shell);
      for (const a of [-.4, 0, .4]) { const r = cardPiece(rect(-.0004, -.001, .0004, .007), '#c9b791', .0006, null, { cut: false }); r.rotation.z = a; r.position.z = sg * (.0008 + (a + .4) * .0025); sh.add(r); }
    }
  }
  if (o.staff !== false) {                                                                  // bourdon et sa gourde
    const st = new THREE.Group(); st.position.set(0, -.046, .004); p.arms[1].add(st);
    rod(st, [0, -.085, 0], [0, .1, 0], .0016, '#7a5634');
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.0035, 8, 6), paperMat('#6a4a2c')); knob.position.y = .1; st.add(knob);
    const gourd = new THREE.Mesh(new THREE.SphereGeometry(.0055, 10, 8), paperMat('#b88a4a')); gourd.scale.set(1, 1.3, 1); gourd.position.set(.003, .075, .002); st.add(gourd); p.baton = st;
  }
  const bag = cardPiece(shapeOf([[-.018, .06], [-.006, .06], [-.005, .078], [-.016, .08], [-.022, .07]]), o.bag || '#8b6b45', .003); bag.position.z = -.005; p.body.add(bag);
  uvScale(1);
  return p;
}
