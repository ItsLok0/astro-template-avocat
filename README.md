# astro-template-avocat

Template Astro + TinaCMS pour cabinet d'avocat (contenu 100 % fictif). En cours de construction : voir `SUIVI.md` et `docs/PLAN-PR.md`.

## Installation

```bash
npm install
npm run dev     # serveur local (http://localhost:4321)
npm run build   # vérification TypeScript + build statique dans dist/
npm run preview # prévisualiser le build
```

Node 22 ou plus récent recommandé.

## Structure

```
src/pages/       pages du site
src/layouts/     layouts communs
src/components/  composants
src/content/     contenu Markdown (collections)
src/data/        réglages du site
src/styles/      CSS global
public/          fichiers statiques
```

## Personnalisation du design

Couleurs, polices, tailles et espacements sont des variables CSS dans `src/styles/tokens.css`. Les composants utilisent les rôles (`--color-link`, `--color-bg-alt`…) : changer une valeur la change partout. Polices auto-hébergées via Fontsource (aucune requête vers Google Fonts).
