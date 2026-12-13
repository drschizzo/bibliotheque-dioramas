// Construit le site statique de la bibliothèque dans _site/ (publié par GitHub Pages).
//
//   node outils/construire.mjs --atelier ../diorama        (en local, avec une copie de l'atelier)
//   [--racine <bibliothèque>] [--sortie <dossier>]
//
// Pour chaque dioramas/<id>/ : vérifie le paquet avec les règles de l'atelier (fiche, moteur figé et intact, fichiers
// autorisés, code sans réseau ni import externe), puis écrit son lecteur (iframe isolée + politique de sécurité).
// Le site ne contient que : la page de l'atelier (etagere/), son « envers du décor » (coulisses.html, les pièces des
// livres qui en ont), lire.html, les paquets, les moteurs figés utilisés et les versions de three dont ils ont besoin.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const ici = path.resolve(arg('racine', path.join(path.dirname(new URL(import.meta.url).pathname), '..')));   // --racine : la bibliothèque (le script peut tourner depuis ailleurs)
const atelier = path.resolve(arg('atelier', path.join(ici, '.cache/atelier')));
const out = path.resolve(arg('sortie', path.join(ici, '_site')));
if (!fs.existsSync(path.join(atelier, 'moteur/versions/registre.json'))) { console.error(`✘ atelier introuvable : ${atelier} (--atelier <dossier>)`); process.exit(1); }
const imp = f => import(pathToFileURL(path.join(atelier, f)).href);
const { verifierPaquet } = await imp('moteur/publication.mjs');
const { pageLecteur, registre } = await imp('moteur/versions.mjs');
const R = registre(atelier);

fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const copie = (a, b) => fs.cpSync(a, b, { recursive: true });

// three : une copie par version utilisée (build/ et examples/jsm/ sans libs/)
const threes = new Set();
function vendor(v) {
  const dest = path.join(out, 'vendor', `three@${v}`); if (fs.existsSync(dest)) return;
  let src = path.join(atelier, 'node_modules/three');
  if (!fs.existsSync(src) || JSON.parse(fs.readFileSync(path.join(src, 'package.json'))).version !== v) {
    const cache = path.join(ici, '.cache', `three-${v}`);
    if (!fs.existsSync(path.join(cache, 'package'))) {
      fs.mkdirSync(cache, { recursive: true });
      const tgz = execFileSync('npm', ['pack', `three@${v}`, '--silent'], { cwd: cache, encoding: 'utf8' }).trim().split('\n').pop();
      execFileSync('tar', ['xzf', tgz], { cwd: cache });
    }
    src = path.join(cache, 'package');
  }
  for (const f of ['three.module.js', 'three.core.js']) { fs.mkdirSync(path.join(dest, 'build'), { recursive: true }); fs.copyFileSync(path.join(src, 'build', f), path.join(dest, 'build', f)); }
  fs.cpSync(path.join(src, 'examples/jsm'), path.join(dest, 'examples/jsm'), { recursive: true, filter: s => !s.includes(`${path.sep}jsm${path.sep}libs`) });
  // de libs/, seulement le décodeur des pièces compressées de l'atelier (meshopt, JavaScript + WebAssembly embarqué)
  const meshopt = path.join(src, 'examples/jsm/libs/meshopt_decoder.module.js');
  if (fs.existsSync(meshopt)) { fs.mkdirSync(path.join(dest, 'examples/jsm/libs'), { recursive: true }); fs.copyFileSync(meshopt, path.join(dest, 'examples/jsm/libs/meshopt_decoder.module.js')); }
  fs.copyFileSync(path.join(src, 'LICENSE'), path.join(dest, 'LICENSE'));
  threes.add(v);
}

// les livres
const livres = [], erreurs = [];
for (const id of fs.readdirSync(path.join(ici, 'dioramas')).sort()) {
  const dir = path.join(ici, 'dioramas', id); if (!fs.statSync(dir).isDirectory()) continue;
  const { erreurs: e, fiche } = verifierPaquet(atelier, dir, { central: true });
  if (e.length) { erreurs.push(...e.map(x => `${id} : ${x}`)); continue; }
  const v3 = R.versions[fiche.moteur].three;
  vendor(v3);
  const dm = path.join(out, 'moteur/versions', fiche.moteur);
  if (!fs.existsSync(dm)) { fs.mkdirSync(dm, { recursive: true }); fs.copyFileSync(path.join(atelier, 'moteur/versions', fiche.moteur, 'engine.js'), path.join(dm, 'engine.js')); }
  const dd = path.join(out, 'dioramas', id); copie(dir, dd);
  fs.writeFileSync(path.join(dd, 'index.html'), pageLecteur(fiche, { three: `../../vendor/three@${v3}`, threeDir: path.join(out, 'vendor', `three@${v3}`), central: true }));
  const infos = JSON.parse(fs.readFileSync(path.join(dir, 'apercu/infos.json'), 'utf8'));
  const img = n => `dioramas/${id}/apercu/${n}`;
  const { $schema, ...publique } = fiche;
  livres.push({ ...publique, url: `lire.html?id=${encodeURIComponent(id)}`, duree: infos.duree ?? null, pages: infos.pages ?? 1,
    coulisses: fs.existsSync(path.join(dir, 'coulisses/pieces.json')) ? `dioramas/${id}/coulisses/pieces.json` : null,
    images: { couverture: img('couverture.jpg'), or: img('couverture-or.png'), relief: img('couverture-relief.png'), affiche: img('affiche.jpg'),
      film: fs.existsSync(path.join(dir, 'apercu/film.mp4')) ? img('film.mp4') : null } });
}
if (erreurs.length) { erreurs.forEach(e => console.log('  ✘', e)); console.log(`✘ ${erreurs.length} problème(s) : site non construit`); process.exit(1); }

// la page : celle de l'atelier (index.html + etagere/), avec three pris dans vendor/, et lire.html
const v3site = R.versions[R.courante].three; vendor(v3site);
copie(path.join(atelier, 'etagere'), path.join(out, 'etagere'));
for (const page of ['index.html', 'coulisses.html']) if (fs.existsSync(path.join(atelier, page)))
  fs.writeFileSync(path.join(out, page), fs.readFileSync(path.join(atelier, page), 'utf8').replaceAll('./node_modules/three', `./vendor/three@${v3site}`));
for (const f of fs.readdirSync(path.join(ici, 'site'))) copie(path.join(ici, 'site', f), path.join(out, f));
fs.writeFileSync(path.join(out, 'catalogue.json'), JSON.stringify({ version: 1, genere: new Date().toISOString(), livres, erreurs: [] }) + '\n');
fs.writeFileSync(path.join(out, '.nojekyll'), '');
let taille = 0; const tour = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? tour(path.join(d, f.name)) : taille += fs.statSync(path.join(d, f.name)).size; }; tour(out);
console.log(`✔ ${livres.length} livre(s), moteur(s) ${[...new Set(livres.map(l => l.moteur))].join(', ')}, three ${[...threes].join(', ')} → ${path.relative(process.cwd(), out) || out} (${(taille / 1048576).toFixed(1)} Mo)`);
