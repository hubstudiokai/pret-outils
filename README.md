# Outilthèque des Tilleuls

Le site d’une petite association de quartier qui prête des outils. On y voit les outils, leur
caution et leur état, et on peut demander à en emprunter un.

L’association, les outils et les personnes sont inventés. Le dépôt ne contient aucune donnée
réelle&nbsp;: il sert de projet d’essai.

## Lancer le site

Il faut Node.js 24 et npm.

```sh
npm ci
npm start
```

Le site répond sur <http://localhost:3000>. Pour travailler dessus, `npm run dev` le relance à
chaque changement. La page `/health` dit si le site fonctionne.

| Réglage | Rôle | Par défaut |
|---|---|---|
| `PORT` | Le port du site | `3000` |
| `TOOLS_FILE` | La liste des outils | `data/tools.json` |
| `DATA_DIR` | Le dossier où le site garde ce que les visiteurs envoient | `var` |

## Vérifier

```sh
npm run lint
npm test
```

## Changer le site

Les règles du site (écriture, recherche, formulaires, accessibilité) sont dans
[CONTRIBUTING.md](CONTRIBUTING.md). Lisez-les avant de changer une page&nbsp;: chaque changement
est vérifié sur ces règles avant d’être ajouté.

## Où se trouve quoi

- `server.js` lance le site.
- `src/` contient les pages (`app.js`), les outils, les demandes et l’écriture des valeurs.
- `views/` contient les pages en HTML (EJS), `public/` la feuille de style.
- `data/tools.json` contient les outils d’exemple.
- `test/` contient les tests.
