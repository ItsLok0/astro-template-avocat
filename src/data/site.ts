// Données provisoires (contenu fictif). La PR 6 les remplacera par le fichier de réglages complet.
export type Plage = [string, string]; // ['09:00', '12:30']

export const site = {
  name: 'Cabinet Varenne',
  phone: '04 78 00 00 00',
  phoneHref: '+33478000000',
  address: '12 rue des Lilas, 69000 Lyon',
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
