// Briques de « Machu Picchu » : maisons incas à pignons de pierre et toit de chaume d'ichu, Torreón en assises courbes,
// pierre de l'Intihuatana, porte à double chambranle, fontaines, pantins en unku et lliclla, lama, litière et ombrelle de
// plumes (d'après Guaman Poma de Ayala), viscache, ours à lunettes, colibri, condor.
// Tout est construit comme le moteur : cartes de papier, tourillons, assemblages cuits (bake).
import {
  relief,
  THREE, R, pick, lerp, clamp, prog, life, spring, easeInOut, easeOut, osc, step12, cyc,
  onUpdate, cardPiece, flatPiece, rect, circle, shapeOf, paperMat, shade, jitter, bake, uvScale, rod,
  makeHinge, group, foilMat, glowMat, bradMat, zigzag, crumpleGeo, dropIn, origamiBird,
} from 'diorama';

const HALF = Math.PI / 2;
// détail collé sur les deux faces d'une carte de pantin, à 0,3 mm de la face : jamais dans son plan
export const both = (parent, shp, col, z0, th = .001, mat) => { for (const sg of [1, -1]) { const m = cardPiece(shp, col, th, mat, { cut: false }); m.position.z = sg * (z0 + .0003 + th / 2); parent.add(m); } };
const bradGeo = new THREE.SphereGeometry(.0034, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2.4); bradGeo.scale(1, .45, 1);
const brads = (parent, x, y, z) => { for (const sg of [1, -1]) { const b = new THREE.Mesh(bradGeo, bradMat); b.rotation.x = sg * HALF; b.position.set(x, y, sg * z); parent.add(b); } };
const trap = (cx, y0, wb, wt, h) => shapeOf([[cx - wb / 2, y0], [cx + wb / 2, y0], [cx + wt / 2, y0 + h], [cx - wt / 2, y0 + h]]);   // ouverture trapézoïdale
export const GRANITE = ['#d3cec2', '#c6c0b2', '#dcd8cd', '#bdb6a6', '#cbc6b9', '#b3ad9f', '#d8d1bf'];
const GOLD = () => foilMat('#d9a53a', { metal: .75, rough: .3 });

// ---------------------------------------------------------------- carte qui se dresse sur sa charnière
// build(c) remplit la carte debout (x le long de la charnière, y vers le haut, +z vers l'extérieur) ; couchée avant t0
export function hingeUp(parent, x, y, z, rotY, t0, build, { dur = .75 } = {}) {
  const outer = new THREE.Group(); outer.position.set(x, y, z); outer.rotation.y = rotY; parent.add(outer);
  const holder = new THREE.Group(); outer.add(holder);
  const c = new THREE.Group(); holder.add(c);
  const keep = build(c) || [];
  bake(c, { skip: keep });
  onUpdate(t => { const p = life(t, t0, t0 + dur); holder.visible = p > 0; holder.rotation.x = HALF * (1 - spring(p, 4.5, 10)); });
  return { outer, holder, c };
}

// parement de moellons collés sur une face de mur (x ∈ [-w/2, w/2], y ∈ [0, top(x)]), sauf dans les ouvertures.
// fine : pierre de taille (assises régulières, joints serrés) ; sinon pirca (moellons irréguliers, joints de terre)
function facing(c, { w, top, z, holes = [], fine = false, cols = GRANITE }) {
  const hmax = Math.max(...Array.from({ length: 9 }, (_, i) => top(-w / 2 + i * w / 8)));
  let y = .002, row = 0;
  while (y < hmax - .004) {
    const rh = fine ? .016 : R(.012, .02);
    let x = -w / 2 + .002 + (row % 2 ? -R(.004, .012) : 0);
    while (x < w / 2 - .004) {
      const sw = fine ? R(.026, .04) : R(.016, .034), gap = fine ? .0012 : .0026;
      const x0 = Math.max(-w / 2 + .002, x), x1 = Math.min(w / 2 - .002, x + sw - gap), y1 = Math.min(y + rh - gap, top((x0 + x1) / 2) - .002);
      const inHole = holes.some(([hx0, hy0, hx1, hy1]) => x1 > hx0 - .003 && x0 < hx1 + .003 && y1 > hy0 - .003 && y < hy1 + .003);
      if (x1 - x0 > .006 && y1 - y > .005 && !inHole) {
        const pts = fine ? [[x0, y], [x1, y], [x1, y1], [x0, y1]]
          : [[x0 + R(0, .002), y + R(0, .002)], [x1 - R(0, .002), y], [x1, y1 - R(0, .003)], [x0 + R(0, .003), y1]];
        const s = cardPiece(shapeOf(pts), jitter(pick(cols), .04), .0018); s.position.z = z; c.add(s);
      }
      x += sw;
    }
    y += rh; row++;
  }
}

// ---------------------------------------------------------------- toit de chaume d'ichu
// Deux pans accrochés aux sablières par une charnière (faîtage selon x) : couchés vers l'extérieur, ils se relèvent,
// passent la verticale et se rabattent sur les pignons. Le dessus visible est l'ancienne face du dessous : bottes de
// paille en rangs crantés, frange qui pend à l'égout ; puis le faîtage (boudin de paille ligaturé) se pose.
export function thatchRoof(parent, { y, L, d, gh, t0, col = '#c9a552', ov = .03, dur = .65 }) {
  const theta = Math.atan2(gh, d / 2), Ls = Math.hypot(d / 2, gh), planes = [];
  const straw = [shade(col, .86), shade(col, 1.08), shade(col, .95), shade(col, 1.15)];
  for (const [s, k] of [[1, 0], [-1, 1]]) {
    const f = makeHinge(parent, 0, y, s * d / 2, 0, s);
    f.add(flatPiece(rect(-L / 2, -ov, L / 2, Ls + .004), col, .012, null, { cut: false }));
    const rows = 5;
    for (let j = 0; j < rows; j++) {                                  // rangs de bottes, de l'égout vers le faîtage
      const y0 = -ov - .012 + j * (Ls + ov) / rows, y1 = y0 + (Ls + ov) / rows + .01;
      const e = .004 + j * .0015, pts = [[L / 2 + e, Math.min(y1, Ls + .002)], [-L / 2 - e, Math.min(y1, Ls + .002)], ...zigzag(-L / 2 - e, L / 2 + e, y0, -.012, Math.round(L / .012))];   // bouts décalés : pas deux rangs dans le même plan
      const m = flatPiece(shapeOf(pts), straw[j % straw.length], .0016, null, { cut: false }); m.position.y = -.0005 - (j + 1) * .0019; f.add(m);
    }
    bake(f); planes.push({ f, k });
  }
  // faîtage : boudin de paille et ligatures de corde
  const top = new THREE.Group(); parent.add(top);
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, L + .02, 10), paperMat(shade(col, .92))); ridge.rotation.z = HALF; ridge.position.y = y + gh + .006; top.add(ridge);
  for (let x = -L / 2 + .025; x < L / 2 - .01; x += .045) { const b = new THREE.Mesh(new THREE.TorusGeometry(.0115, .0015, 4, 12), paperMat('#6b5034')); b.rotation.y = HALF; b.position.set(x, y + gh + .006, 0); top.add(b); }
  bake(top);
  const tEnd = t0 + .18 + dur;
  onUpdate(t => {
    for (const { f, k } of planes) { const p = life(t, t0 + k * .18, t0 + k * .18 + dur); f.parent.visible = p > 0; f.rotation.x = (Math.PI - theta) * easeInOut(p); }
    const q = life(t, tEnd, tEnd + .35); top.visible = q > 0; top.position.y = .1 * (1 - easeOut(q));
  });
  return { tEnd };
}

// ---------------------------------------------------------------- maison inca (wasi)
// Rectangle w × d (longs pans selon x, pignons en x = ±w/2), murs de pirca qui se dressent, pignons pointus percés de
// chevilles de pierre (où l'on liait les perches du chaume, d'après Bingham), porte et niches trapézoïdales, chaume
// d'ichu. open : côté laissé ouvert ('front' | 'back' | 'left' | 'right'). Renvoie { g, tEnd }.
export function incaHouse({ x, z, y, w = .26, d = .16, h = .1, gh = .11, rot = 0, t0, wall = '#9c9384', roof = '#c9a552',
  open = null, door = 'front', windows = 1, fine = false, niches = 2, platform = true }) {
  const g = group(); g.position.set(x, y, z); g.rotation.y = rot;
  const th = .012, L = z0 => th / 2 + .0004 + z0;
  if (platform) { const p = flatPiece(rect(-w / 2 - .025, -d / 2 - .025, w / 2 + .025, d / 2 + .025), '#a8a191', .01); p.position.y = -.0095; g.add(p); dropIn(p, t0 - .45, .4, .4, .03); }
  const specs = [['back', 0, -d / 2 + th / 2, Math.PI, w], ['left', -w / 2 + th / 2, 0, -HALF, d - 2 * th], ['right', w / 2 - th / 2, 0, HALF, d - 2 * th], ['front', 0, d / 2 - th / 2, 0, w]];
  specs.forEach(([side, hx, hz, ry, ww], i) => {
    if (side === open) return;
    const gable = side === 'left' || side === 'right';
    const top = gable ? xx => h + gh * (1 - Math.abs(xx) / (ww / 2 + th)) : () => h;
    hingeUp(g, hx, 0, hz, ry, t0 + i * .1, c => {
      const pts = gable ? [[-ww / 2, 0], [ww / 2, 0], [ww / 2, top(ww / 2)], [0, h + gh - .002], [-ww / 2, top(-ww / 2)]] : [[-ww / 2, 0], [ww / 2, 0], [ww / 2, h], [-ww / 2, h]];
      c.add(cardPiece(shapeOf(pts), wall, th, null, { cut: false }));
      const holes = [];
      const dark = '#2b2420';
      if (side === door && !gable) { const dw = .036, dh = .07; holes.push([-dw / 2, 0, dw / 2, dh]); const m = cardPiece(trap(0, 0, dw, dw * .72, dh), dark, .0018, null, { cut: false }); m.position.z = L(.0002); c.add(m); }
      if (!gable && side !== door) {
        const n = windows, ow = n > 1 ? .045 : .024, oh = n > 1 ? .052 : .026, oy = n > 1 ? .022 : h * .45;
        for (let k = 0; k < n; k++) {
          const cx = n === 1 ? ww * .2 : (k - (n - 1) / 2) * ww / n;
          holes.push([cx - ow / 2, oy, cx + ow / 2, oy + oh]);
          const m = cardPiece(trap(cx, oy, ow, ow * .74, oh), dark, .0018, null, { cut: false }); m.position.z = L(.0002); c.add(m);
          if (n > 1) { const lin = cardPiece(rect(cx - ow * .52, oy + oh, cx + ow * .52, oy + oh + .008), shade(pick(GRANITE), .96), .0022, null, { cut: false }); lin.position.z = L(.0021); c.add(lin); holes.push([cx - ow * .52, oy + oh, cx + ow * .52, oy + oh + .008]); }
        }
      }
      facing(c, { w: ww - .002, top: gable ? x => top(x) - .004 : top, z: L(.0001) + .0009, holes, fine });   // le parement du pignon s'arrête sous le chaume
      // niches trapézoïdales sur la face intérieure (visibles par l'ouverture)
      for (let k = 0; k < niches && !gable; k++) {
        const cx = (k - (niches - 1) / 2) * ww / (niches + .5); if (side === door && Math.abs(cx) < .04) continue;
        const m = cardPiece(trap(cx, h * .35, .02, .015, .028), '#4a4038', .0016, null, { cut: false }); m.position.z = -th / 2 - .0012; c.add(m);
      }
      // chevilles de pierre des pignons (tourillons de granit qui dépassent des deux faces)
      if (gable) for (const [px, py] of [[-ww * .22, h + gh * .45], [ww * .22, h + gh * .45], [0, h + gh * .78]]) rod(c, [px, py, -th / 2 - .012], [px, py, th / 2 + .016], .0035, '#cfc9bb');
    });
  });
  const roofT = t0 + .55;
  const tr = thatchRoof(g, { y: h, L: w + .05, d, gh, t0: roofT, col: roof });
  return { g, tEnd: tr.tEnd };
}

// ---------------------------------------------------------------- le Torreón (temple du Soleil)
// Mur courbe en pierre de taille, monté assise par assise sur la roche de granit qu'il enveloppe ; deux fenêtres
// trapézoïdales (l'une à l'est, celle du solstice), un pan droit percé d'une porte. La roche taillée affleure au centre,
// la grotte (dite « tombe royale ») s'ouvre dessous. Renvoie { g, top, rockTop, windowA }.
export function torreon({ x, z, y, t0, r = .15, H = .13, courses = 9, eastA = 0 }) {
  const g = group(); g.position.set(x, y, z);
  // la roche : boulettes de granit écrasées, plus un bloc taillé au centre (l'autel du soleil)
  const rock = new THREE.Group(); g.add(rock);
  for (let k = 0; k < 6; k++) {
    const m = new THREE.Mesh(crumpleGeo(k % 4), paperMat(pick(GRANITE), { flatShading: true }));
    const a = k / 6 * Math.PI * 2; m.scale.set(r * R(.5, .7), r * R(.3, .5), r * R(.45, .6)); m.position.set(Math.cos(a) * r * .55, -r * .05, Math.sin(a) * r * .55); m.rotation.y = R(0, 6); rock.add(m);
  }
  const altar = new THREE.Mesh(new THREE.BoxGeometry(r * .62, r * .5, r * .42), paperMat('#dcd6c9')); altar.position.set(r * .05, r * .26, 0); rock.add(altar);
  const step = new THREE.Mesh(new THREE.BoxGeometry(r * .3, r * .4, r * .42), paperMat('#cfc9bb')); step.position.set(-r * .36, r * .21, 0); rock.add(step);
  const cave = cardPiece(shapeOf([[-.03, 0], [.03, 0], [.022, .03], [0, .036], [-.024, .028]]), '#1f1a17', .003); cave.position.set(-r * .2, 0, r * 1.06); rock.add(cave);
  bake(rock); dropIn(rock, t0, .5, .6, .04);
  const base = r * .22, CH = H / courses, A0 = eastA - .7 * Math.PI, A1 = eastA + .7 * Math.PI;   // l'arc passe par l'est ; le pan droit ferme l'ouest
  const wins = [{ a: eastA, y: .55 }, { a: eastA - .5 * Math.PI, y: .5 }];
  const inWin = (a, yy) => wins.some(w => Math.abs(((a - w.a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) < .19 && yy > H * w.y - .004 && yy < H * w.y + .04);
  uvScale(5);
  for (let c = 0; c < courses; c++) {
    const cg = new THREE.Group(); g.add(cg); cg.position.y = base;
    const yc = c * CH, rr = r - c * .0012;                           // fruit du mur : légèrement rentrant en montant
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(rr - .003, rr - .003, CH, 28, 1, true, A0 + HALF, A1 - A0), paperMat('#5f594f', { side: THREE.DoubleSide }));
    shell.position.y = yc + CH / 2; cg.add(shell);
    let a = A0 + (c % 2) * .06;
    while (a < A1 - .02) {
      const len = R(.022, .034), da = len / rr, am = a + da / 2;
      if (!inWin(am, yc + CH / 2)) {
        const st = cardPiece(rect(-len / 2 + .0008, .0006, len / 2 - .0008, CH - .0006), jitter(pick(GRANITE), .03), .004, null, { cut: false });
        st.position.set(Math.cos(am) * rr, yc, -Math.sin(am) * rr); st.rotation.y = am + HALF; cg.add(st);
      }
      a += da;
    }
    // pan droit (corde de l'arc) à l'ouest, percé d'une porte
    const pa = [Math.cos(A0) * rr, -Math.sin(A0) * rr], pb = [Math.cos(A1) * rr, -Math.sin(A1) * rr], ln = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]);
    for (let s = 0; s < 5; s++) {
      const u0 = s / 5, u1 = (s + 1) / 5, mid = (u0 + u1) / 2;
      if (Math.abs(mid - .5) < .12 && yc < H * .62) continue;
      const st = cardPiece(rect(-ln / 10 + .001, .0008, ln / 10 - .001, CH - .0008), jitter(pick(GRANITE), .03), .012, null, { cut: false });
      st.position.set(lerp(pa[0], pb[0], mid), yc, lerp(pa[1], pb[1], mid)); st.rotation.y = -Math.atan2(pb[1] - pa[1], pb[0] - pa[0]); cg.add(st);
    }
    bake(cg);
    dropIn(cg, t0 + .5 + c * .14, .35, .35, .01);
  }
  uvScale(1);
  for (const w of wins) {
    const m = cardPiece(trap(0, 0, .034, .025, .036), '#1f1b18', .002, null, { cut: false });
    const rr = r - .0045; m.position.set(Math.cos(w.a) * rr, base + H * w.y - .002, -Math.sin(w.a) * rr); m.rotation.y = w.a + HALF;
    g.add(m); onUpdate(t => { m.visible = life(t, t0 + 1.2, t0 + 1.3) > 0; });
  }
  return { g, top: base + H, rockTop: r * .25, wins, r, base, H };
}

// ---------------------------------------------------------------- l'Intihuatana : gnomon taillé dans le roc, sur sa butte en gradins
export function intihuatana({ x, z, y, t0, tiers = 4, r0 = .3, step = .042 }) {
  const g = group(); g.position.set(x, y, z);
  const layers = [];
  for (let k = 0; k < tiers; k++) {
    const rr = r0 - k * .06, pts = [];
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pts.push([rr * 1.25 * Math.sign(c) * Math.abs(c) ** .45, rr * Math.sign(s) * Math.abs(s) ** .45]); }
    const m = flatPiece(shapeOf(pts.map(([px, pz]) => [px, -pz])), '#7f9c4a', step - .001); m.material[1] = paperMat('#bcb5a5'); m.position.y = k * step; g.add(m);
    layers.push({ pts: pts.map(([px, pz]) => [x + px, z + pz]), top: y + (k + 1) * step - .001 });
    dropIn(m, t0 + k * .15, .45, .5, .03);
  }
  // escalier sur la face avant
  const stair = new THREE.Group(); g.add(stair);
  for (let k = 0; k < tiers; k++) for (let s = 0; s < 3; s++) {
    const yy = k * step + s * step / 3, zz = r0 - k * .06 + .012 - s * .02;
    const b = new THREE.Mesh(new THREE.BoxGeometry(.05, step / 3, .02), paperMat(pick(GRANITE))); b.position.set(0, yy + step / 6, zz); stair.add(b);
  }
  bake(stair); dropIn(stair, t0 + tiers * .15, .4, .4, .02);
  // la pierre : socle taillé et prisme dressé, faces nettes
  const st = new THREE.Group(); st.position.y = tiers * step; g.add(st);
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(.11, .022, .07), paperMat('#d6d0c3')); b1.position.y = .011; st.add(b1);
  const b2 = new THREE.Mesh(new THREE.BoxGeometry(.05, .016, .05), paperMat('#cbc5b8')); b2.position.set(.025, .03, 0); st.add(b2);
  const pr = new THREE.Mesh(new THREE.BoxGeometry(.026, .062, .026), paperMat('#ddd8cc')); pr.position.set(.012, .068, 0); pr.rotation.z = -.12; st.add(pr);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(.03, .006, .03), paperMat('#c6bfb1')); cap.position.set(.016, .1, 0); cap.rotation.z = -.12; st.add(cap);
  bake(st);
  onUpdate(t => { const p = life(t, t0 + tiers * .15 + .4, t0 + tiers * .15 + 1); st.visible = p > 0; st.scale.y = Math.max(.01, spring(p)); });
  return { g, layers, top: y + tiers * step };
}

// ---------------------------------------------------------------- porte principale à double chambranle, dans le mur d'enceinte
// mur selon z (en x = x), de z0 à z1, porte en zg. Renvoie la liste des tronçons (pour les blockers).
export function enclosure({ x, y, z0, z1, zg, t0, h = .1, gh = .18, th = .036 }) {
  const g = group(); g.position.set(x, y, 0);
  const runs = [[z0, zg - .06], [zg + .06, z1]];
  runs.forEach(([a, b], i) => {
    const seg = new THREE.Group(); g.add(seg);
    let zz = a, row = 0;
    for (let yy = 0; yy < h - .004; yy += .02, row++) {
      zz = a + (row % 2 ? .012 : 0);
      while (zz < b - .006) {
        const L = Math.min(R(.03, .05), b - zz), m = new THREE.Mesh(new THREE.BoxGeometry(th * R(.92, 1), .019, L - .002), paperMat(jitter(pick(GRANITE), .04)));
        m.position.set(R(-.002, .002), yy + .0095, zz + L / 2); seg.add(m); zz += L;
      }
    }
    bake(seg); dropIn(seg, t0 + i * .2, .45, .5, .02);
  });
  // la porte : deux jambages en pierre de taille, double chambranle, linteau monolithe, anneau d'amarrage
  const gate = new THREE.Group(); gate.position.z = zg; g.add(gate);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(th * 1.3, gh / 7 - .002, .03), paperMat(jitter('#d9d3c6', .03))); m.position.set(0, k * gh / 7 + gh / 14, s * (.06 - .015 - k * .0012)); gate.add(m); }
    const jamb2 = new THREE.Mesh(new THREE.BoxGeometry(.012, gh - .02, .012), paperMat('#cbc4b5')); jamb2.position.set(th * .7, gh / 2 - .01, s * .036); gate.add(jamb2);   // second chambranle
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(th * 1.4, .026, .14), paperMat('#d4cdbf')); lintel.position.y = gh + .011; gate.add(lintel);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.008, .0028, 6, 12), paperMat('#bfb8a9')); ring.position.set(th * .72, gh * .95, 0); ring.rotation.y = HALF; gate.add(ring);
  bake(gate); dropIn(gate, t0 + .4, .5, .6, .02);
  return { g };
}

// ---------------------------------------------------------------- fontaine : canal en bec, jet, bassin, drain
export function fountain(parent, { x, y, z, t0, rot = 0, drop = .045 }) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; parent.add(g);
  const basin = new THREE.Group(); g.add(basin);
  for (const [bx, bz, w, d] of [[0, -.03, .07, .012], [0, .03, .07, .012], [-.029, 0, .012, .05], [.029, 0, .012, .05]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .018, d), paperMat(pick(GRANITE))); m.position.set(bx, .009, bz); basin.add(m); }
  const water = flatPiece(rect(-.023, -.024, .023, .024), '#5f9fb4', .003, new THREE.MeshPhysicalMaterial({ color: '#6aa9bf', roughness: .15, clearcoat: 1 }), { cut: false }); water.position.y = .008; basin.add(water);
  const spout = new THREE.Mesh(new THREE.BoxGeometry(.014, .008, .03), paperMat('#cfc9bb')); spout.position.set(0, drop, -.042); basin.add(spout);
  bake(basin);
  // le jet : bande de papier bleu translucide qui tremble (stop-motion)
  const jet = cardPiece(rect(-.004, 0, .004, drop - .008), '#a9d6e6', .0015, new THREE.MeshPhysicalMaterial({ color: '#b8e2f0', roughness: .2, transparent: true, opacity: .8, emissive: '#5b8fa3', emissiveIntensity: .2 }), { cut: false });
  jet.position.set(0, .01, -.03); jet.userData.noShadow = true; g.add(jet);
  onUpdate(t => { const p = life(t, t0, t0 + .4); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); const q = life(t, t0 + .6, t0 + 1.1); jet.visible = q > 0; jet.scale.set(1 + .25 * osc(step12(t), 17), q, 1); });
  return g;
}

// ---------------------------------------------------------------- costume inca
// unku (tunique tissée d'une pièce, au genou), avec bande de tocapu à la taille ou damier noir et blanc à empiècement
// rouge (tunique « à clés » des soldats), manteau (yacolla), bandeau llautu, disques d'oreille d'or des nobles,
// frange rouge (mascaypacha) et plumes de l'Inca ; pour les femmes, anaku jusqu'aux chevilles, lliclla sur les épaules
// fermée d'un tupu, cheveux longs. Les jambes du pantin sont nues (peau) et chaussées d'ojotas.
export function dressInca(p, { unku = '#b2392e', trim = '#e1b33f', pattern = 'tocapu', cape = null, llautu = null, ears = false,
  inca = false, woman = false, lliclla = '#3f6f8f', anaku = '#5a3a2e', bag = null } = {}) {
  uvScale(6);
  const g = new THREE.Group(); p.body.add(g); const head = p.g.userData.head;
  const Z = .0071;   // tunique : faces avant hors des plans des bras (.00825) et des poignets (.00905)
  if (woman) {
    both(g, shapeOf([[-.02, .1], [.017, .1], [.024, .01], [.004, .008], [-.026, .009]]), anaku, Z, .0012);
    both(g, rect(-.022, .052, .02, .058), trim, Z + .0012, .0008);                                                         // chumpi (ceinture tissée)
    both(g, shapeOf([[-.019, .108], [.015, .108], [.02, .086], [.004, .08], [-.022, .078]]), lliclla, Z + .0012, .0008);      // lliclla
    for (let k = 0; k < 3; k++) both(g, rect(-.02 + k * .001, .084 + k * .007, .018 - k * .001, .0865 + k * .007), shade(lliclla, 1.35), Z + .002, .0005);
    both(g, circle(.0034, .009, .096), '#c9ccd2', Z + .0025, .0008, foilMat('#c9ccd2', { metal: .7, rough: .3 }));       // tupu d'argent
    both(head, shapeOf([[-.02, .006], [-.011, .008], [-.009, -.03], [-.016, -.036], [-.022, -.03]]), '#1e1712', .0026, .001);   // tresses
  } else {
    both(g, shapeOf([[-.0175, .106], [.0175, .106], [.021, .03], [-.021, .03]]), pattern === 'check' ? '#f1ece0' : unku, Z, .0012);
    if (pattern === 'check') {                                                     // damier noir et blanc, empiècement rouge en V
      for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) if ((r + c) % 2) both(g, rect(-.019 + c * .0076, .034 + r * .0105, -.0114 + c * .0076, .0445 + r * .0105), '#1d1a1a', Z + .0012, .0008);
      both(g, shapeOf([[-.012, .1052], [.012, .1052], [0, .088]]), '#b2392e', Z + .002, .0005);
    } else {
      for (let c = 0; c < 6; c++) both(g, rect(-.019 + c * .0064, .061, -.0134 + c * .0064, .0675), [trim, '#1d1a1a', '#f1ece0', '#3e6a8c'][c % 4], Z + .0012, .0008);   // tocapu
      both(g, shapeOf([[-.004, .1054], [.004, .1054], [0, .096]]), shade(unku, .6), Z + .0012, .0008);                     // encolure fendue
    }
    both(g, rect(-.021, .03, .021, .035), shade(pattern === 'check' ? '#b2392e' : unku, .75), Z + .0012, .0008);          // ourlet
    if (bag) { both(g, shapeOf([[-.014, .045], [-.003, .045], [-.004, .06], [-.013, .06]]), bag, Z + .002, .0006); both(g, shapeOf([[-.011, .06], [-.009, .06], [.01, .1035], [.007, .1035]]), shade(bag, .7), Z + .002, .0009); }
  }
  // encolure de la tunique, posée sur le haut du plastron du pantin (dont la tranche est commune avec le revers)
  both(g, rect(-.007, .1083, .0095, .1105), woman ? lliclla : shade(pattern === 'check' ? '#b2392e' : unku, .85), .00225, .0012);
  if (cape) both(g, shapeOf([[-.016, .106], [-.006, .108], [-.012, .07], [-.03, .028], [-.036, .034]]), cape, Z + .0032, .001);
  if (llautu || inca) both(head, rect(-.021, .0095, .0175, .0135), llautu || '#6b3d8a', .0026, .0008);
  if (ears || inca) both(head, circle(.0062, -.003, -.002), '#d9a53a', .0034, .0009, GOLD());
  if (inca) {
    for (let k = 0; k < 5; k++) both(head, rect(.009 + k * .0022, .0066, .0105 + k * .0022, .0105), '#c42a22', .0036, .0006);   // mascaypacha
    both(head, shapeOf([[-.004, .012], [-.001, .012], [.004, .042], [.0, .044]]), '#f2efe6', .0036, .0006);                     // plumes de corequenque
    both(head, shapeOf([[-.0005, .012], [.0025, .012], [.009, .04], [.005, .041]]), '#1d1a1a', .0042, .0006);
  }
  bake(g); uvScale(1);
  return g;
}
export const incaPuppet = (o = {}) => ({ skin: '#b98060', hair: '#16110e', legs: o.woman ? '#4a3026' : '#b98060', shoes: '#6b4a30', shirt: '#b98060', dress: !!o.woman, body: o.woman ? '#5a3a2e' : (o.unku || '#b2392e'), body2: '#b98060', buttons: o.unku || '#b2392e', ...o });

// ---------------------------------------------------------------- le lama
// pantin à quatre pattes (avant = +x) : toison crantée, long cou, oreilles en banane ornées de pompons de laine, et au
// besoin deux sacs de charge (costales) tissés à rayures. Renvoie un objet compatible avec actor(). neck se baisse pour brouter.
export function llama({ body = '#e8dcc4', dark = null, tassels = ['#d13b5c', '#e7a52e'], load = false, scale = 1 } = {}) {
  uvScale(6);
  const T = .0045, g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(scale);
  dark = dark || shade(body, .8);
  const legs = [];
  for (const [x, side] of [[-.038, -1], [-.038, 1], [.032, -1], [.032, 1]]) {
    const lg = new THREE.Group(); lg.position.set(x, .072, side * (x > 0 ? .0074 : .0056)); b.add(lg);
    const c = side < 0 ? shade(body, .82) : body;
    lg.add(cardPiece(shapeOf([[-.0075, .004], [.0075, .004], [.0055, -.03], [.0045, -.066], [.0075, -.072], [-.0055, -.072], [-.0045, -.066], [-.006, -.03]]), c, T));
    both(lg, rect(-.0055, -.072, .0075, -.067), '#3a2c22', T / 2, .0008);
    legs.push(lg);
  }
  // corps : toison au bord crénelé (laine découpée aux ciseaux cranteurs)
  const fl = [[-.058, .1], [-.062, .086], ...zigzag(-.058, .05, .066, -.007, 14), [.054, .08], [.05, .102], [.02, .11], [-.03, .11]];
  b.add(cardPiece(shapeOf(fl), body, T * 1.3));
  both(b, shapeOf([[-.05, .103], [-.02, .109], [.02, .108], [.04, .1], [.02, .1], [-.02, .102]]), shade(body, 1.06), T * .65, .0008);
  b.add(cardPiece(shapeOf([[-.056, .1], [-.07, .108], [-.072, .1], [-.06, .092]]), dark, T));      // queue relevée
  const neck = new THREE.Group(); neck.position.set(.04, .1, 0); b.add(neck);
  neck.add(cardPiece(shapeOf([[-.01, -.004], [.014, -.004], [.019, .01], [.015, .02], [.019, .03], [.015, .04], [.018, .05], [.016, .062], [.004, .066], [-.004, .062], [-.008, .02]]), body, T));
  const head = new THREE.Group(); head.position.set(.006, .068, 0); neck.add(head);
  head.add(cardPiece(shapeOf([[-.01, -.004], [-.006, .008], [.008, .01], [.026, .004], [.03, -.004], [.026, -.01], [.008, -.01], [-.008, -.012]]), body, T * 1.25));
  for (const [ex, sg] of [[-.004, 1], [.002, -1]]) {
    const ear = cardPiece(shapeOf([[ex - .003, .006], [ex + .003, .006], [ex + .005, .02], [ex + .001, .028], [ex - .003, .022]]), sg > 0 ? body : shade(body, .85), T * .8); ear.position.z = sg * .0034; head.add(ear);
    const pom = cardPiece(circle(.0042, ex + .001, .016), tassels[sg > 0 ? 0 : 1], T * 1.4); pom.position.z = sg * .0042; head.add(pom);
  }
  both(head, circle(.0022, .008, .002), '#1a1412', T * .62, .0008); both(head, circle(.0008, .0088, .0028), '#f4efe6', T * .62 + .0008, .0004);
  both(head, shapeOf([[.026, -.006], [.03, -.006], [.029, -.008]]), '#3a2c22', T * .62, .0006);
  for (let k = 0; k < 4; k++) both(neck, circle(.0034, .012, .012 + k * .011), tassels[k % 2], T / 2, .0008);   // collier de pompons
  if (load) {
    for (const sg of [1, -1]) {
      const bag = cardPiece(shapeOf([[-.03, 0], [.026, 0], [.028, -.032], [.02, -.038], [-.026, -.037], [-.032, -.03]]), '#8a3a2c', .006);
      bag.position.set(-.01, .112, sg * (T * .65 + .005)); b.add(bag);
      for (let k = 0; k < 3; k++) both(bag, rect(-.029, -.008 - k * .009, .027, -.0045 - k * .009), ['#e7c24a', '#2f5a7a', '#efe6d0'][k], .003, .0005);
    }
    rod(b, [-.01, .113, -.012], [-.01, .113, .012], .0026, '#a88a5a');
  }
  brads(b, -.038, .072, .009); brads(b, .032, .072, .009);
  uvScale(1);
  relief({ body: b, legs, neck, head }); legs.forEach(l => bake(l)); bake(head); bake(neck, { skip: [head] }); bake(b, { skip: [...legs, neck] });
  return { g, body: b, legs, arms: [], neck, head, kind: 'beast', s: scale };
}

// ---------------------------------------------------------------- ours à lunettes et viscache
export function spectacledBear({ scale = 1 } = {}) {
  uvScale(6);
  const T = .005, g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(scale);
  const fur = '#1f1b1a', legs = [];
  for (const [x, side] of [[-.03, -1], [-.03, 1], [.03, -1], [.03, 1]]) {
    const lg = new THREE.Group(); lg.position.set(x, .045, side * .006); b.add(lg);
    lg.add(cardPiece(shapeOf([[-.01, .004], [.01, .004], [.009, -.04], [.013, -.045], [-.01, -.045]]), side < 0 ? '#161312' : fur, T)); legs.push(lg);
  }
  b.add(cardPiece(shapeOf([[-.05, .05], [-.052, .07], [-.03, .086], [.01, .088], [.04, .08], [.05, .06], [.04, .04], [-.04, .04]]), fur, T * 1.3));
  const head = new THREE.Group(); head.position.set(.05, .078, 0); b.add(head);
  head.add(cardPiece(shapeOf([[-.012, -.012], [-.012, .012], [.002, .018], [.018, .01], [.03, .0], [.03, -.006], [.012, -.012]]), fur, T * 1.2));
  for (const sg of [1, -1]) { const e = cardPiece(circle(.005, -.006, .016), fur, T); e.position.z = sg * .002; head.add(e); }
  both(head, shapeOf([[.0, .01], [.012, .008], [.03, -.003], [.028, -.007], [.012, -.008], [.004, .002]]), '#e8d6a8', T * .6, .0008);   // les « lunettes » crème
  both(head, circle(.0018, .008, .004), '#0c0a0a', T * .6 + .0008, .0006);
  both(head, circle(.0022, .029, -.004), '#0c0a0a', T * .6 + .0008, .0006);
  both(b, shapeOf([[.03, .05], [.048, .07], [.044, .05]]), '#e8d6a8', T * .65, .0008);
  brads(b, -.03, .045, .008); brads(b, .03, .045, .008);
  uvScale(1); relief({ body: b, legs, head }); legs.forEach(l => bake(l)); bake(head); bake(b, { skip: [...legs, head] });
  return { g, body: b, legs, arms: [], head, kind: 'beast', s: scale };
}
export function vizcacha() {
  uvScale(8);
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b);
  b.add(cardPiece(shapeOf([[-.018, 0], [.012, 0], [.018, .01], [.014, .022], [.002, .026], [-.014, .02], [-.02, .01]]), '#9a9488', .004));
  b.add(cardPiece(shapeOf([[.012, .018], [.026, .02], [.028, .028], [.02, .034], [.01, .03]]), '#a8a296', .005));
  for (const sg of [1, -1]) { const e = cardPiece(shapeOf([[.014, .03], [.018, .03], [.02, .046], [.015, .046]]), '#8a8478', .003); e.position.z = sg * .0026; b.add(e); }
  b.add(cardPiece(shapeOf([[-.018, .006], [-.032, .02], [-.04, .034], [-.036, .038], [-.03, .024], [-.016, .012]]), '#3a3632', .003));   // queue enroulée
  both(b, circle(.0016, .022, .027), '#111', .0025, .0006);
  uvScale(1); bake(b);
  return { g, body: b };
}

// ---------------------------------------------------------------- litière royale et ombrelle de plumes
// plateau de bois sur deux brancards, siège à dossier tendu de tissu rouge, plaques d'or ; l'ombrelle (achihua) de
// plumes rouges, jaunes et vertes est portée au-dessus de l'Inca (Guaman Poma, Nueva corónica, vers 1615).
export function litter() {
  uvScale(5);
  const g = new THREE.Group();
  for (const s of [-1, 1]) rod(g, [-.15, 0, s * .036], [.15, 0, s * .036], .0045, '#7a5232');
  const deck = new THREE.Mesh(new THREE.BoxGeometry(.1, .01, .068), paperMat('#8a5d38')); deck.position.y = .007; g.add(deck);
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(.104, .018, .072), paperMat('#b2392e')); cloth.position.y = -.004; g.add(cloth);
  for (let k = 0; k < 6; k++) { const pl = cardPiece(circle(.0045), '#d9a53a', .0012, GOLD()); pl.position.set(-.042 + k * .017, -.004, .0365); g.add(pl); const pl2 = pl.clone(); pl2.position.z = -.0365; g.add(pl2); }
  const back = new THREE.Mesh(new THREE.BoxGeometry(.01, .05, .06), paperMat('#b2392e')); back.position.set(-.045, .037, 0); g.add(back);
  for (let k = 0; k < 4; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(.011, .008, .062), paperMat(['#e1b33f', '#1d1a1a', '#f1ece0', '#3e6a8c'][k])); st.position.set(-.045, .018 + k * .009, 0); g.add(st); }
  const seat = new THREE.Mesh(new THREE.BoxGeometry(.06, .016, .058), paperMat('#e1b33f')); seat.position.set(-.012, .02, 0); g.add(seat);
  uvScale(1); bake(g);
  return g;
}
export function achihua({ pole = .26, r = .07 } = {}) {
  uvScale(6);
  const g = new THREE.Group();
  rod(g, [0, 0, 0], [0, pole, 0], .0026, '#6b4a30');
  const cols = ['#c42a22', '#e7b43a', '#3d8a54', '#e8742e'];
  for (let ring = 0; ring < 3; ring++) {
    const n = 14 - ring * 3, rr = r * (1 - ring * .28);
    for (let k = 0; k < n; k++) {
      const a = (k + ring * .5) / n * Math.PI * 2;
      const f = flatPiece(shapeOf([[-.007, 0], [.007, 0], [.004, rr * .8], [0, rr], [-.004, rr * .8]]), cols[(k + ring) % cols.length], .0015, null, { cut: false });
      f.rotation.y = a; f.position.y = pole - ring * .006 + .003; f.rotation.x = 0; g.add(f);
      f.rotateX(.18);
    }
  }
  const knob = new THREE.Mesh(new THREE.SphereGeometry(.009, 10, 8), GOLD()); knob.position.y = pole + .01; g.add(knob);
  uvScale(1); bake(g, { metal: false });
  return g;
}
// aríbalo (jarre à chicha) : panse renflée, fond pointu, col évasé, anses, motifs en losange
export function aribalo(s = 1, col = '#a8553a') {
  const pts = [[0, 0], [.012, .006], [.024, .02], [.03, .038], [.026, .056], [.014, .066], [.009, .072], [.01, .084], [.016, .09]].map(([r, y]) => new THREE.Vector2(r * s, y * s));
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 14), paperMat(col, { side: THREE.DoubleSide, flatShading: true })); g.add(m);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(.0302 * s, .0302 * s, .012 * s, 14, 1, true), paperMat('#efe2c4', { side: THREE.DoubleSide })); band.position.y = .038 * s; g.add(band);
  for (const sg of [1, -1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.006 * s, .0018 * s, 5, 10, Math.PI), paperMat(col)); h.position.set(0, .03 * s, sg * .028 * s); h.rotation.set(0, 0, -HALF); g.add(h); }
  bake(g); return g;
}

// ---------------------------------------------------------------- le condor des Andes et le colibri
export function andeanCondor(scale = 2.3) {
  const c = origamiBird('#1d1b1f', scale);
  const wgs = c.g.children.filter(o => o.isGroup);
  wgs.forEach((wg, i) => {
    const s = i ? -1 : 1, geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([.03, -.0015, s * .004, -.008, .0105, s * .07, -.028, -.0015, s * .02], 3)); geo.computeVertexNormals();
    wg.add(new THREE.Mesh(geo, paperMat('#efe9de', { side: THREE.DoubleSide })));                 // grandes plages blanches des ailes
  });
  const ruff = new THREE.Mesh(new THREE.TorusGeometry(.012, .005, 6, 14), paperMat('#f4f0e8')); ruff.position.set(.118, .072, 0); ruff.rotation.y = HALF; c.g.add(ruff);   // collerette blanche
  const head = new THREE.Mesh(new THREE.SphereGeometry(.009, 10, 8), paperMat('#4a3438')); head.position.set(.132, .078, 0); c.g.add(head);
  return c;
}
