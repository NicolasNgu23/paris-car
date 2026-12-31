// Tous les faits de l'enseigne. Une seule source, relue le 30 décembre 2026.
export const site = {
  name: 'Carrosserie Paris Car',
  shortName: 'Paris Car',
  url: 'https://paris-car.com',
  // Passe à true le jour de la mise en ligne, sinon les moteurs ignorent le site.
  indexable: false,
  phone: { label: '07 67 38 88 88', intl: '+33767388888', href: 'tel:+33767388888' },
  address: {
    street: '57 rue Thiers',
    postalCode: '92100',
    city: 'Boulogne-Billancourt',
  },
  geo: { lat: 48.8363, lng: 2.24898 },
  hours: { open: '08:30', close: '19:30', days: [1, 2, 3, 4, 5] },
  hoursLabel: 'Du lundi au vendredi, de 8 h 30 à 19 h 30',
  google: {
    rating: '4,9',
    count: 34,
    checked: '30 décembre 2026',
    url: 'https://maps.google.com/maps?cid=10024647723561864677',
    // Extraits relus mot pour mot sur la fiche Google le jour du relevé
    quotes: [
      { text: 'On ne voit absolument rien', author: 'Dragan M.', about: 'une bosse sur la portière', date: 'novembre\u00a02025' },
      { text: 'J’essaie de trouver un défaut […], je\u00a0n’en trouve aucun', author: 'William C.', about: 'une voiture grêlée', date: 'mai\u00a02025' },
    ],
  },
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=57+rue+Thiers+92100+Boulogne-Billancourt',
  instagram: 'https://www.instagram.com/carrosserie.paris.car/',
  legal: {
    form: 'SAS au capital de 1 000 €',
    siren: '985 181 528',
    rcs: 'RCS Nanterre',
    vat: 'FR89985181528',
    director: 'Mikhail Sobolev, président',
    // À compléter avant la mise en ligne. La construction s'arrête si `indexable` passe à true sans eux.
    email: null as string | null,
    host: null as { name: string; address: string; phone: string } | null,
    mediator: null as { name: string; address: string; url: string } | null,
  },
} as const;

export const nav = [
  { label: 'Débosselage', href: '/debosselage-sans-peinture/' },
  { label: 'Grêle', href: '/grele/' },
  { label: 'Carrosserie', href: '/carrosserie-peinture/' },
  { label: 'Pneus', href: '/pneus-entretien/' },
  { label: 'Nettoyage', href: '/nettoyage-restitution/' },
  { label: 'Contact', href: '/contact/' },
] as const;
