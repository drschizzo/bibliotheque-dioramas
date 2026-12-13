// Contrôle d'une pull request de publication (CI) :
//   node outils/controle-pr.mjs --auteur <login GitHub de la PR> --base <sha de la branche visée> [--mainteneurs a,b]
// Une PR de publication ne touche qu'un ou plusieurs dossiers dioramas/<id>/. Pour chacun :
//   - nouveau livre : fiche.auteur = l'auteur de la PR, id libre ;
//   - mise à jour : même auteur qu'avant, version plus grande ;
//   - suppression : seulement par son auteur.
// Les mainteneurs peuvent tout modifier (outils, site, livres de n'importe qui).
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const auteur = arg('auteur'), base = arg('base'), mainteneurs = (arg('mainteneurs', '') || '').split(',').filter(Boolean);
if (!auteur || !base) { console.error('usage : --auteur <login> --base <sha>'); process.exit(1); }
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
const fichiers = git('diff', '--name-only', `${base}...HEAD`).split('\n').filter(Boolean);
const cmp = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
const lireBase = f => { try { return JSON.parse(git('show', `${base}:${f}`)); } catch { return null; } };
const erreurs = [], mainteneur = mainteneurs.includes(auteur), ids = new Set();
for (const f of fichiers) {
  const m = f.match(/^dioramas\/([a-z0-9-]+)\//);
  if (!m) { if (!mainteneur) erreurs.push(`${f} : une publication ne modifie que dioramas/<id>/`); continue; }
  ids.add(m[1]);
}
for (const id of ids) {
  const f = `dioramas/${id}/diorama.json`, avant = lireBase(f), apres = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  if (mainteneur) continue;
  if (!apres) { if (avant && avant.auteur !== auteur) erreurs.push(`${id} : seul ${avant.auteur} peut retirer ce livre`); continue; }
  if (apres.auteur !== auteur) erreurs.push(`${id} : fiche.auteur « ${apres.auteur} » ≠ auteur de la pull request « ${auteur} »`);
  if (avant) {
    if (avant.auteur !== auteur) erreurs.push(`${id} : ce livre appartient à ${avant.auteur}`);
    if (cmp(apres.version, avant.version) <= 0) erreurs.push(`${id} : version ${apres.version} ≤ ${avant.version} déjà publiée`);
  }
}
for (const e of erreurs) console.log('  ✘', e);
console.log(erreurs.length ? `✘ pull request refusée` : `✔ ${ids.size} livre(s) : ${[...ids].join(', ') || '—'}${mainteneur ? ' (mainteneur)' : ''}`);
process.exit(erreurs.length ? 1 : 0);
