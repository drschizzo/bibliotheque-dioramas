// Briques de l'Égypte de l'Ancien Empire : pagne de lin, traîneau de halage, barque à mât bipode, maison de brique crue,
// jarre et moule à pain. Construites comme le moteur : cartes de papier, tourillons, assemblages cuits (bake).
import { THREE, R, shade, jitter, paperMat, cardPiece, flatPiece, shapeOf, rect, circle, uvScale, rod, curvedCard, bake, makeHinge,
  group, onUpdate, life, spring, easeInOut, dropIn, groundUnder, blockers } from 'diorama';

// détail collé sur les deux faces d'un pantin (il est vu des deux côtés)
function both(parent, shp, col, z0, th = .0012) {
  for (const sg of [1, -1]) { const m = cardPiece(shp, col, th, null, { cut: false }); m.position.z = sg * (z0 + th / 2); parent.add(m); }
}

// pagne de lin (shendyt) à rabat plissé, ceinture, et au besoin large collier (ousekh) et pagne long de dignitaire.
// Le torse du pantin est de la couleur de la peau : buste nu, comme sur les reliefs des mastabas de Gizeh.
export function dressEgyptian(p, { kilt = '#f1ebdc', belt = null, collar = null, long = false } = {}) {
  uvScale(6);
  const g = new THREE.Group(); p.body.add(g);
  const y1 = long ? .012 : .029;
  both(g, shapeOf([[-.0175, .067], [.0165, .067], [.0215, y1 + .002], [.006, y1], [-.0195, y1 + .001]]), kilt, .0066);
  both(g, shapeOf([[.0035, .064], [.016, .064], [.0225, y1 + .003], [.009, y1 + .001]]), shade(kilt, .9), .0080, .0008);   // rabat
  for (let k = 0; k < 4; k++) both(g, shapeOf([[.006 + k * .003, .062], [.007 + k * .003, .062], [.0115 + k * .0028, y1 + .004], [.0105 + k * .0028, y1 + .004]]), shade(kilt, .82), .0089, .0005);   // plis
  both(g, rect(-.0178, .062, .0168, .068), belt || shade(kilt, .78), .0089, .0009);
  if (collar) {
    both(g, shapeOf([[-.0115, .109], [.0125, .109], [.0115, .1015], [.004, .097], [-.007, .0985]]), collar, .0042, .0009);
    both(g, shapeOf([[-.009, .1035], [.0105, .1035], [.0095, .1012], [.004, .0992], [-.006, .1002]]), '#2f6f7a', .0051, .0005);   // rang de faïence bleue
  }
  bake(g);
  uvScale(1);
  return g;
}

// jarre de terre cuite (tour à galbe) : corps facetté, col, lèvre
export function jar(color = '#a45a35', s = 1) {
  const prof = [[.0001, 0], [.012, .002], [.018, .012], [.019, .024], [.015, .036], [.008, .042], [.0075, .048], [.0095, .05]].map(([r, y]) => new THREE.Vector2(r * s, y * s));
  const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 12), paperMat(color, { flatShading: true }));
  m.castShadow = m.receiveShadow = true; return m;
}

// moule à pain en cloche (bedja), tel qu'on en a trouvé par milliers dans les boulangeries des bâtisseurs
export function breadMould(color = '#9b4f2f', s = 1) {
  const prof = [[.0001, .0], [.008, .0], [.011, .004], [.0085, .028], [.0001, .03]].map(([r, y]) => new THREE.Vector2(r * s, y * s));
  const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 10), paperMat(color, { flatShading: true }));
  m.castShadow = m.receiveShadow = true; return m;
}

// traîneau de halage (avant = +x) : deux patins relevés, traverses, plate-forme, cordes d'arrimage et coussinets de lin
// aux arêtes du bloc. Renvoie { g, block, front } ; front = point d'attache des cordes de halage (repère local).
export function sledge({ block = '#efe8d6', bw = .1, bh = .074, bd = .07 } = {}) {
  uvScale(5);
  const g = new THREE.Group(), WOOD = '#8a6440', DARK = '#6a4b30', ROPE = '#c9ad78';
  const L = bw + .07, H0 = .016;
  for (const z of [-bd * .42, bd * .42]) {                                    // patins : bois cintré, nez relevé
    const pts = [[-L / 2, 0], [L / 2 - .02, 0], [L / 2 - .006, .006], [L / 2 + .004, .02], [L / 2 - .002, .024], [L / 2 - .016, .009], [-L / 2, .009]];
    const r = cardPiece(shapeOf(pts), WOOD, .009); r.position.z = z; g.add(r);
    for (let k = 0; k < 4; k++) { const l = cardPiece(rect(-L / 2 + .01 + k * .04, .003, -L / 2 + .03 + k * .04, .0042), DARK, .0095, null, { cut: false }); l.position.z = z; g.add(l); }   // veinage
  }
  for (let k = 0; k < 5; k++) {                                                // traverses
    const x = -L / 2 + .02 + k * (L - .05) / 4, tr = new THREE.Mesh(new THREE.BoxGeometry(.012, .007, bd * 1.08), paperMat(k % 2 ? WOOD : shade(WOOD, .9)));
    tr.position.set(x, .0125, 0); g.add(tr);
  }
  const deck = flatPiece(rect(-bw / 2 - .004, -bd / 2, bw / 2 + .004, bd / 2), shade(WOOD, 1.1), .003); deck.position.y = H0 - .003; g.add(deck);
  // le bloc de calcaire : boîte à arêtes adoucies, faces légèrement teintées
  const blk = new THREE.Group(); blk.position.y = H0; g.add(blk);
  const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd, 2, 2, 2), paperMat(block)); b.position.y = bh / 2; blk.add(b);
  for (const s of [-1, 1]) { const f = cardPiece(rect(-bw / 2 + .006, .006, bw / 2 - .006, bh - .006), jitter(block, .1), .0012, null, { cut: true }); f.position.z = s * (bd / 2 + .0006); blk.add(f); }   // face dressée
  // cordes d'arrimage : deux boucles autour du bloc, et coussinets de lin aux arêtes
  for (const x of [-bw * .26, bw * .26]) {
    for (const s of [-1, 1]) rod(blk, [x, -.002, s * (bd / 2 + .0022)], [x, bh + .0022, s * (bd / 2 + .0022)], .0018, ROPE);
    rod(blk, [x, bh + .0022, -bd / 2 - .0022], [x, bh + .0022, bd / 2 + .0022], .0018, ROPE);
    for (const s of [-1, 1]) { const pad = new THREE.Mesh(new THREE.BoxGeometry(.014, .012, .012), paperMat('#ece4d0')); pad.position.set(x, bh, s * bd / 2); pad.rotation.x = Math.PI / 4; blk.add(pad); }
  }
  // brides de halage : deux cordes qui partent des nez des patins
  for (const z of [-bd * .42, bd * .42]) rod(g, [L / 2 - .004, .018, z], [L / 2 + .03, .03, z * 1.4], .0016, ROPE);
  g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  bake(blk); bake(g, { skip: [blk] });
  uvScale(1);
  return { g, block: blk, front: [L / 2 + .03, .03], H0, bh };
}

// barque de transport de l'Ancien Empire (avant = +x) : coque longue aux extrémités relevées, bordages, cabine de nattes,
// mât bipode (deux perches réunies en tête, comme sur les reliefs des mastabas), voile haute et étroite entre vergue et bôme,
// deux rames-gouvernails à la poupe. Renvoie { g, sail, yard, oars, cargo }.
export function oldBoat({ len = .9, hull = '#8c5a33', sailCol = '#efe6cf', s = 1 } = {}) {
  uvScale(4);
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); g.scale.setScalar(s);
  const W = .13, DECK = .045;
  // coque : deux flancs découpés (profil en croissant) + fond cintré + pont
  const prof = [];
  for (let k = 0; k <= 24; k++) { const u = k / 24, x = (u - .5) * len, y = DECK + .07 * Math.pow(Math.abs(2 * u - 1), 3.2) + (u > .5 ? .01 : 0); prof.push([x, y]); }
  for (let k = 24; k >= 0; k--) { const u = k / 24, x = (u - .5) * len * .93, y = .004 + .05 * Math.pow(Math.abs(2 * u - 1), 2.4); prof.push([x, y]); }
  for (const z of [-W / 2, W / 2]) {
    const f = cardPiece(shapeOf(prof), hull, .006); f.position.z = z; body.add(f);
    for (let k = 0; k < 4; k++) {                                             // bordages
      const y = .012 + k * .009, pts = [[-len * .42, y + .012 * k / 3], [len * .42, y + .012 * k / 3], [len * .42, y + .0025 + .012 * k / 3], [-len * .42, y + .0025 + .012 * k / 3]];
      const pl = cardPiece(shapeOf(pts), shade(hull, .8 + k * .05), .0012, null, { cut: false }); pl.position.z = z + Math.sign(z) * .0039; body.add(pl);
    }
    const band = cardPiece(rect(-len * .44, DECK - .006, len * .44, DECK), '#d9b25a', .0012); band.position.z = z + Math.sign(z) * .0054; body.add(band);   // listel peint
  }
  const bottom = curvedCard(len * .9, W, u => .045 * Math.pow(Math.abs(2 * u - 1), 2.4), shade(hull, .85), { thick: .005, nx: 30, nz: 2 }); bottom.position.y = .004; body.add(bottom);
  const deck = flatPiece(rect(-len * .4, -W / 2 + .004, len * .4, W / 2 - .004), '#b98d5c', .004); deck.position.y = DECK - .004; body.add(deck);
  for (let k = 0; k < 16; k++) { const x = -len * .38 + k * len * .76 / 15, sl = new THREE.Mesh(new THREE.BoxGeometry(.003, .002, W - .012), paperMat(shade('#b98d5c', .78))); sl.position.set(x, DECK + .001, 0); body.add(sl); }
  // proue et poupe papyriformes : ombelles de papier en éventail
  for (const sgn of [1, -1]) {
    const tip = [sgn * len * .5, DECK + .08 + (sgn > 0 ? .01 : 0)];
    for (let k = 0; k < 5; k++) { const a = (k - 2) * .28 + (sgn > 0 ? -.3 : .3), l = .03; const leaf = cardPiece(shapeOf([[0, 0], [l * .25, l * .9], [0, l], [-l * .25, l * .9]]), k % 2 ? '#5f7d3d' : '#7a9448', .003); leaf.position.set(tip[0], tip[1] - .004, (k - 2) * .0036); leaf.rotation.z = a - sgn * .5; body.add(leaf); }
  }
  // cabine de nattes à l'arrière
  const cab = new THREE.Group(); cab.position.set(-len * .22, DECK, 0); body.add(cab);
  for (const z of [-.035, .035]) { const w = cardPiece(rect(-.06, 0, .06, .05), '#c7a66b', .004); w.position.z = z; cab.add(w); for (let k = 0; k < 9; k++) { const l = cardPiece(rect(-.06 + k * .015, 0, -.058 + k * .015, .05), '#9b7c47', .0052, null, { cut: false }); l.position.z = z; cab.add(l); } }
  const roofC = curvedCard(.13, .09, u => .012 * Math.sin(Math.PI * u), '#a8844f', { thick: .004, nx: 10, nz: 2 }); roofC.position.y = .05; cab.add(roofC);
  // mât bipode : deux perches écartées au pied, réunies en tête
  const MX = len * .08, MH = .42;
  for (const z of [-.04, .04]) rod(body, [MX, DECK, z], [MX, DECK + MH, 0], .0035, '#9a7347');
  for (let k = 1; k < 5; k++) rod(body, [MX, DECK + k * .07, -.04 * (1 - k * .07 / MH)], [MX, DECK + k * .07, .04 * (1 - k * .07 / MH)], .0018, '#9a7347');   // échelons
  rod(body, [MX, DECK + MH, 0], [len * .45, DECK + .07, 0], .0011, '#c9ad78');      // étai avant
  rod(body, [MX, DECK + MH, 0], [-len * .42, DECK + .06, 0], .0011, '#c9ad78');     // pataras
  for (const z of [-1, 1]) rod(body, [MX, DECK + MH * .9, 0], [MX - .02, DECK, z * W * .5], .0009, '#c9ad78');   // haubans
  // voile : entre vergue (haut) et bôme (bas), dans le plan x = MX, hissée ou amenée (sail.scale.y)
  const yard = new THREE.Group(); yard.position.set(MX + .006, DECK + MH - .01, 0); body.add(yard);
  rod(yard, [0, 0, -.2], [0, 0, .2], .003, '#8a6440');
  const sail = new THREE.Group(); yard.add(sail);
  const sc = cardPiece(rect(-.19, -.3, .19, 0), sailCol, .002); sc.rotation.y = Math.PI / 2; sail.add(sc);
  for (let k = 1; k < 6; k++) { const seam = cardPiece(rect(-.19, -.3 + k * .05, .19, -.299 + k * .05), shade(sailCol, .86), .0032, null, { cut: false }); seam.rotation.y = Math.PI / 2; sail.add(seam); }
  rod(sail, [0, -.3, -.19], [0, -.3, .19], .0024, '#8a6440');                        // bôme
  // rames-gouvernails à la poupe
  const oars = [];
  for (const z of [-1, 1]) { const o = new THREE.Group(); o.position.set(-len * .4, DECK + .035, z * W * .5); body.add(o); rod(o, [0, 0, 0], [-.12, -.07, z * .03], .0025, '#8a6440'); const bl = cardPiece(shapeOf([[0, 0], [.012, -.004], [.01, -.06], [-.006, -.064], [-.006, -.004]]), '#8a6440', .003); bl.position.set(-.12, -.07, z * .03); bl.rotation.z = -.9; bl.rotation.y = Math.PI / 2; o.add(bl); oars.push(o); }
  rod(body, [-len * .4, DECK, 0], [-len * .4, DECK + .06, 0], .002, '#8a6440');
  // cargaison : un bloc de calcaire blanc de Toura sur des cales
  const cargo = new THREE.Group(); cargo.position.set(len * .22, DECK, 0); body.add(cargo);
  for (const x of [-.035, .035]) { const c = new THREE.Mesh(new THREE.BoxGeometry(.012, .008, .08), paperMat('#7d5a37')); c.position.set(x, .004, 0); cargo.add(c); }
  const tb = new THREE.Mesh(new THREE.BoxGeometry(.11, .07, .075, 2, 2, 2), paperMat('#f1ecdf')); tb.position.y = .043; cargo.add(tb);
  for (const x of [-.03, .03]) for (const sgn of [-1, 1]) rod(cargo, [x, .008, sgn * .039], [x, .079, sgn * .039], .0015, '#c9ad78');
  g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  bake(sail); bake(yard, { skip: [sail] }); oars.forEach(o => bake(o)); bake(cargo); bake(body, { skip: [yard, ...oars, cargo] });
  uvScale(1);
  return { g, body, sail, yard, oars, cargo, deckY: DECK };
}

// maison de brique crue à toit plat (avant = +z) : quatre murs à charnières qui se dressent, puis la terrasse de
// roseaux et de limon tombe dessus ; lits de briques en relief, porte, fenêtre haute, auvent de nattes sur perches.
export function mudHut({ x, z, w = .34, d = .26, h = .16, rot = 0, wall = '#a7825a', t0, door = '#3c2a1c', awning = true }) {
  uvScale(3);
  const g = group(); g.position.set(x, groundUnder(x, z, w, d, rot), z); g.rotation.y = rot;
  blockers.push({ x, z, r: Math.max(w, d) * .8 });
  g.add(flatPiece(rect(-w / 2, -d / 2, w / 2, d / 2), '#8e7050', .004));
  const walls = [], th = .012;
  const deco = (f, shp, col, off = 0) => { const p = flatPiece(shp, col, .0025, null, { cut: false }); p.position.y = -.003 - off; f.add(p); };
  const courses = (f, a, b) => { for (let y = .022; y < h - .006; y += .022) deco(f, rect(a + .014, y, b - .014, y + .0022), shade(wall, .78)); };
  for (const sgn of [1, -1]) {
    const f = makeHinge(g, 0, 0, sgn * d / 2, 0, sgn);
    f.add(flatPiece(rect(-w / 2 + .0006, 0, w / 2 - .0006, h + .012), wall, th));
    courses(f, -w / 2, w / 2);
    deco(f, rect(-w / 2 + .002, h + .004, w / 2 - .002, h + .012), shade(wall, 1.12), .0006);
    if (sgn > 0) { deco(f, rect(-.022, 0, .022, .085), door, .0034); deco(f, rect(-.026, .085, .026, .092), '#8a6440', .0064); deco(f, rect(w * .22, h * .62, w * .22 + .04, h * .62 + .022), '#2b2019', .0034); }
    walls.push(f);
  }
  for (const sgn of [1, -1]) {
    const f = makeHinge(g, sgn * w / 2, 0, 0, sgn, 0);
    f.add(flatPiece(rect(-d / 2 + .003, 0, d / 2 - .003, h + .006), shade(wall, .94), th));
    courses(f, -d / 2, d / 2);
    walls.push(f);
  }
  walls.forEach(f => bake(f));
  const roof = new THREE.Group(); g.add(roof); roof.position.y = h;
  roof.add(flatPiece(rect(-w / 2 - .012, -d / 2 - .012, w / 2 + .012, d / 2 + .012), '#8f6b45', .008));
  for (let k = 0; k < 9; k++) { const r = flatPiece(rect(-w / 2 - .008, -d / 2 + k * d / 8.5, w / 2 + .008, -d / 2 + k * d / 8.5 + .006), '#b69a62', .002, null, { cut: false }); r.position.y = .008; roof.add(r); }
  bake(roof);
  let aw = null;
  if (awning) {                                                               // auvent de nattes devant la porte
    aw = new THREE.Group(); g.add(aw); aw.position.set(0, 0, d / 2);
    for (const px of [-w * .4, w * .4]) rod(aw, [px, 0, .12], [px, .12, .12], .0022, '#7a5a38');
    const mat = flatPiece(rect(-w * .45, -.13, w * .45, .005), '#c8ad74', .003); mat.position.set(0, .12, 0); mat.rotation.x = -.12; aw.add(mat);
    for (let k = 0; k < 8; k++) { const l = flatPiece(rect(-w * .45 + k * w * .9 / 7.5, -.13, -w * .45 + k * w * .9 / 7.5 + .004, .005), '#9d8350', .0012, null, { cut: false }); l.position.set(0, .1232 + .0006, 0); l.rotation.x = -.12; aw.add(l); }
    bake(aw);
  }
  dropIn(g, t0 - .7, .6, .8, .08);
  onUpdate(t => {
    walls.forEach((f, i) => f.rotation.x = Math.PI / 2 * spring(life(t, t0 + i * .12, t0 + .8 + i * .12), 6, 9));
    const pr = life(t, t0 + 1.0, t0 + 1.45); roof.visible = pr > 0; roof.position.y = h + .35 * (1 - easeInOut(pr));
    if (aw) { const pa = life(t, t0 + 1.5, t0 + 2.0); aw.visible = pa > 0; aw.scale.y = Math.max(.01, spring(pa)); }
  });
  uvScale(1);
  return { g, roofTop: () => h + .01 };
}
