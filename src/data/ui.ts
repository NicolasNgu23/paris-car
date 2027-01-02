// Les mots de l'habillage, dans les deux langues. Seule la page /en/ est en anglais, tout le reste du site est en français.
import { site } from './site.ts';

export type Lang = 'fr' | 'en';
export const langOf = (path: string): Lang => (path.startsWith('/en/') ? 'en' : 'fr');

const fr = {
  locale: 'fr_FR',
  phone: site.phone.label as string,
  hours: site.hoursLabel as string,
  skip: 'Aller au contenu',
  image: 'Reflet d’une lampe à bandes dans une tôle bleue, tordu par une bosse',
  header: {
    home: 'Carrosserie Paris Car, accueil', main: 'Navigation principale', inMenu: 'Navigation du menu',
    menu: 'Menu', close: 'Fermer le menu', closeServices: 'Fermer la liste des services', start: 'Accueil', services: 'Services',
  },
  bar: { label: 'Contacter l’atelier', call: 'Appeler', callShop: 'Appeler l’atelier', photo: 'Envoyer une photo', way: 'Itinéraire' },
  page: {
    place: 'à\u00a0Boulogne-Billancourt', photo: 'Envoyer une photo', way: 'Voir l’itinéraire',
    rating: `${site.google.rating}/5 sur Google (${site.google.count.toLocaleString('fr-FR')} avis)`, ratingHref: '/#avis', whereHref: '/contact/',
    cases: 'Voir toutes les réalisations',
  },
  pair: {
    before: 'Avant', after: 'Après',
    altBefore: (part: string) => `${part}, avant. Les lignes de la lampe se tordent sur la bosse`,
    altAfter: (part: string) => `${part}, après réparation. Les lignes sont régulières`,
  },
  questions: { title: 'Vos questions', other: 'La vôtre n’est pas là\u00a0?', call: 'Appelez le' },
  checker: { front: 'Avant', back: 'Arrière', pick: 'Choisissez la zone sur la voiture' },
  result: {
    sms: 'Ouvrir mes SMS', copy: 'Copier le message', copied: 'Message copié', selected: 'Message sélectionné',
    note: 'Ce que vous écrivez n’est pas enregistré.', code: 'Code à scanner, il ouvre le message dans les SMS de votre téléphone',
    scan: 'Scannez pour envoyer', scanText: (attach: string) => `Le message s’ouvre sur votre téléphone. Ajoutez ${attach}.`, attach: 'la photo',
  },
  access: {
    place: 'Boulogne-Billancourt',
    open: 'Horaires', hours: `${site.hoursLabel}, sans pause. Fermé le week-end.`,
    metro: 'Marcel Sembat, ligne 9', metroText: '8\u00a0minutes à pied',
    park: 'Parking sur place', parkText: 'Déposez la voiture devant l’atelier',
    wait: 'Café et Wi-Fi', waitText: 'Si vous attendez votre voiture',
    mailText: 'Si vous préférez écrire',
    near: 'Paris 16e à 1\u00a0km', nearText: 'Issy-les-Moulineaux, Sèvres et Saint-Cloud à 3\u00a0km, Meudon à 5\u00a0km',
    way: 'Voir l’itinéraire',
    map: 'Plan du quartier. L’atelier est rue Thiers, au nord de l’avenue Édouard Vaillant, entre les stations Marcel Sembat et Porte de Saint-Cloud. Dans un coin, sa façade et sa bannière noire Paris Car',
  },
  footer: {
    line: 'On espère vous revoir le\u00a0moins possible', services: 'Services', infos: 'Informations',
    draft: '. Aperçu de projet, ce n’est pas encore le site officiel',
  },
};

const en: typeof fr = {
  locale: 'en_GB',
  phone: '+33 7 67 38 88 88',
  hours: 'Monday to Friday, 8.30\u00a0am to 7.30\u00a0pm',
  skip: 'Skip to content',
  image: 'Reflection of a striped lamp in a blue car panel, bent by a dent',
  header: {
    home: 'Carrosserie Paris Car, home page in French', main: 'Main navigation', inMenu: 'Menu navigation',
    menu: 'Menu', close: 'Close the menu', closeServices: 'Close', start: 'Top of the page', services: 'Services',
  },
  bar: { label: 'Contact the workshop', call: 'Call', callShop: 'Call the workshop', photo: 'Send a photo', way: 'Directions' },
  page: {
    place: 'in\u00a0Boulogne-Billancourt', photo: 'Send a photo', way: 'Get directions',
    rating: `${site.google.rating.replace(',', '.')}/5 on Google (${site.google.count.toLocaleString('en-GB')} reviews)`, ratingHref: site.google.url, whereHref: '#venir',
    cases: 'See all our repairs',
  },
  pair: {
    before: 'Before', after: 'After',
    altBefore: (part) => `${part}, before. The lines of the lamp bend over the dent`,
    altAfter: (part) => `${part}, after the repair. The lines run smoothly`,
  },
  questions: { title: 'Your questions', other: 'Not what you were looking for?', call: 'Call us on' },
  checker: { front: 'Front', back: 'Back', pick: 'Choose the area on the car' },
  result: {
    sms: 'Open my messages', copy: 'Copy the message', copied: 'Message copied', selected: 'Message selected',
    note: 'What you write is not stored.', code: 'Scan this code to open the message in the text messages on your phone',
    scan: 'Scan to send', scanText: (attach) => `The message opens on your phone. Add ${attach}.`, attach: 'the photo',
  },
  access: {
    place: 'Boulogne-Billancourt',
    open: 'Opening hours', hours: 'Monday to Friday, 8.30\u00a0am to 7.30\u00a0pm, open over lunch. Closed at the weekend.',
    metro: 'Marcel Sembat, metro line 9', metroText: 'An 8-minute walk',
    park: 'Parking on site', parkText: 'Leave the car in front of the workshop',
    wait: 'Coffee and Wi-Fi', waitText: 'If you wait for your car',
    mailText: 'If you would rather write',
    near: 'Paris 16 is 1\u00a0km away', nearText: 'Issy-les-Moulineaux, Sèvres and Saint-Cloud are 3\u00a0km away, Meudon 5\u00a0km',
    way: 'Get directions',
    map: 'Street map. The workshop is on rue Thiers, north of avenue Édouard Vaillant, between the Marcel Sembat and Porte de Saint-Cloud stations. In one corner, its front with the black Paris Car banner',
  },
  footer: {
    line: 'We hope to see you as little as\u00a0possible', services: 'On this page', infos: 'More',
    draft: '. This is a project preview, not the official website yet',
  },
};

export const ui = { fr, en };
