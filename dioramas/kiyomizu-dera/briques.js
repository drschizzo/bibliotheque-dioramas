// Briques de « Kiyomizu-dera au printemps » : architecture de temple japonais en patrons de papier (murs à charnières,
// toits en croupe et à pignon qui se replient sur leurs égouts, treillis de piliers et de traverses enfilées),
// pantins en kimono, cerisiers en nuages de papier, pluie de pétales, lanternes de papier et de pierre.
import {
  plante,
  THREE, TL, R, pick, lerp, clamp, prog, life, spring, easeInOut, easeOut, osc, cyc, step12, mod,
  onUpdate, cardPiece, flatPiece, rect, circle, shapeOf, paperMat, shade, jitter, bake, glowMats, uvScale, rod,
  makeHinge, puppet, group, groundAt, foilMat,
} from 'diorama';

const HALF = Math.PI / 2;

// ---------------------------------------------------------------- outils de patron
// carte qui se dresse sur sa charnière (repris de « L'Éclair de 22 h 04 ») : build(c) remplit la carte debout
// (x le long de la charnière, y vers le haut, +z vers l'extérieur) ; couchée vers l'extérieur avant t0.
export function hingeUp(parent, x, y, z, rotY, t0, build, { dur = .75, dir = 1 } = {}) {
  const outer = new THREE.Group(); outer.position.set(x, y, z); outer.rotation.y = rotY; parent.add(outer);
  const holder = new THREE.Group(); outer.add(holder);
  const c = new THREE.Group(); holder.add(c);
  const keep = build(c) || [];
  bake(c, { skip: keep });
  onUpdate(t => { const p = life(t, t0, t0 + dur); holder.visible = p > 0; holder.rotation.x = dir * HALF * (1 - spring(p, 4.5, 10)); });
  return { outer, holder, c };
}
// couches de décor sur une face : chaque pièce a sa propre hauteur au-dessus de la carte (jamais deux dans le même plan)
export const layer = th => k => th / 2 + .0006 + k * .0013;

// bloc de carton aligné sur les axes (poutre, pilier, marche) : boîte découpée nette, tranche plus claire
export function block(parent, x0, y0, z0, x1, y1, z1, col) {
  const m = cardPiece(rect(Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)), col, Math.abs(z1 - z0), null, { cut: false });
  m.position.z = (z0 + z1) / 2; parent.add(m); return m;
}

// ---------------------------------------------------------------- toits pliés
// Chaque pan de toit est une pièce à plat accrochée à l'égout par une charnière : couchée vers l'extérieur, elle se
// relève, passe la verticale et se rabat sur le bâtiment jusqu'à sa pente (rotation π − θ). Les pans se rejoignent
// exactement sur les arêtes (pentes égales). Écorce de cyprès (hiwada) : bande d'égout épaisse en dessous, lés
// d'écorce collés sur le dessus ; ou tuiles (rangs de couvre-joints).
function roofPlane(fold, pts, col, { th = .016, band = .05, bandTh = .022, bandCol, strips = 6, stripCol, tiles = false, inset }) {
  fold.add(flatPiece(shapeOf(pts), col, th, null, { cut: false }));
  const ymax = Math.max(...pts.map(p => p[1])), half = y => inset(y);           // demi-largeur du pan à la hauteur y
  // bande d'égout : plusieurs épaisseurs d'écorce sous le bord (lue de face comme un égout très épais)
  const b = [[-half(0), 0], [half(0), 0], [half(band), band], [-half(band), band]];
  const bm = flatPiece(shapeOf(b), bandCol || shade(col, 1.18), bandTh, null, { cut: false }); bm.position.y = th; fold.add(bm);
  // dessus : lés d'écorce (ou rangs de tuiles) parallèles à l'égout, chacun sur la même couche (ils ne se touchent pas)
  for (let k = 0; k < strips; k++) {
    const y0 = band * .6 + (k + .15) * (ymax - band * .6) / strips, y1 = y0 + (tiles ? .012 : .006);
    if (half(y1) < .01) break;
    const s = flatPiece(shapeOf([[-half(y0) + .004, y0], [half(y0) - .004, y0], [half(y1) - .004, y1], [-half(y1) + .004, y1]]), stripCol || shade(col, .82), .0016, null, { cut: false });
    s.position.y = -.002; fold.add(s);
  }
  if (tiles) {                                                                   // couvre-joints des tuiles rondes, de l'égout au faîtage
    for (let x = -half(0) + .03; x < half(0) - .02; x += .045) {
      const yTop = Math.min(ymax, x < 0 ? inv(half, -x, ymax) : inv(half, x, ymax));
      if (yTop < .03) continue;
      const s = flatPiece(rect(x - .005, .004, x + .005, yTop - .004), shade(col, 1.12), .0016, null, { cut: false }); s.position.y = -.0042; fold.add(s);
    }
  }
}
// y où la demi-largeur vaut v (pans qui rétrécissent vers le faîtage)
function inv(half, v, ymax) { let a = 0, b = ymax; for (let i = 0; i < 20; i++) { const m = (a + b) / 2; if (half(m) > v) a = m; else b = m; } return a; }

// toit en croupe (yosemune) : rectangle d'égout W × D (W ≥ D, faîtage selon x), pente θ ; pyramide si W = D.
// parent : repère du bâtiment ; y = hauteur de l'égout. Renvoie { g, ridgeY, ridgeL, apex() }.
export function hipRoof(parent, { y, W, D, theta, col, t0, dur = .7, band = .05, bandTh = .022, strips = 6, stripCol, bandCol, tiles = false, ridgeCol = '#3d3833', finial = null }) {
  const g = new THREE.Group(); g.position.y = y; parent.add(g);
  const Ls = (D / 2) / Math.cos(theta), rise = (D / 2) * Math.tan(theta), ridgeL = W - D;
  const planes = [];
  const mk = (x, z, ox, oz, base, top, k) => {
    const f = makeHinge(g, x, 0, z, ox, oz);
    const half = yy => lerp(base / 2, top / 2, yy / Ls);
    const pts = top > .001 ? [[-base / 2, 0], [base / 2, 0], [top / 2, Ls], [-top / 2, Ls]] : [[-base / 2, 0], [base / 2, 0], [0, Ls]];
    roofPlane(f, pts, col, { band, bandTh, strips, stripCol, bandCol, tiles, inset: half });
    bake(f);
    planes.push({ f, k });
  };
  mk(W / 2, 0, 1, 0, D, 0, 0); mk(-W / 2, 0, -1, 0, D, 0, 1);                   // croupes (triangles) d'abord
  mk(0, -D / 2, 0, -1, W, ridgeL, 2); mk(0, D / 2, 0, 1, W, ridgeL, 3);          // puis les longs pans
  // faîtage, arêtiers et épis : posés quand le toit est refermé
  const top = new THREE.Group(); g.add(top);
  if (ridgeL > .01) {
    const rk = Math.min(1, D / 1.1);
    block(top, -ridgeL / 2 - .02 * rk, rise - .006, -.022 * rk, ridgeL / 2 + .02 * rk, rise + .03 * rk, .022 * rk, ridgeCol);
    block(top, -ridgeL / 2 - .015 * rk, rise + .03 * rk, -.014 * rk, ridgeL / 2 + .015 * rk, rise + .042 * rk, .014 * rk, shade(ridgeCol, 1.25));
    const oc = Math.min(.028, D * .045);
    for (const s of [-1, 1]) block(top, s * ridgeL / 2 - oc, rise - .004, -oc * 1.1, s * ridgeL / 2 + oc, rise + oc * 2.3, oc * 1.1, shade(ridgeCol, .85));   // onigawara
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1])                           // arêtiers (sumimune)
    rod(top, [sx * W / 2, .012, sz * D / 2], [sx * ridgeL / 2, rise + .004, 0], .008, ridgeCol);
  bake(top);
  let fin = null;
  if (finial) { fin = finial(rise); fin.position.y = rise; g.add(fin); }
  const tEnd = t0 + 3 * .18 + dur;
  onUpdate(t => {
    for (const { f, k } of planes) { const p = life(t, t0 + k * .18, t0 + k * .18 + dur); f.parent.visible = p > 0; f.rotation.x = (Math.PI - theta) * easeInOut(p); }
    const q = life(t, tEnd, tEnd + .35); top.visible = q > 0; top.position.y = .12 * (1 - easeOut(q));
    if (fin) { const r = life(t, tEnd + .2, tEnd + .7); fin.visible = r > 0; fin.scale.y = Math.max(.01, spring(r)); }
  });
  return { g, rise, ridgeL, tEnd };
}

// toit à pignon (kirizuma) : faîtage selon z (le pignon regarde +z). Égouts en x = ±W/2, longueur L en z.
export function gableRoof(parent, { y, W, L, theta, col, t0, dur = .65, gableCol = '#ece3cf', frame = '#6b4a33', band = .035, bandTh = .018, strips = 4, stripCol, bandCol, ridgeCol = '#3d3833' }) {
  const g = new THREE.Group(); g.position.y = y; parent.add(g);
  const Ls = (W / 2) / Math.cos(theta), rise = (W / 2) * Math.tan(theta), planes = [];
  for (const [s, k] of [[1, 0], [-1, 1]]) {
    const f = makeHinge(g, s * W / 2, 0, 0, s, 0);
    roofPlane(f, [[-L / 2, 0], [L / 2, 0], [L / 2, Ls], [-L / 2, Ls]], col, { band, bandTh, strips, stripCol, bandCol, inset: () => L / 2 });
    bake(f); planes.push({ f, k });
  }
  // pignons : triangle d'enduit blanc encadré de bois (gegyo), qui se dresse quand le toit se ferme
  const gables = new THREE.Group(); g.add(gables);
  for (const sz of [1, -1]) {
    const gz = sz * (L / 2 - .045);
    const tri = cardPiece(shapeOf([[-W / 2 + .05, .004], [W / 2 - .05, .004], [0, rise - .02]]), gableCol, .006, null, { cut: false }); tri.position.z = gz; gables.add(tri);
    const fr = cardPiece(shapeOf([[-W / 2 + .03, 0], [-W / 2 + .05, 0], [0, rise - .002], [W / 2 - .05, 0], [W / 2 - .03, 0], [0, rise + .018]]), frame, .009, null, { cut: false }); fr.position.z = gz + sz * .006; gables.add(fr);
    const fish = cardPiece(shapeOf([[-.014, rise - .05], [.014, rise - .05], [.02, rise - .03], [0, rise - .01], [-.02, rise - .03]]), shade(frame, .8), .004, null, { cut: false }); fish.position.z = gz + sz * .012; gables.add(fish);
  }
  block(gables, -.018, rise - .004, -L / 2 - .01, .018, rise + .03, L / 2 + .01, ridgeCol);
  bake(gables);
  const tEnd = t0 + .2 + dur;
  onUpdate(t => {
    for (const { f, k } of planes) { const p = life(t, t0 + k * .2, t0 + k * .2 + dur); f.parent.visible = p > 0; f.rotation.x = (Math.PI - theta) * easeInOut(p); }
    const q = life(t, tEnd, tEnd + .4); gables.visible = q > 0; gables.scale.y = Math.max(.01, spring(q));
  });
  return { g, rise, tEnd };
}

// quatre murs à charnières d'un pavillon (repère local : sol en y = 0, avant +z). deco(side, c, L, w, h) décore chaque mur :
// side ∈ 'front' | 'back' | 'left' | 'right'. Renvoie la liste des murs.
export function walls(parent, { w, d, h, t0, col, deco, th = .01, step = .1, skip = [] }) {
  const L = layer(th), out = [];
  const specs = [['back', 0, -d / 2 + th / 2, Math.PI, w], ['left', -w / 2 + th / 2, 0, -HALF, d - 2 * th], ['right', w / 2 - th / 2, 0, HALF, d - 2 * th], ['front', 0, d / 2 - th / 2, 0, w]];
  specs.forEach(([side, x, z, ry, ww], i) => {
    if (skip.includes(side)) return;
    out.push(hingeUp(parent, x, 0, z, ry, t0 + i * step, c => {
      c.add(cardPiece(rect(-ww / 2, 0, ww / 2, h), col, th, null, { cut: false }));
      return deco ? deco(side, c, L, ww, h) : [];
    }));
  });
  return out;
}

// ---------------------------------------------------------------- lanternes
// matériau de papier huilé qui s'allume avec LOOK.glow (lanterne rouge le jour, braise orangée la nuit)
export function lampMat(col, glow = '#ffb060') {
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(col), emissive: new THREE.Color(glow), emissiveIntensity: 0, roughness: .85 });
  glowMats.push(m); return m;
}
// chōchin : lanterne de papier rouge sur armature de bambou, pendue à un cordon
export function chochin(parent, x, y, z, { col = '#c8382b', r = .022, h = .05, glow = '#ff9a50', corde = .02 } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const prof = []; for (let k = 0; k <= 8; k++) { const u = k / 8; prof.push(new THREE.Vector2(r * (.55 + .45 * Math.sin(Math.PI * u)), -h + u * h)); }
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 14), lampMat(col, glow)); g.add(body);
  const capM = paperMat('#1e1a18');
  for (const yy of [-h, 0]) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * .58, r * .58, .006, 14), capM); cap.position.y = yy + (yy ? -.002 : .002); g.add(cap); }
  for (let k = 1; k < 5; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r * (.55 + .45 * Math.sin(Math.PI * k / 5)) + .0006, .0006, 4, 18), capM); ring.rotation.x = HALF; ring.position.y = -h + k * h / 5; g.add(ring); }
  rod(g, [0, 0, 0], [0, corde, 0], corde > .05 ? .0016 : .0008, '#2a2420');
  return g;
}
// ishidōrō : lanterne de pierre (socle, fût, foyer ajouré, toit, bouton)
export function stoneLantern(parent, x, z, t0, { y = null, s = 1, stone = '#a19d94' } = {}) {
  const g = new THREE.Group(); g.position.set(x, y ?? groundAt(x, z), z); g.scale.setScalar(s); parent.add(g);
  const st = new THREE.Group(); g.add(st);
  const mat = paperMat(stone, { flatShading: false });
  const add = (geo, yy, col = stone) => { const m = new THREE.Mesh(geo, col === stone ? mat : paperMat(col)); m.position.y = yy; st.add(m); return m; };
  add(new THREE.CylinderGeometry(.03, .034, .016, 6), .008);
  add(new THREE.CylinderGeometry(.011, .013, .06, 8), .046);
  add(new THREE.CylinderGeometry(.026, .02, .012, 6), .082);
  add(new THREE.CylinderGeometry(.036, .04, .012, 6), .121);
  add(new THREE.ConeGeometry(.044, .03, 6), .142);
  add(new THREE.SphereGeometry(.008, 8, 6), .162);
  bake(st);
  const fire = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .03, 6), lampMat('#d9cfb8', '#ffb35a')); fire.position.y = .103; g.add(fire);
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const p = new THREE.Mesh(new THREE.BoxGeometry(.005, .03, .005), mat); p.position.set(Math.cos(a) * .019, .103, Math.sin(a) * .019); g.add(p); }
  onUpdate(t => { const p = life(t, t0, t0 + .5); g.visible = p > 0; g.scale.y = s * Math.max(.01, spring(p)); });
  return g;
}

// ---------------------------------------------------------------- pantins en kimono
// o : { kind: 'f' | 'm' | 'monk' | 'child' | 'samurai', kimono, kimono2 (manches), obi, collar, hair, skin, hat: 'kasa',
//       hatColor, pattern (couleur des motifs collés sur le kimono), scale, haori }
export function kimonoPerson(o = {}) {
  const kind = o.kind || 'f', K = o.kimono || '#3f5f8a', skin = o.skin || '#efd3b6', hair = o.hair || '#1a1512';
  const p = puppet({
    body: o.haori || K, body2: o.haori || o.kimono2 || K, legs: kind === 'samurai' ? (o.hakama || '#4a4a56') : K, skin, hair: kind === 'monk' ? shade(skin, .86) : hair,
    shirt: o.collar || '#f3efe6', shoes: o.geta || '#5a3e2c', dress: kind !== 'samurai', belt: kind === 'monk' ? null : (o.obi || '#c9a24a'),
    sash: kind === 'monk' ? (o.kesa || '#b8862e') : null, scale: o.scale || (kind === 'child' ? .72 : 1), age: kind === 'child' ? 'enfant' : undefined,
  });
  uvScale(6);
  const T = .0045, both = (parent, shp, col, z0, th = .0012) => { for (const sg of [1, -1]) { const m = cardPiece(shp, col, th, null, { cut: false }); m.position.z = sg * (z0 + th / 2); parent.add(m); } };
  // jupe du kimono (ou hakama plissé) : tombe jusqu'aux chevilles, couvre les deux jambes
  const skirtC = kind === 'samurai' ? (o.hakama || '#4a4a56') : K;
  const sk = cardPiece(shapeOf([[-.017, .054], [.016, .054], [.019, .01], [.011, .006], [-.016, .006], [-.02, .01]]), skirtC, .013); p.body.add(sk);
  both(p.body, shapeOf([[-.0198, .0105], [.0188, .0105], [.0184, .015], [-.0194, .015]]), shade(skirtC, .72), .0065, .0008);   // ourlet
  if (kind === 'samurai') for (let k = 0; k < 3; k++) both(p.body, rect(-.012 + k * .011, .016, -.0112 + k * .011, .05), shade(skirtC, .78), .0075, .0007);   // plis du hakama
  else both(p.body, shapeOf([[.003, .054], [.007, .054], [.013, .008], [.009, .008]]), shade(K, .82), .0075, .0007);   // pan croisé
  if (o.pattern) for (let k = 0; k < 5; k++) both(p.body, circle(.0026, R(-.013, .012), R(.017, .046)), o.pattern, .0085 + k * .0009, .0006);   // motifs de fleurs
  // manches : grandes poches carrées (sode) qui pendent sous le bras
  p.arms.forEach((am, i) => {
    const sc = i === 0 ? shade(o.haori || o.kimono2 || K, .82) : (o.haori || o.kimono2 || K), long = kind === 'f' ? .036 : .026;
    const sl = cardPiece(shapeOf([[-.006, .001], [.0055, .001], [.006, -.028], [.002, -.028 - long * .1], [-.013, -long], [-.015, -.012]]), sc, T); sl.position.z = i === 0 ? -.0005 : .0005; am.add(sl);
    bake(am);
  });
  const head = p.g.userData.head;
  if (kind === 'f' || (kind === 'child' && o.girl)) {                         // chignon shimada, peigne et épingle
    const bun = cardPiece(shapeOf([[-.02, .006], [-.024, .018], [-.016, .03], [-.004, .034], [.006, .031], [.01, .024], [.002, .02], [-.006, .016], [-.012, .008]]), hair, T); bun.position.z = .0003; head.add(bun);
    both(head, shapeOf([[-.012, .026], [-.003, .029], [-.004, .024], [-.012, .022]]), shade(hair, 1.6), T / 2, .0009);
    both(head, rect(-.018, .0195, .004, .0225), o.comb || '#c99a3e', T / 2 + .0009, .0008);
    both(head, shapeOf([[-.024, .034], [-.021, .036], [-.006, .02], [-.008, .018]]), o.pin || '#d24a3a', T / 2 + .0017, .0006);
  } else if (kind === 'm' || kind === 'samurai' || kind === 'child') {     // chonmage : crâne rasé devant, toupet replié dessus
    both(head, shapeOf([[-.004, .018], [.01, .0185], [.016, .0115], [.012, .0102], [.002, .0125]]), shade(skin, .94), T / 2 + .0016, .0007);
    if (kind !== 'child') both(head, shapeOf([[-.008, .019], [.01, .0215], [.012, .024], [-.006, .0235]]), hair, T / 2 + .0026, .0008);
  }
  if (o.hat === 'kasa') {                                                    // chapeau de paille conique (sugegasa)
    const hc = o.hatColor || '#c9a965', kasa = cardPiece(shapeOf([[-.042, .008], [.042, .008], [.012, .03], [-.012, .03]]), hc, T); kasa.position.z = .0012; head.add(kasa);
    for (let k = 0; k < 3; k++) both(head, shapeOf([[-.036 + k * .012, .0095], [-.03 + k * .012, .0095], [-.008 + k * .005, .027], [-.011 + k * .005, .027]]), shade(hc, .8), T / 2 + .0012, .0005);
    both(head, shapeOf([[-.002, .008], [0, .008], [.003, -.016], [.001, -.016]]), '#6b4a2e', T / 2 + .0024, .0005);   // cordon
  }
  if (kind === 'monk') { both(p.body, shapeOf([[-.016, .1], [-.009, .106], [.016, .06], [.012, .052]]), shade(o.kesa || '#b8862e', .8), T / 2 + .0024, .0006); }
  if (kind === 'samurai') {                                                  // daishō : deux sabres glissés dans la ceinture
    for (const [L, a, z] of [[.085, .35, .0075], [.055, .3, .0095]]) { const sw = cardPiece(shapeOf([[-L * .35, -.002], [L * .65, -.002], [L * .66, .0015], [-L * .35, .0015]]), '#1d1a1c', .003); sw.position.set(-.002, .062, z); sw.rotation.z = a; p.body.add(sw);
      const tsuba = cardPiece(circle(.004, 0, 0), '#b08d3a', .004); tsuba.position.set(.01, .066, z); p.body.add(tsuba); }
  }
  uvScale(1);
  bake(head);
  bake(p.body, { skip: [...p.legs, ...p.arms, head] });
  p.g.traverse(o => { o.userData.noZCheck = true; });      // le col du pantin du moteur (plastron et revers) affleure au même niveau sur 0,8 mm
  return p;
}
// wagasa : ombrelle de papier huilé (cône à 24 baleines, poignée de bambou). Axe = +y, ouverte.
export function wagasa(col = '#c4372d', r = .06, { inner = '#efe2c4', pole = .1 } = {}) {
  const g = new THREE.Group(), can = new THREE.Group(); g.add(can);
  const h = r * .42;
  const outer = new THREE.Mesh(new THREE.ConeGeometry(r, h, 24, 1, true), paperMat(col)); outer.position.y = pole; can.add(outer);
  const inn = new THREE.Mesh(new THREE.ConeGeometry(r * .97, h * .97, 24, 1, true), paperMat(inner)); inn.position.y = pole - .002; can.add(inn);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r * .32, .0012, 4, 24), paperMat('#f3ead6')); ring.rotation.x = HALF; ring.position.y = pole + h * .18; can.add(ring);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.005, .007, .008, 8), paperMat('#2a2220')); top.position.y = pole + h / 2 + .002; can.add(top);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; rod(can, [0, pole + h * .1, 0], [Math.cos(a) * r * .6, pole - h * .06, Math.sin(a) * r * .6], .0008, '#8a6a42'); }
  rod(g, [0, 0, 0], [0, pole + h / 2, 0], .0016, '#a98454');
  bake(can); return g;
}

// ---------------------------------------------------------------- cerisiers
// cerisier pop-up : un tronc tortueux en deux cartes croisées, et une couronne en « nid d'abeille » : trois cartes de
// nuage fendues et encastrées qui s'ouvrent en étoile (0°, 60°, 120°), plus deux petites grappes latérales.
// Chaque face est constellée de corolles plus foncées et de boutons blancs collés.
export function sakura(world, x, z, t0, { h = R(.3, .5), cols = null, dark = null, trunk = '#4a3730', y = null } = {}) {
  const g = new THREE.Group(); g.position.set(x, y ?? groundAt(x, z), z); g.rotation.y = R(0, Math.PI); world.add(g); plante(g);
  const stand = new THREE.Group(); g.add(stand);
  const pal = cols || pick([['#f7b9cc', '#fbd3df', '#f3a3bb'], ['#f9cad7', '#fde2ea', '#f5b4c7'], ['#fbeef0', '#fff7f8', '#f6d9df'], ['#f39ab5', '#f8bccd', '#ee86a6']]);
  const dk = dark || shade(pal[2], .86);
  uvScale(4);
  const w = h * R(.9, 1.15), cy = h * .68, lean = R(-.08, .08) * h;
  const tr = [[-.016, 0], [.016, 0], [.012, h * .3], [w * .2 + lean, h * .55], [w * .22 + lean, h * .6], [.012 + lean, h * .42], [.008 + lean, h * .64], [-.002 + lean, h * .64], [-.004, h * .42], [-w * .24, h * .54], [-w * .26, h * .5], [-.012, h * .28]];
  stand.add(cardPiece(shapeOf(tr), trunk, .005));
  const tr2 = cardPiece(shapeOf([[-.012, 0], [.012, 0], [.009, h * .36], [w * .16, h * .58], [w * .17, h * .62], [-.004, h * .45], [-w * .12, h * .6], [-w * .13, h * .56], [-.01, h * .3]]), shade(trunk, .85), .005);
  tr2.rotation.y = HALF; stand.add(tr2);
  const cloud = (ww, hh, n, ph, yc = cy, xc = 0) => { const pts = []; for (let k = 0; k <= 40; k++) { const a = k / 40 * Math.PI * 2, rr = 1 + .06 * Math.abs(Math.sin(a * n * 1.5 + ph)) + .04 * Math.sin(a * 2 + 2 * ph); pts.push([xc + Math.cos(a) * ww / 2 * rr, yc + Math.sin(a) * hh / 2 * rr]); } return pts; };
  const dots = (card, ww, hh, yc = cy, xc = 0, n = 8) => {
    for (let k = 0; k < n; k++) {
      const a = R(0, Math.PI * 2), rr = Math.sqrt(R(0, 1)) * .8, dx = xc + Math.cos(a) * ww / 2 * rr, dy = yc + Math.sin(a) * hh / 2 * rr;
      for (const s of [1, -1]) { const m = cardPiece(circle(R(.007, .012), dx, dy), k % 3 ? dk : '#fdf6f6', .0012, null, { cut: false }); m.position.z = s * (.0039 + k * .0006); card.add(m); }
    }
  };
  const fans = [];
  [0, 1, 2].forEach(k => {
    const fg = new THREE.Group(); stand.add(fg);
    const ww = w * (k ? R(.82, .95) : 1), hh = h * (k ? .5 : .56);
    const c = new THREE.Group(); fg.add(c);
    c.add(cardPiece(shapeOf(cloud(ww, hh, 6 + k, R(0, 6))), pal[k], .0065));
    dots(c, ww, hh);
    bake(c);
    fans.push({ fg, a: k * Math.PI / 3 });
  });
  // deux petites grappes sur les branches basses
  for (const s of [-1, 1]) {
    const c = new THREE.Group(); stand.add(c);
    const xc = s * w * .3, yc = h * .52, ww = w * .32, hh = h * .22;
    c.add(cardPiece(shapeOf(cloud(ww, hh, 5, R(0, 6), yc, xc)), pal[(s + 3) % 3], .006)); dots(c, ww, hh, yc, xc, 3);
    c.rotation.y = s * .5; c.position.z = s * .01; bake(c);
    rod(stand, [0, h * .33, 0], [xc * Math.cos(.5), yc, -s * xc * Math.sin(.5) + s * .01], .0045, trunk, { segs: 6 });   // le rameau qui porte la grappe
  }
  uvScale(1);
  bake(stand, { skip: fans.slice(1).map(f => f.fg) });   // la première carte ne tourne pas : cuite avec le tronc
  const ph = R(0, 6);
  onUpdate(t => {
    const p = life(t, t0, t0 + .75), p2 = life(t, t0 + .3, t0 + 1.0);
    g.visible = p > 0;
    stand.rotation.x = -HALF * (1 - spring(p, 4.5, 11));
    fans.forEach(f => f.fg.rotation.y = f.a * spring(p2, 5, 10));
    stand.rotation.z = (.025 + .06 * GUST(t)) * osc(step12(t), 1.4, ph) * p;
  });
  return g;
}
// coup de vent (0..1) partagé par les arbres, les pétales et l'ombrelle : réglé par la scène
export let GUST = () => 0;
export const setGust = f => { GUST = f; };

// pluie de pétales : un seul objet de papier (n petites corolles découpées) dont on recalcule les sommets à chaque image.
// Chaque pétale tombe en tournoyant sur un nombre entier de cycles par boucle ; le vent les pousse et les soulève.
export function petalSnow(world, { n = 110, area = [-3.6, 3.6, -2.2, 2.6], top = 2.0, t0, t1, cycles = 9, colors = ['#f6d5dc', '#fbe9ec', '#eeb8c6'], ground = groundAt }) {
  const shape = []; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; shape.push([Math.cos(a) * .009 * (k === 2 ? .5 : 1), Math.sin(a) * .006]); }
  const tris = [[0, 0], ...shape]; const per = shape.length * 3;
  const pos = new Float32Array(n * per * 3), col = new Float32Array(n * per * 3), nor = new Float32Array(n * per * 3), uv = new Float32Array(n * per * 2);
  const P = [];
  for (let i = 0; i < n; i++) {
    const c = new THREE.Color(pick(colors));
    P.push({ x: R(area[0], area[1]), z: R(area[2], area[3]), ph: R(0, 1), sp: R(.7, 1.3), rx: R(0, 6), ry: R(0, 6), k: R(.8, 1.2), cyc: cycles + (i % 3) });
    for (let v = 0; v < per; v++) { col.set([c.r, c.g, c.b], (i * per + v) * 3); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const mat = paperMat('#ffffff', { vertexColors: true, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.userData.noFold = true; mesh.userData.noAudit = true; mesh.userData.noZCheck = true; mesh.castShadow = true; world.add(mesh);
  const e = new THREE.Euler(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), nn = new THREE.Vector3();
  onUpdate(t => {
    const on = life(t, t0, t0 + 1.5);
    mesh.visible = on > 0 && t < t1 + 1.2;
    if (!mesh.visible) return;
    const ts = step12(t), gust = GUST(t);
    let o = 0;
    for (let i = 0; i < n; i++) {
      const p = P[i], u = mod(cyc(ts, p.cyc) * p.sp + p.ph, 1);
      // un pétale qui recommencerait sa chute après la fin de la journée reste au sol (la page va se relever)
      const cycleStart = t - u * TL.D / p.cyc / p.sp;
      const alive = i / n < on && cycleStart < t1;
      const wind = .35 + 1.6 * gust;
      let x = p.x + wind * u * p.k - .2 + .05 * Math.sin(u * 9 + p.rx), z = p.z + .12 * Math.sin(u * 6 + p.ry) + .3 * gust * u;
      let y = top * (1 - u) + .25 * gust * Math.sin(u * Math.PI) * p.k;
      const gy = ground(x, z) + .002;
      if (y < gy) y = gy;
      if (!alive) y = -10;
      e.set(p.rx + u * 14 * p.k, p.ry + u * 9, u * 11); q.setFromEuler(e); nn.set(0, 1, 0).applyQuaternion(q);
      for (let k = 0; k < shape.length; k++) {
        const a = tris[0], b = tris[1 + k], c = tris[1 + (k + 1) % shape.length];
        for (const pt of [a, b, c]) {
          v3.set(pt[0], 0, pt[1]).applyQuaternion(q);
          pos[o * 3] = x + v3.x; pos[o * 3 + 1] = y + v3.y; pos[o * 3 + 2] = z + v3.z;
          nor[o * 3] = nn.x; nor[o * 3 + 1] = nn.y; nor[o * 3 + 2] = nn.z; o++;
        }
      }
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.normal.needsUpdate = true;
  });
  return mesh;
}
