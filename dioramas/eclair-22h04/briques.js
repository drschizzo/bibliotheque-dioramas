// Briques de « L'Éclair de 22 h 04 » : papier imprimé (enseignes, cadrans), cartes qui se dressent sur charnière,
// façades de grand-rue à fausse corniche (années 1950) et stores rayés qui se déplient.
import {
  THREE, TEX, life, spring, easeInOut, onUpdate, cardPiece, flatPiece, rect, shapeOf, paperMat, shade, bake, glowMats, uvScale, dropIn, blockers, groundUnder,
} from 'diorama';

const HALF = Math.PI / 2;

// papier imprimé : un dessin sur canvas, multiplié par le grain du papier (encre absorbée par les fibres).
// glow : couleur d'émission (enseigne au néon, marquise de cinéma) allumée avec LOOK.glow comme les fenêtres.
export function printedMat(w, h, draw, { px = 512, glow = null, rough = .86 } = {}) {
  const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.max(8, Math.round(px * h / w));
  const c = cv.getContext('2d'); draw(c, cv.width, cv.height);
  c.globalCompositeOperation = 'multiply'; c.drawImage(TEX.albedoCanvas, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const m = new THREE.MeshPhysicalMaterial({ map: tx, normalMap: TEX.normal, normalScale: new THREE.Vector2(.45, .45), roughness: rough, sheen: .3, sheenColor: new THREE.Color(0xfff6e8), side: THREE.DoubleSide });
  if (glow) { m.emissive = new THREE.Color(glow); m.emissiveMap = tx; m.emissiveIntensity = 0; glowMats.push(m); }
  return m;
}
// feuille imprimée rectangulaire (centrée), dans le plan XY, face vers +z
export function printedPlane(w, h, draw, opts) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), printedMat(w, h, draw, opts));
  m.receiveShadow = true; return m;
}
// disque imprimé (cadran)
export function printedDisc(r, draw, opts) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), printedMat(2 * r, 2 * r, draw, opts));
  m.receiveShadow = true; return m;
}

// carte qui se dresse sur sa charnière : `build(c)` remplit un groupe dont le repère est la carte debout
// (x le long de la charnière, y vers le haut, +z vers l'extérieur). Couchée vers l'extérieur avant t0, elle se relève
// avec un rebond de carton. Le contenu statique est cuit ; `keep` = sous-groupes animés à ne pas cuire.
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
export function layer(th) { return k => th / 2 + .0006 + k * .0026; }

// façade de grand-rue (brique, corniche, vitrines, étage) : boîte de quatre murs à charnières, toit-terrasse qui tombe,
// et `front(c, L)` pour décorer la façade (L(k) = profondeur de la couche k). Avant = +z local.
export function building(world, { x, z, y, w, d, h, parapet = .06, rot = 0, t0, wall, side, roof = '#4b4748', front, back, upper = true, glow = 0xffc27a, hole = null, vent: hasVent = true, upperY = null }) {
  const g = new THREE.Group(); g.position.set(x, (y ?? groundUnder(x, z, w, d, rot)) + .001, z); g.rotation.y = rot; world.add(g);
  blockers.push({ x, z, r: Math.max(w, d) * .62 });
  const th = .01, L = layer(th), sideC = side || shade(wall, .86);
  // le plancher
  const base = flatPiece(rect(-w / 2, -d / 2, w / 2, d / 2), '#8d8579', .003); g.add(base);
  onUpdate(t => { base.visible = t >= t0 - .2; });
  // arrière et côtés d'abord, la façade en dernier (elle porte le décor)
  hingeUp(g, 0, 0, -d / 2 + th / 2, Math.PI, t0, c => {
    c.add(cardPiece(rect(-w / 2, 0, w / 2, h), sideC, th));
    if (back) back(c, L);
    else for (let k = 0; k < Math.max(1, Math.round(w / .2)); k++) { const wx = -w / 2 + (k + .5) * w / Math.max(1, Math.round(w / .2)); const f = cardPiece(rect(wx - .022, h * .55, wx + .022, h * .55 + .05), '#000', .002, glowMatFor(glow), { cut: false }); f.position.z = L(0); c.add(f); }
  });
  for (const s of [1, -1]) hingeUp(g, s * (w / 2 - th / 2), 0, 0, s * HALF, t0 + .1 + (s > 0 ? .05 : 0), c => {
    c.add(cardPiece(rect(-d / 2 + th, 0, d / 2 - th, h - .0005), sideC, th));
    const band = cardPiece(rect(-d / 2 + th, h - .03, d / 2 - th, h - .018), shade(sideC, .8), .0016, null, { cut: false }); band.position.z = L(0); c.add(band);
  });
  const fr = hingeUp(g, 0, 0, d / 2 - th / 2, 0, t0 + .3, c => {
    c.add(cardPiece(shapeOf([[-w / 2, 0], [w / 2, 0], [w / 2, h + parapet * .6], [w * .18, h + parapet * .6], [w * .12, h + parapet], [-w * .12, h + parapet], [-w * .18, h + parapet * .6], [-w / 2, h + parapet * .6]]), wall, th));
    // corniche en saillie et chaperon du parapet
    const cor = cardPiece(rect(-w / 2 - .006, h - .004, w / 2 + .006, h + .012), shade(wall, .72), .006); cor.position.z = L(0) + .002; c.add(cor);
    if (upper) {   // fenêtres d'étage à guillotine, appuis clairs
      const n = Math.max(2, Math.round(w / .16));
      for (let k = 0; k < n; k++) {
        const wx = -w / 2 + (k + .5) * w / n;
        const uy = upperY ?? h * .6;
        const fr2 = cardPiece(rect(wx - .026, uy - .004, wx + .026, uy + .066), '#e9e1cf', .0016, null, { cut: false }); fr2.position.z = L(0); c.add(fr2);
        const gl = cardPiece(rect(wx - .02, uy, wx + .02, uy + .06), '#000', .0016, glowMatFor(glow), { cut: false }); gl.position.z = L(1); c.add(gl);
        const bar = cardPiece(rect(wx - .02, uy + .028, wx + .02, uy + .032), '#e9e1cf', .0016, null, { cut: false }); bar.position.z = L(2); c.add(bar);
        const sill = cardPiece(rect(wx - .03, uy - .01, wx + .03, uy - .003), '#d8cfbd', .004); sill.position.z = L(0) + .002; c.add(sill);
      }
    }
    return front ? front(c, L) : [];
  });
  // toit-terrasse : tombe une fois les murs levés, avec son édicule et sa bouche d'aération
  const top = new THREE.Group(); top.position.y = h; g.add(top);
  const R0 = [-w / 2 + .001, w / 2 - .001, -d / 2 + .001, d / 2 - .02];
  // flatPiece : forme (x, y) couchée en (x, -z) ; rectangle du plan (x0..x1, z0..z1) → rect(x0, -z1, x1, -z0)
  const slab = (x0, x1, z0, z1) => { if (x1 - x0 > .005 && z1 - z0 > .005) top.add(flatPiece(rect(x0, -z1, x1, -z0), roof, .006)); };
  if (hole) {   // trémie (une tour traverse le toit)
    const [hx0, hx1, hz0, hz1] = hole;
    slab(R0[0], hx0, R0[2], R0[3]); slab(hx1, R0[1], R0[2], R0[3]); slab(hx0, hx1, R0[2], hz0); slab(hx0, hx1, hz1, R0[3]);
  } else slab(...R0);
  if (hasVent) { const vent = new THREE.Mesh(new THREE.BoxGeometry(.05, .035, .05), paperMat('#7b7470')); vent.position.set(-w * .25, .023, -d * .2); vent.castShadow = true; top.add(vent); }
  bake(top); dropIn(top, t0 + 1.0, .5, .5, .03);
  return { g, front: fr, h, w, d };
}
const glowCache = new Map();
export function glowMatFor(col) {
  if (!glowCache.has(col)) { const m = new THREE.MeshStandardMaterial({ color: 0x2b2633, emissive: new THREE.Color(col), emissiveIntensity: 0, roughness: .6 }); glowMats.push(m); glowCache.set(col, m); }
  return glowCache.get(col);
}

// store rayé : lés de papier alternés, en pente, qui se déplient depuis la façade (pivot sur la façade, saillie vers +z)
export function awning(parent, { x = 0, y, z, w, depth = .07, slope = .45, cols = ['#b8372c', '#f1ece0'], t0 }) {
  const piv = new THREE.Group(); piv.position.set(x, y, z); parent.add(piv);
  const n = Math.max(4, Math.round(w / .022)), sw = w / n;
  uvScale(4);
  for (let k = 0; k < n; k++) {
    const x0 = -w / 2 + k * sw;
    const m = flatPiece(rect(x0, -depth, x0 + sw, 0), cols[k % cols.length], .0025, null, { cut: false });   // s'étend vers +z
    m.position.y = (k % 2) * .0007; piv.add(m);
    const v = cardPiece(shapeOf([[x0, 0], [x0 + sw, 0], [x0 + sw, -.013], [x0 + sw / 2, -.02], [x0, -.013]]), cols[k % cols.length], .0018, null, { cut: false });   // lambrequin festonné
    v.position.set(0, (k % 2) * .0007, depth + .0012 + (k % 2) * .0012); piv.add(v);
  }
  uvScale(1);
  bake(piv);
  onUpdate(t => { const p = life(t, t0, t0 + .7); piv.visible = p > 0; piv.rotation.x = -HALF + (HALF + slope) * spring(p, 4, 9); });
  return piv;
}
