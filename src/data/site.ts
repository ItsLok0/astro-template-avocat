// Réglages du site : seul fichier à modifier pour changer nom, coordonnées, horaires et menu.
// Contenu 100 % fictif. Les composants (en-tête, barre du haut, pied de page, layout) lisent ce fichier.

export type Plage = [string, string]; // ['09:00', '12:30']

const address = {
  street: '12 rue des Lilas',
  postalCode: '69000',
  city: 'Lyon',
};

export const site = {
  name: 'Cabinet Varenne',
  tagline: 'Le droit, dit clairement.',
  description: 'Cabinet d’avocats à Lyon : droit de la famille, du travail et des affaires (contenu fictif).',
  lang: 'fr',
  locale: 'fr_FR',

  phone: '04 78 00 00 00',
  phoneHref: '+33478000000', // format international, sans espaces (lien tel:)
  email: 'contact@cabinet-varenne.example', // domaine .example : jamais une vraie adresse

  address,
  addressFull: `${address.street}, ${address.postalCode} ${address.city}`,

  // Index 0 = dimanche … 6 = samedi. null = fermé. Modifier ici pour tester « Ouvert aujourd'hui ».
  hours: [
    null,
    [['09:00', '12:30'], ['14:00', '18:30']],
    [['09:00', '12:30'], ['14:00', '18:30']],
    [['09:00', '12:30'], ['14:00', '18:30']],
    [['09:00', '12:30'], ['14:00', '18:30']],
    [['09:00', '12:30'], ['14:00', '17:00']],
    null,
  ] as (Plage[] | null)[],
  timezone: 'Europe/Paris',

  appointmentHref: '/contact/',

  // Mentions légales : identité fictive, à remplacer par l'acheteur du template.
  legalIdentity: {
    owner: 'Maître Camille Varenne (personnage fictif)',
    barreau: 'Barreau de Lyon (exemple)',
    siret: '000 000 000 00000 (fictif)',
    insurance: 'Assurance responsabilité civile professionnelle : compagnie fictive, contrat n° 0000',
    host: 'Hébergeur fictif, 1 rue de l’Exemple, 00000 Ville',
  },
  legal: { label: 'Mentions légales', href: '/mentions-legales/' },

  nav: [
    { label: 'Accueil', href: '/' },
    { label: 'Cabinet', href: '/cabinet/' },
    { label: 'Domaines', href: '/domaines/' },
    { label: 'Honoraires', href: '/honoraires/' },
    { label: 'Contact', href: '/contact/' },
  ],
};

export const jours = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
