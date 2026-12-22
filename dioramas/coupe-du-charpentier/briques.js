// Briques propres à « La Coupe du Charpentier » : chameau et chèvre à attaches parisiennes, side-car des années trente,
// dirigeable en fuseaux de papier, colonne cannelée à chapiteau, lézard, chapeaux de pantins.
import * as THREE from 'three';
import {
  relief,
  paperMat, shade, cardPiece, flatPiece, shapeOf, rect, circle, uvScale, bake, rod, curvedCard, bradMat, foilMat, glowMat,
  osc, step12, cyc, R, pick, zigzag,
} from 'diorama';

const both = (parent, shp, col, z0, th = .001, mat) => { for (const sg of [1, -1]) { const m = cardPiece(shp, col, th, mat, { cut: false }); m.position.z = sg * (z0 + .0003 + th / 2); parent.add(m); } };   // collé à 0,3 mm de la face : jamais dans son plan
const bradGeo = new THREE.SphereGeometry(.0034, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2.4); bradGeo.scale(1, .45, 1);
const brads = (parent, x, y, z) => { for (const sg of [1, -1]) { const b = new THREE.Mesh(bradGeo, bradMat); b.rotation.x = sg * Math.PI / 2; b.position.set(x, y, sg * z); parent.add(b); } };

// ---------------------------------------------------------------- quadrupèdes : chameau (dromadaire) et chèvre
// Même construction que les pantins du moteur : cartes dans le plan XY, avant = +x, pattes sur attaches parisiennes.
// Renvoie un objet compatible avec actor() / posePuppet() (kind 'beast', pas de bras).
export function camel({ body = '#c79a62', dark, saddle = ['#a8322c', '#2f4f86', '#e2b33a'], load = true, scale = 1 } = {}) {
  uvScale(6);
  const T = .0045, g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(scale);
  dark = dark || shade(body, .78);
  const legs = [];
  // quatre pattes longues, genou noueux, pied large
  for (const [x, side] of [[-.052, -1], [-.052, 1], [.04, -1], [.04, 1]]) {
    const lg = new THREE.Group(); lg.position.set(x, .118, side * (x > 0 ? .0078 : .006)); b.add(lg);   // pattes avant un cran plus loin : repliées, elles ne tombent pas dans le plan des pattes arrière
    const c = side < 0 ? shade(body, .82) : body;
    lg.add(cardPiece(shapeOf([[-.009, .004], [.009, .004], [.006, -.05], [.0075, -.06], [.0045, -.108], [.009, -.116], [.009, -.12], [-.009, -.12], [-.005, -.108], [-.007, -.06], [-.006, -.05]]), c, T));
    both(lg, circle(.0055, .0005, -.056), shade(c, .82), T / 2, .0007);                     // callosité du genou
    both(lg, rect(-.0095, -.12, .0095, -.114), dark, T / 2, .0008);                          // sabot large
    legs.push(lg);
  }
  // corps et bosse
  b.add(cardPiece(shapeOf([[-.078, .118], [-.082, .14], [-.07, .16], [-.04, .175], [-.022, .205], [.002, .21], [.022, .196], [.04, .172], [.062, .156], [.07, .138], [.058, .118], [.02, .108], [-.04, .108]]), body, T * 1.3));
  // cou en S et tête
  const neck = new THREE.Group(); neck.position.set(.058, .148, 0); b.add(neck);
  neck.add(cardPiece(shapeOf([[-.006, -.012], [.012, -.014], [.034, -.012], [.05, .0], [.058, .03], [.056, .05], [.044, .05], [.04, .032], [.03, .012], [.012, .008], [-.004, .01]]), body, T));
  const head = new THREE.Group(); head.position.set(.05, .05, 0); neck.add(head);
  head.add(cardPiece(shapeOf([[-.01, -.006], [.004, .008], [.022, .01], [.04, .002], [.044, -.008], [.04, -.016], [.026, -.014], [.012, -.012], [-.004, -.014]]), body, T * 1.25));   // plus épaisse que le cou : pas de faces dans le même plan
  both(head, shapeOf([[-.004, .006], [-.002, .016], [.003, .009]]), dark, T / 2, .0008);                      // oreille
  both(head, shapeOf([[.006, .002], [.015, .004], [.014, .0], [.007, -.001]]), '#1c1612', T / 2, .0008);       // œil mi-clos, long cil
  both(head, shapeOf([[.006, .0045], [.016, .0065], [.0155, .0055], [.006, .0035]]), dark, T / 2 + .0008, .0005);
  both(head, shapeOf([[.036, -.004], [.042, -.006], [.04, -.009]]), '#3a2a20', T / 2, .0006);                 // naseau
  both(head, shapeOf([[.03, -.013], [.044, -.0105], [.043, -.0125], [.03, -.0145]]), shade(dark, .8), T / 2, .0006);   // lèvre
  // licol rouge et sa longe
  both(head, rect(.018, -.016, .022, .01), '#a8322c', T / 2 + .0006, .0008);
  both(head, rect(.002, .004, .036, .007), '#a8322c', T / 2 + .0006, .0008);
  // queue
  b.add(cardPiece(shapeOf([[-.074, .15], [-.086, .13], [-.09, .1], [-.084, .098], [-.08, .126], [-.07, .142]]), dark, T * .8));
  // poil plus sombre sur la bosse et sous le cou
  both(b, shapeOf([[-.035, .177], [-.02, .203], [.002, .208], [.02, .195], [.005, .19], [-.015, .19]]), dark, T * .65, .0008);
  if (saddle) {
    // tapis de selle rayé à franges, sangle, sacoches et tapis roulés
    const sx = -.012;
    both(b, shapeOf([[sx - .045, .19], [sx + .045, .19], [sx + .05, .135], [sx - .05, .135]]), saddle[0], T * .65 + .0008, .0012);
    for (let k = 0; k < 3; k++) both(b, rect(sx - .049, .145 + k * .016, sx + .049, .151 + k * .016), saddle[1 + (k % 2)], T * .65 + .002, .0006);
    for (let k = 0; k < 9; k++) both(b, shapeOf([[sx - .046 + k * .011, .135], [sx - .042 + k * .011, .135], [sx - .044 + k * .011, .125]]), saddle[2], T * .65 + .0008, .0006);
    both(b, rect(sx - .004, .11, sx + .004, .19), '#5a3a26', T * .65 + .0026, .0008);
    if (load) {
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .05, 10), paperMat(saddle[1])); roll.rotation.x = Math.PI / 2; roll.position.set(sx - .02, .213, 0); b.add(roll);
      for (const zz of [-.018, 0, .018]) { const r2 = new THREE.Mesh(new THREE.TorusGeometry(.0115, .0012, 4, 12), paperMat(saddle[2])); r2.position.set(sx - .02, .213, zz); b.add(r2); }
      for (const sg of [1, -1]) {                                                                // sacoches et outre
        const bag = cardPiece(shapeOf([[-.02, 0], [.02, 0], [.022, -.03], [.012, -.036], [-.016, -.034], [-.022, -.026]]), sg > 0 ? '#8a5a34' : '#7a4c2c', .006);
        bag.position.set(sx + .015, .182, sg * (T * .65 + .006)); b.add(bag);
        both(bag, rect(-.018, -.008, .018, -.004), '#5a3a26', .003, .0006);
      }
    }
  }
  brads(b, -.052, .118, .009); brads(b, .04, .118, .009);
  uvScale(1);
  relief({ body: b, legs, neck, head }); legs.forEach(l => bake(l)); bake(head); bake(neck, { skip: [head] });
  bake(b, { skip: [...legs, neck] });
  return { g, body: b, legs, arms: [], neck, head, kind: 'beast', s: scale };
}

export function goat({ body = '#5a4636', belly = '#e8dcc6', scale = 1 } = {}) {
  uvScale(6);
  const T = .004, g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(scale);
  const legs = [];
  for (const [x, side] of [[-.018, -1], [-.018, 1], [.018, -1], [.018, 1]]) {
    const lg = new THREE.Group(); lg.position.set(x, .03, side * .004); b.add(lg);
    lg.add(cardPiece(shapeOf([[-.0035, .002], [.0035, .002], [.003, -.026], [.004, -.03], [-.0035, -.03]]), side < 0 ? shade(body, .8) : body, T)); legs.push(lg);
  }
  b.add(cardPiece(shapeOf([[-.03, .03], [-.032, .046], [-.024, .054], [.02, .054], [.03, .05], [.03, .032], [.02, .026], [-.02, .026]]), body, T));
  both(b, shapeOf([[-.022, .028], [.018, .028], [.014, .034], [-.018, .034]]), belly, T / 2, .0008);
  const head = new THREE.Group(); head.position.set(.03, .056, 0); b.add(head);
  head.add(cardPiece(shapeOf([[-.006, -.008], [.004, .006], [.014, .006], [.022, -.006], [.018, -.012], [.006, -.01]]), body, T));
  both(head, shapeOf([[0, .005], [-.01, .02], [-.014, .018], [-.004, .004]]), '#2a211a', T / 2, .0008);         // corne recourbée
  both(head, shapeOf([[.006, -.01], [.012, -.011], [.009, -.022], [.006, -.02]]), shade(body, .7), T / 2, .0008);   // barbiche
  both(head, circle(.0015, .009, .001), '#d8b23a', T / 2, .0006); both(head, rect(.0085, 0, .0095, .002), '#111', T / 2 + .0006, .0004);
  b.add(cardPiece(shapeOf([[-.028, .05], [-.036, .062], [-.032, .064], [-.025, .054]]), body, T));             // queue dressée
  uvScale(1);
  relief({ body: b, legs, head }); legs.forEach(l => bake(l)); bake(head); bake(b, { skip: [...legs, head] });
  return { g, body: b, legs, arms: [], head, kind: 'beast', s: scale };
}

// lézard des rochers : silhouette plate, pattes écartées, il fait des « pompes » (ph : phase)
export function lizard(col = '#6f8a4a') {
  uvScale(8);
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const pts = [[.03, 0], [.024, .004], [.012, .005], [0, .0045], [-.012, .003], [-.03, .0015], [-.05, .0005], [-.05, -.0005], [-.03, -.0015], [-.012, -.003], [0, -.0045], [.012, -.005], [.024, -.004]];
  const m = flatPiece(shapeOf(pts), col, .002); body.add(m);
  for (const [x, s] of [[.012, 1], [.012, -1], [-.01, 1], [-.01, -1]]) {
    const l = flatPiece(shapeOf([[0, 0], [.004, s * .008], [.009, s * .009], [.005, s * .01], [-.001, s * .0025]]), shade(col, .85), .0012); l.position.set(x, -.0008, 0); body.add(l);
  }
  for (let k = 0; k < 4; k++) { const sp = flatPiece(circle(.0012, -.004 - k * .008, 0), '#d8c15a', .0005, null, { cut: false }); sp.position.y = .0021; body.add(sp); }
  uvScale(1); bake(body);
  return { g, body };
}

// ---------------------------------------------------------------- chapeaux de pantins
// chapeau de brousse à large bord, un côté relevé et agrafé (pas un fedora : bord plat, calotte ronde)
export function bushHat(p, { color = '#7a6a48', band = '#4a3424' } = {}) {
  uvScale(6);
  const hat = new THREE.Group(), head = p.g.userData.head;
  const hm = cardPiece(shapeOf([[-.02, .011], [.034, .009], [.035, .0125], [.016, .014], [.015, .025], [.008, .031], [-.006, .032], [-.013, .027], [-.016, .02], [-.026, .036], [-.031, .034], [-.024, .013]]), color, .0045);
  hm.position.z = .001; hat.add(hm);
  both(hat, rect(-.0155, .0135, .0155, .018), band, .0028, .0007);
  both(hat, circle(.0022, -.024, .026), '#c9a74e', .0028, .0007);                                // agrafe du bord relevé
  head.add(hat); uvScale(1);
  return hat;
}
// lunettes rondes cerclées (deux cercles d'un fil de laiton sur la face visible)
export function spectacles(p) {
  const head = p.g.userData.head;
  for (const sg of [1, -1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.0042, .0006, 4, 16), foilMat('#c9a74e'));
    ring.position.set(.012, .004, sg * .0042); head.add(ring);
  }
}

// ---------------------------------------------------------------- roue à rayons (moto, side-car)
function wheel(r, { tyre = '#2a2624', rim = '#b9b6ae', spokes = 14, w = .008 } = {}) {
  const g = new THREE.Group();
  const ty = new THREE.Mesh(new THREE.TorusGeometry(r - .004, .0048, 8, 28), paperMat(tyre)); g.add(ty);
  for (const sg of [1, -1]) { const tread = new THREE.Mesh(new THREE.TorusGeometry(r - .004, .0012, 3, 28), paperMat(shade(tyre, 1.4))); tread.position.z = sg * .0038; g.add(tread); }
  const rm = new THREE.Mesh(new THREE.TorusGeometry(r - .009, .0014, 4, 24), foilMat(rim)); g.add(rm);
  for (let k = 0; k < spokes; k++) { const a = k / spokes * Math.PI * 2, s = k % 2 ? 1 : -1; rod(g, [0, 0, s * w * .4], [Math.cos(a) * (r - .009), Math.sin(a) * (r - .009), 0], .0006, '#cfccc4', { metal: true, segs: 4 }); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, w, 12), foilMat('#8f8b84')); hub.rotation.x = Math.PI / 2; g.add(hub);
  return g;
}

// ---------------------------------------------------------------- moto à side-car, années trente (avant = +x, side-car vers +z)
// renvoie { g, wheels: [...], seat: {x,y,z}, car: {x,y,z}, lamp }
export function sidecarBike({ paint = '#4f5a3a', car = '#4f5a3a', trim = '#c9b27a' } = {}) {
  const g = new THREE.Group(), wheels = [];
  const R0 = .03;
  uvScale(6);
  // roues : avant, arrière, side-car
  for (const [x, z] of [[.075, 0], [-.07, 0], [-.01, .095]]) { const w = wheel(R0); w.position.set(x, R0, z); g.add(w); wheels.push(w); }
  // cadre en tubes
  const F = (a, b, r = .0026) => rod(g, a, b, r, '#26282a', { metal: true, segs: 6 });
  F([-.07, R0, 0], [-.03, .062, 0]); F([-.03, .062, 0], [.045, .08, 0]); F([-.03, .062, 0], [-.005, .028, 0]); F([-.005, .028, 0], [.04, .03, 0]);
  F([.04, .03, 0], [.05, .085, 0]); F([-.07, R0, .006], [-.005, .028, .006], .0018); F([-.07, R0, -.006], [-.005, .028, -.006], .0018);
  // fourche à parallélogramme et guidon
  F([.05, .09, .006], [.075, R0, .006], .0022); F([.05, .09, -.006], [.075, R0, -.006], .0022);
  F([.052, .088, .005], [.06, .062, .005], .0016); F([.052, .088, -.005], [.06, .062, -.005], .0016);
  F([.046, .098, -.03], [.046, .098, .03], .0022); F([.05, .088, 0], [.046, .098, 0], .0022);
  for (const sg of [1, -1]) { const grip = new THREE.Mesh(new THREE.CylinderGeometry(.0034, .0034, .012, 8), paperMat('#1e1a17')); grip.rotation.x = Math.PI / 2; grip.position.set(.044, .098, sg * .034); g.add(grip); rod(g, [.046, .1, sg * .028], [.056, .101, sg * .03], .0007, '#cfccc4', { metal: true, segs: 4 }); }
  // garde-boue cintrés
  const fender = (x, z, a0, a1, col) => { const pts = []; for (let k = 0; k <= 14; k++) { const a = a0 + (a1 - a0) * k / 14; pts.push(new THREE.Vector3(Math.cos(a) * (R0 + .007), Math.sin(a) * (R0 + .007), 0)); } const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .0032, 4), paperMat(col, { flatShading: true })); tb.scale.z = 2.6; tb.position.set(x, R0, z); g.add(tb); };
  fender(.075, 0, .1, 2.2, paint); fender(-.07, 0, .7, 2.9, paint); fender(-.01, .095, .4, 2.7, car);
  // réservoir en selle (deux joues de carton et un dos cintré), filet doré, bouchon
  for (const sg of [1, -1]) {
    const cheek = cardPiece(shapeOf([[-.028, .066], [.04, .078], [.046, .086], [.04, .096], [.0, .098], [-.026, .09], [-.032, .078]]), paint, .003); cheek.position.z = sg * .009; g.add(cheek);
    both(cheek, shapeOf([[-.02, .078], [.036, .086], [.036, .089], [-.02, .081]]), trim, .0015, .0005);
    both(cheek, circle(.006, .008, .086), '#e8dcc0', .0015, .0006);                               // écusson
    both(cheek, circle(.0035, .008, .086), '#a8322c', .0021, .0005);
  }
  const top = curvedCard(.075, .02, (u, v) => .004 * Math.sin(v * Math.PI), paint, { thick: .002, nx: 12 }); top.rotation.set(0, 0, .12); top.position.set(.006, .096, 0); g.add(top);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, .004, 10), foilMat('#c8c4bb')); cap.position.set(.02, .1, 0); g.add(cap);
  // moteur bicylindre à plat : carter, cylindres à ailettes, culasses
  const crank = cardPiece(shapeOf([[-.012, .02], [.024, .02], [.03, .03], [.026, .052], [-.008, .056], [-.016, .044]]), '#8e8a82', .016); g.add(crank);
  for (const sg of [1, -1]) {
    const cyl = new THREE.Group(); cyl.position.set(.016, .04, sg * .018); g.add(cyl); rod(cyl, [0, 0, -sg * .012], [0, 0, sg * .02], .0065, '#8e8a82');   // le fût relie le cylindre au carter
    for (let k = 0; k < 6; k++) { const fin = new THREE.Mesh(new THREE.CylinderGeometry(.011 - k * .0004, .011 - k * .0004, .0016, 14), paperMat(k % 2 ? '#a9a59c' : '#8e8a82')); fin.rotation.x = Math.PI / 2; fin.position.z = sg * k * .0034; cyl.add(fin); }
    const head = new THREE.Mesh(new THREE.BoxGeometry(.018, .016, .006), paperMat('#7b776f')); head.position.z = sg * .022; cyl.add(head);
    rod(g, [.024, .03, sg * .036], [-.045, .022, sg * .03], .0026, '#c8c4bb', { metal: true });       // échappement
    rod(g, [-.045, .022, sg * .03], [-.095, .03, sg * .03], .0042, '#bdb8ad', { metal: true });
  }
  // selle à ressorts, porte-bagages, sacoche de cuir
  const seat = cardPiece(shapeOf([[-.044, .088], [-.016, .086], [.0, .092], [-.004, .097], [-.034, .1], [-.048, .096]]), '#3a2a20', .018); g.add(seat);
  for (const z of [-.006, .006]) rod(g, [-.04, .086, z], [-.04, .066, z], .0016, '#c8c4bb', { metal: true });
  for (const z of [-.011, .011]) rod(g, [-.05, .07, z], [-.1, .07, z], .0014, '#26282a', { metal: true });
  const bag = cardPiece(shapeOf([[-.096, .052], [-.064, .052], [-.064, .07], [-.096, .07]]), '#6a4426', .008); bag.position.z = -.014; g.add(bag);
  both(bag, rect(-.084, .052, -.078, .071), '#3a2a20', .004, .0006);
  // phare : cuvelage, glace allumée, visière
  const lamp = new THREE.Group(); lamp.position.set(.066, .088, 0); g.add(lamp);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.011, .008, .012, 16), foilMat('#bdb8ad')); bowl.rotation.z = Math.PI / 2; lamp.add(bowl);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.0095, 16), glowMat(0xfff0c0)); lens.rotation.y = Math.PI / 2; lens.position.x = .0062; lamp.add(lens);
  // klaxon, plaque, béquille
  const horn = new THREE.Mesh(new THREE.ConeGeometry(.005, .01, 10, 1, true), foilMat('#c9a74e')); horn.rotation.z = -Math.PI / 2; horn.position.set(.062, .072, -.012); g.add(horn);
  const plate = cardPiece(rect(-.012, 0, .012, .009), '#e8dcc0', .0015); plate.rotation.y = Math.PI / 2; plate.position.set(-.104, .05, 0); g.add(plate);
  both(plate, rect(-.01, .002, .01, .007), '#2a2420', .0008, .0004);
  // side-car : nacelle en torpille (deux flancs, fond, pont avant), garniture, pare-brise, roue de secours
  const hull = new THREE.Group(); hull.position.set(-.01, .05, .095); g.add(hull);
  const prof = [[-.07, .0], [-.072, .018], [-.06, .03], [.02, .03], [.05, .024], [.068, .012], [.07, 0], [.05, -.012], [-.05, -.014]];
  for (const sg of [1, -1]) { const side = cardPiece(shapeOf(prof), car, .003); side.position.z = sg * .026; hull.add(side); both(side, shapeOf([[-.06, .02], [.05, .02], [.05, .023], [-.06, .023]]), trim, .0015, .0005); }
  const deck = curvedCard(.052, .09, (u, v) => .008 * Math.sin(v * Math.PI), car, { thick: .002, nx: 10 }); deck.rotation.set(0, Math.PI / 2, 0); deck.position.set(.032, .022, 0); hull.add(deck);
  const floor = flatPiece(rect(-.068, -.024, .066, .024), shade(car, .7), .004); floor.position.y = -.012; hull.add(floor);
  const cushion = flatPiece(rect(-.055, -.022, -.01, .022), '#6b3a2c', .012); cushion.position.y = .002; hull.add(cushion);
  const back = cardPiece(rect(-.026, 0, .026, .022), '#6b3a2c', .008); back.rotation.y = Math.PI / 2; back.position.set(-.06, .01, 0); hull.add(back);
  const screen = cardPiece(shapeOf([[-.024, 0], [.024, 0], [.02, .018], [-.02, .018]]), '#cfe0e6', .0015, new THREE.MeshPhysicalMaterial({ color: 0xdfeef0, transparent: true, opacity: .45, roughness: .1 })); screen.rotation.set(0, Math.PI / 2, -.35); screen.position.set(.012, .03, 0); hull.add(screen);
  const spare = wheel(.022, { spokes: 10 }); spare.position.set(-.082, .024, 0); spare.rotation.y = Math.PI / 2; hull.add(spare);
  for (const x of [-.04, .03]) rod(g, [x, .03, 0], [x - .01, .045, .07], .0018, '#26282a', { metal: true });       // attaches du châssis
  rod(g, [-.01, R0, .095], [-.01, .04, .07], .0018, '#26282a', { metal: true });
  // jerrican et pelle sur le pont arrière de la nacelle (matériel d'expédition)
  const jerry = new THREE.Mesh(new THREE.BoxGeometry(.016, .022, .01), paperMat('#7a2c22')); jerry.position.set(-.085, .066, .095); g.add(jerry);
  rod(g, [-.06, .055, .122], [.04, .058, .122], .0013, '#8a6a45'); const blade = cardPiece(shapeOf([[0, -.006], [.014, -.005], [.016, 0], [.014, .005], [0, .006]]), '#8f8b84', .0015); blade.rotation.x = Math.PI / 2; blade.position.set(.04, .058, .122); g.add(blade);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  uvScale(1);
  wheels.forEach(w => bake(w));
  bake(g, { skip: [...wheels, lamp] });
  return { g, wheels, lamp, seat: { x: -.03, y: .096, z: 0 }, car: { x: -.045, y: .066, z: .095 } };
}

// ---------------------------------------------------------------- dirigeable rigide en fuseaux de papier (avant = +x)
export function airship({ L = 1.5, D = .24, color = '#c9c6bd', fins = '#b8b4aa', band = '#a8322c' } = {}) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const prof = []; for (let k = 0; k <= 24; k++) { const u = k / 24, x = (u - .5) * L, r = D / 2 * Math.pow(Math.sin(Math.PI * Math.pow(u, .9)), .62); prof.push(new THREE.Vector2(Math.max(.001, r), x)); }
  const hull = new THREE.Mesh(new THREE.LatheGeometry(prof, 14), paperMat(color, { flatShading: true }));    // 14 fuseaux à facettes
  hull.rotation.z = -Math.PI / 2; body.add(hull);
  for (let k = 1; k < 10; k++) {                                                    // couples (anneaux) du squelette sous l'entoilage
    const u = k / 10, x = (u - .5) * L, r = D / 2 * Math.pow(Math.sin(Math.PI * Math.pow(u, .9)), .62) + .0015;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .0022, 3, 14), paperMat(shade(color, .86))); ring.rotation.y = Math.PI / 2; ring.position.x = x; body.add(ring);
  }
  // bande de couleur, empennage cruciforme, nacelle de commandement, moteurs
  const bd = new THREE.Mesh(new THREE.TorusGeometry(D / 2 * .9, .012, 3, 14), paperMat(band)); bd.rotation.y = Math.PI / 2; bd.position.x = -L * .34; body.add(bd);
  const fin = shapeOf([[-L * .5 + .02, 0], [-L * .5 + .25, 0], [-L * .5 + .06, D * .55], [-L * .5 + .0, D * .5]]);
  for (let k = 0; k < 4; k++) { const f = cardPiece(fin, fins, .008); f.rotation.x = k * Math.PI / 2; f.position.x = .0; body.add(f); }
  const gond = cardPiece(shapeOf([[-.07, 0], [.06, 0], [.085, -.012], [.07, -.03], [-.06, -.03]]), '#8f8a80', .04); gond.position.set(L * .3, -D / 2 + .01, 0); body.add(gond);
  for (let k = 0; k < 5; k++) { const w = cardPiece(rect(-.008, -.02, .004, -.01), '#2a3040', .002, null, { cut: false }); w.position.set(L * .3 - .05 + k * .024, -D / 2 + .01, .021); body.add(w); }
  const props = [];
  for (const [x, z] of [[-L * .08, .13], [-L * .08, -.13], [-L * .24, .11], [-L * .24, -.11]]) {
    const pod = new THREE.Mesh(new THREE.CapsuleGeometry(.016, .04, 3, 8), paperMat('#9b968c', { flatShading: true })); pod.rotation.z = Math.PI / 2; pod.position.set(x, -D * .3, z); body.add(pod);
    rod(body, [x, -D * .3, z], [x + .02, -D * .15, z * .6], .002, '#77726a');
    const pr = new THREE.Group(); pr.position.set(x - .036, -D * .3, z); body.add(pr);
    for (let b = 0; b < 2; b++) { const bl = cardPiece(rect(-.003, -.028, .003, .028), '#5a4a3a', .002); bl.rotation.x = b * Math.PI / 2; bl.rotation.y = Math.PI / 2; pr.add(bl); }
    props.push(pr);
  }
  g.traverse(o => { if (o.isMesh) o.userData.noShadow = true; });
  props.forEach(p => bake(p)); bake(body, { skip: props });
  return { g, props, spin: t => props.forEach((p, i) => p.rotation.x = cyc(step12(t), 120) * Math.PI * 2 + i) };
}

// ---------------------------------------------------------------- colonne nabatéenne : base, fût cannelé, chapiteau à feuilles stylisées
export function column(h, r, col, { capital = true, dark } = {}) {
  uvScale(4);
  dark = dark || shade(col, .82);
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * .92, r, h - .045, 16, 1, true), paperMat(col)); shaft.position.y = (h - .045) / 2 + .02; g.add(shaft);
  for (let k = 0; k < 12; k++) {                                       // cannelures : bandes de papier plus sombres collées sur le fût
    const a = k / 12 * Math.PI * 2, st = cardPiece(rect(-.0018, 0, .0018, h - .055), dark, .0008, null, { cut: false });
    st.position.set(Math.cos(a) * (r * .96 + .0004), .025, Math.sin(a) * (r * .96 + .0004)); st.rotation.y = Math.PI / 2 - a; g.add(st);
  }
  for (const [y, rr, th] of [[0, r * 1.45, .008], [.008, r * 1.25, .007], [.015, r * 1.1, .005]]) { const d = flatPiece(circle(rr), y ? col : dark, th); d.position.y = y; g.add(d); }
  if (capital) {
    const yc = h - .028;
    for (const [y, rr, th] of [[yc, r * 1.05, .006], [yc + .014, r * 1.32, .007], [yc + .021, r * 1.55, .007]]) { const d = flatPiece(rr > r * 1.5 ? rect(-rr, -rr, rr, rr) : circle(rr), y > yc + .02 ? dark : col, th); d.position.y = y; g.add(d); }
    for (let k = 0; k < 8; k++) {                                       // feuilles stylisées du chapiteau « nabatéen »
      const a = k / 8 * Math.PI * 2, lf = cardPiece(shapeOf([[-r * .4, 0], [r * .4, 0], [r * .3, .012], [0, .02], [-r * .3, .012]]), k % 2 ? col : shade(col, 1.08), .0014);
      lf.position.set(Math.cos(a) * r * 1.02, yc + .002, Math.sin(a) * r * 1.02); lf.rotation.set(-.25, Math.PI / 2 - a, 0); g.add(lf);
    }
  }
  uvScale(1);
  bake(g);
  return g;
}

// calice : coupe tournée (profil de révolution) en papier métallisé ou en bois
export function chalice(h, { metal = true, color = '#d9a53a', gems = 0 } = {}) {
  const g = new THREE.Group();
  const p = [[0, 0], [h * .26, 0], [h * .27, h * .04], [h * .08, h * .1], [h * .06, h * .3], [h * .1, h * .36], [h * .06, h * .44], [h * .1, h * .55], [h * .3, h * .7], [h * .34, h * 1.0], [h * .3, h * 1.0], [h * .26, h * .74], [h * .02, h * .6]].map(([r, y]) => new THREE.Vector2(r, y));
  const m = new THREE.Mesh(new THREE.LatheGeometry(p, 18), metal ? foilMat(color, { metal: .75, rough: .3 }) : paperMat(color, { side: THREE.DoubleSide }));
  m.castShadow = true; g.add(m);
  for (let k = 0; k < gems; k++) { const a = k / gems * Math.PI * 2, gm = new THREE.Mesh(new THREE.SphereGeometry(h * .045, 8, 6), paperMat(pick(['#b8283a', '#2f5ea8', '#3d8a54']), { emissive: new THREE.Color('#401018'), emissiveIntensity: .2 })); gm.position.set(Math.cos(a) * h * .31, h * .86, Math.sin(a) * h * .31); g.add(gm); }
  return g;
}
export { both, brads };
