# Suivi – template avocat

## Décisions
- 01/12/2026 : niche = cabinet d'avocat. Vente sur Gumroad après SIRET (RDV France Travail le 09/12).
- 01/12/2026 : direction de design choisie = **C. Éditorial sobre** : encre #111111, pierre #EDEBE7, bordeaux #7A1F2B ; Newsreader (titres) + Work Sans (texte). Accueil : titre XXL sans image, domaines en liste numérotée, citation/valeurs, présentation, contact.
- 01/12/2026 : maquette d'accueil validée = **variante 5** (mix des variantes 1 et 4), maquette : https://claude.ai/artifact/9jRcxGM1ym3yqKkZ3F4J5K (bouton 5). À reprendre en code :
  - Navigation de la variante 1 : logo à gauche, liens en majuscules espacées, filet fin dessous, non collée au scroll, lien de la page courante souligné en bordeaux (`aria-current="page"`). Bouton « Rendez-vous » ajouté dans l'en-tête le 03/12 (voir décisions).
  - Barre du haut : horaires, « Ouvert aujourd'hui », téléphone, adresse. ~~Barre « Appeler / Rendez-vous » collée en bas sur mobile~~ (écartée le 03/12, voir décisions).
  - Accueil : titre XXL « Le droit, dit clairement. » → « Que cherchez-vous ? » avec 3 accès (mon problème, le prix, un rendez-vous) → domaines en 6 cartes encadrées (grille de 3, cartes entières cliquables) → citation sur fond pierre → honoraires → cabinet → contact sur fond sombre.
  - Repères : fil d'Ariane sur les pages intérieures, sommaire latéral qui suit le scroll (grand écran).
  - Contenu fictif : Cabinet Varenne, Lyon.
- Polices auto-hébergées (Fontsource), couleurs en variables CSS pour changer de palette facilement.

- 03/12/2026 : **largeur minimale = 320 px** (RGAA 10.11 / WCAG 1.4.10), et non 375 px. Inscrit dans CLAUDE.md ; la PR 4 parlait à tort de 375 px.
- 03/12/2026 : **pas de barre mobile Appeler / Rendez-vous** (écartée, elle mangeait de l'écran ; le téléphone reste dans la barre du haut et le pied de page). À la place : **en-tête collant en haut** (logo, menu, bouton Rendez-vous) sur toutes les tailles ; la barre d'infos défile. Désactivé si l'écran est très court (< 30 rem de haut, zoom 400 %). `scroll-padding-top` géré par script. Pied de page toujours collé en bas de la fenêtre (sticky footer).

## Directions écartées
- A. Classique institutionnel (bleu nuit / ivoire / or ; Playfair Display + Source Sans 3).
- B. Moderne chaleureux (vert sapin / blanc cassé / terracotta ; Fraunces + Inter).
- Variantes de maquette 2 (portrait + cartes, sauf les cartes reprises), 3 (code annoté) et 4 (parcours clair, sauf les repères UX repris) : non retenues telles quelles.

## Plan validé (01/12/2026) : 13 PR
Détail et checklists de vérification de chaque PR : `docs/PLAN-PR.md`. Chaque PR s'ouvre avec sa checklist dans la description ; Pierre la coche, merge, puis on lance l'étape « Ensuite ».

| PR | Contenu | Modèle | Ensuite |
|----|---------|--------|---------|
| 1 | Init Astro + TypeScript | Sonnet | PR 2 |
| 2 | Design tokens et polices | Sonnet | PR 3 |
| 3 | Layout de base, lien d'évitement | Sonnet | PR 4 |
| 4 | Barre du haut et en-tête | Sonnet | PR 5 |
| 5 | Pied de page et barre mobile | Sonnet | PR 6 |
| 6 | Réglages du site et contenu fictif | Sonnet | PR 7 |
| 7 | Collections de contenu | Sonnet | PR 8 |
| 8 | Accueil, partie haute | Sonnet | PR 9 |
| 9 | Accueil, partie basse | Sonnet | PR 10 |
| 10 | Pages Cabinet et Domaines | Sonnet | PR 11 |
| 11 | Honoraires, Contact, Mentions légales | Sonnet | PR 12 |
| 12 | TinaCMS | Opus | PR 13 |
| 13 | Finitions et livraison | Sonnet | Packaging Gumroad, après le SIRET |

## Avancement
- [x] Design (PR #2)
- [x] PR 1 (mergée, #4)
- [x] PR 2 (mergée, #5)
- [x] PR 3 (mergée)
- [x] PR 4 (mergée, #7)
- [x] PR 5 (mergée, #8)
- [x] PR 6 (mergée, #9)
- [ ] PR 7 (ouverte, en relecture) · PR 8 à 13

## Collections de contenu (PR 7)
- Définies dans `src/content.config.ts` (loader `glob`, schémas Zod via `astro/zod`).
- `domaines` : 6 fichiers Markdown dans `src/content/domaines/` (title, summary ≤ 200 car., order, questions[]).
- `honoraires` : 3 fichiers JSON dans `src/content/honoraires/` (title, price en texte libre, description, includes[], order).
- `equipe` : 3 fichiers Markdown dans `src/content/equipe/` (name, role, specialties[], order). Pas de photo pour l'instant (à voir PR 10 / 12).
- Un fichier = une entrée ; tri par `order`. Aucune page ne les affiche encore (PR 8 et suivantes).

## Prochaine action
PR 7 ouverte : collections `domaines` (6), `honoraires` (3), `equipe` (3), contenu fictif. Pierre teste, coche la checklist, merge, puis on lance PR 8 (accueil, partie haute, Sonnet).
