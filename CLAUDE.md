# Template Astro – cabinet d'avocat

## But
Template vendu en ligne pour avocats et petits cabinets francophones. Doit être : accessible (RGAA / WCAG 2.2 AA intégré au code), rapide, facile à modifier par un non-développeur via TinaCMS.

## Stack
- Astro (version stable actuelle), TypeScript
- TinaCMS pour l'édition du contenu
- CSS simple et maintenable (pas de dépendance lourde sans raison)
- Contenu en Markdown / collections Astro

## Pages prévues (à confirmer)
Accueil, Cabinet / Avocat, Domaines d'intervention, Honoraires, Contact, Mentions légales.

## Accessibilité (non négociable)
- HTML sémantique, landmarks, un seul h1 par page, hiérarchie des titres
- Navigation complète au clavier, focus visible, lien d'évitement
- Contrastes AA, textes alternatifs, formulaires étiquetés avec messages d'erreur
- Respect de prefers-reduced-motion
- **Largeur minimale : 320 px** (RGAA 10.11 / WCAG 1.4.10 Reflow) : aucune perte de contenu ni défilement horizontal à 320 px de large (équivalent zoom 400 %). Tout nouveau composant se vérifie à 320 px, jamais seulement à 375 px.
- Langue déclarée (fr)

## Conventions
- Contenu fictif uniquement (noms, adresses, textes)
- Petits commits, une PR par étape, description claire en français
- Documenter l'installation et la personnalisation dans README.md

## Suivi
Décisions et prochaine étape : SUIVI.md
