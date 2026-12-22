// Briques du « Marché des chats » : chats articulés à attaches parisiennes (profil, quatre pattes, queue en chaîne
// de cartes, yeux qui accrochent la lune), maisons de ville à charnières (façades à volets, pignons, toits d'ardoise,
// de tuiles ou de zinc qui se replient sur leurs égouts, souches de cheminée à pots, lucarnes et tabatières),
// lanternes de papier qu'on allume une à une, stores rayés, flèche d'ardoise pliée.
import {
  relief,
  THREE, TEX, TL, R, pick, lerp, clamp, prog, life, spring, easeInOut, easeOut, smooth, osc, cyc, step12, mod, track, dayAmount,
  onUpdate, cardPiece, flatPiece, rect, circle, shapeOf, paperMat, shade, jitter, bake, glowMats, uvScale, rod,
  makeHinge, group, dropIn, bradMat, G,
} from 'diorama';

export const HALF = Math.PI / 2;

// ---------------------------------------------------------------- papier imprimé (repris de « L'Éclair de 22 h 04 »)
export function printedMat(w, h, draw, { px = 512, glow = null, rough = .86 } = {}) {
  const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.max(8, Math.round(px * h / w));
  const c = cv.getContext('2d'); draw(c, cv.width, cv.height);
  c.globalCompositeOperation = 'multiply'; c.drawImage(TEX.albedoCanvas, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const m = new THREE.MeshPhysicalMaterial({ map: tx, normalMap: TEX.normal, normalScale: new THREE.Vector2(.45, .45), roughness: rough, sheen: .3, sheenColor: new THREE.Color(0xfff6e8), side: THREE.DoubleSide });
  if (glow) { m.emissive = new THREE.Color(glow); m.emissiveMap = tx; m.emissiveIntensity = 0; glowMats.push(m); }
  return m;
}
export function printedPlane(w, h, draw, opts) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), printedMat(w, h, draw, opts)); m.receiveShadow = true; return m; }
export function printedDisc(r, draw, opts) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), printedMat(2 * r, 2 * r, draw, opts)); m.receiveShadow = true; return m; }

// carte qui se dresse sur sa charnière : build(c) remplit la carte debout (x le long de la charnière, y vers le haut,
// +z vers l'extérieur) ; couchée vers l'extérieur avant t0. keep = sous-groupes animés à ne pas cuire.
export function hingeUp(parent, x, y, z, rotY, t0, build, { dur = .75, dir = 1 } = {}) {
  const outer = new THREE.Group(); outer.position.set(x, y, z); outer.rotation.y = rotY; parent.add(outer);
  const holder = new THREE.Group(); outer.add(holder);
  const c = new THREE.Group(); holder.add(c);
  const keep = build(c) || [];
  bake(c, { skip: keep });
  onUpdate(t => { const p = life(t, t0, t0 + dur); holder.visible = p > 0; holder.rotation.x = dir * HALF * (1 - spring(p, 4.5, 10)); });
  return { outer, holder, c };
}
// couches de décor sur une face : chaque pièce a sa propre hauteur au-dessus de la carte
export const layer = th => k => th / 2 + .0006 + k * .0026;

// forme lisse passant par des points (contour d'animal)
export function smoothShape(pts, n = 40) {
  const curve = new THREE.SplineCurve(pts.map(p => new THREE.Vector2(p[0], p[1])).concat([new THREE.Vector2(pts[0][0], pts[0][1])]));
  return shapeOf(curve.getPoints(n).map(v => [v.x, v.y]));
}
const ellipse = (cx, cy, rx, ry, rot = 0, n = 22) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; p.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); } return shapeOf(p); };

// ================================================================ le chat
// Pantin de profil (plan XY, avant = +x), comme les pantins du moteur. Repère : le bassin (hip) est le pivot de tout le
// corps ; quatre pattes à attaches parisiennes (proches plus claires, lointaines plus sombres), tête qui pivote au cou,
// queue en chaîne de cinq cartes. Robe : coat (fond), marks = 'tabby' | 'calico' | 'tuxedo' | 'points' | 'patch' | null.
// Taille à l'échelle 1 : 0,086 du nez à la croupe ; la scène les met à 0,7 (deux fois la taille réelle, pour qu'on les lise).
export function chat(o = {}) {
  uvScale(7);
  const T = .0036, coat = o.coat || '#8a8a92', dark = o.dark || shade(coat, .78), belly = o.belly || coat;
  const mark = o.markCol || shade(coat, .62), mark2 = o.markCol2 || '#1f1c20', paw = o.paw || coat;
  const g = new THREE.Group(), pitch = new THREE.Group(); g.add(pitch);
  const hip = new THREE.Group(); hip.position.set(-.024, .027, 0); pitch.add(hip);
  const both = (parent, shp, col, z0, th = .0009, mat) => { for (const sg of [1, -1]) { const m = cardPiece(shp, col, th, mat, { cut: false }); m.position.z = sg * (z0 + th / 2); parent.add(m); } };
  const bradGeo = new THREE.SphereGeometry(.0026, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2.4); bradGeo.scale(1, .45, 1);
  const brad = (parent, x, y, z) => { for (const sg of [1, -1]) { const b = new THREE.Mesh(bradGeo, bradMat); b.rotation.x = sg * HALF; b.position.set(x, y, sg * z); parent.add(b); } };
  // ---- pattes (pivots dans le repère du bassin) : avant = épaule, arrière = cuisse
  const legs = [];
  const legShapeF = shapeOf([[-.0042, .002], [.0044, .002], [.0036, -.012], [.0032, -.02], [.0052, -.0225], [.0054, -.0245], [-.0034, -.0245], [-.0034, -.012]]);
  const legShapeH = shapeOf([[-.0062, .003], [.0052, .003], [.0036, -.007], [-.0006, -.0135], [.0016, -.0205], [.0046, -.0225], [.0048, -.0245], [-.0042, -.0245], [-.0046, -.02], [-.0052, -.012]]);
  for (const [px, front] of [[.042, true], [-.004, false]]) for (const side of [1, -1]) {
    const lg = new THREE.Group(); lg.position.set(px, -.0035, side * .0042); hip.add(lg);
    const col = side < 0 ? dark : coat;
    lg.add(cardPiece(front ? legShapeF : legShapeH, col, T * .8));
    both(lg, ellipse(.0012, -.0232, .0042, .0018), side < 0 ? shade(paw, .8) : paw, T * .4, .0007);          // le coussinet de la patte
    if (o.marks === 'tabby') for (let k = 0; k < 2; k++) both(lg, rect(-.0036, -.008 - k * .006, .0036, -.0068 - k * .006), side < 0 ? shade(mark, .8) : mark, T * .4, .0006);
    if (o.marks === 'points') both(lg, rect(-.0038, -.0245, .0046, -.011), side < 0 ? shade(mark, .8) : mark, T * .4, .0006);
    legs.push({ g: lg, front, side });
  }
  // ---- le corps : dos, ventre, cuisse et épaule en relief
  const torso = smoothShape([[-.016, .006], [-.012, .014], [.002, .0165], [.024, .0155], [.04, .017], [.052, .012], [.057, .002], [.052, -.009], [.04, -.0105], [.024, -.012], [.004, -.0115], [-.012, -.008], [-.0175, -.001]], 48);
  hip.add(cardPiece(torso, coat, T));
  both(hip, smoothShape([[.006, -.006], [.024, -.009], [.042, -.008], [.034, -.0115], [.012, -.0115]], 24), belly, T / 2, .0007);
  both(hip, ellipse(-.004, -.001, .0135, .0115, .3), shade(coat, .93), T / 2 + .0008, .0007);           // cuisse
  both(hip, ellipse(.041, .002, .009, .0105, -.4), shade(coat, .95), T / 2 + .0008, .0007);             // épaule
  if (o.marks === 'tabby') for (let k = 0; k < 6; k++) { const x0 = -.012 + k * .0095; both(hip, shapeOf([[x0, .0165], [x0 + .004, .0165], [x0 + .0055, .006], [x0 + .003, -.003], [x0 + .001, .006]]), mark, T / 2 + .0016, .0006); }
  if (o.marks === 'calico') { both(hip, ellipse(.002, .009, .013, .008, .2), mark, T / 2 + .0016, .0006); both(hip, ellipse(.03, .01, .01, .006, -.2), mark2, T / 2 + .0016, .0006); both(hip, ellipse(-.012, .002, .006, .007), mark2, T / 2 + .0024, .0006); }
  if (o.marks === 'patch') { both(hip, ellipse(.012, .008, .014, .0075, .1), mark, T / 2 + .0016, .0006); both(hip, ellipse(-.01, .0, .007, .008), mark, T / 2 + .0016, .0006); }
  if (o.marks === 'tuxedo') both(hip, smoothShape([[.046, .008], [.056, .003], [.053, -.008], [.042, -.01], [.038, -.002]], 20), '#f2eee6', T / 2 + .0016, .0007);   // plastron blanc
  brad(hip, .042, -.0035, T / 2 + .0012); brad(hip, -.004, -.0035, T / 2 + .0012);
  // ---- la queue : cinq segments en chaîne, chacun pivote au bout du précédent
  const tailSegs = []; let parent = new THREE.Group(); parent.position.set(-.015, .01, -.0002); hip.add(parent);
  const tailRoot = parent;
  for (let k = 0; k < 5; k++) {
    const L = .0112, w0 = .0036 - k * .0003, w1 = w0 - .0003;
    const seg = new THREE.Group(); parent.add(seg); if (k) seg.position.x = L;
    const tip = k === 4 ? [[L + .002, 0]] : [];
    const col = o.marks === 'points' || (o.marks === 'tabby' && k % 2) ? mark : (o.tailCol || coat);
    { const sm = cardPiece(shapeOf([[-.0015, -w0], [L + .0006, -w1], ...tip, [L + .0006, w1], [-.0015, w0]]), k === 4 && o.tailTip ? o.tailTip : col, T * .7, null, { cut: false }); sm.position.z = (k % 2) * .0005; seg.add(sm); }   // segments alternés : les joints ne scintillent pas
    tailSegs.push(seg); parent = seg;
  }
  // ---- la tête : crâne, joue, oreilles, museau, œil qui accroche la lune, moustaches
  const head = new THREE.Group(); head.position.set(.058, .016, 0); hip.add(head);
  const skull = smoothShape([[-.012, .002], [-.009, .01], [0, .0125], [.008, .009], [.0125, .002], [.0145, -.003], [.0125, -.0075], [.005, -.0105], [-.006, -.0095], [-.0125, -.004]], 36);
  head.add(cardPiece(skull, coat, T * 1.1));
  const earN = shapeOf([[-.0005, .0095], [.0035, .0215], [.0085, .0085]]), earF = shapeOf([[-.0095, .0075], [-.0075, .0195], [-.0015, .0105]]);
  { const m = cardPiece(earF, o.marks === 'points' ? mark : dark, T * .8); m.position.z = -.0012; head.add(m); }
  head.add(cardPiece(earN, o.marks === 'points' ? mark : coat, T * .8));
  both(head, shapeOf([[.0012, .0105], [.0034, .018], [.0066, .0098]]), o.earIn || '#d99a92', T * .55, .0006);
  both(head, ellipse(.009, -.0045, .006, .0042), o.muzzle || shade(belly, 1.04), T * .55, .0007);        // museau
  both(head, ellipse(-.004, -.0045, .0065, .005), shade(coat, .92), T * .55, .0006);                     // joue
  if (o.marks === 'points') both(head, ellipse(.006, -.002, .0085, .0072), mark, T * .55 + .0007, .0006);   // masque siamois
  if (o.marks === 'tuxedo') both(head, ellipse(.0095, -.006, .0055, .0042), '#f2eee6', T * .55 + .0007, .0006);
  if (o.marks === 'tabby') for (let k = 0; k < 3; k++) both(head, rect(-.006 + k * .003, .0075, -.0048 + k * .003, .0115), mark, T * .55 + .0007, .0006);
  if (o.marks === 'calico') both(head, ellipse(-.004, .005, .006, .005), mark, T * .55 + .0007, .0006);
  both(head, shapeOf([[.0128, -.0012], [.0152, -.002], [.0138, -.0042]]), o.nose || '#c97a7a', T * .55 + .0014, .0006);   // truffe
  both(head, rect(.0098, -.0072, .0128, -.0066), '#2a2224', T * .55 + .0014, .0004);                    // bouche
  // l'œil : amande colorée qui brille un peu la nuit, pupille en fente, reflet ; et l'œil fermé (sommeil)
  const eyeMat = paperMat(o.eye || '#c9c23a', { emissive: new THREE.Color(o.eye || '#c9c23a'), emissiveIntensity: .35 });
  const eyeOpen = new THREE.Group(), eyeShut = new THREE.Group(); head.add(eyeOpen, eyeShut);
  both(eyeOpen, shapeOf([[.0015, .0028], [.0048, .0048], [.008, .0028], [.0048, .0006]]), o.eye || '#c9c23a', T * .55 + .0007, .0006, eyeMat);
  both(eyeOpen, ellipse(.0052, .0028, .0007, .0019), '#121012', T * .55 + .0013, .0004);
  both(eyeOpen, circle(.0005, .0059, .0036), '#fffaf0', T * .55 + .0017, .0003);
  both(eyeShut, shapeOf([[.0015, .0028], [.0048, .0018], [.008, .0028], [.0048, .0012]]), '#2a2224', T * .55 + .0007, .0005);
  eyeShut.visible = false;
  uvScale(1);
  for (const sg of [1, -1]) for (let k = 0; k < 3; k++) rod(head, [.0105, -.0045 + k * .0011, sg * .002], [.026, -.0055 + k * .004 - .002, sg * (.004 + k * .0015)], .00028, o.whisker || '#f4efe4', { segs: 4 });
  if (o.collar) {                                                                                       // collier et grelot
    both(hip, shapeOf([[.05, .0145], [.0535, .0125], [.0535, -.004], [.05, -.006]]), o.collar, T / 2 + .0024, .0008);
    const bell = new THREE.Mesh(new THREE.SphereGeometry(.0028, 12, 8), bradMat); bell.position.set(.0545, -.006, 0); hip.add(bell);
  }
  relief({ body: hip, legs, head }); legs.forEach(l => bake(l.g)); bake(eyeOpen); bake(eyeShut);
  bake(head, { skip: [eyeOpen, eyeShut] });
  tailSegs.forEach((s, i) => bake(s, { skip: tailSegs.slice(i + 1, i + 2) }));
  bake(hip, { skip: [...legs.map(l => l.g), head, tailRoot] });
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  const tail = o.tail || 'question';
  return { g, pitch, hip, legs, head, tail: tailSegs, eyeOpen, eyeShut, s: o.scale || .7, tailKind: tail };
}

// formes de queue au repos (angle de la racine puis courbure de chaque segment, en radians)
const TAILS = {
  question: [1.75, .05, .25, .6, .95],     // Manet : le chat noir, queue dressée en point d'interrogation
  s: [2.25, -.35, -.3, .45, .55],          // Manet : le chat blanc, queue en S
  up: [1.55, .05, .1, .2, .35],
  low: [2.85, .2, .25, .2, .1],
};
// pose d'un chat (temps saccadé pour les gestes). mode : walk · trot · stand · sit · loaf · sleep · leap · climb · paw · play
export function poseCat(c, t, mode = 'stand', ph = 0, { look = 0, swish = 1 } = {}) {
  const ts = step12(t);
  const rate = mode === 'trot' ? 15 : mode === 'climb' ? 11 : 9, k = osc(ts, rate, ph), k2 = osc(ts, rate, ph + HALF);
  const moving = mode === 'walk' || mode === 'trot' || mode === 'climb';
  const amp = mode === 'trot' ? .62 : mode === 'climb' ? .7 : .42;
  let a = 0, hy = .027, headR = look, eyesShut = false;
  const tailRest = TAILS[mode === 'trot' ? 'up' : c.tailKind] || TAILS.question;
  let tailA = tailRest.slice();
  c.legs.forEach(l => { l.g.rotation.z = 0; l.g.scale.y = 1; l.g.position.y = -.0035; l.g.position.x = l.front ? .042 : -.004; });
  if (moving) {
    // diagonales : avant proche avec arrière lointain
    c.legs.forEach(l => { const sgn = (l.front ? 1 : -1) * l.side; l.g.rotation.z = sgn * k * amp; });
    hy += Math.abs(k2) * (mode === 'trot' ? .003 : .0015);
    headR += .05 * k2;
    tailA[0] += .12 * osc(ts, 2.4, ph) * swish;
  } else if (mode === 'stand') {
    tailA[0] += .18 * osc(ts, 1.3, ph) * swish; tailA[4] += .35 * osc(ts, 1.9, ph + 1) * swish;
    headR += .06 * osc(ts, .9, ph);
  } else if (mode === 'sit' || mode === 'play' || mode === 'paw') {
    a = .62; hy = .015;
    tailA = [Math.PI - a + .05, -.25, -.35, -.45, -.5];
    tailA[4] += .4 * osc(ts, 1.6, ph) * swish; tailA[3] += .2 * osc(ts, 1.1, ph + 2) * swish;
    headR = look - a + .1 + .05 * osc(ts, .7, ph);
  } else if (mode === 'loaf' || mode === 'sleep') {
    a = 0; hy = .0135; headR = look + (mode === 'sleep' ? .32 : .05);
    tailA = [Math.PI - .05, .3, .35, .4, .4];
    eyesShut = mode === 'sleep';
  } else if (mode === 'leap') {
    a = .05;
    tailA = [2.75, -.1, -.1, -.05, .1];
    headR = look - .05;
  }
  c.hip.rotation.z = a; c.hip.position.y = hy; c.head.rotation.z = headR;
  c.eyeOpen.visible = !eyesShut; c.eyeShut.visible = eyesShut;
  for (let i = 0; i < 5; i++) c.tail[i].rotation.z = tailA[i];
  if (mode === 'sit' || mode === 'play' || mode === 'paw') {
    for (const l of c.legs) {
      if (l.front) {   // pattes avant verticales, allongées jusqu'au sol (l'épaule est montée)
        l.g.position.set(.04, -.008, l.g.position.z);
        const sy = hy + .04 * Math.sin(a) - .008 * Math.cos(a);
        l.g.rotation.z = -a; l.g.scale.y = clamp(sy / .0245, .6, 1.6);
      } else { l.g.rotation.z = HALF - a - .15; l.g.scale.y = .62; }     // cuisse repliée, patte couchée vers l'avant
    }
    if (mode === 'paw') { const fl = c.legs.find(l => l.front && l.side > 0); fl.g.rotation.z = -a + 1.25 + .35 * osc(ts, 11, ph); fl.g.scale.y = .9; }
    if (mode === 'play') { const fl = c.legs.find(l => l.front && l.side > 0); fl.g.rotation.z = -a + 1.05 + .12 * osc(ts, 6, ph); fl.g.scale.y = .95; }
  } else if (mode === 'loaf' || mode === 'sleep') {
    for (const l of c.legs) { l.g.rotation.z = l.front ? 1.45 : -1.35; l.g.scale.y = .5; }
  } else if (mode === 'leap') {
    for (const l of c.legs) l.g.rotation.z = l.front ? -1.1 : 1.0;
  }
}

// chat-acteur : apparaît à t0 (se dresse comme un pantin), suit des clés [[t, [x, y, z]], ...] en coordonnées monde
// (y = surface sur laquelle il marche). La pose se déduit du mouvement ; pose(t, auto) la force ; face(t) → [x, z]
// regardé à l'arrêt ; heading(t) → angle forcé. gone : instant où il rentre (lucarne, tabatière) et disparaît.
// freeze : [t0, t1] pendant lequel tout geste est figé (les chats se changent en statues).
export function catActor(world, c, keys, t0, { pose, face, heading, ph = R(0, 6), gone = 1e6, freeze = null, look = () => 0, swish = 1, idle = 'sit', shut = null } = {}) {
  world.add(c.g);
  const pos = track(keys, x => x);
  const s = c.s;
  onUpdate(t => {
    const a = life(t, t0, t0 + .5), out = 1 - life(t, gone - .35, gone);      // replié quand il atteint l'ouverture, pas une fois dedans
   
    c.g.visible = a > 0 && out > 0;
    const tp = freeze && t >= freeze[0] && t < freeze[1] ? freeze[0] : t;
    const q0 = pos(t), q1 = pos(t + .08);
    const vx = q1[0] - q0[0], vy = q1[1] - q0[1], vz = q1[2] - q0[2], vh = Math.hypot(vx, vz) / .08, vv = vy / .08;
    c.g.position.set(q0[0], q0[1], q0[2]);
    const k = Math.max(.01, spring(a, 5, 12)) * Math.max(.01, out);
    c.g.scale.set(s, s * k, s);
    let m = Math.abs(vv) > .5 && vh < .05 ? 'climb' : Math.abs(vv) > .25 ? 'leap' : vh > .32 ? 'trot' : vh > .015 ? 'walk' : idle;
    const m2 = pose ? pose(tp, m) : null; if (m2) m = m2;
    if (heading) c.g.rotation.y = heading(t);
    else if (t > gone - .1) { const a = pos(gone - .25), b = pos(gone); c.g.rotation.y = -Math.atan2(b[2] - a[2], b[0] - a[0]); }      // il rentre : il garde son cap au lieu de se retourner dans l'ouverture
    else if (vh > .015) c.g.rotation.y = -Math.atan2(vz, vx);
    else if (face) { const [fx, fz] = face(t); c.g.rotation.y = -Math.atan2(fz - q0[2], fx - q0[0]); }
    // inclinaison : le long d'une pente, d'une gouttière, d'un saut
    c.pitch.rotation.z = m === 'climb' ? HALF * .92 : clamp(Math.atan2(vy, Math.max(vh * .08, 1e-4)) * (m === 'leap' ? .7 : 1), -.8, .8);
    if (m === 'climb') c.pitch.position.x = -.018; else c.pitch.position.x = 0;
    poseCat(c, tp, m, ph, { look: look(tp), swish });
    if (shut && shut(t)) { c.eyeOpen.visible = false; c.eyeShut.visible = true; }
  });
  return c;
}
// clés d'un saut en cloche de A à B (hauteur h au-dessus du plus haut des deux)
export function jumpKeys(ta, tb, A, B, h = .05, n = 6) {
  const out = [], top = Math.max(A[1], B[1]) + h;
  for (let i = 0; i <= n; i++) {
    const u = i / n, y = (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * (2 * top - (A[1] + B[1]) / 2) + u * u * B[1];
    out.push([lerp(ta, tb, u), [lerp(A[0], B[0], u), y, lerp(A[2], B[2], u)]]);
  }
  return out;
}

// ================================================================ maisons de ville
const glowCache = new Map();
export function glowMatFor(col) {
  if (!glowCache.has(col)) { const m = new THREE.MeshStandardMaterial({ color: 0x2b2633, emissive: new THREE.Color(col), emissiveIntensity: 0, roughness: .6 }); glowMats.push(m); glowCache.set(col, m); }
  return glowCache.get(col);
}
let brickMat = null;
export function bricks() {
  if (!brickMat) brickMat = printedMat(.1, .2, (c, w, h) => {
    c.fillStyle = '#9b4a37'; c.fillRect(0, 0, w, h);
    const bh = h / 22, bw = w / 3.2;
    for (let j = 0; j < 22; j++) for (let i = -1; i < 4; i++) {
      const x = i * bw + (j % 2 ? bw / 2 : 0), y = j * bh;
      c.fillStyle = ['#a45038', '#8e3f2e', '#b05a3e', '#974634'][(i * 7 + j * 3 + 20) % 4];
      c.fillRect(x + 2, y + 2, bw - 4, bh - 4);
    }
  }, { px: 128 });
  return brickMat;
}

// Une maison : façade avant en +z (vers la rue), faîtage selon x, pignons en x = ±w/2. Repère : (x, G, z), rot = 0.
// floors : étages (fenêtres à volets) ; lit : fenêtres allumées [[étage, colonne], …] ; flat : toit-terrasse de zinc
// à parapet. Renvoie de quoi poser les chats : ridgeY (faîtage, monde), slopeY(zw) (dessus du toit, monde), etc.
export function maison(world, o) {
  const { x, z, w, d, h, theta = .7, wall, roof, kind = 'slate', flat = false, parapet = .055, t0, shutter = '#3f6b4e', floors = 2, cols = 3,
    door = '#5a3b2a', chimneys = [], dormers = [], skylights = [], lit = [], skip = [], frontDeco, sideDeco, shop = null, gableWin = true } = o;
  const side = o.side || shade(wall, .9);
  const g = new THREE.Group(); g.position.set(x, G + .0008, z); world.add(g);
  const th = .011, L = layer(th);
  const rise = flat ? 0 : (d / 2) * Math.tan(theta);
  const slopeTh = .014;
  const fh = h / floors;
  const darkGlass = paperMat('#232842'), frameC = '#ece4d2';
  // plancher (caché sous les murs)
  const base = flatPiece(rect(-w / 2 + .01, -d / 2 + .01, w / 2 - .01, d / 2 - .01), '#6d6a66', .003, null, { cut: false }); g.add(base);
  onUpdate(t => { base.visible = t >= t0 - .1; });
  // fenêtre à volets : cadre, vitre (allumée ou non), petits bois, appui, volets ouverts à lames
  const window_ = (c, cx, cy, ww, hh, on, shut = true) => {
    const fr = cardPiece(rect(cx - ww / 2 - .006, cy - .006, cx + ww / 2 + .006, cy + hh + .006), frameC, .0016, null, { cut: false }); fr.position.z = L(0); c.add(fr);
    const gl = cardPiece(rect(cx - ww / 2, cy, cx + ww / 2, cy + hh), '#000', .0016, on ? glowMatFor(on === true ? 0xffb766 : on) : darkGlass, { cut: false }); gl.position.z = L(1); c.add(gl);
    const b1 = cardPiece(rect(cx - .0015, cy, cx + .0015, cy + hh), frameC, .0016, null, { cut: false }); b1.position.z = L(2); c.add(b1);
    const b2 = cardPiece(rect(cx - ww / 2, cy + hh * .58, cx + ww / 2, cy + hh * .58 + .003), frameC, .0016, null, { cut: false }); b2.position.z = L(3); c.add(b2);
    const sill = cardPiece(rect(cx - ww / 2 - .012, cy - .012, cx + ww / 2 + .012, cy - .004), shade(wall, .78), .006); sill.position.z = L(0) + .003; c.add(sill);
    if (cy > fh * .9 && R() < .4) {                    // jardinière fleurie sous l'appui
      const bx = cardPiece(rect(cx - ww / 2 - .006, cy - .03, cx + ww / 2 + .006, cy - .013), pick(['#5a7a4a', '#7a5a3a', '#4a5f7a']), .008); bx.position.z = L(0) + .008; c.add(bx);
      const fc = pick(['#d23b4c', '#e07aa0', '#e3b23c', '#f0ece0']);
      for (let i = 0; i < 7; i++) { const fl = cardPiece(circle(.0045, cx - ww / 2 + i * ww / 6, cy - .011 + R(-.002, .004)), i % 2 ? fc : '#4f7a44', .0016, null, { cut: false }); fl.position.z = L(0) + .0135; c.add(fl); }
    }
    if (shut) for (const sx of [-1, 1]) {
      const x0 = cx + sx * (ww / 2 + .008), x1 = x0 + sx * ww * .5;
      const sh = cardPiece(rect(Math.min(x0, x1), cy - .002, Math.max(x0, x1), cy + hh + .002), shutter, .0018, null, { cut: false }); sh.position.z = L(0); c.add(sh);
      for (let k = 1; k < 7; k++) { const sl = cardPiece(rect(Math.min(x0, x1) + .002, cy + k * hh / 7 - .0008, Math.max(x0, x1) - .002, cy + k * hh / 7 + .0008), shade(shutter, .75), .0008, null, { cut: false }); sl.position.z = L(1); c.add(sl); }
    }
  };
  const isLit = (f, k) => lit.some(([a, b]) => a === f && b === k);
  // ---------------- façades (avant et arrière) : fenêtres à volets par étage, cordons, porte au rez-de-chaussée
  const facade = (c, isFront) => {
    c.add(cardPiece(rect(-w / 2, 0, w / 2, h), wall, th, null, { cut: false }));
    const soc = cardPiece(rect(-w / 2, 0, w / 2, .03), shade(wall, .7), .003, null, { cut: false }); soc.position.z = L(0); c.add(soc);   // soubassement
    for (let f = 1; f < floors; f++) { const cb = cardPiece(rect(-w / 2, f * fh - .004, w / 2, f * fh + .006), shade(wall, .82), .004, null, { cut: false }); cb.position.z = L(0) + .001; c.add(cb); }
    const cor = cardPiece(rect(-w / 2 - .004, h - .016, w / 2 + .004, h), shade(wall, .7), .008, null, { cut: false }); cor.position.z = L(0) + .003; c.add(cor);   // corniche
    // chaînages d'angle en pierre de taille, harpés
    for (const sx of [-1, 1]) for (let y = .032, k = 0; y < h - .03; y += .034, k++) {
      const qw = k % 2 ? .022 : .036, x0 = sx * (w / 2 - .002), x1 = sx * (w / 2 - .002 - qw);
      const q = cardPiece(rect(Math.min(x0, x1), y, Math.max(x0, x1), y + .028), shade(wall, 1.1), .0016, null, { cut: false }); q.position.z = L(2); c.add(q);
    }
    // reprises d'enduit entre les fenêtres (papier déchiré d'un ton voisin)
    for (let f = 0; f < floors; f++) for (let k = 1; k < cols; k++) {
      if (R() < .45) continue;
      const px = -w / 2 + k * w / cols + R(-.02, .02), py = f * fh + fh * R(.25, .7), pr = R(.018, .032);
      const pts = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; pts.push([px + Math.cos(a) * pr * R(.7, 1.3), py + Math.sin(a) * pr * R(.5, 1.1)]); }
      const pm = cardPiece(shapeOf(pts), shade(wall, R(.86, 1.08)), .0008, null, { torn: true }); pm.position.z = th / 2 + .0005; c.add(pm);
    }
    // descente d'eau de zinc, colliers
    if (o.pipe !== false && (isFront || R() < .5)) { const px = (R() < .5 ? -1 : 1) * (w / 2 - .055); rod(c, [px, .01, L(0) + .008], [px, h + .002, L(0) + .008], .0055, '#6d757f', { segs: 8 }); for (let y = .08; y < h; y += .1) rod(c, [px, y, L(0) + .001], [px, y, L(0) + .012], .0018, '#3a3d42'); }
    const ww = Math.min(.075, w / cols * .42), hh = Math.min(.12, fh * .5);
    for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) {
      const cx = -w / 2 + (k + .5) * w / cols;
      if (f === 0 && isFront && shop && k === 1) continue;
      if (f === 0 && k === Math.floor(cols / 2) && isFront && !shop) {      // la porte
        const dw = Math.min(.05, ww * .75), dh = fh * .72;
        const dr = cardPiece(rect(cx - dw, .03, cx + dw, .03 + dh), door, .0018, null, { cut: false }); dr.position.z = L(0); c.add(dr);
        const tr = cardPiece(rect(cx - dw - .006, .03 + dh, cx + dw + .006, .03 + dh + .01), shade(wall, .75), .003, null, { cut: false }); tr.position.z = L(0) + .002; c.add(tr);
        for (const sx of [-1, 1]) { const p = cardPiece(rect(cx + sx * dw * .5 - dw * .35, .05, cx + sx * dw * .5 + dw * .35, .03 + dh * .45), shade(door, .8), .001, null, { cut: false }); p.position.z = L(1); c.add(p); }
        const knob = cardPiece(circle(.0035, cx + dw * .6, .03 + dh * .5), '#d4ad55', .001, null, { cut: false }); knob.position.z = L(2); c.add(knob);
        continue;
      }
      window_(c, cx, f * fh + fh * .3, ww, hh, isLit(f, k) && isFront ? true : (!isFront && isLit(f, k + 10)));
    }
  };
  const frontKeep = [];
  if (!skip.includes('back')) hingeUp(g, 0, 0, -d / 2 + th / 2, Math.PI, t0, c => { facade(c, false); });
  for (const s of [1, -1]) {
    const nm = s > 0 ? 'right' : 'left';
    if (skip.includes(nm)) continue;
    hingeUp(g, s * (w / 2 - th / 2), 0, 0, s * HALF, t0 + .1 + (s > 0 ? .06 : 0), c => {
      const apex = flat ? h + parapet * .5 : h + rise - slopeTh / Math.cos(theta) - .004;
      const pts = flat ? [[-d / 2 + th, 0], [d / 2 - th, 0], [d / 2 - th, h], [-d / 2 + th, h]] : [[-d / 2 + th, 0], [d / 2 - th, 0], [d / 2 - th, h], [0, apex], [-d / 2 + th, h]];
      const wsh = shapeOf(pts);
      for (const [hx, hy, hw, hh] of (o.holes?.[nm] || [])) wsh.holes.push(new THREE.Path([[hx - hw / 2, hy], [hx - hw / 2, hy + hh], [hx + hw / 2, hy + hh], [hx + hw / 2, hy]].map(([a, b]) => new THREE.Vector2(a, b))));
      c.add(cardPiece(wsh, side, th, null, { cut: false }));
      const soc = cardPiece(rect(-d / 2 + th, 0, d / 2 - th, .03), shade(side, .7), .003, null, { cut: false }); soc.position.z = L(0); c.add(soc);
      if (sideDeco && sideDeco[nm]) return sideDeco[nm](c, L, { d, h, rise, th }) || [];
      if (gableWin) for (let f = 0; f < floors; f++) window_(c, 0, f * fh + fh * .3, Math.min(.06, d * .1), Math.min(.1, fh * .45), false, true);
      if (!flat && gableWin) {                                                           // œil-de-bœuf du grenier
        const r = Math.min(.03, rise * .18), cy = h + rise * .35;
        const ring = cardPiece(circle(r + .006, 0, cy), frameC, .0016, null, { cut: false }); ring.position.z = L(0); c.add(ring);
        const gl = cardPiece(circle(r, 0, cy), '#000', .0016, darkGlass, { cut: false }); gl.position.z = L(1); c.add(gl);
      }
    });
  }
  if (!skip.includes('front')) hingeUp(g, 0, 0, d / 2 - th / 2, 0, t0 + .28, c => { facade(c, true); return frontDeco ? frontDeco(c, L) || [] : []; });
  if (shop) shop(g, { w, d, h, fh, t0: t0 + .9 });
  const roofG = new THREE.Group(); g.add(roofG);
  const tops = [];
  let slopeY, ridgeY;
  if (!flat) {
    // ---------------- les deux pans, repliés depuis les égouts jusqu'au faîtage
    const W2 = w / 2 + .028, Ls = (d / 2) / Math.cos(theta), ov = .035, planes = [];
    for (const [sg, k] of [[1, 0], [-1, 1]]) {
      const f = makeHinge(roofG, 0, h, sg * (d / 2), 0, sg);
      f.add(flatPiece(rect(-W2, -ov, W2, Ls - .002), shade(roof, .85), slopeTh, null, { cut: false }));
      const lay = j => -(.0007 + j * .0011);
      if (kind === 'slate') {                                // ardoises : rangs à bord découpé, chaque rang recouvre le suivant
        const rows = Math.max(6, Math.round(Ls / .045));
        for (let j = 0; j < rows; j++) {
          const y0 = -ov + j * (Ls + ov) / rows, y1 = Math.min(Ls - .004, y0 + (Ls + ov) / rows + .012), n = Math.round(2 * W2 / .032), sw = 2 * W2 / n;
          const pts = [[-W2, y1]];
          for (let s2 = 0; s2 < n; s2++) { const xa = -W2 + s2 * sw; pts.push([xa, y0 + .006], [xa + sw * .15, y0], [xa + sw * .85, y0], [xa + sw, y0 + .006]); }
          pts.push([W2, y1]);
          const m = flatPiece(shapeOf(pts), j % 2 ? roof : shade(roof, .84), .001, null, { cut: false }); m.position.y = lay(j); f.add(m);
          const ln = flatPiece(rect(-W2, y0 + .006, W2, y0 + .0085), shade(roof, .55), .0004, null, { cut: false }); ln.position.y = lay(j) - .0012; f.add(ln);
        }
      } else if (kind === 'tile') {                          // tuiles : rangs ondulés et couvre-joints
        const rows = Math.max(5, Math.round(Ls / .05));
        for (let j = 0; j < rows; j++) {
          const y0 = -ov + j * (Ls + ov) / rows, y1 = Math.min(Ls - .004, y0 + (Ls + ov) / rows + .01), n = Math.round(2 * W2 / .028), sw = 2 * W2 / n;
          const pts = [[-W2, y1]];
          for (let s2 = 0; s2 < n; s2++) { const xa = -W2 + s2 * sw; for (let q = 0; q <= 5; q++) { const an = Math.PI + q / 5 * Math.PI; pts.push([xa + sw / 2 + Math.cos(an) * sw / 2, y0 + .008 + Math.sin(an) * .008]); } }
          pts.push([W2, y1]);
          const m = flatPiece(shapeOf(pts), j % 2 ? roof : shade(roof, .86), .001, null, { cut: false }); m.position.y = lay(j); f.add(m);
        }
        // tuiles canal : couvre-joints en demi-tourillons, de l'égout au faîtage
        for (let xa = -W2 + .02; xa < W2 - .01; xa += .034) rod(f, [xa, lay(rows + 1) - .003, ov - .006], [xa, lay(rows + 1) - .003, -(Ls - .01)], .0045, shade(roof, 1.08), { segs: 6 });
      } else {                                              // zinc : joints debout de l'égout au faîtage (Manet)
        const n = Math.round(2 * W2 / .05);
        for (let s2 = 1; s2 < n; s2++) { const xa = -W2 + s2 * 2 * W2 / n; const m = flatPiece(rect(xa - .0022, -ov + .004, xa + .0022, Ls - .006), shade(roof, 1.15), .003, null, { cut: false }); m.position.y = lay(0) - .003; f.add(m); }
      }
      const gut = flatPiece(rect(-W2, -ov, W2, -ov + .012), '#5b6068', .004, null, { cut: false }); gut.position.y = kind === 'tile' ? -.0175 : -.0078; f.add(gut);   // gouttière de zinc
      bake(f); planes.push({ f, k });
    }
    const ridge = new THREE.Group(); roofG.add(ridge);
    const rc = new THREE.Mesh(new THREE.BoxGeometry(w + .056, .012, .024), paperMat(kind === 'tile' ? shade(roof, .8) : '#5a6170')); rc.position.y = h + rise + .002; rc.castShadow = rc.receiveShadow = true; ridge.add(rc);
    const tEnd = t0 + 1.25;
    onUpdate(t => {
      for (const { f, k } of planes) { const p = life(t, t0 + .75 + k * .18, t0 + 1.3 + k * .18); f.parent.visible = p > 0; f.rotation.x = (Math.PI - theta) * easeInOut(p); }
      const q = life(t, tEnd + .3, tEnd + .6); ridge.visible = q > 0; ridge.position.y = .1 * (1 - easeOut(q));
    });
    slopeY = zw => G + h + Math.max(0, d / 2 - Math.abs(zw - z)) * Math.tan(theta);
    ridgeY = G + h + rise + .009;
  } else {
    // ---------------- toit-terrasse de zinc : la plaque tombe, les joints debout, le parapet se lève
    const top = new THREE.Group(); top.position.y = h; g.add(top);
    top.add(flatPiece(rect(-w / 2, -d / 2, w / 2, d / 2), '#7e8792', .008, null, { cut: false }));
    for (let xs = -w / 2 + .06; xs < w / 2 - .03; xs += .07) { const s2 = flatPiece(rect(xs - .002, -d / 2 + .03, xs + .002, d / 2 - .03), '#a3abb5', .0026, null, { cut: false }); s2.position.y = .008; top.add(s2); }
    bake(top); dropIn(top, t0 + .95, .5, .5, .03);
    const ps = [['front', 0, d / 2 - .004, 0, w], ['back', 0, -d / 2 + .004, Math.PI, w], ['left', -w / 2 + .004, 0, -HALF, d], ['right', w / 2 - .004, 0, HALF, d]];
    ps.forEach(([nm, px, pz, ry, len], i) => {
      if ((o.noParapet || []).includes(nm)) return;
      hingeUp(g, px, h + .008, pz, ry, t0 + 1.3 + i * .08, c => {
        c.add(cardPiece(rect(-len / 2, 0, len / 2, parapet), shade(wall, .92), .008, null, { cut: false }));
        const cap = cardPiece(rect(-len / 2 - .004, parapet - .008, len / 2 + .004, parapet + .004), '#8d949c', .014, null, { cut: false }); c.add(cap);
      }, { dur: .5 });
    });
    slopeY = () => G + h + .0106;
    ridgeY = G + h + .0106;
  }
  // ---------------- souches de cheminée en brique, chapeau, pots de terre (Manet) ou mitron à chapeau (Steinlen)
  chimneys.forEach(([lx, lz, kindC = 'pots'], i) => {
    const yb = flat ? h + .008 : h + Math.max(0, d / 2 - Math.abs(lz)) * Math.tan(theta);
    const cg = new THREE.Group(); cg.position.set(lx, yb - .03, lz); g.add(cg);
    const sw = .075, sd = .055, sh = .19;
    const box = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sd), bricks()); box.position.y = sh / 2; box.castShadow = box.receiveShadow = true; cg.add(box);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(sw + .012, .012, sd + .012), paperMat('#cfc6b6')); cap.position.y = sh + .006; cap.castShadow = true; cg.add(cap);
    const potM = paperMat('#c0673f'), potTop = [];
    if (kindC === 'pots') for (let k = 0; k < 2; k++) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(.009, .012, .045, 12), potM); pot.position.set(-.017 + k * .034, sh + .034, 0); pot.castShadow = true; cg.add(pot);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(.0115, .0115, .005, 12), potM); rim.position.set(-.017 + k * .034, sh + .056, 0); cg.add(rim);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(.0075, 12), paperMat('#1b1514')); hole.rotation.x = -HALF; hole.position.set(-.017 + k * .034, sh + .0587, 0); cg.add(hole);
      potTop.push([-.017 + k * .034, sh + .06]);
    } else {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .05, 12), paperMat('#6b6f76')); pipe.position.y = sh + .037; cg.add(pipe);
      const hat = new THREE.Mesh(new THREE.ConeGeometry(.024, .022, 12), paperMat('#585c63')); hat.position.y = sh + .074; hat.castShadow = true; cg.add(hat);
      for (const a of [0, HALF, Math.PI, -HALF]) rod(cg, [Math.cos(a) * .009, sh + .06, Math.sin(a) * .009], [Math.cos(a) * .015, sh + .066, Math.sin(a) * .015], .0012, '#585c63');
      potTop.push([0, sh + .08]);
    }
    bake(cg);
    const tc = (flat ? t0 + 1.6 : t0 + 1.9) + i * .12;
    onUpdate(t => { const p = life(t, tc, tc + .45); cg.visible = p > 0; cg.scale.y = Math.max(.01, spring(p)); });
    tops.push({ x: x + lx + potTop[0][0], y: G + yb - .03 + potTop[0][1], z: z + lz, top: G + yb - .03 + sh + .012 });
  });
  // ---------------- lucarnes sur le pan avant : petite façade à fenêtre, joues triangulaires, chapeau à deux pans
  const dorm = dormers.map(([lx, opt = {}], i) => {
    const zf = d / 2 - .075, yb = h + (d / 2 - zf) * Math.tan(theta), hd = .1, wd = .1;
    const zb = d / 2 - (hd + (yb - h)) / Math.tan(theta);       // là où le chapeau rejoint le toit
    const dg = new THREE.Group(); dg.position.set(lx, yb, zf); g.add(dg);
    const inner = new THREE.Group(); dg.add(inner);
    const cw = opt.wall || '#ece4d2';
    const face = cardPiece(rect(-wd / 2, 0, wd / 2, hd), cw, .008, null, { cut: false }); inner.add(face);
    const gl = cardPiece(rect(-.026, .016, .026, .078), '#000', .0016, opt.lit ? glowMatFor(0xffb766) : darkGlass, { cut: false }); gl.position.z = .005; inner.add(gl);
    const fr = cardPiece(shapeOf([[-.032, .01], [.032, .01], [.032, .084], [-.032, .084], [-.032, .01], [-.026, .016], [-.026, .078], [.026, .078], [.026, .016], [-.026, .016]]), '#f3ece0', .0016, null, { cut: false }); fr.position.z = .0052; inner.add(fr);
    for (const sx of [-1, 1]) {
      const cheek = cardPiece(shapeOf([[0, 0], [zf - zb, hd - .002], [0, hd]]), shade(cw, .85), .006, null, { cut: false });
      cheek.rotation.y = HALF; cheek.position.x = sx * (wd / 2 - .003); inner.add(cheek);
    }
    const capRise = .05, capL = Math.hypot(wd / 2 + .012, capRise) + .004, capA = Math.atan2(capRise, wd / 2 + .012);
    for (const sx of [-1, 1]) {
      const pl = new THREE.Mesh(new THREE.BoxGeometry(capL, .008, zf - zb + .03), paperMat(opt.roof || roof));
      pl.position.set(sx * (wd / 2 + .012) / 2, hd + capRise / 2 + .004, -(zf - zb) / 2 + .012); pl.rotation.z = -sx * capA; pl.castShadow = true; inner.add(pl);
    }
    const tri = cardPiece(shapeOf([[-wd / 2 - .008, hd], [wd / 2 + .008, hd], [0, hd + capRise]]), shade(cw, .95), .006, null, { cut: false }); tri.position.z = .002; inner.add(tri);
    // battant ouvrant (le chat sort) : charnière verticale à gauche
    const leaf = new THREE.Group(); leaf.position.set(-.026, .016, .0075); inner.add(leaf);
    const lf = cardPiece(rect(0, 0, .052, .062), '#2a2f4a', .002, null, { cut: false }); leaf.add(lf);
    const lfr = cardPiece(shapeOf([[0, 0], [.052, 0], [.052, .062], [0, .062], [0, 0], [.005, .005], [.005, .057], [.047, .057], [.047, .005], [.005, .005]]), '#f3ece0', .0024, null, { cut: false }); leaf.add(lfr);
    leaf.visible = !!opt.open;
    bake(inner, { skip: [leaf] }); bake(leaf);
    const td = t0 + 2.0 + i * .14;
    onUpdate(t => {
      const p = life(t, td, td + .5); dg.visible = p > 0; dg.scale.y = Math.max(.01, spring(p));
      if (opt.open) leaf.rotation.y = -2.2 * opt.open(t);
    });
    return { g: dg, sill: [x + lx, G + yb + .012, z + zf + .02], world: [x + lx, G + yb, z + zf] };
  });
  // ---------------- tabatières : châssis de fonte vitré posé sur le pan, couvercle qui se soulève
  const sky = skylights.map(([lx, lz, opt = {}], i) => {
    const sgn = Math.sign(lz) || 1, yb = flat ? h + .009 : h + Math.max(0, d / 2 - Math.abs(lz)) * Math.tan(theta);
    const sg = new THREE.Group(); sg.position.set(lx, yb + .0012, lz); sg.rotation.x = flat ? 0 : sgn * theta; g.add(sg);
    const fw = opt.w || .085, fd = opt.d || .07;
    const fr = flatPiece(shapeOf([[-fw / 2, -fd / 2], [fw / 2, -fd / 2], [fw / 2, fd / 2], [-fw / 2, fd / 2], [-fw / 2, -fd / 2], [-fw / 2 + .008, -fd / 2 + .008], [-fw / 2 + .008, fd / 2 - .008], [fw / 2 - .008, fd / 2 - .008], [fw / 2 - .008, -fd / 2 + .008], [-fw / 2 + .008, -fd / 2 + .008]]), '#3c3f45', .007, null, { cut: false }); sg.add(fr);
    const hole = flatPiece(rect(-fw / 2 + .008, -fd / 2 + .008, fw / 2 - .008, fd / 2 - .008), '#000', .002, opt.lit ? glowMatFor(0xffa860) : paperMat('#14151c'), { cut: false }); sg.add(hole);
    const lid = new THREE.Group(); lid.position.set(0, .007, -fd / 2 * (flat ? 1 : 1)); sg.add(lid);       // charnière en haut de pente
    const glass = flatPiece(rect(-fw / 2, -fd, fw / 2, 0), '#5a6f8c', .004, paperMat('#7d93b4', { roughness: .35, transparent: true, opacity: .82 }), { cut: false });
    lid.add(glass);
    const lidFr = flatPiece(shapeOf([[-fw / 2, -fd], [fw / 2, -fd], [fw / 2, 0], [-fw / 2, 0], [-fw / 2, -fd], [-fw / 2 + .006, -fd + .006], [-fw / 2 + .006, -.006], [fw / 2 - .006, -.006], [fw / 2 - .006, -fd + .006], [-fw / 2 + .006, -fd + .006]]), '#2f3237', .005, null, { cut: false }); lidFr.position.y = .002; lid.add(lidFr);
    bake(sg, { skip: [lid] }); bake(lid);
    const ts = t0 + 2.1 + i * .1;
    onUpdate(t => {
      const p = life(t, ts, ts + .4); sg.visible = p > 0; sg.scale.setScalar(Math.max(.01, spring(p)));
      lid.rotation.x = opt.open ? -1.15 * opt.open(t) : 0;
    });
    const wy = G + yb + .006, wz = z + lz;
    return { g: sg, lid, at: [x + lx, wy, wz] };
  });
  return { g, x, z, w, d, h, rise, theta, ridgeY, slopeY, chimneys: tops, dormers: dorm, skylights: sky, front: z + d / 2, back: z - d / 2, wall, roofG };
}

// ================================================================ lanternes et marché
// lanterne de papier plissé (globe sur armature de bambou) avec son propre allumage : on(t) ∈ [0, 1]
export function lanterne(parent, x, y, z, { col = '#d23b2c', r = .018, h = .032, glow = '#ffb060', on = () => 0, peak = 2.2 } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(col), emissive: new THREE.Color(glow), emissiveIntensity: 0, roughness: .85 });
  const prof = []; for (let k = 0; k <= 8; k++) { const u = k / 8; prof.push(new THREE.Vector2(r * (.5 + .5 * Math.sin(Math.PI * u)), -h + u * h)); }
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 14), m); body.castShadow = false; g.add(body);
  const capM = paperMat('#1e1a18');
  for (const yy of [-h, 0]) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * .52, r * .52, .004, 12), capM); cap.position.y = yy; g.add(cap); }
  for (let k = 1; k < 4; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r * (.5 + .5 * Math.sin(Math.PI * k / 4)) + .0005, .0005, 4, 16), capM); ring.rotation.x = HALF; ring.position.y = -h + k * h / 4; g.add(ring); }
  const tassel = cardPiece(rect(-.0015, -h - .012, .0015, -h), '#e3b23c', .001, null, { cut: false }); g.add(tassel);
  onUpdate(t => { m.emissiveIntensity = peak * on(t) * dayAmount(t); });
  return { g, mat: m };
}
// guirlande : cordon en chaînette entre deux points, lanternes accrochées ; renvoie les points de la chaînette
export function catenary(A, B, sag, n = 16) {
  const out = []; for (let i = 0; i <= n; i++) { const u = i / n; out.push([lerp(A[0], B[0], u), lerp(A[1], B[1], u) - sag * 4 * u * (1 - u), lerp(A[2], B[2], u)]); }
  return out;
}
// store rayé (repris de « L'Éclair de 22 h 04 ») : lés de papier alternés en pente, qui se déplient depuis la façade
export function awning(parent, { x = 0, y, z, w, depth = .07, slope = .45, cols = ['#b8372c', '#f1ece0'], open = t => 1 }) {
  const piv = new THREE.Group(); piv.position.set(x, y, z); parent.add(piv);
  const n = Math.max(4, Math.round(w / .022)), sw = w / n;
  uvScale(4);
  for (let k = 0; k < n; k++) {
    const x0 = -w / 2 + k * sw;
    const m = flatPiece(rect(x0, -depth, x0 + sw, 0), cols[k % cols.length], .0025, null, { cut: false });
    m.position.y = (k % 2) * .0007; piv.add(m);
    const v = cardPiece(shapeOf([[x0, 0], [x0 + sw, 0], [x0 + sw, -.013], [x0 + sw / 2, -.02], [x0, -.013]]), cols[k % cols.length], .0018, null, { cut: false });
    v.position.set(0, (k % 2) * .0007, depth + .0012 + (k % 2) * .0012); piv.add(v);
  }
  uvScale(1);
  bake(piv);
  onUpdate(t => { const p = open(t); piv.visible = p > .001; piv.rotation.x = -HALF + (HALF + slope) * spring(p, 4, 9); });
  return piv;
}

// flèche d'ardoise : quatre triangles à charnières sur le haut des murs d'une tour carrée de côté a, qui se referment
export function spire(parent, { y, a, hgt, col, t0, dur = .8 }) {
  const g = new THREE.Group(); g.position.y = y; parent.add(g);
  const ap = a / 2 + .02, sl = Math.hypot(ap, hgt), fin = Math.PI - Math.atan2(hgt, ap), folds = [];
  for (let i = 0; i < 4; i++) {
    const an = i * HALF, nx = Math.sin(an), nz = Math.cos(an);
    const f = makeHinge(g, nx * ap, 0, nz * ap, nx, nz);
    f.add(flatPiece(shapeOf([[-ap, 0], [ap, 0], [0, sl]]), i % 2 ? col : shade(col, .9), .012, null, { cut: false }));
    const rows = 9;
    for (let j = 0; j < rows; j++) {
      const y0 = j * sl / rows, y1 = y0 + sl / rows * .55, hw = v => ap * (1 - v / sl) - .004;
      if (hw(y1) < .006) break;
      const m = flatPiece(shapeOf([[-hw(y0), y0], [hw(y0), y0], [hw(y1), y1], [-hw(y1), y1]]), shade(col, j % 2 ? .82 : 1.12), .0012, null, { cut: false }); m.position.y = -.0018; f.add(m);
    }
    bake(f); folds.push(f);
  }
  onUpdate(t => folds.forEach((f, i) => { const p = life(t, t0 + i * .1, t0 + dur + i * .1); f.parent.visible = p > 0; f.rotation.x = fin * easeInOut(p); }));
  return { g, top: y + hgt };
}
