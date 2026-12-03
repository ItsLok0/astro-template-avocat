# Plan révisé : 13 PR, chacune avec sa checklist

Règle : à chaque PR, tu coches la checklist dans la description. Une fois tout coché et la PR mergée, tu lances l'étape « Ensuite ». SUIVI.md notera cette étape suivante pour chaque PR.
Commandes de base pour tester : `npm install`, `npm run dev`, `npm run build`.

## PR 1 · Init Astro (Sonnet)
Astro + TypeScript, structure de dossiers, page vide, .gitignore, scripts npm.
- [ ] `npm install` passe sans erreur
- [ ] `npm run dev` affiche une page sur localhost
- [ ] `npm run build` passe sans erreur ni warning
- [ ] `<html lang="fr">` présent
Ensuite : PR 2.

## PR 2 · Design tokens et polices (Sonnet)
Variables CSS (encre, pierre, bordeaux), Newsreader + Work Sans en Fontsource, reset, styles de base (titres, liens, focus visible).
- [ ] Les polices s'affichent (onglet Réseau : aucune requête vers Google Fonts)
- [ ] Changer une couleur dans une seule variable la change partout
- [ ] Le focus clavier (Tab) est bien visible
Ensuite : PR 3.

## PR 3 · Layout de base et lien d'évitement (Sonnet)
Layout commun, landmarks (header, main, footer), lien d'évitement, balises meta.
- [ ] Tab arrive d'abord sur « Aller au contenu » et il fonctionne
- [ ] Un seul `<main>` et un seul h1 par page
- [ ] Titre de page et description modifiables par page
Ensuite : PR 4.

## PR 4 · Barre du haut et en-tête (Sonnet)
Barre infos (horaires, « Ouvert aujourd'hui », téléphone, adresse), en-tête variante 1, `aria-current="page"` en bordeaux souligné.
- [ ] Rendu conforme à la variante 5 sur grand écran
- [ ] « Ouvert aujourd'hui » change selon le jour (test en changeant les horaires)
- [ ] Navigation entière au clavier
- [ ] Rendu correct à 320 px, sans défilement horizontal (menu mobile utilisable)
Ensuite : PR 5.

## PR 5 · Pied de page et en-tête collant (Sonnet)
Pied de page toujours en bas de la fenêtre ; en-tête (logo, menu, bouton Rendez-vous) collé en haut sur toutes les tailles ; la barre d'infos défile normalement. Pas de barre mobile en bas (décision du 03/12).
- [ ] L'en-tête reste visible en haut quand on scrolle (grand écran et mobile)
- [ ] Lien d'évitement : au chargement, Tab, puis Entrée sur « Aller au contenu » ; le début du contenu est visible sous l'en-tête, pas caché derrière
- [ ] Menu burger ouvert : Tab entre les liens, le focus est un cadre autour du texte (comme sur grand écran), pas deux barres
- [ ] Le pied de page est collé en bas de la fenêtre même avec peu de contenu
- [ ] Rendu correct à 320 px, sans défilement horizontal, menu ouvert utilisable
- [ ] Pied de page : liens, adresse et téléphone lisibles, navigation au clavier
Ensuite : PR 6.

## PR 6 · Réglages du site et contenu fictif (Sonnet)
Fichier de réglages (nom, adresse, horaires, téléphone) lu par les composants. Cabinet Varenne, Lyon.
- [ ] Modifier le téléphone dans le fichier le change partout
- [ ] Aucun nom, adresse ou texte réel dans le dépôt
Ensuite : PR 7.

## PR 7 · Collections de contenu (Sonnet)
Collections Astro : domaines (6), honoraires, équipe, avec schémas typés.
- [ ] `npm run build` valide les schémas
- [ ] Supprimer un champ obligatoire fait échouer le build avec un message clair
- [ ] 6 domaines fictifs présents
Ensuite : PR 8.

## PR 8 · Accueil, partie haute (Sonnet)
Titre XXL, « Que cherchez-vous ? » avec 3 accès, 6 cartes cliquables.
- [ ] Les 3 accès mènent aux bonnes ancres
- [ ] Toute la carte est cliquable, un seul lien par carte au clavier
- [ ] Grille de 3 colonnes sur grand écran, 1 sur mobile
Ensuite : PR 9.

## PR 9 · Accueil, partie basse (Sonnet)
Citation sur fond pierre, honoraires, cabinet, contact sur fond sombre.
- [ ] Rendu conforme à la variante 5
- [ ] Contrastes lisibles (texte clair sur fond sombre)
- [ ] Un seul h1, titres hiérarchisés
Ensuite : PR 10.

## PR 10 · Pages Cabinet et Domaines (Sonnet)
Fil d'Ariane, sommaire latéral qui suit le scroll (grand écran), pages Cabinet, liste Domaines, détail d'un domaine.
- [ ] Fil d'Ariane correct sur chaque page
- [ ] Le sommaire suit le scroll et disparaît sur mobile
- [ ] Ajouter un domaine en Markdown crée sa page
Ensuite : PR 11.

## PR 11 · Honoraires, Contact, Mentions légales (Sonnet)
Formulaire de contact avec étiquettes et messages d'erreur, mentions légales fictives.
- [ ] Champs étiquetés, erreurs annoncées près du champ
- [ ] Formulaire utilisable au clavier seul
- [ ] Le formulaire ne part nulle part sans configuration (documenté)
Ensuite : PR 12.

## PR 12 · TinaCMS (Opus)
Installation, schémas branchés sur les collections, édition des réglages.
- [ ] `npm run dev` lance Tina sur /admin
- [ ] Modifier un domaine dans Tina met à jour le fichier Markdown
- [ ] Le site build toujours sans Tina connecté (contenu local)
Ensuite : PR 13.

## PR 13 · Finitions et livraison (Sonnet)
SEO de base, page 404, sitemap, README d'installation et de personnalisation, Lighthouse, préparation du zip.
- [ ] Une personne extérieure suit le README et obtient un site qui tourne
- [ ] Lighthouse accessibilité et performances ≥ 95
- [ ] Page 404 en place
Ensuite : packaging Gumroad, après ton SIRET.
