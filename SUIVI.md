# Suivi – template avocat

## Décisions
- 01/12/2026 : niche = cabinet d'avocat. Vente sur Gumroad après SIRET (RDV France Travail le 09/12).
- 01/12/2026 : direction de design choisie = **C. Éditorial sobre** : encre #111111, pierre #EDEBE7, bordeaux #7A1F2B ; Newsreader (titres) + Work Sans (texte). Accueil : titre XXL sans image, domaines en liste numérotée, citation/valeurs, présentation, contact.
- 01/12/2026 : maquette d'accueil validée = **variante 5** (mix des variantes 1 et 4), maquette : https://claude.ai/artifact/9jRcxGM1ym3yqKkZ3F4J5K (bouton 5). À reprendre en code :
  - Navigation de la variante 1 : logo à gauche, liens en majuscules espacées, filet fin dessous, non collée au scroll, lien de la page courante souligné en bordeaux (`aria-current="page"`). Pas de bouton « Prendre rendez-vous » dans l'en-tête.
  - Barre du haut : horaires, « Ouvert aujourd'hui », téléphone, adresse. Barre « Appeler / Rendez-vous » collée en bas sur mobile.
  - Accueil : titre XXL « Le droit, dit clairement. » → « Que cherchez-vous ? » avec 3 accès (mon problème, le prix, un rendez-vous) → domaines en 6 cartes encadrées (grille de 3, cartes entières cliquables) → citation sur fond pierre → honoraires → cabinet → contact sur fond sombre.
  - Repères : fil d'Ariane sur les pages intérieures, sommaire latéral qui suit le scroll (grand écran).
  - Contenu fictif : Cabinet Varenne, Lyon.
- Polices auto-hébergées (Fontsource), couleurs en variables CSS pour changer de palette facilement.

## Directions écartées
- A. Classique institutionnel (bleu nuit / ivoire / or ; Playfair Display + Source Sans 3).
- B. Moderne chaleureux (vert sapin / blanc cassé / terracotta ; Fraunces + Inter).
- Variantes de maquette 2 (portrait + cartes, sauf les cartes reprises), 3 (code annoté) et 4 (parcours clair, sauf les repères UX repris) : non retenues telles quelles.

## Prochaine action
PR suivante = initialisation Astro + TinaCMS + layout de base (en-tête, barre du haut, pied de page) selon la variante 5. Modèle proposé : Sonnet, en attente de validation de Pierre. Rien n'est codé tant qu'il n'a pas validé.
