// LE MARCHÉ DES CHATS — conte original. Les toits d'une vieille ville, une nuit de pleine lune.
//
// RÉCIT EN TROIS TEMPS (lisible sans paroles)
//  1. Minuit sonne au clocher : les chats sortent des lucarnes, des tabatières et de la gouttière, traversent la ruelle
//     sur la corde à linge et ouvrent leur marché sur le toit de zinc ; les lanternes s'allument une à une.
//  2. Un volet claque : un bourgeois en bonnet de nuit se penche, bougie levée. Tout le marché se fige en statues, les
//     lanternes s'éteignent (seule la phalène continue de voleter). Il ne voit rien, caresse sa chatte Neige qui dort
//     « comme chaque nuit » sur les caisses sous sa fenêtre, bâille et referme.
//  3. Le marché repart. Le coq chante, l'aube rosit : chacun rentre par où il est venu. Ne reste que Neige, endormie.
//
// ICONOGRAPHIE (images regardées)
//  - Édouard Manet, « Le Rendez-vous des chats », lithographie, 1868 (MFA Boston ; NYPL) : un toit de zinc à joints
//    debout, des souches de cheminée carrées coiffées de pots de terre cylindriques, un chat noir à la queue dressée en
//    point d'interrogation face à un chat blanc à la queue en S. → le toit-terrasse du marché est en zinc à joints
//    debout, les souches ont leurs pots, et le couple de Manet tient son rendez-vous sur le faîtage voisin.
//  - Théophile-Alexandre Steinlen, « Apothéose des chats », 1905 : une foule de chats de toutes robes envahit les toits
//    de Montmartre sous une énorme pleine lune où se découpe un chat noir assis ; des moulins sur la butte, des
//    tabatières vitrées sur les pans d'ardoise, une cheminée à chapeau. → la lune porte la silhouette d'un chat noir,
//    les moulins tournent sur la butte au loin, les chats sortent par des tabatières, mitrons à chapeau.
//  - Steinlen, « Tournée du Chat Noir », affiche, 1896 : la silhouette noire, le dos rond, l'œil jaune.
//  - Hiroshige, « Asakusa, rizières et fête de Torinomachi » (Cent vues d'Edo n° 101, 1857, Met) : le chat assis sur
//    l'appui de la fenêtre, de dos, qui regarde la nuit. → Neige, la chatte du bourgeois, sous sa fenêtre.
//  - « Hey diddle diddle, the cat and the fiddle » (comptine, Caldecott 1882) : le chat violoneux.
//
// SYNOPSIS DE BOUCLE (temps de scène ; joué TL.slow = 1,6 fois plus lentement à l'écran)
//  0.0 –  6.4  le livre (toile bleu nuit, or) s'ouvre, gravure des toits, introduction, la double page se dresse
//  5.6 – 15.0  construction : les pavés se posent, la ruelle se déroule ; la butte aux moulins et les toits lointains se
//              dressent, la lune monte ; les maisons se plient mur par mur, les pans de toit se rabattent sur les
//              égouts, souches et lucarnes se lèvent ; le clocher se monte et sa flèche se referme ; le toit-terrasse
//              tombe, son parapet se dresse, les étals et les mâts des guirlandes se posent ; Neige dort sur ses caisses
// 15.0 – 16.0  l'aiguille rejoint midi ; 16.0 la cloche sonne, les pigeons s'envolent
// 16.2 – 18.8  les chats arrivent : lucarne de gauche (Minuit, le chat noir), tabatière (la Pie), trappe du toit
//              (poissonnier, mercière, marchande de lune, chaton), gouttière (le violoneux), corde à linge (Gris)
// 17.2 – 18.8  les stores se déplient, les lanternes s'allument une à une
// 18.8 – 21.6  le marché : la balance pèse le poisson, la mercière tricote, Neige achète un bocal de clair de lune,
//              le violoneux joue, le chaton chasse la phalène, le rendez-vous de Manet sur le faîtage voisin
// 21.6 – 24.9  le volet s'ouvre : tout se fige, les lanternes s'éteignent ; le bourgeois lève sa bougie, caresse Neige,
//              bâille, referme
// 24.9 – 26.6  les lanternes se rallument, le marché repart ; Gris emporte son poisson ; le chaton bondit
// 26.6 – 29.8  le coq chante sur la charrette ; l'aube rosit, la lune descend ; les stores se replient, les lanternes
//              s'éteignent, chacun rentre ; Neige se rendort
// 30.0 – 33.0  la page du sol se relève et presse les toits ; page de fin (« Fin »), gravure, le livre se referme
//
// MICRO-ÉVÉNEMENTS : le chat noir découpé dans la lune ; les ailes des moulins ; le gros matou endormi contre la
// cheminée tiède (et sa fumée) ; le linge qui bat sur la corde ; les pigeons en origami qui tournent autour du
// clocher ; la phalène autour de la lanterne ; la pelote rouge ; le couple de Manet ; le coq sur la charrette ;
// le réverbère et la crèmerie.
import {
  THREE, TL, timeline, LOOK, seed, R, pick, clamp, lerp, prog, smooth, mod, easeInOut, easeOut, spring, step12, cyc, osc, life, track, dayAmount,
  world, G, paperMat, shade, jitter, flatPiece, cardPiece, shapeOf, rect, circle, symBlob, blob, uvScale,
  group, onUpdate, dropIn, popUp, blockers, popupBook, groundPiece, groundAt, scatter, ribbon, skyTheatre, paperSmoke, bake, patches, litter,
  rod, tornPiece, origamiBird, puppet, posePuppet, barnAnimal, run, bookShots, BOOK, popTree, rule, bradMat, hillLayers,
} from 'diorama';
import meta from './diorama.json' with { type: 'json' };
import {
  HALF, chat, poseCat, catActor, jumpKeys, maison, lanterne, catenary, awning, spire, printedMat, printedPlane, printedDisc, glowMatFor, smoothShape,
} from './briques.js';

timeline({ press: [30, 33] });
seed(20261213);

// ---------------------------------------------------------------- le livre : gravures et emblème
const INK = '#2a2230';
function engraveRoofs(c, x, y, w, h, ink) {        // page de titre : les toits sous la lune, un chat sur le faîtage
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.6;
  for (let yy = y + 6; yy < y + h * .62; yy += 9) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }   // ciel en trame
  const mx = x + w * .7, my = y + h * .26, mr = h * .16;
  c.fillStyle = '#efe6d3'; c.beginPath(); c.arc(mx, my, mr + 10, 0, Math.PI * 2); c.fill();
  c.fillStyle = ink; c.lineWidth = 2.4; c.beginPath(); c.arc(mx, my, mr, 0, Math.PI * 2); c.stroke();
  // silhouette des toits : pignons, souches à pots, clocher
  const base = y + h * .62;
  c.beginPath(); c.moveTo(x, y + h);
  const prof = [[0, .6], [.08, .48], [.16, .6], [.2, .6], [.2, .4], [.24, .3], [.28, .4], [.28, .6], [.34, .52], [.42, .6], [.5, .5], [.58, .6], [.62, .56], [.72, .56], [.72, .5], [.75, .5], [.75, .56], [.8, .56], [.88, .47], [.96, .58], [1, .58]];
  for (const [u, v] of prof) c.lineTo(x + u * w, y + v * h);
  c.lineTo(x + w, y + h); c.closePath(); c.fill();
  c.fillStyle = '#efe6d3';
  for (let k = 0; k < 26; k++) { const wx = x + w * (.04 + (k * 37 % 92) / 100), wy = y + h * (.68 + (k * 53 % 26) / 100); c.fillRect(wx, wy, 8, 11); }   // fenêtres allumées
  // le chat sur le faîtage, de profil, queue en point d'interrogation
  c.fillStyle = ink; const cx = x + w * .46, cy = y + h * .53, s = h * .06;
  c.beginPath(); c.ellipse(cx, cy - s * .55, s * 1.1, s * .5, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(cx + s * 1.05, cy - s * 1.0, s * .42, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(cx + s * .8, cy - s * 1.25); c.lineTo(cx + s * .9, cy - s * 1.7); c.lineTo(cx + s * 1.1, cy - s * 1.3); c.moveTo(cx + s * 1.15, cy - s * 1.3); c.lineTo(cx + s * 1.35, cy - s * 1.7); c.lineTo(cx + s * 1.45, cy - s * 1.15); c.fill();
  c.lineWidth = s * .22; c.beginPath(); c.moveTo(cx - s, cy - s * .6); c.quadraticCurveTo(cx - s * 1.7, cy - s * 1.6, cx - s * 1.1, cy - s * 2.2); c.quadraticCurveTo(cx - s * .7, cy - s * 2.5, cx - s * .9, cy - s * 2.0); c.stroke();
  for (const dx of [-.7, -.4, .5, .8]) c.fillRect(cx + dx * s, cy - s * .3, s * .16, s * .55);
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function engraveNeige(c, x, y, w, h, ink) {        // page de fin : Neige endormie sur ses caisses, volets clos, petit jour
  c.save(); c.strokeStyle = c.fillStyle = ink; c.lineWidth = 1.6;
  for (let k = 0; k < 14; k++) { c.beginPath(); c.moveTo(x + w * .18, y + h * .08); const a = .25 + k * .09; c.lineTo(x + w * .18 + Math.cos(a) * w, y + h * .08 + Math.sin(a) * w); c.stroke(); }   // rayons du matin
  c.fillStyle = '#efe6d3'; c.fillRect(x + w * .52, y + h * .1, w * .4, h * .55); c.fillStyle = ink;
  c.lineWidth = 3; c.strokeRect(x + w * .52, y + h * .1, w * .4, h * .55);
  for (const sx of [.52, .72]) { for (let k = 1; k < 11; k++) { c.beginPath(); c.moveTo(x + w * sx + 6, y + h * (.1 + k * .05)); c.lineTo(x + w * (sx + .2) - 6, y + h * (.1 + k * .05)); c.stroke(); } }
  c.beginPath(); c.moveTo(x + w * .72, y + h * .1); c.lineTo(x + w * .72, y + h * .65); c.stroke();
  // les caisses
  const by = y + h * .72; c.lineWidth = 2.4;
  for (const [bx, bw, bh] of [[.12, .5, .14], [.18, .4, .12]]) { const yy = bh === .14 ? by + h * .12 : by; c.strokeRect(x + w * bx, yy, w * bw, h * bh); for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x + w * bx, yy + k * h * bh / 4); c.lineTo(x + w * (bx + bw), yy + k * h * bh / 4); c.stroke(); } }
  // Neige en boule : dos rond, tête posée, queue autour
  c.fillStyle = '#efe6d3'; c.lineWidth = 2.6;
  c.beginPath(); c.ellipse(x + w * .38, by - h * .06, w * .14, h * .065, 0, Math.PI, 0); c.lineTo(x + w * .52, by); c.lineTo(x + w * .24, by); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(x + w * .5, by - h * .045, h * .045, 0, Math.PI * 2); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x + w * .48, by - h * .08); c.lineTo(x + w * .49, by - h * .115); c.lineTo(x + w * .51, by - h * .085); c.stroke();
  c.beginPath(); c.moveTo(x + w * .515, by - h * .045); c.quadraticCurveTo(x + w * .525, by - h * .035, x + w * .535, by - h * .045); c.stroke();
  c.beginPath(); c.moveTo(x + w * .25, by - h * .01); c.quadraticCurveTo(x + w * .3, by + h * .02, x + w * .44, by - h * .005); c.stroke();
  c.fillStyle = ink; c.beginPath(); c.arc(x + w * .46, by - h * .012, 4, 0, Math.PI * 2); c.fill();   // grelot
  c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.restore();
}
function emblemCat(c, cx, cy, r, col) {            // tête de chat dans un croissant de lune, médaillon
  c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = r * .03;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = r * .012; c.beginPath(); c.arc(cx, cy, r * .92, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(cx - r * .08, cy, r * .62, 0, Math.PI * 2); c.arc(cx + r * .14, cy - r * .1, r * .55, 0, Math.PI * 2, true); c.fill('evenodd');
  const hx = cx + r * .2, hy = cy + r * .1, hr = r * .26;
  c.beginPath(); c.arc(hx, hy, hr, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(hx - hr * .95, hy - hr * .3); c.lineTo(hx - hr * .8, hy - hr * 1.5); c.lineTo(hx - hr * .1, hy - hr * .85); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(hx + hr * .95, hy - hr * .3); c.lineTo(hx + hr * .8, hy - hr * 1.5); c.lineTo(hx + hr * .1, hy - hr * .85); c.closePath(); c.fill();
  c.globalCompositeOperation = 'destination-out';
  for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(hx + sx * hr * .38, hy - hr * .05, hr * .2, hr * .1, 0, 0, Math.PI * 2); c.fill(); }
  c.globalCompositeOperation = 'source-over';
  c.font = `italic ${Math.round(r * .17)}px Georgia, serif`; c.textAlign = 'center'; c.fillText('minuit', cx, cy + r * .72);
  c.restore();
}
popupBook({
  title: meta.titre, subtitle: meta.sousTitre,
  intro: 'À minuit, quand l’horloge sonne, les chats de la ville montent sur les toits et ouvrent leur marché aux lanternes.',
  cloth: meta.livre.toile, gold: meta.livre.or, ground: '#9ea2b8', emblem: emblemCat, frontispiece: engraveRoofs,
  fin: {
    title: 'Fin',
    text: `Au premier rayon, il ne reste sur le toit de zinc qu’une arête de poisson et un bout de laine rouge.

Monsieur Anselme ouvre ses volets et trouve Neige endormie sur ses caisses, comme chaque matin. Il ne remarque pas la poussière de lune restée sur ses moustaches.

Si votre chat dort toute la journée, ne le grondez pas : il a eu une longue nuit de marché.`,
    caption: 'Neige, au petit jour, sous la fenêtre de Monsieur Anselme.',
    illustration: engraveNeige,
  },
});

// ---------------------------------------------------------------- les pavés, collés sur la page
groundPiece({ pts: symBlob(4.7, 3.25), color: '#4f5470', second: { pts: blob(0, .1, 4.1, 2.8, 120, .6, 7.7), color: '#6c7089' } });
patches(70, [-4.2, 4.2, -2.6, 2.9], ['#767a92', '#5f6480', '#828499', '#6a6c84', '#8b8da0'], 6.2, { size: [.12, .3], accept: (x, z) => (x / 4.1) ** 2 + (z / 2.8) ** 2 < 1 });
// la ruelle et la placette : rangs de pavés
const lane = ribbon([[-4.2, .35], [-2.6, .35], [-1.2, .38], [0, .4], [1.3, .36], [2.8, .33], [4.2, .33]], { width: () => .62, color: '#868aa0', t0: 6.4, t1: 7.6, thick: .006 });
{ const L = lane.pts.map(p => [p.x + p.nx * (p.w + .006), p.z + p.nz * (p.w + .006)]), Rr = lane.pts.map(p => [p.x - p.nx * (p.w + .006), p.z - p.nz * (p.w + .006)]).reverse(); hillLayers.push({ pts: [...L, ...Rr], top: lane.top + .0006 }); }   // la rue devient une couche du sol : les pavés se posent dessus
litter(260, [-4.1, 4.1, -.2, 1.0], 7.4, { colors: ['#9a9db0', '#7c8098', '#a9abbd', '#6e7189', '#8f91a6'], size: [.012, .022], accept: (x, z) => lane.dist(x, z) < .26 });
litter(160, [-1.6, 1.0, -.3, 2.3], 7.6, { colors: ['#9a9db0', '#7c8098', '#a9abbd', '#6e7189'], size: [.014, .024], accept: (x, z) => !(z < .7 && lane.dist(x, z) < .3) });

// ---------------------------------------------------------------- le ciel de minuit : lune, étoiles, toits lointains, la butte et ses moulins
const sky = skyTheatre({
  t0: 7.0, skyGlow: .32, sky: ['#10142f', '#1a2250', '#2a3571', '#46508d', '#77699b'], ranges: [], washes: false, stars: 340,
  sun: { color: '#f3e7bb', rays: null, pos: [2.45, 2.75] }, clouds: 2, cloudCol: ['#4d5687', '#6a6f9c'],
});
{ // le chat noir assis découpé dans la lune (Steinlen) : sur un bout de faîtage et une souche lointaine
  uvScale(3);
  const sil = new THREE.Group(); sil.position.set(0, -.18, .016); sky.sun.add(sil);
  sil.add(cardPiece(shapeOf([[-.42, -.06], [-.2, -.03], [.1, -.03], [.42, -.06], [.42, -.3], [-.42, -.3]]), '#151424', .008));
  sil.add(cardPiece(rect(-.3, -.05, -.22, .1), '#151424', .008));
  sil.add(cardPiece(smoothShape([[.02, -.03], [-.02, .06], [0, .14], [.04, .2], [.03, .26], [.06, .31], [.08, .27], [.11, .27], [.13, .31], [.14, .25], [.13, .2], [.15, .12], [.16, .04], [.17, -.03]], 48), '#151424', .008));
  sil.add(cardPiece(smoothShape([[.0, 0], [-.06, .02], [-.1, .08], [-.08, .12], [-.05, .09], [-.06, .05], [-.01, .02]], 30), '#151424', .007));
  bake(sil); uvScale(1);
}
const ZB = BOOK.Zg;
function backCard(pts, col, z, tk, extra) {           // lointain en carte qui se dresse devant le ciel
  const g = group(); g.position.set(0, .001, z);
  g.add(cardPiece(shapeOf(pts), col, .02));
  const keep = extra ? extra(g) : [];
  bake(g, { skip: keep });
  onUpdate(t => { const p = life(t, tk, tk + .9); g.visible = p > 0; g.rotation.x = -HALF * (1 - spring(p, 5, 9)); });
  return g;
}
{ // la butte et ses deux moulins (Steinlen), ailes qui tournent lentement
  const hill = [[-5.9, 0], [-5.9, .55]]; for (let k = 0; k <= 30; k++) { const u = k / 30, xx = lerp(-5.9, -.4, u); hill.push([xx, .55 + 1.05 * Math.pow(Math.sin(Math.PI * u), 1.4) + .03 * Math.sin(u * 40)]); } hill.push([-.4, 0]);
  const mills = [];
  backCard(hill, '#2c3263', ZB + .22, 7.6, g => {
    for (const [mx, s] of [[-3.7, 1], [-2.55, .85]]) {
      const top = .55 + 1.05 * Math.pow(Math.sin(Math.PI * (mx + 5.9) / 5.5), 1.4) - .04;
      const tw = cardPiece(shapeOf([[-.09 * s, 0], [.09 * s, 0], [.06 * s, .34 * s], [0, .41 * s], [-.06 * s, .34 * s]]), '#242853', .014); tw.position.set(mx, top, .016); g.add(tw);
      const win = cardPiece(rect(-.018 * s, .15 * s, .018 * s, .2 * s), '#000', .004, glowMatFor(0xffb35a)); win.position.set(mx, top, .025); g.add(win);
      const sails = new THREE.Group(); sails.position.set(mx, top + .33 * s, .035); g.add(sails); rod(g, [mx, top + .33 * s, .018], [mx, top + .33 * s, .036], .012 * s, '#2a2948');   // l'axe des ailes sort de la tour
      for (let i = 0; i < 4; i++) {
        const arm = new THREE.Group(); arm.rotation.z = i * HALF; sails.add(arm);
        arm.add(cardPiece(rect(-.006 * s, 0, .006 * s, .36 * s), '#3b3a5c', .006));
        const lattice = cardPiece(shapeOf([[.006 * s, .07 * s], [.07 * s, .08 * s], [.07 * s, .35 * s], [.006 * s, .35 * s]]), '#4b4a72', .004); lattice.position.z = .004; arm.add(lattice);
        for (let k = 0; k < 5; k++) { const bar = cardPiece(rect(.006 * s, (.1 + k * .055) * s, .07 * s, (.104 + k * .055) * s), '#2a2948', .003); bar.position.z = .008; arm.add(bar); }
      }
      mills.push(sails);
    }
    return mills;
  });
  mills.forEach(m => bake(m));
  onUpdate(t => mills.forEach((m, i) => { m.rotation.z = -cyc(step12(t), 3 + i) * Math.PI * 2; }));
}
{ // les toits lointains de la ville : pignons, souches, un dôme
  const pts = [[-5.9, 0]]; let xx = -5.9;
  while (xx < 5.9) {
    const wd = R(.25, .55), hh = R(.38, .72);
    pts.push([xx, hh]); if (R() < .5) { pts.push([xx + wd * .5, hh + R(.1, .2)]); } if (R() < .45) { const cx = xx + wd * R(.2, .7); pts.push([cx - .03, hh], [cx - .03, hh + .12], [cx + .03, hh + .12], [cx + .03, hh]); }
    xx = Math.min(5.9, xx + wd); pts.push([xx, hh]);
  }
  pts.push([5.9, 0]);
  backCard(pts, '#353c6e', ZB + .55, 7.9, g => {
    for (let k = 0; k < 34; k++) { const wx = R(-5.6, 5.6), wy = R(.12, .34); const m = cardPiece(rect(wx - .012, wy, wx + .012, wy + .025), '#000', .004, glowMatFor(R() < .6 ? 0xffb766 : 0xffd38a), { cut: false }); m.position.z = .012; g.add(m); }
    const dome = cardPiece(smoothShape([[1.0, .7], [1.05, .95], [1.22, 1.1], [1.39, .95], [1.44, .7]], 30), '#3c4378', .016); dome.position.z = .004; g.add(dome);
    const tambour = cardPiece(rect(1.02, .3, 1.42, .76), '#3c4378', .012); tambour.position.z = -.003; g.add(tambour);     // le dôme repose sur la ville
    return [];
  });
}

// ---------------------------------------------------------------- les maisons
// rang du fond (faîtage selon x, façades sur la ruelle), au centre le grand toit-terrasse de zinc du marché
const WALLS = { rose: '#d89480', ocre: '#d9a85b', creme: '#e8d9b5', bleu: '#9fb6cb', menthe: '#9cc2a2', jaune: '#e2c271', lilas: '#b8a2c4' };
const SLATE = '#56607a', TILE = '#b5563d', ZINC = '#8b949f';
const B0 = maison(world, { x: -3.35, z: -.9, w: 1.0, d: .7, h: .42, theta: .7, wall: WALLS.ocre, roof: TILE, kind: 'tile', t0: 7.6, shutter: '#3d5f8c', lit: [[1, 0], [0, 2]], chimneys: [[.3, -.05]], cols: 3 });
const B1 = maison(world, { x: -2.35, z: -.9, w: 1.0, d: .7, h: .45, theta: .65, wall: WALLS.rose, roof: SLATE, kind: 'slate', t0: 7.9, shutter: '#3f6b4e', lit: [[1, 2]], chimneys: [[-.3, -.08, 'cowl']], skylights: [[.1, .15, { open: t => life(t, 16.9, 17.2) * (1 - life(t, 29.0, 29.3)) }]] });
const B2 = maison(world, { x: -1.325, z: -.9, w: 1.05, d: .7, h: .4, theta: .6, wall: WALLS.jaune, roof: TILE, kind: 'tile', t0: 8.2, shutter: '#a63a2e', lit: [[0, 0]], skip: ['right'],
  dormers: [[0, { lit: true, open: t => life(t, 16.1, 16.4) * (1 - life(t, 29.2, 29.5)) }]], chimneys: [[-.35, -.1]] });
const T = maison(world, { x: 0, z: -.9, w: 1.6, d: .95, h: .55, flat: true, wall: WALLS.creme, roof: ZINC, t0: 8.6, shutter: '#3f6b4e', floors: 3, cols: 5, pipe: false, lit: [[1, 1], [2, 3], [0, 4]],
  chimneys: [[-.68, -.33], [.3, -.36]],
  skylights: [[-.45, -.3, { w: .1, d: .08, lit: true, open: t => Math.max(life(t, 16.3, 16.6) * (1 - life(t, 18.2, 18.5)), life(t, 27.1, 27.4) * (1 - life(t, 29.5, 29.8))) }]] });   // les chats y redescendent l'un après l'autre, jusqu'à 29,5
const B3 = maison(world, { x: 1.225, z: -.9, w: .85, d: .75, h: .85, theta: .8, wall: WALLS.bleu, roof: SLATE, kind: 'slate', t0: 8.9, shutter: '#3d5f8c', floors: 3, lit: [[0, 2]], chimneys: [[.25, -.1, 'cowl'], [-.25, .05]],
  holes: { left: [[0, .64, .11, .13]] }, sideDeco: { left: () => [] } });
const B4 = maison(world, { x: 2.1, z: -.9, w: .9, d: .7, h: .6, theta: .7, wall: WALLS.menthe, roof: TILE, kind: 'tile', t0: 9.2, shutter: '#a63a2e', floors: 2, lit: [[1, 1]], skip: ['left'],
  skylights: [[-.1, .14, { open: t => Math.max(life(t, 17.4, 17.7) * (1 - life(t, 18.4, 18.7)), life(t, 27.3, 27.6) * (1 - life(t, 29.1, 29.4))) }]], chimneys: [[.3, -.06]] });   // (le chat blanc de Manet rentre après le noir)
const B5 = maison(world, { x: 3.05, z: -.9, w: 1.0, d: .7, h: .5, theta: .75, wall: WALLS.lilas, roof: SLATE, kind: 'slate', t0: 9.5, shutter: '#3f6b4e', lit: [[1, 0], [0, 1]], skip: ['left'], chimneys: [[-.2, -.05, 'cowl']], dormers: [[.25, { lit: true }]] });
// rang de devant (façades vers nous) : la crèmerie, la boulangerie
function shopFront(label, col, awnCols) {
  return (g, { w, d, h, fh, t0 }) => {
    const sg = new THREE.Group(); sg.position.set(0, 0, d / 2 + .0035); g.add(sg);
    const sw = Math.min(.42, w * .45);
    sg.add(cardPiece(rect(-sw / 2, .028, sw / 2, fh * .86), col, .006, null, { cut: false }));
    const gl = cardPiece(rect(-sw / 2 + .018, .05, sw / 2 - .018, fh * .66), '#000', .002, glowMatFor(0xffd89a), { cut: false }); gl.position.z = .004; sg.add(gl);
    for (let k = 1; k < 4; k++) { const m = cardPiece(rect(-sw / 2 + .018 + k * (sw - .036) / 4 - .002, .05, -sw / 2 + .018 + k * (sw - .036) / 4 + .002, fh * .66), shade(col, .8), .002, null, { cut: false }); m.position.z = .0065; sg.add(m); }
    const sign = printedPlane(sw - .02, fh * .16, (c, W, H) => { c.fillStyle = '#1d2236'; c.fillRect(0, 0, W, H); c.strokeStyle = '#d9b45e'; c.lineWidth = H * .06; c.strokeRect(H * .08, H * .08, W - H * .16, H - H * .16); c.fillStyle = '#e8c977'; c.font = `bold ${Math.round(H * .58)}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, W / 2, H * .55); }, { px: 512 });
    sign.position.set(0, fh * .76, .0045); sg.add(sign);
    // pots de lait (crèmerie) ou pains (boulangerie) dans la vitrine
    for (let k = 0; k < 6; k++) {
      const m = label === 'CRÈMERIE' ? cardPiece(shapeOf([[-.008, 0], [.008, 0], [.008, .022], [.004, .03], [-.004, .03], [-.008, .022]]), '#f6f2e8', .003) : cardPiece(smoothShape([[-.018, 0], [.018, 0], [.02, .008], [0, .014], [-.02, .008]], 16), '#c98a45', .003);
      m.position.set(-sw / 2 + .05 + k * (sw - .1) / 5, .055, .009); sg.add(m);
    }
    bake(sg, { skip: [sign] });
    onUpdate(t => { const p = life(t, t0, t0 + .5); sg.visible = p > 0; sg.scale.y = Math.max(.01, spring(p)); });
    const aw = new THREE.Group(); aw.position.set(0, 0, d / 2 + .004); g.add(aw);
    awning(aw, { y: fh * .9, z: 0, w: sw + .04, depth: .09, slope: .5, cols: awnCols, open: t => life(t, t0 + .4, t0 + 1.1) });
  };
}
const F1 = maison(world, { x: -3.1, z: 1.55, w: 1.0, d: .65, h: .4, theta: .7, wall: WALLS.creme, roof: TILE, kind: 'tile', t0: 9.8, shutter: '#3d5f8c', lit: [[1, 0], [1, 12]], chimneys: [[.25, .05]] });
const F2 = maison(world, { x: -2.1, z: 1.55, w: 1.0, d: .65, h: .36, theta: .72, wall: WALLS.bleu, roof: SLATE, kind: 'slate', t0: 10.1, shutter: '#a63a2e', lit: [[1, 2], [1, 11]], skip: ['left'], shop: shopFront('CRÈMERIE', '#3c5a7c', ['#2f5d8c', '#f1ece0']), chimneys: [[-.3, -.05]] });
const F3 = maison(world, { x: 1.55, z: 1.55, w: 1.1, d: .65, h: .42, theta: .7, wall: WALLS.rose, roof: TILE, kind: 'tile', t0: 10.4, shutter: '#3f6b4e', lit: [[1, 0]], shop: shopFront('BOULANGERIE', '#7a3b2c', ['#b8372c', '#f1ece0']), chimneys: [[.35, -.05, 'cowl']] });
const F4 = maison(world, { x: 2.65, z: 1.55, w: 1.1, d: .65, h: .38, theta: .72, wall: WALLS.jaune, roof: SLATE, kind: 'slate', t0: 10.7, shutter: '#3d5f8c', lit: [[1, 2]], skip: ['left'], chimneys: [[.1, -.05]], dormers: [[-.25, {}]] });
const F5 = maison(world, { x: 3.6, z: 1.55, w: .8, d: .65, h: .3, theta: .75, wall: WALLS.menthe, roof: TILE, kind: 'tile', t0: 11.0, shutter: '#a63a2e', skip: ['left'], cols: 2 });
blockers.push(...[B0, B1, B2, T, B3, B4, B5, F1, F2, F3, F4, F5].map(m => ({ x: m.x, z: m.z, r: Math.max(m.w, m.d) * .6 })));
paperSmoke(t => new THREE.Vector3(F4.chimneys[0].x, F4.chimneys[0].y, F4.chimneys[0].z), { t0: 12.0, count: 7, rise: .5, size: .026, color: '#c9c6d6', cycles: 9, drift: [-.22, .04] });
paperSmoke(t => new THREE.Vector3(B0.chimneys[0].x, B0.chimneys[0].y, B0.chimneys[0].z), { t0: 12.2, count: 6, rise: .45, size: .024, color: '#bdbacb', cycles: 8, drift: [-.2, .03] });
paperSmoke(t => new THREE.Vector3(F1.chimneys[0].x, F1.chimneys[0].y, F1.chimneys[0].z), { t0: 12.4, count: 6, rise: .45, size: .024, color: '#c6c3d4', cycles: 7, drift: [-.18, .05] });

// ---------------------------------------------------------------- le clocher : tour de pierre, horloge, cloche, flèche d'ardoise, coq doré
const TW = { x: -3.45, z: -2.35, a: .44, h: 1.3 };
const clock = { min: null, hour: null };
let bell = null;
{
  const g = new THREE.Group(); g.position.set(TW.x, G + .001, TW.z); world.add(g);
  const a = TW.a, th = .012, stone = '#b8ab95';
  const t0 = 9.6;
  for (let i = 0; i < 4; i++) {
    const ry = i * HALF, nx = Math.sin(ry), nz = Math.cos(ry);
    // carte de chaque face : mur plein jusqu'à 1,02, beffroi à baie en plein cintre au-dessus
    const hw = i % 2 ? a / 2 : a / 2 - th;   // les faces avant et arrière se glissent entre les faces latérales
    const sh = shapeOf([[-hw, -.0095], [hw, -.0095], [hw, TW.h], [-hw, TW.h]]);
    const arch = new THREE.Path(); arch.moveTo(-.085, 1.04); arch.lineTo(.085, 1.04); arch.lineTo(.085, 1.17); arch.absarc(0, 1.17, .085, 0, Math.PI, false); arch.lineTo(-.085, 1.04); sh.holes.push(arch);
    const face = new THREE.Group(); face.position.set(nx * (a / 2 - th / 2), 0, nz * (a / 2 - th / 2)); face.rotation.y = ry; g.add(face);
    const holder = new THREE.Group(); face.add(holder);
    holder.add(cardPiece(sh, i % 2 ? shade(stone, .9) : stone, th, null, { cut: false }));
    for (let k = 1; k < 13; k++) { const band = cardPiece(rect(-a / 2, k * .08 - .002, a / 2, k * .08 + .002), shade(stone, .8), .0012, null, { cut: false }); band.position.z = th / 2 + .0006; if (k * .08 < 1.0 || k * .08 > 1.28) holder.add(band); }   // assises
    const cor = cardPiece(rect(-a / 2 - .012, 1.0, a / 2 + .012, 1.025), shade(stone, .75), .01, null, { cut: false }); cor.position.z = th / 2 + .004; holder.add(cor);
    const cor2 = cardPiece(rect(-a / 2 - .016, TW.h - .02, a / 2 + .016, TW.h), shade(stone, .7), .012, null, { cut: false }); cor2.position.z = th / 2 + .005; holder.add(cor2);
    if (i === 0) {                         // porte et meurtrière en façade
      const dr = cardPiece(shapeOf([[-.05, .03], [.05, .03], [.05, .16], [0, .2], [-.05, .16]]), '#4a3428', .002, null, { cut: false }); dr.position.z = th / 2 + .0008; holder.add(dr);
      const slit = cardPiece(rect(-.008, .45, .008, .55), '#1a1820', .002, null, { cut: false }); slit.position.z = th / 2 + .0008; holder.add(slit);
    }
    bake(holder);
    const tk = t0 + i * .12;
    onUpdate(t => { const p = life(t, tk, tk + .8); holder.visible = p > 0; holder.rotation.x = HALF * (1 - spring(p, 4.5, 10)); });
  }
  // cadran : disque imprimé à chiffres romains, aiguilles de laiton
  const dial = new THREE.Group(); dial.position.set(0, .82, a / 2 + .006); g.add(dial);
  const face = printedDisc(.12, (c, W, H) => {
    c.fillStyle = '#efe6cf'; c.fillRect(0, 0, W, H); const cx = W / 2, r = W / 2;
    c.strokeStyle = '#2a2230'; c.lineWidth = W * .02; c.beginPath(); c.arc(cx, cx, r * .94, 0, Math.PI * 2); c.stroke(); c.lineWidth = W * .006; c.beginPath(); c.arc(cx, cx, r * .7, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#2a2230'; c.font = `bold ${Math.round(W * .085)}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const RN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    RN.forEach((n, k) => { const an = k / 12 * Math.PI * 2 - HALF; c.save(); c.translate(cx + Math.cos(an) * r * .82, cx + Math.sin(an) * r * .82); c.rotate(an + HALF); c.fillText(n, 0, 0); c.restore(); });
    for (let k = 0; k < 60; k++) { const an = k / 60 * Math.PI * 2; c.fillRect(cx + Math.cos(an) * r * .7 - 1, cx + Math.sin(an) * r * .7 - 1, 3, 3); }
  });
  dial.add(face);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.122, .007, 8, 48), bradMat); dial.add(ring);
  uvScale(5);
  clock.hour = new THREE.Group(); clock.hour.position.z = .004; dial.add(clock.hour);
  clock.hour.add(cardPiece(shapeOf([[-.006, -.012], [.006, -.012], [.004, .05], [0, .062], [-.004, .05]]), '#1d1a22', .002));
  clock.min = new THREE.Group(); clock.min.position.z = .007; dial.add(clock.min);
  clock.min.add(cardPiece(shapeOf([[-.004, -.016], [.004, -.016], [.0025, .088], [0, .098], [-.0025, .088]]), '#1d1a22', .002));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .01, 12), bradMat); hub.rotation.x = HALF; hub.position.z = .009; dial.add(hub);
  uvScale(1);
  onUpdate(t => { const p = life(t, t0 + .9, t0 + 1.4); dial.visible = p > 0; dial.scale.setScalar(Math.max(.01, spring(p))); });
  // l'heure : 11 h 57 jusqu'à 15 s, midi pile à 16 s, puis la nuit défile jusqu'à 5 h du matin à l'aube
  onUpdate(t => {
    const m0 = -3 + 3 * smooth(prog(t, 15.0, 16.0));                    // minutes après minuit
    const m = m0 + 300 * Math.pow(prog(t, 16.4, 29.0), 1.3);
    clock.min.rotation.z = -m / 60 * Math.PI * 2; clock.hour.rotation.z = -m / 720 * Math.PI * 2;
  });
  // la cloche de bronze dans le beffroi, qui sonne à midi… à minuit
  bell = new THREE.Group(); bell.position.set(0, 1.25, 0); g.add(bell);
  const prof = [[.0, -.15], [.07, -.15], [.075, -.14], [.06, -.12], [.048, -.07], [.044, -.03], [.03, -.01], [0, -.005]].map(([r, y]) => new THREE.Vector2(r, y));
  const bm = new THREE.Mesh(new THREE.LatheGeometry(prof, 20), paperMat('#9b7a3c', { metalness: .35, roughness: .55 })); bm.castShadow = true; bell.add(bm);
  rod(bell, [0, -.01, 0], [0, -.14, 0], .006, '#3a2e22');
  const axle = rod(g, [0, 1.25, -a / 2 + .01], [0, 1.25, a / 2 - .01], .007, '#4a3a2c');
  bake(bell);
  onUpdate(t => { const p = life(t, t0 + 1.0, t0 + 1.4); bell.visible = axle.visible = p > 0; const ring2 = prog(t, 16.0, 16.1) * (1 - smooth(prog(t, 17.4, 18.6))); bell.rotation.z = .55 * ring2 * osc(step12(t), 11); });
  // flèche d'ardoise et coq doré
  const sp = spire(g, { y: TW.h, a, hgt: .62, col: '#4a5472', t0: t0 + 1.3 });
  const cock = new THREE.Group(); cock.position.y = sp.top - .01; g.add(cock);
  rod(cock, [0, 0, 0], [0, .16, 0], .004, '#3a3530', { metal: true });
  const ck = new THREE.Group(); ck.position.y = .13; cock.add(ck);
  ck.add(cardPiece(smoothShape([[-.04, 0], [-.05, .04], [-.03, .055], [-.02, .02], [.012, .02], [.018, .05], [.032, .046], [.03, .024], [.044, .02], [.028, .01], [.03, -.006], [.0, -.008]], 30), '#d9b45e', .004, new THREE.MeshStandardMaterial({ color: 0xd9b45e, metalness: .7, roughness: .3 })));
  for (const [ang, sx] of [[0, 1], [HALF, 1]]) { const ar = new THREE.Group(); ar.rotation.y = ang; ar.position.y = .07; cock.add(ar); rod(ar, [-.05, 0, 0], [.05, 0, 0], .002, '#3a3530', { metal: true }); }
  bake(cock, { skip: [ck] });
  onUpdate(t => { const p = life(t, t0 + 2.3, t0 + 2.8); cock.visible = p > 0; cock.scale.y = Math.max(.01, spring(p)); ck.rotation.y = .4 * osc(step12(t), .6) + 1.2 * smooth(prog(t, 26.6, 28.0)); });
  blockers.push({ x: TW.x, z: TW.z, r: .4 });
  g.userData.coulisses = { nom: 'Le clocher', note: 'Quatre faces de pierre levées sur charnières, beffroi en plein cintre, cadran à chiffres romains, cloche de bronze et coq doré.' };
  var towerG = g;
}

// ---------------------------------------------------------------- la ruelle : corde à linge, réverbère, borne-fontaine, charrette du coq
const YT = T.slopeY();                                // dessus du zinc
// la corde à linge, tendue de la fenêtre de la crèmerie (côté cour) à celle de la maison jaune
const LA = [-2.1, G + .29, F2.back - .012], LB = [-1.62, G + .335, B2.front + .012];
const linePts = catenary(LA, LB, .05, 24);
const lineAt = u => { const f = u * 24, i = Math.min(23, Math.floor(f)), k = f - i, A = linePts[i], B = linePts[i + 1]; return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; };
{
  const g = group();
  for (let i = 0; i < 24; i++) rod(g, linePts[i], linePts[i + 1], .0012, '#e9e2d0', { segs: 5 });
  for (const P of [LA, LB]) {                         // potences de fer scellées dans le mur, poulie
    const sz = P === LA ? -1 : 1;
    rod(g, [P[0], P[1], P[2] - sz * .012], [P[0], P[1], P[2] + sz * .002], .003, '#2f3136', { metal: true });
    rod(g, [P[0], P[1] - .03, P[2] - sz * .012], [P[0], P[1], P[2] + sz * .002], .0022, '#2f3136', { metal: true });
    const pul = new THREE.Mesh(new THREE.TorusGeometry(.007, .002, 6, 14), bradMat); pul.position.set(...P); pul.rotation.y = HALF; g.add(pul);
  }
  bake(g);
  onUpdate(t => { g.visible = t >= 11.6; g.scale.setScalar(1); });
  // le linge : chemise, chaussettes, drap, chemise de nuit, épinglé et qui bat au vent
  const pieces = [[.2, 'shirt', '#e9ecf2'], [.32, 'sock', '#b8372c'], [.38, 'sock', '#2f5d8c'], [.55, 'sheet', '#f3efe4'], [.78, 'shirt', '#d6b4c8']];
  uvScale(5);
  pieces.forEach(([u, kind, col], i) => {
    const P = lineAt(u), pg = new THREE.Group(); pg.position.set(...P); world.add(pg);
    const inner = new THREE.Group(); pg.add(inner); inner.rotation.y = HALF + .2;     // face à la ruelle
    const shp = kind === 'shirt' ? shapeOf([[-.035, 0], [.035, 0], [.05, -.02], [.04, -.03], [.028, -.02], [.026, -.08], [-.026, -.08], [-.028, -.02], [-.04, -.03], [-.05, -.02]])
      : kind === 'sock' ? shapeOf([[-.006, 0], [.006, 0], [.006, -.04], [.016, -.048], [.014, -.056], [-.006, -.052]]) : rect(-.06, -.1, .06, 0);
    inner.add(cardPiece(shp, col, .0016));
    if (kind === 'sheet') for (let k = 0; k < 3; k++) { const st = cardPiece(rect(-.06, -.03 - k * .025, .06, -.027 - k * .025), '#8fb0d0', .0008, null, { cut: false }); st.position.z = .0013; inner.add(st); }
    for (const px of kind === 'sock' ? [0] : [-.025, .025]) { const pin = cardPiece(rect(px - .002, -.008, px + .002, .006), '#a07a4e', .003, null, { cut: false }); pin.position.z = .002; inner.add(pin); }
    bake(inner);
    const ph = i * 1.3;
    onUpdate(t => { const p = life(t, 12.0 + i * .12, 12.5 + i * .12); pg.visible = p > 0; pg.scale.y = Math.max(.01, spring(p)); const ts = step12(t); inner.rotation.x = .25 * osc(ts, 2.2, ph) + .1; inner.rotation.z = .06 * osc(ts, 3.1, ph); });
  });
  uvScale(1);
}
// le réverbère de la placette
const LAMP = [-.6, .28];
{
  const g = new THREE.Group(); g.position.set(LAMP[0], groundAt(...LAMP), LAMP[1]); world.add(g);
  const green = '#2e4a3c';
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.018, .026, .05, 10), paperMat(green)); base.position.y = .025; g.add(base);
  rod(g, [0, .05, 0], [0, .372, 0], .0065, green);
  for (const y of [.12, .3]) { const ri = new THREE.Mesh(new THREE.TorusGeometry(.009, .0025, 6, 12), paperMat(green)); ri.rotation.x = HALF; ri.position.y = y; g.add(ri); }
  const head = new THREE.Group(); head.position.y = .37; g.add(head);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(.03, .018, .06, 4, 1), glowMatFor(0xffcf7a)); glass.position.y = .03; glass.rotation.y = Math.PI / 4; head.add(glass);
  for (let k = 0; k < 4; k++) { const an = Math.PI / 4 + k * HALF; rod(head, [Math.cos(an) * .03, .06, Math.sin(an) * .03], [Math.cos(an) * .018, 0, Math.sin(an) * .018], .0018, '#1e2a24'); }
  const cap = new THREE.Mesh(new THREE.ConeGeometry(.04, .03, 4), paperMat('#22352c')); cap.position.y = .075; cap.rotation.y = Math.PI / 4; head.add(cap);
  rod(head, [-.035, .065, 0], [.035, .065, 0], .002, '#1e2a24');      // barre d'appui de l'allumeur
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  bake(g);
  onUpdate(t => { const p = life(t, 11.4, 11.9); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); });
  g.userData.coulisses = { nom: 'Le réverbère', note: 'Fût de tourillon vert bouteille, lanterne de calque allumée, barre d’appui de l’allumeur.' };
  var lampG = g;
}
// la borne-fontaine
{
  const g = new THREE.Group(); g.position.set(-1.2, groundAt(-1.2, .95), .95); world.add(g);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.03, .036, .13, 12), paperMat('#3b5a4c')); m.position.y = .065; g.add(m);
  const top = new THREE.Mesh(new THREE.SphereGeometry(.032, 12, 6, 0, Math.PI * 2, 0, HALF), paperMat('#3b5a4c')); top.position.y = .13; g.add(top);
  rod(g, [0, .09, .03], [0, .08, .06], .005, '#d4ad55', { metal: true });
  const basin = flatPiece(circle(.05), '#5a7f99', .004); basin.position.set(0, .001, .07); g.add(basin);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  bake(g); dropIn(g, 11.2, .5, .6, .05);
}
// la charrette à bras du maraîcher, une caisse, et le coq perché dessus
const CART = [.45, .62];
let rooster = null;
{
  const g = new THREE.Group(); g.position.set(CART[0], groundAt(...CART), CART[1]); g.rotation.y = .35; world.add(g);
  const wood = '#8a6440';
  const bed = new THREE.Mesh(new THREE.BoxGeometry(.24, .012, .14), paperMat(wood)); bed.position.y = .075; g.add(bed);
  for (const sz of [-1, 1]) { const sideB = new THREE.Mesh(new THREE.BoxGeometry(.24, .035, .006), paperMat(shade(wood, .85))); sideB.position.set(0, .098, sz * .0675); g.add(sideB); }
  for (const sz of [-1, 1]) {
    const wh = new THREE.Group(); wh.position.set(.02, .06, sz * .085); g.add(wh);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.056, .005, 6, 24), paperMat('#4a3a2c')); wh.add(rim);
    for (let k = 0; k < 8; k++) { const an = k / 8 * Math.PI * 2; rod(wh, [0, 0, 0], [Math.cos(an) * .054, Math.sin(an) * .054, 0], .0022, wood); }
  }
  for (const sz of [-1, 1]) rod(g, [-.12, .08, sz * .05], [-.3, .03, sz * .05], .004, wood);                 // brancards posés sur le pavé
  rod(g, [.12, .07, 0], [.12, .0, 0], .004, wood);                                                     // béquille
  // caisse de choux et cageot
  const crate = new THREE.Mesh(new THREE.BoxGeometry(.09, .06, .1), paperMat('#b9976a')); crate.position.set(.05, .112, 0); g.add(crate);
  for (let k = 0; k < 5; k++) { const cb = new THREE.Mesh(new THREE.SphereGeometry(.016, 10, 8), paperMat(pick(['#7fa35a', '#91b066', '#6e9450']), { flatShading: true })); cb.position.set(-.06 + (k % 3) * .03, .095, -.03 + Math.floor(k / 3) * .05); g.add(cb); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  bake(g); dropIn(g, 11.8, .5, .6, .04);
  rooster = barnAnimal('rooster', { scale: 1.25 });
  rooster.g.position.set(.05, .142, 0); rooster.g.rotation.y = .2; g.add(rooster.g);
  onUpdate(t => {
    const p = life(t, 12.6, 13.0); rooster.g.visible = p > 0; rooster.g.scale.y = Math.max(.01, spring(p)) * 1.25;
    const ts = step12(t), crow = prog(t, 26.6, 26.8) * (1 - prog(t, 27.6, 27.9));
    rooster.head.rotation.z = crow * (.55 + .08 * osc(ts, 7)) + (1 - crow) * .1 * osc(ts, .9);
    rooster.body.rotation.z = crow * .25;
    rooster.wing.rotation.z = crow * (.6 + .4 * osc(ts, 14));
    rooster.legs.forEach(l => l.rotation.z = 0);
  });
  g.userData.coulisses = { nom: 'Le coq sur la charrette', note: 'Charrette à bras aux roues à rayons de tourillon, caisse de choux en boulettes ; le coq lance l’aube.', t: 27.0 };
  var cartG = g;
}
// un platane dans la placette et quelques touffes entre les pavés
popTree(-1.35, .55, 'round', 11.6, { h: .55, colors: ['#3e5a3c', '#4c6a44', '#35503a'] });

// ---------------------------------------------------------------- le toit-terrasse du marché
const TX0 = T.x - T.w / 2, TX1 = T.x + T.w / 2;     // de -0,8 à 0,8 ; le zinc va de z = -1,375 à -0,425
const SC = 1.5;                                       // le marché est à l'échelle des chats (deux fois la taille réelle)
// la gouttière de zinc par où grimpe le violoneux
const PIPE = [TX1 - .058, T.front + .016];
{
  const g = group();
  rod(g, [PIPE[0], G + .01, PIPE[1]], [PIPE[0], YT + .03, PIPE[1]], .009, '#7a828c', { metal: true });
  for (let y = .08; y < .56; y += .12) rod(g, [PIPE[0], G + y, PIPE[1] - .016], [PIPE[0], G + y, PIPE[1] + .004], .0025, '#3a3d42', { metal: true });   // colliers
  const shoe = new THREE.Mesh(new THREE.CylinderGeometry(.009, .015, .03, 10), paperMat('#6d757f')); shoe.position.set(PIPE[0] + .01, G + .015, PIPE[1] + .006); shoe.rotation.x = -.5; g.add(shoe);
  const hopper = new THREE.Mesh(new THREE.CylinderGeometry(.024, .011, .04, 10), paperMat('#7a828c')); hopper.position.set(PIPE[0], YT + .03, PIPE[1]); g.add(hopper);
  bake(g);
  onUpdate(t => { const p = life(t, 10.0, 10.5); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); });
}
// caisses, tréteaux, étals
function crateAt(x, z, y, rot = 0, col = '#b9976a') {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; g.scale.setScalar(SC); world.add(g);
  const b = new THREE.Mesh(new THREE.BoxGeometry(.075, .045, .055), paperMat(col)); b.position.y = .0225; b.castShadow = b.receiveShadow = true; g.add(b);
  for (const sz of [1, -1]) { for (const y of [.01, .035]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(.077, .006, .002), paperMat(shade(col, .82))); sl.position.set(0, y, sz * .0285); g.add(sl); } }
  for (const sx of [1, -1]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(.002, .006, .056), paperMat(shade(col, .82))); sl.position.set(sx * .0385, .035, 0); g.add(sl); }
  bake(g); return g;
}
function stall(x, z, { cols, len = .22, t0, goods }) {      // tréteaux + plateau, deux perches, store rayé qui se déplie vers +x
  const g = new THREE.Group(); g.position.set(x, YT, z); g.scale.setScalar(SC); world.add(g);
  const top = new THREE.Mesh(new THREE.BoxGeometry(.085, .006, len), paperMat('#9a7250')); top.position.y = .046; top.castShadow = top.receiveShadow = true; g.add(top);
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(.088, .002, len + .004), paperMat(cols[1])); cloth.position.y = .0502; g.add(cloth);
  for (let k = 0; k < 6; k++) { const fr = cardPiece(shapeOf([[0, 0], [.012, 0], [.006, -.01]]), cols[0], .0012, null, { cut: false }); fr.rotation.y = HALF; fr.position.set(.0445, .049, -len / 2 + .015 + k * (len - .03) / 5); g.add(fr); }   // feston de la nappe
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) rod(g, [sx * .03, 0, sz * (len / 2 - .02)], [sx * .018, .044, sz * (len / 2 - .02)], .0022, '#6b4a33');
  for (const sz of [-1, 1]) rod(g, [-.06, 0, sz * len / 2], [-.06, .15, sz * len / 2], .0028, '#6b4a33');
  rod(g, [-.06, .15, -len / 2], [-.06, .15, len / 2], .0024, '#6b4a33');
  const keep = goods ? goods(g) : [];
  bake(g, { skip: keep });
  dropIn(g, t0, .5, .5, .03);
  // le store : charnière sur la traverse haute, s'étend vers +x
  // (charnière posée sur la traverse, pas dedans : la toile la traversait)
  const aw = new THREE.Group(); aw.position.set(x - .06 * SC, YT + .15 * SC + .0024 * SC, z); aw.rotation.y = HALF; aw.scale.setScalar(SC); world.add(aw);
  const awOpen = t => life(t, 17.2 + (x + 1) * .35, 17.9 + (x + 1) * .35) * (1 - life(t, 28.0 + (x + 1) * .2, 28.6 + (x + 1) * .2));
  const piv = awning(aw, { y: 0, z: 0, w: len + .02, depth: .12, slope: .55, cols, open: awOpen });
  // il s'abaisse d'en haut jusqu'à sa pente, sans le rebond de awning() : en dépassant sa pente, il plongeait dans
  // la balance, les pelotes et les aiguilles (./diorama contacts)
  onUpdate(t => { piv.rotation.x = -HALF + (HALF + .55) * easeOut(awOpen(t)); });
  onUpdate(t => { aw.visible = t >= t0; });
  return g;
}
const FISH = [-.45, -.74], YARN = [.02, -1.1], MOON = [.38, -.7];
const seller = S => [S[0] - .13, S[1]], buyer = (S, dz = 0) => [S[0] + .155, S[1] + dz];   // (à .14, le nez des clients entrait dans l'étal)
let beam = null;
stall(FISH[0], FISH[1], { cols: ['#2f5d8c', '#f1ece0'], t0: 12.2, goods: g => {   // le poissonnier : poissons d'argent sur papier glacé, balance à plateaux
  const ice = new THREE.Mesh(new THREE.BoxGeometry(.07, .004, .1), paperMat('#e8f0f4')); ice.position.set(.004, .053, -.04); g.add(ice);
  uvScale(6);
  for (let k = 0; k < 5; k++) {
    const f = new THREE.Group(); f.position.set(.004 + (k % 2) * .012, .056 + k * .0012, -.08 + k * .018); f.rotation.set(-HALF, 0, .2 * (k % 2 ? 1 : -1)); g.add(f);
    f.add(cardPiece(smoothShape([[-.026, 0], [-.012, .008], [.012, .007], [.024, .002], [.026, -.002], [.012, -.007], [-.012, -.007]], 24), '#aab4bf', .002, new THREE.MeshStandardMaterial({ color: 0xaab4bf, metalness: .55, roughness: .35 })));
    f.add(cardPiece(shapeOf([[-.024, 0], [-.036, .009], [-.034, 0], [-.036, -.009]]), '#8a95a2', .0015));
    const eye = cardPiece(circle(.0018, .018, .001), '#111', .0008, null, { cut: false }); eye.position.z = .0015; f.add(eye);
  }
  uvScale(1);
  // la balance : colonne, fléau qui bascule, deux plateaux suspendus
  const bal = new THREE.Group(); bal.position.set(.004, .05, .06); g.add(bal);
  rod(bal, [0, 0, 0], [0, .05, 0], .0025, '#3a3530', { metal: true });
  beam = new THREE.Group(); beam.position.y = .05; bal.add(beam);
  rod(beam, [0, 0, -.035], [0, 0, .035], .0018, '#d4ad55', { metal: true });
  for (const sz of [-1, 1]) {
    const pan = new THREE.Group(); pan.position.z = sz * .035; beam.add(pan); pan.userData.counter = true;
    rod(pan, [0, 0, 0], [0, -.026, 0], .0007, '#3a3530', { segs: 4 });
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(.013, .011, .003, 14), bradMat); pl.position.y = -.027; pan.add(pl);
    if (sz > 0) { const w1 = new THREE.Mesh(new THREE.CylinderGeometry(.004, .005, .007, 8), paperMat('#4a4648')); w1.position.y = -.022; pan.add(w1); }
    else { const fsh = cardPiece(smoothShape([[-.012, 0], [0, .004], [.012, 0], [0, -.004]], 12), '#aab4bf', .0015); fsh.rotation.x = -HALF; fsh.position.y = -.024; pan.add(fsh); }
  }
  // un cageot de poissons au pied de l'étal
  const cr = new THREE.Mesh(new THREE.BoxGeometry(.05, .02, .06), paperMat('#b9976a')); cr.position.set(-.03, .01, -.13); g.add(cr);
  return [bal];
} });
onUpdate(t => {                                       // la pesée : le fléau oscille puis s'équilibre
  if (!beam) return;
  const w = prog(t, 20.6, 21.4), w2 = prog(t, 25.0, 25.6);
  beam.rotation.x = (.35 * (1 - w) * osc(step12(t), 5) * (w > 0 && w < 1 ? 1 : 0)) + (.18 * (1 - smooth(w)) * (t > 20.6 ? 1 : 0)) - .1 * smooth(w2) * (1 - prog(t, 26, 26.5));
  beam.children.forEach(c => { if (c.userData.counter) c.rotation.x = -beam.rotation.x; });
});
stall(YARN[0], YARN[1], { cols: ['#b8372c', '#f1ece0'], t0: 12.4, goods: g => {    // la mercière : pelotes de laine dans un panier
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(.03, .024, .022, 14, 1, true), paperMat('#a8814f')); basket.position.set(.004, .062, .0); g.add(basket);
  for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2; rod(g, [.004 + Math.cos(an) * .024, .051, Math.sin(an) * .024], [.004 + Math.cos(an) * .03, .073, Math.sin(an) * .03], .0012, '#7d5d36', { segs: 4 }); }   // osier
  const cols = ['#c23b2e', '#e3b23c', '#4a7fb5', '#5f9a5a', '#d48ab0', '#efe6d2'];
  for (let k = 0; k < 9; k++) {
    const r = .009, ball = new THREE.Group(); ball.position.set(.004 + R(-.018, .018), .07 + (k > 5 ? .012 : 0), R(-.08, .08) * (k < 6 ? .35 : .2)); g.add(ball);
    const col = cols[k % cols.length], s = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), paperMat(col)); ball.add(s);
    for (let j = 0; j < 4; j++) { const tor = new THREE.Mesh(new THREE.TorusGeometry(r * 1.01, .0007, 4, 24), paperMat(shade(col, .8))); tor.rotation.set(R(0, 3), R(0, 3), 0); ball.add(tor); }
  }
  rod(g, [.0, .075, .06], [.02, .11, .07], .0009, '#d4ad55', { metal: true }); rod(g, [.008, .075, .06], [-.01, .108, .075], .0009, '#d4ad55', { metal: true });
  return [];
} });
const jars = [];
stall(MOON[0], MOON[1], { cols: ['#e3b23c', '#2a3571'], len: .18, t0: 12.6, goods: g => {   // la marchande de lune : clair de lune en bocaux
  for (let k = 0; k < 6; k++) {
    const j = new THREE.Group(); j.position.set(.004 + (k % 2) * .02 - .01, .052, -.06 + Math.floor(k / 2) * .055); g.add(j);
    const gm = new THREE.MeshStandardMaterial({ color: 0xdfe6f0, emissive: new THREE.Color('#f3e6b0'), emissiveIntensity: 0, transparent: true, opacity: .85, roughness: .4 }); jars.push(gm);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, .024, 12), gm); glass.position.y = .012; j.add(glass);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(.0095, .0095, .004, 12), paperMat('#8a3a2c')); lid.position.y = .026; j.add(lid);
    const tag = cardPiece(rect(-.004, -.003, .004, .003), '#efe6d3', .0008, null, { cut: false }); tag.position.set(.0095, .016, 0); tag.rotation.y = HALF; j.add(tag);
  }
  // une petite échelle de lune : croissant doré sur sa tige, enseigne de l'étal
  const cres = cardPiece((() => { const sh = new THREE.Shape(); sh.absarc(0, 0, .022, .5, Math.PI * 2 - .5, false); sh.absarc(.01, 0, .017, Math.PI * 2 - .7, .7, true); return sh; })(), '#e3b23c', .002);
  cres.position.set(-.06, .17, 0); cres.rotation.y = HALF; g.add(cres);
  return [];
} });
onUpdate(t => { const k = dayAmount(t) * (.9 + .15 * osc(step12(t), 3)) * (1 - .7 * smooth(prog(t, 27.5, 29))); jars.forEach(m => m.emissiveIntensity = k); });
// le bocal que Neige rapporte et pose sur sa caisse
const jarN = new THREE.Group();
{
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .02, 12), new THREE.MeshStandardMaterial({ color: 0xdfe6f0, emissive: new THREE.Color('#f3e6b0'), emissiveIntensity: 1.2, transparent: true, opacity: .85, roughness: .4 })); glass.position.y = .01; jarN.add(glass);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(.0085, .0085, .004, 12), paperMat('#8a3a2c')); lid.position.y = .022; jarN.add(lid);
  jarN.scale.setScalar(SC);
}
// la caisse de Neige sous la fenêtre de Monsieur Anselme, et celle du violoneux
const NEIGE_BOX = [TX1 - .09, -.9];
const FIDDLE_BOX = [-.12, -.53];
const crates = [crateAt(NEIGE_BOX[0], NEIGE_BOX[1], YT, HALF, '#b9976a'), crateAt(FIDDLE_BOX[0], FIDDLE_BOX[1], YT, .3, '#9c7b52'), crateAt(-.53, -1.29, YT, .1, '#a8865c')];
crates.forEach((c, i) => dropIn(c, 12.0 + i * .15, .45, .5, .03));
const NY = YT + .045 * SC, FB = [FIDDLE_BOX[0], YT + .045 * SC, FIDDLE_BOX[1]];
jarN.position.set(NEIGE_BOX[0] - .035, NY, NEIGE_BOX[1] - .05); world.add(jarN);
onUpdate(t => { jarN.visible = t > 21.05; });
// tapis et paniers posés sur le zinc : le marché déborde des étals
{
  const g = group();
  const rug = flatPiece(rect(-.12, -.07, .12, .07), '#8a3a4c', .003); rug.position.set(.22, YT + .0015, -.62); g.add(rug);
  for (let k = 0; k < 6; k++) { const st = flatPiece(rect(-.12, -.07 + k * .024 + .006, .12, -.07 + k * .024 + .012), k % 2 ? '#e3b23c' : '#3a5f8a', .0012, null, { cut: false }); st.position.set(.22, YT + .0032, -.62); g.add(st); }
  for (const [bx, bz, col] of [[-.62, -.98, '#a8814f'], [.58, -1.18, '#8f6c42']]) {
    const bk = new THREE.Mesh(new THREE.CylinderGeometry(.03, .024, .035, 14), paperMat(col)); bk.position.set(bx, YT + .0175, bz); g.add(bk);
    for (let k = 0; k < 14; k++) { const an = k / 14 * Math.PI * 2; rod(g, [bx + Math.cos(an) * .024, YT + .001, bz + Math.sin(an) * .024], [bx + Math.cos(an) * .03, YT + .035, bz + Math.sin(an) * .03], .0014, shade(col, .8), { segs: 4 }); }
    for (let k = 0; k < 3; k++) { const ap = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), paperMat(pick(['#9fbf5a', '#c8452e', '#e3b23c']), { flatShading: true })); ap.position.set(bx - .01 + k * .01, YT + .037, bz + (k - 1) * .008); g.add(ap); }
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  bake(g);
  onUpdate(t => { const p = life(t, 12.9, 13.3); g.visible = p > 0; g.position.y = .25 * (1 - easeOut(p)); });
}

// ---------------------------------------------------------------- les guirlandes de lanternes, tendues des souches de cheminée aux mâts du parapet
const POLES = [[TX0 + .04, -.47], [TX1 - .04, -.47]];
const HOOK = [TX1 + .012, G + .83, -1.2];
const chimAt = k => [T.chimneys[k].x + .017, T.chimneys[k].top - .012, T.chimneys[k].z];
{
  const g = group();
  for (const [px, pz] of POLES) { rod(g, [px, YT, pz], [px, YT + .3, pz], .0034, '#6b4a33'); const knob = new THREE.Mesh(new THREE.SphereGeometry(.0065, 8, 6), bradMat); knob.position.set(px, YT + .302, pz); g.add(knob); }
  rod(g, [HOOK[0] - .016, HOOK[1], HOOK[2]], [HOOK[0] + .004, HOOK[1], HOOK[2]], .0022, '#2f3136', { metal: true });
  for (const k of [0, 1]) { const P = chimAt(k); rod(g, [P[0] - .04, P[1], P[2] - .03], [P[0] + .002, P[1], P[2] + .03], .0016, '#2f3136', { metal: true }); }   // crochets scellés dans la brique
  bake(g);
  onUpdate(t => { const p = life(t, 12.8, 13.3); g.visible = p > 0; g.scale.y = Math.max(.01, spring(p)); });
}
const LCOLS = ['#d23b2c', '#e3b23c', '#4a9a5a', '#e07a2e', '#d23b2c', '#5a7fc4'];
const PL = k => [POLES[k][0], YT + .295, POLES[k][1]];
const strings = [
  [PL(0), PL(1), .07, 7],
  [chimAt(0), HOOK, .09, 6],
  [chimAt(0), PL(0), .05, 3],
  [chimAt(1), PL(1), .06, 4],
];
const lanterns = [];
let li = 0;
strings.forEach(([A, B, sag, n], si) => {
  const pts = catenary(A, B, sag, 20), g = group();
  for (let i = 0; i < 20; i++) rod(g, pts[i], pts[i + 1], .0009, '#2a2420', { segs: 4 });
  bake(g);
  const ts = 13.0 + si * .25;
  onUpdate(t => { g.visible = t >= ts; });
  for (let k = 1; k <= n; k++) {
    const P = catenary(A, B, sag, n + 1)[k];
    const idx = li++, tOn = 17.6 + idx * .07, tOff = 27.4 + ((idx * 7) % 17) * .06;
    const L = lanterne(world, P[0], P[1] - .004, P[2], {
      col: LCOLS[idx % LCOLS.length], r: .023, h: .04,
      on: t => smooth(prog(t, tOn, tOn + .2)) * (1 - smooth(prog(t, 21.72, 21.9)) + smooth(prog(t, 24.9 + (idx % 4) * .05, 25.05 + (idx % 4) * .05))) * (1 - smooth(prog(t, tOff, tOff + .25))) * (.92 + .08 * osc(step12(t), 9, idx)),
    });
    const tv = ts + .15 + k * .05;
    onUpdate(t => { const p = life(t, tv, tv + .4); L.g.visible = p > 0; L.g.scale.y = Math.max(.01, spring(p)); L.g.rotation.z = .08 * osc(step12(t), 1.4, idx); });
    lanterns.push({ L, P, idx });
  }
});

// ---------------------------------------------------------------- Monsieur Anselme, sa fenêtre, ses volets, sa bougie
const WIN = { x: T.x + T.w / 2, y: G + .64, z: -.9 };            // trou dans le mur gauche de la maison bleue (au-dessus du zinc)
const manLight = t => smooth(prog(t, 21.5, 21.6)) * (1 - smooth(prog(t, 24.6, 24.8)));
{
  // la chambre : fond éclairé derrière le trou du mur, encadrement, appui
  const room = new THREE.Mesh(new THREE.PlaneGeometry(.2, .2), new THREE.MeshStandardMaterial({ color: 0x2a2420, emissive: new THREE.Color('#ffb766'), emissiveIntensity: 0 }));
  room.position.set(WIN.x + .09, WIN.y + .065, WIN.z); room.rotation.y = -HALF; world.add(room); room.userData.noShadow = true;
  onUpdate(t => { room.material.emissiveIntensity = 1.1 * manLight(t) * dayAmount(t); room.visible = t > 9.6; });
  for (const sz of [-1, 1]) { const side = new THREE.Mesh(new THREE.PlaneGeometry(.09, .13), paperMat('#7a5a44')); side.position.set(WIN.x + .045, WIN.y + .065, WIN.z + sz * .055); world.add(side); onUpdate(t => { side.visible = t > 9.6; }); }
  const sill = new THREE.Mesh(new THREE.BoxGeometry(.03, .008, .14), paperMat('#d8cfbd')); sill.position.set(WIN.x - .008, WIN.y - .004, WIN.z); sill.castShadow = true; world.add(sill);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(.016, .012, .14), paperMat('#c9bfae')); lintel.position.set(WIN.x - .004, WIN.y + .136, WIN.z); world.add(lintel);
  onUpdate(t => { const p = life(t, 10.0, 10.3); sill.visible = lintel.visible = p > 0; });
  // les volets : deux battants à lames, charnières verticales sur l'encadrement
  const leaves = [];
  for (const sz of [-1, 1]) {
    const h = new THREE.Group(); h.position.set(WIN.x - .004, WIN.y, WIN.z + sz * .056); world.add(h);
    const leaf = new THREE.Group(); h.add(leaf);
    uvScale(5);
    leaf.add(cardPiece(rect(0, 0, .055, .132), '#3d5f8c', .003));
    for (let k = 1; k < 9; k++) { const sl = cardPiece(rect(.004, k * .0145 - .001, .051, k * .0145 + .001), '#2c476b', .001, null, { cut: false }); sl.position.z = .002; leaf.add(sl); const sl2 = sl.clone(); sl2.position.z = -.002; leaf.add(sl2); }
    uvScale(1);
    bake(leaf);
    leaves.push({ h, sz });
  }
  onUpdate(t => {
    const open = smooth(prog(t, 21.5, 21.7)) * (1 - easeInOut(prog(t, 24.35, 24.6)));
    leaves.forEach(({ h, sz }) => { h.visible = t > 10.2; h.rotation.y = sz < 0 ? -HALF - Math.PI * .92 * open : HALF + Math.PI * .92 * open; });
  });
  // le bourgeois en chemise de nuit et bonnet, bougeoir de laiton
  const man = puppet({ body: '#efe9df', body2: '#e2dcd0', legs: '#efe9df', skin: '#eac7a6', hat: 'bonnet', hatColor: '#c23b2e', mustache: '#7a6a5c', hair: '#8a8078', dress: true, shirt: '#f6f2ea', buttons: '#c9c0b2', scale: 1.1 });   // (1,15 : penché, il ne tenait pas dans sa fenêtre)
  world.add(man.g);
  // on ne le voit qu'à mi-corps, derrière sa fenêtre : ses jambes dépassaient du mur sous l'appui et entraient dans la caisse de Neige
  man.legs.forEach(l => { l.visible = false; l.traverse(o => { o.visible = false; }); });
  const candle = new THREE.Group(); candle.position.set(0, -.046, .004); man.arms[1].add(candle);
  const holderC = new THREE.Group(); candle.add(holderC);
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(.012, .01, .003, 14), bradMat); holderC.add(dish);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.005, .0012, 6, 12), bradMat); handle.position.set(.013, .002, 0); handle.rotation.x = HALF; holderC.add(handle);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(.0035, .0035, .025, 10), paperMat('#f6f1e4')); wax.position.y = .014; holderC.add(wax);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(.0035, .012, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd27a').multiplyScalar(4) })); flame.position.y = .033; flame.userData.noShadow = true; holderC.add(flame);
  const halo = new THREE.PointLight(0xffb35a, 0, .9, 1.6); halo.position.set(0, .05, -.13); holderC.add(halo);
  onUpdate(t => {
    const vis = t > 21.55 && t < 24.45; man.g.visible = vis;
    const out = smooth(prog(t, 21.75, 22.25)) * (1 - smooth(prog(t, 24.05, 24.4)));
    // accoudé à l'appui (1 cm plus haut), il se penche moins (3,5 cm au lieu de 5,5) : son buste passait sous l'appui,
    // dans le mur, la caisse et Neige
    man.g.position.set(WIN.x + .078 - .03 * out, WIN.y - .052 * 1.15 + .016, WIN.z);
    man.g.rotation.y = Math.PI;
    posePuppet(man, t, 'idle');
    const ts = step12(t);
    const raise = smooth(prog(t, 22.25, 22.5)) * (1 - smooth(prog(t, 23.0, 23.2)));
    const pat = smooth(prog(t, 23.15, 23.35)) * (1 - smooth(prog(t, 23.75, 23.9)));
    const yawn = smooth(prog(t, 23.85, 24.0)) * (1 - smooth(prog(t, 24.15, 24.3)));
    man.body.rotation.z = -.22 * out + .12 * yawn;     // pour la caresse, seul le bras descend (le buste plongeait dans Neige)
    // (penché, son bras libre pendait jusque dans Neige : il le pose en avant sur l'appui)
    man.arms[1].rotation.z = .7 + 1.5 * raise + .18 * raise * osc(ts, 2.2) - .3 * pat;
    man.arms[0].rotation.z = .15 + .6 * out + .72 * pat + .12 * pat * osc(ts, 9) + 2.4 * yawn;
    holderC.rotation.z = -(man.arms[1].rotation.z + man.body.rotation.z);       // la bougie reste droite
    flame.scale.set(1, 1 + .25 * osc(ts, 13), 1);
    halo.intensity = vis ? .22 * dayAmount(t) : 0;
  });
  man.g.userData.coulisses = { nom: 'Monsieur Anselme', note: 'Chemise de nuit, bonnet rouge, moustache grise et bougeoir de laiton ; il se penche, lève sa bougie et ne voit rien.', t: 22.8 };
  var manG = man.g;
}

// ---------------------------------------------------------------- les chats
// les trajets sont en coordonnées monde [x, y, z] ; y est la surface (zinc, faîtage, pente, corde, pavé)
const FZ = [21.72, 24.9];                             // tout le marché se fige
const at = (x, z) => [x, YT, z];
const atP = (P, dz = 0) => [P[0], YT, P[1] + dz];
const slope = (H, x, z, off = .003) => [x, H.slopeY(z) + off, z];
const ridge = (H, x) => [x, H.ridgeY, H.z];
// chaperon du parapet gauche, 7 cm en avant du faîtage de la maison jaune : à z = -0,9, l'arrière des chats posés là
// entrait dans le bout de son toit, plus haut que le parapet (./diorama contacts)
const PARA_L = [TX0 + .004, YT + .061, -.97];
const IN_L = z => at(TX0 + .08, z);                   // le pied du parapet, côté zinc
const HATCH = [T.skylights[0].at[0], T.skylights[0].at[2]];
const K = (t, p) => [t, p];
const cats = {};
// en l'air (saut, escalade), catActor incline le chat le long de sa trajectoire : au départ et à l'arrivée d'un saut, son
// arrière-train plongeait de 2 à 3 cm dans la caisse, le chaperon ou le faîtage d'où il part (./diorama contacts). On le
// relève alors pour qu'aucun point ne passe sous son appui (le plan de ses pattes). Mêmes clés, mêmes vitesses que catActor.
const _di = new THREE.Matrix4(), _dm = new THREE.Matrix4(), _dv = new THREE.Vector3();
const JW = [];   // fenêtres des sauts du chat en cours de description (remplies par J, prises par catA)
const J = (ta, tb, A, B, h, n) => { JW.push([ta - .12, tb + .12]); return jumpKeys(ta, tb, A, B, h, n); };
// Sur les toits en pente, même chose avec la vraie surface des tuiles : en montant au faîtage ou en le longeant, un pied
// arrière ou la queue entrait de 5 à 6 mm dans le pan (maisons rose, jaune, verte : celles où marchent les chats).
const ROOFS = [B1, B2, B4];
// (et le cadre des tabatières, 8 mm au-dessus des tuiles : les chats qui en sortent ou y rentrent s'y posent)
const roofAt = (x, z) => {
  let y = -Infinity;
  for (const H of ROOFS) if (Math.abs(x - H.x) <= H.w / 2 + .004 && Math.abs(z - H.z) <= H.d / 2 + .01) {
    y = Math.max(y, H.slopeY(z) + .004 + (Math.abs(z - H.z) < .02 ? H.ridgeY - H.slopeY(H.z) : 0));
    for (const S of H.skylights) if (Math.abs(x - S.at[0]) < .045 && Math.abs(z - S.at[2]) < .04) y = Math.max(y, H.slopeY(z) + .0095);
  }
  // la trappe du toit de zinc : son cadre dépasse de 8 mm ; au-dessus, les chats se posent dessus (ils y entraient en
  // s'enfonçant dans la trappe)
  const S = T.skylights[0];
  if (Math.abs(x - S.at[0]) < .056 && Math.abs(z - S.at[2]) < .046) y = Math.max(y, S.at[1] + .003);
  return y;
};
function catA(w, c, keys, t0, o) {
  const r = catActor(w, c, keys, t0, o), pos = track(keys, x => x), jw = JW.splice(0);
  onUpdate(t => {
    if (!r.g.visible || !r.g.parent) return;
    const jump = jw.some(([a, b]) => t > a && t < b), q0 = pos(t);
    r.g.updateMatrixWorld(true); _di.copy(r.g.parent.matrixWorld).invert();
    let lift = 0;
    r.g.traverse(m => { if (!m.isMesh) return; for (let x = m; x && x !== r.g; x = x.parent) if (!x.visible) return; const a = m.geometry.attributes.position; _dm.multiplyMatrices(_di, m.matrixWorld);
      for (let i = 0; i < a.count; i++) { _dv.fromBufferAttribute(a, i).applyMatrix4(_dm); if (_dv.y > q0[1] + .04) continue;
        if (jump) lift = Math.max(lift, q0[1] - .001 - _dv.y);
        lift = Math.max(lift, roofAt(_dv.x, _dv.z) + .0008 - _dv.y); } });
    if (lift > 0) r.g.position.y += lift;
  });
  return r;
}
// Neige : chatte blanche à collier rouge et grelot, la chatte de Monsieur Anselme
const NB = [NEIGE_BOX[0], NY, NEIGE_BOX[1]];
cats.neige = catA(world, chat({ coat: '#f3efe6', dark: '#d9d4ca', belly: '#faf7f0', eye: '#7fb4d8', nose: '#e0a0a0', collar: '#c23b2e', tail: 's', earIn: '#f0b8b0', scale: .95 }), [
  K(0, NB), K(16.8, NB),
  ...J(16.8, 17.2, NB, at(.6, -.8), .035),
  K(17.9, atP(buyer(MOON))), K(20.4, atP(buyer(MOON))), K(20.8, at(.6, -.86)),
  ...J(20.85, 21.15, at(.6, -.86), NB, .035),
  K(25.2, NB),
  ...J(25.2, 25.55, NB, at(.58, -1.02), .035),
  K(26.2, at(.4, -1.05)), K(27.6, at(.4, -1.05)), K(28.1, at(.6, -.92)),
  ...J(28.15, 28.45, at(.6, -.92), NB, .035),
], 13.6, {
  freeze: FZ, face: t => t < 17 || (t > 21.1 && t < 25.2) || t > 28.4 ? [-1, NEIGE_BOX[1] + .05] : t < 21 ? MOON : [0, -1.05],
  pose: (t, m) => (t < 16.2 || t > 28.6 ? 'sleep' : t < 16.6 && m === 'sit' ? 'loaf' : m === 'sit' && t > 19.9 && t < 20.3 ? 'paw' : null),
  shut: t => t > 23.2 && t < 23.9, swish: .6,
});
// Neige rapporte son bocal entre les dents
{ const holder = new THREE.Group(); holder.position.set(.017, -.012, 0); cats.neige.head.add(holder); const jc = jarN.clone(); jc.scale.setScalar(1.05 / .95); holder.add(jc); onUpdate(t => { holder.visible = t > 20.3 && t < 21.05; }); }
// le poissonnier : grand tigré roux
cats.fish = catA(world, chat({ coat: '#d9822b', marks: 'tabby', markCol: '#9e5219', belly: '#f0c48a', eye: '#a7c43a', tail: 'up', scale: 1.15 }), [
  // (la lanterne pend juste au-dessus de la trappe : il en sort et y rentre 2,5 cm en avant, sa queue dressée la touchait ;
  //  il se tient 2 cm plus loin de son étal, sa patte entrait dans le plateau ; il rentre le premier, les autres attendent ;
  //  entre son étal et la trappe, il passe le long du parapet : tout droit, il traversait le cageot de poissons)
  K(16.4, atP(HATCH, .045)), K(16.8, atP(HATCH, .12)), K(17.05, at(-.72, -1.06)), K(17.25, at(-.72, -.85)), K(17.4, [FISH[0] - .15, YT, FISH[1]]),
  K(26.8, [FISH[0] - .15, YT, FISH[1]]), K(27.0, at(-.72, -.85)), K(27.2, at(-.72, -1.06)), K(27.5, atP(HATCH, .1)), K(27.85, atP(HATCH, .025)),
], 16.4, { freeze: FZ, gone: 27.8, face: () => [1, FISH[1]], idle: 'stand', pose: (t, m) => (m === 'stand' && ((t > 19.0 && t < 19.8) || (t > 20.7 && t < 21.5) || (t > 25.1 && t < 25.7)) ? 'paw' : null) });
// la mercière : chatte écaille de tortue
cats.yarn = catA(world, chat({ coat: '#f2ece0', marks: 'calico', markCol: '#d98a3a', markCol2: '#2a2426', eye: '#d6a64a', tail: 'question', scale: 1.0 }), [
  K(16.8, atP(HATCH, .045)), K(17.2, atP(HATCH, .09)), K(17.9, atP(seller(YARN))), K(27.3, atP(seller(YARN))), K(27.8, at(-.3, -1.1)), K(28.15, at(-.3, -1.1)), K(28.25, atP(HATCH, .1)), K(28.35, atP(HATCH)),
], 16.8, { freeze: FZ, gone: 28.3, face: () => [1, YARN[1]], pose: (t, m) => (m === 'sit' && t > 18.2 && t < 27.4 ? 'play' : null) });
// la marchande de lune : siamoise
cats.moon = catA(world, chat({ coat: '#ece2cc', marks: 'points', markCol: '#4e3a2e', belly: '#f4ecdc', eye: '#5a9ad6', tail: 's', scale: .98 }), [
  // (elle contourne l'étal de la mercière par devant au lieu de passer à travers son tréteau)
  K(17.2, atP(HATCH)), K(17.5, atP(HATCH, .1)), K(17.95, at(-.12, -.86)), K(18.3, at(.2, -.92)), K(18.6, atP(seller(MOON))), K(27.6, atP(seller(MOON))), K(28.0, at(-.12, -.86)), K(28.35, at(-.15, -1.18)), K(28.65, at(-.15, -1.18)), K(28.95, atP(HATCH)),
], 17.2, { freeze: FZ, gone: 28.9, face: () => [1, MOON[1]], pose: (t, m) => (m === 'sit' && t > 19.85 && t < 20.35 ? 'paw' : null) });
// la phalène, autour de la lanterne du milieu
const MOTH_L = lanterns[3].P;
const moth = new THREE.Group();
{
  uvScale(6);
  const wings = [];
  for (const sz of [-1, 1]) { const w = new THREE.Group(); moth.add(w); w.add(cardPiece(shapeOf([[0, 0], [.006, sz * .02], [-.009, sz * .022], [-.012, sz * .008]]), '#efe2c0', .0008)); w.rotation.x = HALF; wings.push({ w, sz }); }
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.0016, .001, .013, 6), paperMat('#8a7a5a')); body.rotation.z = HALF; moth.add(body);
  uvScale(1);
  world.add(moth);
  onUpdate(t => {
    const p = life(t, 18.6, 19.0) * (1 - life(t, 28.0, 28.3)); moth.visible = p > 0;
    const a = cyc(t, 33) * Math.PI * 2, ts = step12(t);
    moth.position.set(MOTH_L[0] + Math.cos(a) * .06, MOTH_L[1] - .05 + .02 * osc(t, 9) + .25 * (1 - p), MOTH_L[2] + Math.sin(a) * .05);   // elle descend du ciel (en montant, elle sortait du zinc)
    moth.rotation.y = -a - HALF;
    wings.forEach(({ w, sz }) => { w.rotation.x = HALF + sz * .7 * osc(ts, 30); });
  });
}
// le chaton roux : il chasse la phalène, joue avec la pelote
const KIT = at(.06, -.55);
cats.kitten = catA(world, chat({ coat: '#e49a4a', marks: 'tabby', markCol: '#b8662a', belly: '#f6d6a6', eye: '#9cc44a', tail: 'up', scale: .66 }), [
  K(17.5, atP(HATCH)), K(17.9, atP(HATCH, .1)), K(18.7, at(-.05, -.75)), K(19.1, KIT),
  ...J(19.4, 19.75, KIT, at(.12, -.5), .09),
  K(20.2, at(.12, -.5)), K(20.7, at(.06, -.56)), K(21.4, at(.08, -.62)),
  K(25.2, at(.08, -.62)), K(25.45, at(.05, -.54)),
  ...J(25.5, 25.85, at(.05, -.54), at(.12, -.49), .1),
  K(26.4, at(.17, -.57)), K(27.6, at(.17, -.57)), K(28.2, at(-.05, -.85)), K(28.4, at(-.05, -.85)), K(28.9, at(-.2, -1.0)), K(29.25, atP(HATCH, .06)), K(29.45, atP(HATCH)),
], 17.5, { freeze: FZ, gone: 29.4, face: t => (t > 26 && t < 27.6 ? [.3, -.47] : [MOTH_L[0], MOTH_L[2]]), pose: (t, m) => (m === 'sit' && ((t > 20.2 && t < 20.7) || (t > 26.4 && t < 27.5)) ? 'paw' : null) });
// la pelote rouge du chaton, et le fil qui la relie au panier de la mercière
{
  const ball = new THREE.Group(); world.add(ball);
  const s = new THREE.Mesh(new THREE.SphereGeometry(.011, 12, 10), paperMat('#c23b2e')); ball.add(s);
  for (let j = 0; j < 4; j++) { const tor = new THREE.Mesh(new THREE.TorusGeometry(.0111, .0007, 4, 20), paperMat('#9a2a20')); tor.rotation.set(j * .8, j * 1.3, 0); ball.add(tor); }
  const pos = track([[0, [.3, -.47]], [26.4, [.3, -.47]], [26.9, [.36, -.44]], [27.4, [.31, -.47]]], x => x);
  onUpdate(t => { const p = life(t, 12.9, 13.2); ball.visible = p > 0; const [x, z] = pos(t); ball.position.set(x, YT + .011, z); ball.rotation.z = -(x - .3) / .011; });
  const thread = new THREE.Group(); world.add(thread);
  const th = catenary([.29, YT + .002, -.47], [YARN[0] + .03, YT + .002, YARN[1] + .12], 0, 10);
  for (let i = 0; i < 10; i++) rod(thread, th[i], th[i + 1], .0007, '#c23b2e', { segs: 3 });
  bake(thread);
  onUpdate(t => { thread.visible = t > 13.2; });
}
// le violoneux : chat smoking qui monte par la gouttière et joue sur sa caisse
// (il grimpe à 3,4 cm de l'axe de la gouttière : à 2 cm, sa tête et ses pattes avant entraient dans le tuyau)
const PIPE_FOOT = [PIPE[0] - .004, G + .002, PIPE[1] + .04], PIPE_TOP = [PIPE[0], YT + .066, PIPE[1] - .03];
JW.push([16.85, 17.35], [28.95, 29.4]);   // le pied de la gouttière : en se dressant pour grimper, son dos plongeait dans le sol
cats.fiddle = catA(world, chat({ coat: '#1f1d22', dark: '#141317', marks: 'tuxedo', paw: '#f2eee6', muzzle: '#f2eee6', belly: '#2a272e', eye: '#d8c23a', tail: 'question', scale: 1.0 }), [
  K(0, [LAMP[0] + .08, G + .002, LAMP[1] + .06]), K(16.3, [LAMP[0] + .08, G + .002, LAMP[1] + .06]),
  K(17.0, PIPE_FOOT), K(17.15, [PIPE[0], G + .04, PIPE[1] + .034]),
  K(18.1, [PIPE[0], YT + .02, PIPE[1] + .034]), K(18.25, PIPE_TOP),
  ...J(18.3, 18.55, PIPE_TOP, at(PIPE[0] - .08, -.52), .025),
  K(19.2, at(FB[0] + .12, FB[2] + .02)),
  ...J(19.25, 19.5, at(FB[0] + .12, FB[2] + .02), FB, .035),
  K(27.0, FB),
  ...J(27.0, 27.25, FB, at(FB[0] + .12, FB[2] + .02), .035),
  K(27.9, at(PIPE[0] - .08, -.52)),
  ...J(27.95, 28.15, at(PIPE[0] - .08, -.52), PIPE_TOP, .03),
  K(28.3, [PIPE[0], YT + .02, PIPE[1] + .034]), K(29.1, [PIPE[0], G + .04, PIPE[1] + .034]), K(29.25, PIPE_FOOT), K(29.7, [LAMP[0] + .22, G + .002, LAMP[1] + .1]),
], 14.6, {
  freeze: FZ, face: t => (t > 17.1 && t < 18.2) || (t > 28.2 && t < 29.15) ? [PIPE[0], PIPE[1] - .5] : t < 17 || t > 29.2 ? [LAMP[0] + 1, LAMP[1] + .5] : [1, -.6],
  pose: (t, m) => (m === 'sit' && t > 19.6 && t < 26.95 ? 'play' : null),
});
{ // le violon sous le menton, l'archet dans la patte
  uvScale(7);
  const vio = new THREE.Group(); vio.position.set(.05, .01, .006); vio.rotation.z = -.5; cats.fiddle.hip.add(vio);
  vio.add(cardPiece(smoothShape([[-.012, 0], [-.01, .006], [-.004, .005], [0, .007], [.006, .006], [.01, .004], [.01, -.004], [.006, -.006], [0, -.007], [-.004, -.005], [-.01, -.006]], 26), '#8a4a22', .004));
  vio.add(cardPiece(rect(.009, -.0012, .026, .0012), '#2a1a12', .003));
  vio.add(cardPiece(circle(.002, .027, 0), '#2a1a12', .003));
  for (let k = 0; k < 2; k++) { const ff = cardPiece(rect(-.004 + k * .007, -.0006, -.003 + k * .007, .0006), '#1a1010', .001, null, { cut: false }); ff.position.z = .0026; vio.add(ff); }
  bake(vio);
  const bowG = new THREE.Group(); bowG.position.set(.002, -.02, .002); cats.fiddle.legs.find(l => l.front && l.side > 0).g.add(bowG);
  rod(bowG, [-.004, 0, 0], [.04, .012, 0], .0007, '#5a3a22', { segs: 4 });
  rod(bowG, [-.002, -.001, 0], [.039, .0105, 0], .00035, '#efe6d2', { segs: 3 });
  uvScale(1);
  onUpdate(t => { const on = t > 19.6 && t < 26.95; vio.visible = bowG.visible = on; });
  // notes de musique en papier noir qui s'envolent du violon (pas pendant le gel)
  const notes = [];
  for (let k = 0; k < 4; k++) {
    const n = new THREE.Group(); world.add(n);
    uvScale(6);
    n.add(cardPiece(shapeOf([[0, 0], [.0016, 0], [.0016, .022], [.011, .017], [.011, .013], [.0016, .017], [.0016, .004]]), '#1d1a22', .0014));
    n.add(cardPiece(circle(.0048, -.0016, .0006), '#1d1a22', .0014));
    uvScale(1); bake(n);
    notes.push(n);
  }
  onUpdate(t => notes.forEach((n, k) => {
    const play = t > 19.8 && t < 26.9 && !(t > FZ[0] && t < FZ[1] + .2), u = mod(t * .45 + k / 4, 1);
    n.visible = play;
    n.position.set(FB[0] + .04 + u * .14, FB[1] + .08 + u * .24, FB[2] + .01 + .03 * Math.sin(u * 6 + k));
    n.rotation.z = .3 * Math.sin(u * 9 + k); n.scale.setScalar(.6 + .8 * Math.sin(Math.PI * u));
  }));
}
// Minuit : le chat noir de Manet (queue en point d'interrogation), sorti par la lucarne de la maison jaune
const D2 = B2.dormers[0];
// devant la lucarne avant d'y entrer : de M_UP droit à l'appui, l'arrière-train passait dans la joue droite de la lucarne
const D2W = [D2.sill[0] + .07, B2.slopeY(D2.sill[2]) + .012, D2.sill[2]];
const M_UP = [D2.sill[0] + .1, B2.slopeY(D2.sill[2] - .03) + .012, D2.sill[2] - .03];   // (+ .012 comme les autres pas sur les pentes : à .003, les pattes entraient dans les tuiles)
const R2 = ridge(B2, TX0 - .1);
cats.minuit = catA(world, chat({ coat: '#1c1b21', dark: '#121116', belly: '#26242c', eye: '#d9c43a', tail: 'question', scale: 1.0 }), [
  K(16.3, D2.sill), K(16.6, [D2.sill[0] + .06, D2.sill[1], D2.sill[2]]), K(16.8, M_UP), K(17.5, slope(B2, M_UP[0], -.86, .012)), K(18.0, R2),
  ...J(18.05, 18.3, R2, PARA_L, .02), ...J(18.35, 18.55, PARA_L, IN_L(-.92), .02),
  // (aller : il contourne le panier, le cageot de poissons au pied de l'étal, et l'étal de la mercière par devant (dessous,
  //  sa tête touchait le plateau) ; retour : par derrière l'étal et le long du parapet,
  //  il passait en diagonale à travers l'étal du poissonnier)
  K(18.75, at(-.7, -1.06)), K(18.95, at(-.4, -1.08)), K(19.1, at(-.2, -1.02)), K(19.2, at(-.15, -.88)), K(19.35, at(.2, -.88)), K(19.45, atP(buyer(YARN))), K(21.3, atP(buyer(YARN), .01)), K(25.3, atP(buyer(YARN), .01)), K(26.0, at(-.02, -.68)),
  K(27.2, at(-.02, -.68)), K(27.4, at(-.3, -.68)), K(27.55, at(-.3, -.52)), K(27.8, at(-.68, -.55)), K(28.05, IN_L(-1.07)),
  ...J(28.1, 28.3, IN_L(-1.07), PARA_L, .02), ...J(28.35, 28.55, PARA_L, R2, .02),
  K(28.8, slope(B2, M_UP[0], -.86, .012)), K(29.15, M_UP), K(29.25, D2W), K(29.35, D2.sill),
], 16.3, { freeze: FZ, gone: 29.35, face: t => t < 21.5 ? [-1, YARN[1]] : [FB[0], FB[2]], pose: (t, m) => (m === 'sit' && t > 19.5 && t < 20.1 ? 'paw' : null) });
// Gris : chat gris qui traverse la ruelle sur la corde à linge, achète un poisson et le rapporte
// (sur la corde, il s'arrête à 8 cm des murs : aux crochets mêmes, son arrière-train ou sa tête entrait dans la façade)
const LU0 = .045, LU1 = .955, LA2 = lineAt(LU0).map((v, i) => i === 1 ? v + .0008 : v), LB2 = lineAt(LU1).map((v, i) => i === 1 ? v + .0008 : v);
const lineKeys = []; for (let k = 0; k <= 10; k++) lineKeys.push(K(16.9 + k * .2, lineAt(LU0 + (LU1 - LU0) * k / 10).map((v, i) => i === 1 ? v + .0008 : v)));
const G_EAVE = [LB[0], B2.slopeY(B2.front - .025) + .012, B2.front - .025];
cats.gris = catA(world, chat({ coat: '#8d8e98', dark: '#6e6f79', marks: 'tabby', markCol: '#6a6b74', belly: '#b6b7c0', eye: '#d4b43a', tail: 'up', scale: 1.0 }), [
  K(16.4, LA2), ...lineKeys,
  ...J(18.95, 19.15, LB2, G_EAVE, .035),
  K(19.5, slope(B2, LB[0], -.86, .012)), K(19.8, ridge(B2, LB[0] + .25)), K(20.0, R2),
  ...J(20.05, 20.25, R2, PARA_L, .02), ...J(20.3, 20.5, PARA_L, IN_L(-.9), .02),
  K(20.64, at(-.68, -.62)), K(20.75, atP(buyer(FISH), .02)), K(25.7, atP(buyer(FISH), .02)), K(25.95, at(-.3, -1.07)), K(26.2, at(-.7, -1.07)), K(26.35, IN_L(-1.07)),   // (par derrière l'étal, pas au travers ; et loin du panier)
  ...J(26.4, 26.6, IN_L(-1.07), PARA_L, .02), ...J(26.65, 26.85, PARA_L, R2, .02),
  K(27.3, ridge(B2, M_UP[0] + .02)), K(27.8, slope(B2, M_UP[0] - .02, -.78, .012)), K(28.2, M_UP), K(28.3, D2W), K(28.4, D2.sill),
], 16.4, { freeze: FZ, gone: 28.4, face: t => [-2, FISH[1]], idle: 'stand' });
{ // le poisson dans la gueule
  const f = new THREE.Group(); f.position.set(.018, -.008, 0); cats.gris.head.add(f);
  uvScale(6);
  f.add(cardPiece(smoothShape([[-.02, 0], [-.008, .006], [.01, .005], [.018, .001], [.01, -.005], [-.008, -.005]], 20), '#aab4bf', .0018, new THREE.MeshStandardMaterial({ color: 0xaab4bf, metalness: .55, roughness: .35 })));
  f.add(cardPiece(shapeOf([[-.019, 0], [-.028, .007], [-.026, 0], [-.028, -.007]]), '#8a95a2', .0014));
  uvScale(1); bake(f);
  f.rotation.z = -.4;
  onUpdate(t => { f.visible = t > 25.55; });
}
// la Pie : blanche tachée de gris, sortie par la tabatière de la maison rose
const S1 = B1.skylights[0].at;
// (R2b : 11 cm du bout de la maison jaune ; à 6 cm, la Pie y atterrissait l'arrière-train dans le pignon de la maison rose)
const R1 = ridge(B1, B1.x + B1.w / 2 - .05), R2b = ridge(B2, B2.x - B2.w / 2 + .11);
cats.pie = catA(world, chat({ coat: '#f1ede4', marks: 'patch', markCol: '#5e5f6a', eye: '#c9a63a', tail: 's', scale: .95 }), [
  K(17.0, slope(B1, S1[0] + .06, S1[2], .012)), K(17.35, slope(B1, S1[0] + .12, S1[2], .012)), K(17.65, slope(B1, S1[0] + .12, -.84, .012)), K(17.9, ridge(B1, S1[0] + .1)), K(18.4, R1),
  ...J(18.45, 18.7, R1, R2b, .03),
  K(19.6, R2),
  ...J(19.65, 19.85, R2, PARA_L, .02), ...J(19.9, 20.1, PARA_L, IN_L(-1.0), .02),
  K(20.4, at(-.72, -.52)), K(20.7, at(-.3, -.5)), K(20.85, atP(buyer(FISH), .13)), K(26.9, atP(buyer(FISH), .13)), K(27.05, at(-.3, -.52)), K(27.3, at(-.68, -.55)), K(27.55, IN_L(-1.07)),   // (par derrière l'étal, à l'aller comme au retour)
  ...J(27.6, 27.8, IN_L(-1.07), PARA_L, .02), ...J(27.85, 28.05, PARA_L, R2, .02),
  K(28.5, R2b), ...J(28.55, 28.8, R2b, R1, .045),
  K(29.0, ridge(B1, S1[0] + .1)), K(29.1, slope(B1, S1[0] + .12, -.84, .012)), K(29.25, slope(B1, S1[0] + .12, S1[2], .012)), K(29.45, S1),
], 17.0, { freeze: FZ, gone: 29.45, face: () => [-1, FISH[1]], idle: 'stand' });
// le rendez-vous de Manet : un chat noir et un chat blanc nez à nez sur le faîtage de la maison verte
const S4 = B4.skylights[0].at;
cats.manetN = catA(world, chat({ coat: '#1c1b21', dark: '#121116', eye: '#d9c43a', tail: 'question', scale: .9 }), [
  K(17.5, slope(B4, S4[0] - .06, S4[2], .012)), K(17.8, slope(B4, S4[0] - .12, S4[2], .012)), K(18.05, slope(B4, S4[0] - .12, -.84, .012)), K(18.3, ridge(B4, S4[0] - .06)), K(27.4, ridge(B4, S4[0] - .06)), K(27.65, slope(B4, S4[0] - .12, -.84, .012)), K(27.9, slope(B4, S4[0] - .12, S4[2], .012)), K(28.2, S4),
], 17.5, { gone: 28.2, face: () => [3, B4.z], freeze: FZ });
cats.manetB = catA(world, chat({ coat: '#f4f0e8', dark: '#dcd6cc', eye: '#7fc0a0', tail: 's', scale: .9 }), [
  K(17.9, slope(B4, S4[0] + .06, S4[2], .012)), K(18.2, slope(B4, S4[0] + .12, S4[2], .012)), K(18.45, slope(B4, S4[0] + .12, -.82, .012)), K(18.8, ridge(B4, S4[0] + .2)), K(27.7, ridge(B4, S4[0] + .2)), K(28.2, slope(B4, S4[0] + .12, -.82, .012)), K(28.5, slope(B4, S4[0] + .12, S4[2], .012)), K(28.8, S4),   // (après le noir : ils se croisaient dans la tabatière)
], 17.9, { gone: 28.8, face: () => [1, B4.z], freeze: FZ, idle: 'sit' });
// le gros matou endormi contre la souche tiède de la maison crème (il ne se réveille pas)
cats.matou = catA(world, chat({ coat: '#9a8a76', marks: 'tabby', markCol: '#5e5244', eye: '#b8a43a', tail: 'low', scale: 1.05 }), [
  K(0, [F1.chimneys[0].x - .1, F1.ridgeY - .002, F1.z]),
], 12.8, { idle: 'sleep', face: () => [10, F1.z], swish: .3 });
// les pigeons en origami : endormis sur le faîtage de la boulangerie, la cloche les fait s'envoler autour du clocher
for (let i = 0; i < 3; i++) {
  const b = origamiBird(i === 1 ? '#c9cbd6' : '#e4e2ea', .7); world.add(b.g);
  // (perchés à + .026 du faîtage : plus bas, leurs ailes repliées et leur queue entraient dans les tuiles)
  const perch = [F3.x - .3 + i * .12, F3.ridgeY + .026, F3.z], n = i === 1 ? -3 : 3 + i, r = .55 + i * .14, y0 = 1.75 + i * .12;
  onUpdate(t => {
    const p = life(t, 12.4 + i * .15, 12.9 + i * .15), f = smooth(prog(t, 16.05 + i * .1, 17.2 + i * .1));
    b.g.visible = p > 0;
    const a = cyc(t, n) * Math.PI * 2 + i * 2.1;
    const fly = [TW.x + Math.cos(a) * r, y0 + .05 * osc(t, 1.5, i), TW.z + Math.sin(a) * r];
    // (au décollage il bondit d'abord : en ouvrant les ailes sur place, leurs pointes entraient dans les tuiles)
    b.g.position.set(lerp(perch[0], fly[0], f), lerp(perch[1], fly[1], f) + .07 * clamp((t - 16.05 - i * .1) / .06) * (1 - f), lerp(perch[2], fly[2], f));
    b.g.rotation.set(0, f > .02 ? -a - Math.sign(n) * HALF : Math.PI, f > .02 ? -Math.sign(n) * .25 : 0);
    if (f > 0) b.flap(t, i * 1.3, 8 + i); else b.flap(0, 0, 0);
    b.g.scale.y = Math.max(.01, spring(p)) * (f > 0 ? 1 : .8);
  });
}

// ---------------------------------------------------------------- la lune descend à l'aube
onUpdate(t => { if (sky.sun) { const d = smooth(prog(t, 26.6, 29.6)); sky.sun.position.y -= .55 * d; sky.sun.position.x += .25 * d; } });

// ---------------------------------------------------------------- lumière : nuit bleue au clair de lune, puis l'aube rose
const NIGHT = { key: '#b9c3ff', keyDir: [5.5, 7.0, 4.5], hemi: '#6c76aa', rim: '#9fb0ff', bg: '#0c0c16', keyI: 3.9, hemiI: .75, rimI: 1.1, glow: 1.0, spotI: 5.2 };
const DAWN = { key: '#ffc6a6', keyDir: [-6.5, 3.4, 4.5], hemi: '#c2b0cc', rim: '#ffd8c4', bg: '#1a1218', keyI: 4.2, hemiI: .8, rimI: .9, glow: .35, spotI: 5.2 };
Object.assign(LOOK, NIGHT);
const mixC = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString();
function look(t) {
  const n = smooth(prog(t, 26.6, 29.4));
  const L = {}; for (const k of ['key', 'hemi', 'rim', 'bg']) L[k] = mixC(NIGHT[k], DAWN[k], n);
  for (const k of ['keyI', 'hemiI', 'rimI', 'glow']) L[k] = lerp(NIGHT[k], DAWN[k], n);
  L.keyDir = NIGHT.keyDir.map((v, i) => lerp(v, DAWN.keyDir[i], n));
  // pendant le gel, les fenêtres de la ville baissent un peu (on retient son souffle)
  L.glow *= 1 - .25 * smooth(prog(t, 21.7, 21.9)) * (1 - smooth(prog(t, 24.8, 25.0)));
  return L;
}

// ---------------------------------------------------------------- l'envers du décor
cats.neige.g.userData.coulisses = { nom: 'Neige', note: 'Chatte blanche à collier rouge et grelot de laiton, queue en S ; elle dort sur ses caisses sous la fenêtre.', t: 18.5 };
cats.fiddle.g.userData.coulisses = { nom: 'Le chat violoneux', note: 'Chat smoking à plastron blanc, violon de carton sous le menton, archet de tourillon dans la patte.', t: 22.0 };
cats.minuit.g.userData.coulisses = { nom: 'Minuit, le chat noir', note: 'D’après Manet : silhouette noire, queue en point d’interrogation en cinq cartes articulées, œil jaune.', t: 22.0 };
cats.fish.g.userData.coulisses = { nom: 'Le poissonnier', note: 'Grand tigré roux, rayures découpées une à une, attaches parisiennes aux épaules et aux cuisses.', t: 22.0 };
towerG.userData.coulisses.t = 20;

// ---------------------------------------------------------------- caméra : découpage en plans (temps de scène)
const livre = bookShots();
const o0 = livre.opening.at(-1);
run({
  title: meta.titre, subtitle: meta.sousTitre, look,
  shots: [
    ...livre.opening,
    // la ville se plie : lente avancée d'ensemble
    { t: [o0.t[1], 9.6], from: o0.to, to: [[.3, 3.0, 7.0], [0, .55, -1.1]] },
    // coupe : le rang du fond et le clocher qui se montent
    { t: [9.6, 12.4], from: [[-1.6, 1.55, 3.0], [-2.5, .75, -1.5]], to: [[-1.85, 1.45, 2.75], [-2.6, .75, -1.5]] },
    // coupe : le toit-terrasse, ses étals et ses guirlandes ; Neige dort sur ses caisses
    { t: [12.4, 15.0], from: [[1.75, 1.3, 1.25], [.2, .62, -.9]], to: [[1.6, 1.2, 1.1], [.25, .62, -.9]] },
    // coupe : le cadran, l'aiguille rejoint midi, la cloche sonne, les pigeons s'envolent
    { t: [15.0, 16.9], from: [[-3.1, 1.35, -.6], [-3.6, 1.0, -2.3]], to: [[-3.15, 1.32, -.75], [-3.6, 1.02, -2.3]] },
    // coupe : les chats arrivent par la lucarne et la corde à linge
    { t: [16.9, 19.0], from: [[-1.05, .95, 1.25], [-1.6, .5, -.55]], to: [[-.95, .92, 1.12], [-1.55, .52, -.6]] },
    // coupe : au ras du zinc, travelling le long des étals allumés
    { t: [19.0, 21.5], from: [[-.7, .9, .22], [-.5, .6, -.85]], to: [[.05, .9, .22], [.2, .6, -.85]], ease: x => x },
    // coupe : le volet s'ouvre, le bourgeois se penche avec sa bougie
    { t: [21.5, 23.0], from: [[.46, .82, -.38], [.84, .69, -.9]], to: [[.5, .8, -.45], [.84, .69, -.9]] },
    // coupe : contrechamp depuis la fenêtre, le marché pétrifié
    { t: [23.0, 24.9], from: [[1.05, 1.02, -.35], [-.15, .6, -.9]], to: [[1.02, .98, -.42], [-.15, .6, -.9]] },
    // coupe : le marché repart, le chaton bondit, le violoneux
    { t: [24.9, 26.5], from: [[.05, .7, .02], [-.05, .63, -.62]], to: [[.1, .69, -.02], [-.02, .63, -.62]] },
    // coupe : le coq chante sur la charrette, l'aube
    { t: [26.5, 27.7], from: [[1.0, .4, 1.35], [.45, .26, .6]], to: [[.98, .39, 1.3], [.45, .27, .6]] },
    // coupe : plan d'ensemble, chacun rentre chez soi
    { t: [27.7, 29.0], from: [[1.9, 1.75, 2.9], [-.3, .55, -.9]], to: [[2.0, 1.85, 3.1], [-.3, .55, -.9]] },
    // coupe : Neige endormie sous les volets clos
    { t: [29.0, 30.5], from: [[.6, .74, -.44], [.71, .665, -.9]], to: [[.62, .73, -.48], [.71, .665, -.9]] },
    // coupe : de profil, la page se relève et presse les toits
    { t: [30.5, TL.read[0]], from: [[10.2, 3.2, .6], [-.4, 1.3, -2.6]], to: [[10.6, 3.4, .1], [-.4, 1.5, -2.8]] },
    ...livre.ending,
  ],
});
