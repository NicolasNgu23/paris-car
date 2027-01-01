// Les données que lisent les moteurs de recherche. Elles ne disent que ce que les pages affichent.
import { services, type Service } from './services.ts';
import { site } from './site.ts';

const context = 'https://schema.org';
const shop = { '@id': `${site.url}/#atelier` };
const page = (path: string) => `${site.url}${path}`;
/** Le prix de départ, quand l'atelier en affiche un. */
const from = (slug: string) => {
  const price = site.prices.find((p) => p.service === slug);
  return price && { priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'EUR', minPrice: price.from } };
};
/** La ville de l'atelier, puis celles de la page Contact. */
const area = [
  { '@type': 'City', name: site.address.city },
  ...site.near.map(({ city }) => ({ '@type': city.startsWith('Paris') ? 'AdministrativeArea' : 'City', name: city })),
];

/** L'atelier. Complet à l'accueil, sans la liste des services ailleurs. */
export const business = (image: string, full = false) => ({
  '@context': context,
  '@type': 'AutoBodyShop',
  ...shop,
  name: site.name,
  url: page('/'),
  image,
  telephone: site.phone.intl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressCountry: 'FR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.google.url,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: site.hours.open,
    closes: site.hours.close,
  },
  areaServed: area,
  sameAs: [site.instagram, ...site.listings],
  ...(full && {
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${page(`/${s.slug}/`)}#service`, name: s.name, url: page(`/${s.slug}/`) }, ...from(s.slug) })),
  }),
});

/** Le nom que Google affiche au-dessus de l'adresse. Il ne le lit que sur l'accueil. */
export const website = { '@context': context, '@type': 'WebSite', name: site.name, alternateName: site.shortName, url: page('/') };

export const offer = (s: Service) => ({
  '@context': context,
  '@type': 'Service',
  '@id': `${page(`/${s.slug}/`)}#service`,
  name: s.name,
  description: s.description,
  url: page(`/${s.slug}/`),
  provider: shop,
  areaServed: area,
  ...(from(s.slug) && { offers: { '@type': 'Offer', ...from(s.slug) } }),
});

/** Accueil, puis la page. */
export const crumbs = (name: string, path: string) => ({
  '@context': context,
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: page('/') },
    { '@type': 'ListItem', position: 2, name, item: page(path) },
  ],
});
