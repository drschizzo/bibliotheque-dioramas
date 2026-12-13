// Briques de « Cassini-Huygens » : papier imprimé (étiquettes, anneaux), étiquettes sur tige de laiton,
// perruques et rabats du XVIIe siècle pour les pantins, lunette astronomique sur trépied.
import { THREE, TEX, life, spring, onUpdate, cardPiece, rect, shapeOf, paperMat, bake, uvScale, rod, group } from 'diorama';

// papier imprimé : un dessin sur canvas, multiplié par le grain du papier (l'encre boit dans les fibres)
export function printedMat(w, h, draw, { px = 512, rough = .86, side = THREE.FrontSide } = {}) {
  const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.max(8, Math.round(px * h / w));
  const c = cv.getContext('2d'); draw(c, cv.width, cv.height);
  c.globalCompositeOperation = 'multiply'; c.drawImage(TEX.albedoCanvas, 0, 0, cv.width, cv.height); c.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  return new THREE.MeshPhysicalMaterial({ map: tx, normalMap: TEX.normal, normalScale: new THREE.Vector2(.45, .45), roughness: rough, sheen: .3, sheenColor: new THREE.Color(0xfff6e8), side });
}

// étiquette : petite carte crème imprimée à l'encre (recto et verso), sur une tige de laiton plantée dans un pied.
// Le repère : base en (0, 0, 0), carte dans le plan XY. Renvoie le groupe (à poser puis à faire se dresser avec popUp).
export function label(text, { w = .2, h = .06, post = .05, ink = '#2a2433', paper = '#efe6d0', font = 'italic 600' } = {}) {
  const g = new THREE.Group();
  const draw = (c, W, H) => {
    c.fillStyle = paper; c.fillRect(0, 0, W, H);
    c.strokeStyle = ink; c.lineWidth = H * .04; c.strokeRect(H * .07, H * .07, W - H * .14, H * .86);
    c.lineWidth = H * .015; c.strokeRect(H * .13, H * .13, W - H * .26, H * .74);
    c.fillStyle = ink; c.font = `${font} ${Math.round(H * .5)}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, W / 2, H * .54);
  };
  uvScale(5);
  const card = cardPiece(rect(-w / 2, 0, w / 2, h), paper, .004); card.position.y = post; g.add(card);
  uvScale(1);
  const mat = printedMat(w, h, draw, { px: 512 });
  for (const sg of [1, -1]) {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w * .94, h * .88), mat);
    face.position.set(0, post + h / 2, sg * .0026); face.rotation.y = sg > 0 ? 0 : Math.PI; face.receiveShadow = true; g.add(face);
  }
  rod(g, [0, 0, 0], [0, post + .004, -.003], .0018, '#c9a24c', { metal: true });
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(.012, .014, .004, 16), paperMat('#b38a3a')); foot.position.y = .002; g.add(foot);
  bake(g, { skip: [] });
  return g;
}

// détail collé sur les deux faces d'un pantin (la pièce se voit des deux côtés)
function both(parent, shp, col, z0, th = .0012) {
  for (const sg of [1, -1]) { const m = cardPiece(shp, col, th, null, { cut: false }); m.position.z = sg * (z0 + th / 2); parent.add(m); }
}
// perruque bouclée du XVIIe siècle : grande masse qui tombe sur les épaules, festonnée de boucles
export function periwig(p, color = '#4a3324', { long = .05 } = {}) {
  const head = p.g.userData.head; if (!head) return;
  uvScale(6);
  const pts = [];
  const n = 22;
  for (let k = 0; k <= n; k++) {             // contour : du front, par-dessus le crâne, jusqu'aux épaules, boucles festonnées
    const a = Math.PI * .1 + k / n * Math.PI * 1.0, r = .0215 + .0012 * Math.sin(k * 1.9);
    pts.push([-.004 + Math.cos(a) * r, .002 + Math.sin(a) * r * 1.02]);
  }
  for (let k = 0; k <= 8; k++) pts.push([-.024 + .0018 * Math.sin(k * 1.7) + k * .0007, -.004 - k * long / 8]);   // coulée de boucles derrière
  pts.push([-.011, -.004 - long], [-.007, -.014], [-.004, -.006], [.012, .016]);
  both(head, shapeOf(pts), color, .0045, .0011);   // entre les cheveux (.00275) et le bras (.00375 – .00825) : aucune face commune
  for (let k = 0; k < 6; k++) both(head, new THREE.Shape().absarc(-.02 + (k % 2) * .005, -.008 - k * long / 6, .0038, 0, Math.PI * 2), k % 2 ? color : '#' + new THREE.Color(color).multiplyScalar(.78).getHexString(), .0059, .0007);
  uvScale(1);
}
// rabat (grand col blanc plat, à la hollandaise)
export function fallingCollar(p, color = '#f3eee2') {
  uvScale(6);
  both(p.body, shapeOf([[-.012, .109], [.013, .109], [.017, .1], [.011, .093], [.002, .097], [-.009, .094], [-.014, .1]]), color, .0068, .0008);
  uvScale(1);
}

// lunette astronomique de laiton et de carton sur trépied de bois ; `aim` = direction (vecteur unitaire) vers la cible,
// `eye` = point de l'oculaire (repère du groupe parent). Renvoie le groupe.
export function spyglass(parent, eye, aim, { len = .24, tube = '#5b3a26', band = '#c9a24c', legs = '#7a5634' } = {}) {
  const g = group(parent);
  const A = new THREE.Vector3(...eye), D = new THREE.Vector3(...aim).normalize(), B = A.clone().addScaledVector(D, len);
  const mid = A.clone().addScaledVector(D, len * .34);
  // tube en trois tirages qui s'emboîtent : le plus gros devant
  const seg = (a, b, r0, r1, col) => {
    const L = a.distanceTo(b), m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, L, 18, 1), paperMat(col));
    m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); m.castShadow = true; g.add(m); return m;
  };
  const p1 = A.clone().addScaledVector(D, len * .18), p2 = A.clone().addScaledVector(D, len * .5);
  seg(A, p1, .0042, .0045, '#3a2a1e'); seg(p1, p2, .0058, .0062, tube); seg(p2, B, .0076, .0082, tube);
  for (const f of [.18, .5, .97]) { const q = A.clone().addScaledVector(D, len * f); seg(q.clone().addScaledVector(D, -.004), q.clone().addScaledVector(D, .004), .0072 + f * .003, .0072 + f * .003, band); }
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.0074, 18), new THREE.MeshPhysicalMaterial({ color: 0x1b2a3a, roughness: .12, metalness: .2 }));
  lens.position.copy(B).addScaledVector(D, .0012); lens.lookAt(B.clone().add(D)); g.add(lens);
  // trépied : trois pieds de bois vers le sol depuis la fourche, sous le tube
  const fork = mid.clone(); fork.y -= .012;
  rod(g, [mid.x, mid.y - .004, mid.z], [fork.x, fork.y, fork.z], .0022, band, { metal: true });
  for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + .4; rod(g, [fork.x, fork.y, fork.z], [fork.x + Math.cos(a) * .05, 0, fork.z + Math.sin(a) * .05], .0024, legs); }
  bake(g, { skip: [] });
  return g;
}
// jabot de dentelle (posé assez haut au-dessus des revers pour ne pas scintiller)
export function jabot(p, color = '#f6f1e4') {
  uvScale(6);
  both(p.body, shapeOf([[.005, .106], [.012, .101], [.009, .097], [.0125, .093], [.009, .089], [.005, .091]]), color, .0024 + .0024, .0007);
  // cravate nouée autour du cou : elle couvre la jointure tête-corps (deux papiers de peau dans le même plan)
  both(p.body, shapeOf([[-.0075, .1035], [.0085, .1035], [.0095, .111], [.008, .1185], [-.006, .1185], [-.0085, .111]]), color, .0027, .0006);
  uvScale(1);
}
