/** Un extrait d'avis publié sur Google, mot pour mot. […] marque une coupe. */
export interface Quote {
  id: string;
  author: string;
  /** Ce qui était à réparer, et le mois de la visite. */
  about: string;
  date: string;
  /** L'extrait des cartes de l'accueil. */
  text: string;
  /** La phrase montrée en grand sur la page du service. */
  short?: string;
}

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
    // Google demande d'écrire « sur Google », jamais « note Google », et de dater la note.
    rating: '4,9',
    count: 34,
    checked: '31 décembre 2026',
    url: 'https://maps.google.com/maps?cid=10024647723561864677',
    // Du plus récent au plus ancien, relus mot pour mot sur la fiche le jour du relevé.
    // Avant la mise en ligne, chaque client cité doit donner son accord. On le demande en répondant à son avis.
    quotes: [
      {
        id: 'jerome', author: 'Jérôme R.', about: 'quatre pneus', date: 'décembre\u00a02026',
        text: 'J’ai commandé hier matin quatre pneus auprès d’une centrale d’achat bien connue. Les pneus ont été réceptionnés dès ce matin par le garage Paris car. Le montage a été effectué en début d’après-midi. Qui dit mieux\u00a0? […]',
        short: 'Le montage a été effectué en début d’après-midi. Qui dit mieux\u00a0?',
      },
      {
        id: 'dragan', author: 'Dragan M.', about: 'une bosse sur la portière', date: 'novembre\u00a02025',
        text: 'J’avais une bosse sur ma portière, vraiment pas belle. […] Débosselage parfaitement réalisé. On ne voit absolument rien. Le tout, sans perte de temps, de peinture, immobilisation de la voiture, etc… Je recommande les yeux fermés. […]',
        short: 'On ne voit absolument rien',
      },
      {
        id: 'william', author: 'William C.', about: 'une voiture grêlée', date: 'mai\u00a02025',
        text: 'J’ai déposé ma voiture dans ce garage pour débosselage dû à la grêle. […] ils m’ont rendu la voiture toute neuve jusqu’à maintenant, j’essaie de trouver un défaut après tous les impacts qui il y a eu, je n’en trouve aucun […]',
        short: 'J’essaie de trouver un défaut […], je\u00a0n’en trouve aucun',
      },
    ] as Quote[],
  },
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=57+rue+Thiers+92100+Boulogne-Billancourt',
  // Par la route, depuis la mairie de la ville, ou depuis la porte de Saint-Cloud pour Paris. Calculé avec OpenStreetMap le 31 décembre 2026.
  near: [
    { city: 'Paris 16e', from: 'porte de Saint-Cloud', km: 1, way: 'Avenue Édouard Vaillant, puis la rue Thiers à droite' },
    { city: 'Saint-Cloud', km: 3, way: 'Pont de Saint-Cloud, puis route de la Reine' },
    { city: 'Issy-les-Moulineaux', km: 3, way: 'Pont d’Issy, puis boulevard de la République' },
    { city: 'Sèvres', km: 3, way: 'Pont de Sèvres, puis tout droit jusqu’à la rue Thiers' },
    { city: 'Meudon', km: 5, way: 'Pont de Sèvres, puis tout droit jusqu’à la rue Thiers' },
  ] as { city: string; from?: string; km: number; way: string }[],
  instagram: 'https://www.instagram.com/carrosserie.paris.car/',
  // Les autres fiches de l'atelier, même nom, même adresse, même numéro. Pour les moteurs de recherche.
  listings: [
    'https://www.pagesjaunes.fr/pros/64759570',
    'https://www.mekago.fr/garages/carrosserie-paris-car-boulogne-billancourt',
  ],
  legal: {
    form: 'SAS au capital de 1 000 €',
    siren: '985 181 528',
    rcs: 'RCS Nanterre',
    vat: 'FR89985181528',
    director: 'Mikhail Sobolev, président',
    // À compléter avant la mise en ligne. La construction s'arrête si `indexable` passe à true sans eux.
    email: null as string | null,
    // Coordonnées publiées par Vercel sur https://vercel.com/legal/dmca-policy
    host: {
      name: 'Vercel Inc.',
      address: '440 N Barranca Avenue #4133, Covina, CA\u00a091723, États-Unis',
      phone: '+1 559 288 7060',
    } as { name: string; address: string; phone: string } | null,
    mediator: null as { name: string; address: string; url: string } | null,
  },
} as const;

// Les pages hors services. Les services sont rangés dans services.ts.
export const nav = [
  { label: 'Réalisations', href: '/realisations/' },
  { label: 'Contact', href: '/contact/' },
] as const;
