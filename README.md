# Bibliothèque des dioramas en papier · Paper diorama library

Le site commun où sont rangés tous les dioramas publiés. Les dioramas se créent avec l'**atelier**
([drschizzo/diorama](https://github.com/drschizzo/diorama) : moteur, skill Claude « diorama », outil `./diorama`),
puis s'envoient ici avec `./diorama publier <nom>`, qui ouvre une pull request.

*The shared site that shelves every published diorama. Dioramas are made with the **workshop**
([drschizzo/diorama](https://github.com/drschizzo/diorama)) and sent here with `./diorama publier <name>`, which opens a pull request.*

## Contenu

```
dioramas/<id>/          un paquet par livre : diorama.json, scene.js, [briques.js], apercu/ (+ film.mp4 facultatif), [coulisses/]
site/lire.html          page de lecture : le diorama dans une iframe isolée, ou son film sur un appareil sans 3D
outils/construire.mjs   construit _site/ (vérifie chaque paquet avec les règles de l'atelier)
outils/controle-pr.mjs  contrôle d'une pull request : auteur, version, fichiers touchés
outils/serveur.mjs      sert _site/ en local comme GitHub Pages
atelier.json            version de l'atelier utilisée (moteurs figés, schéma, page de la bibliothèque)
.github/workflows/      CI : contrôle des pull requests, construction et mise en ligne (GitHub Pages)
```

La page d'accueil (l'étagère, en français et en anglais) vient de l'atelier : chacun voit chez lui ses livres comme ils
apparaîtront ici. Ce dépôt ne contient que les paquets publiés, la page de lecture et la construction.

## Ce que garantit la construction

- **Fiche** valide (schéma de l'atelier), **moteur** figé et intact (empreinte sha256 du registre de l'atelier).
- **Fichiers** : seulement `diorama.json`, `scene.js`, `briques.js`, `apercu/`, `coulisses/` ; code de moins de 1 Mo, aperçus de moins de 3 Mo,
  pièces de l'atelier de moins de 6 Mo (`.glb` autonomes listés dans `pieces.json` : ni fichier ni adresse externe, extensions glTF connues).
- **Code** : imports limités à `diorama`, `three`, `three/addons/…`, `./briques.js`, `./diorama.json` ; ni réseau, ni
  stockage, ni `eval`, ni adresse externe.
- **Lecteur** régénéré ici depuis la fiche (le paquet n'en apporte pas), avec une politique de sécurité (CSP) qui
  n'autorise que les fichiers du site ; il ne s'ouvre que dans `lire.html`, dans une iframe `sandbox="allow-scripts"`
  (origine opaque : le diorama ne voit ni le site ni les autres livres).
- **Pull request** : un auteur ne touche que `dioramas/<id>/` ; `fiche.auteur` = son identifiant GitHub ; une mise à jour
  garde le même auteur et augmente `fiche.version`. Les outils de contrôle sont pris dans `main`, jamais dans la PR.
- **Relecture humaine** avant fusion : c'est elle qui décide de ce qui est publié.

## En local

```bash
node outils/construire.mjs --atelier ../diorama
node outils/serveur.mjs            # http://localhost:8800/
```

## Mise en ligne

GitHub Pages, source « GitHub Actions » (Settings → Pages). Chaque fusion dans `main` reconstruit et publie le site.
Pour figer la version de l'atelier, mettre un tag ou un commit dans `atelier.json` → `ref`.
