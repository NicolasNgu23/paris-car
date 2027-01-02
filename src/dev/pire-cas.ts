// Données d'essai, jamais publiées. Elles entrent par les mêmes propriétés que les vraies.
// Aucune limite de longueur n'existe dans ce site écrit à la main, ces valeurs restent donc plausibles.
import { pairs, type Pair } from '../data/pairs';
import { services, type Service } from '../data/services';
import { site, type Person, type Price } from '../data/site';

export type Cas = 'demo' | 'pire' | 'vide' | 'un' | 'beaucoup';
export const cas: { id: Cas; label: string }[] = [
  { id: 'demo', label: 'Vraies données' },
  { id: 'pire', label: 'Pire cas' },
  { id: 'vide', label: 'Vide' },
  { id: 'un', label: 'Un seul' },
  { id: 'beaucoup', label: 'Beaucoup' },
];

const pireService: Service = {
  slug: 'remplacement-pare-brise-calibrage-camera',
  name: 'Remplacement de pare-brise et calibrage des caméras d’aide à la conduite',
  menu: 'Pare-brise, vitres, caméras et calibrage',
  group: 'carrosserie',
  related: ['pare-brise'],
  summary: 'Pare-brise fissuré, impact dans le champ de vision, caméra de lecture des panneaux ou radar anticollision à recalibrer après la pose, avec prise en charge directe par votre assurance bris de glace.',
  title: 'Pare-brise et calibrage', description: 'Essai',
  h1: 'Remplacement de pare-brise et calibrage des caméras d’aide à la conduite',
  lead: 'Le pare-brise est déposé, le cadre nettoyé, le joint refait, puis la caméra et les capteurs sont recalibrés à l’atelier avec le matériel du constructeur, sur toutes les marques, y compris les véhicules électriques et les utilitaires.',
  cover: { file: 'pare-brise', alt: 'Essai', made: true },
  pair: 'portiere',
  explain: { title: 'La même portière arrière gauche, avant et après le redressage complet', text: 'Portière arrière gauche, sous la poignée et le long de l’arête, une déformation ondulée de presque trente centimètres causée par un caddie sur le parking d’un supermarché.' },
  photo: {
    heading: 'Montrez-nous l’impact sur le pare-brise ou sur la vitre latérale ?',
    intro: 'Dites-nous où se trouve l’impact, depuis combien de temps il est là et si la fissure s’est agrandie depuis, puis envoyez la photo prise de l’intérieur et celle prise de l’extérieur.',
    subject: 'choc', cause: 'grele',
  },
  list: 'Ce que l’assurance bris de glace prend en charge et ce qu’elle laisse',
  yes: { title: 'Ce qui est pris en charge par l’assurance bris de glace', items: [
    'Un impact dans le champ de vision du conducteur, même plus petit qu’une pièce de deux euros, parce que la réparation y est interdite',
    'Anticollision', 'Une fissure', 'Pare-brise chauffant, acoustique, athermique ou à affichage tête haute, avec le calibrage inclus', 'Non',
  ] },
  no: { title: 'Ce qui reste à votre charge selon votre contrat', items: [
    { text: 'La franchise.' },
    { text: 'Un pare-brise fêlé avant la souscription du contrat, une vitre latérale teintée après coup ou un toit panoramique non déclaré à l’assureur.', href: '/carrosserie-peinture/', link: 'Lire les conditions générales de votre contrat d’assurance automobile tous risques' },
  ] },
  chapters: [{ title: 'De la déclaration du sinistre à la remise des clés, en cinq étapes', items: [
    { title: 'Déclarez le bris de glace à votre assureur, sans attendre', text: 'Par téléphone, sur son application ou sur son site, avec votre numéro de contrat et la date du choc.' },
    { title: 'Rendez-vous', text: 'Le jour même.' },
    { title: 'On dépose, on nettoie, on recolle', text: 'Comptez le temps de séchage de la colle, donné par le fabricant, avant de reprendre la route.' },
    { title: 'Calibrage', text: 'Statique puis dynamique.' },
    { title: 'Clés', text: 'Oui.' },
  ] }, { title: 'Et si l’expert passe avant la réparation, voici dans quel ordre s’y prendre', night: true, items: [
    { title: 'Prévenez l’atelier du jour et de l’heure de son passage', text: 'Il faut la voiture, la carte grise, le constat et une copie du contrat.' },
    { title: 'Oui', text: 'Non.' },
  ] }],
  questions: [
    {
      q: 'Mon véhicule est équipé d’une caméra derrière le rétroviseur, faut-il vraiment la recalibrer après un remplacement ?',
      a: 'Oui, à chaque remplacement et sur toutes les marques, y compris les utilitaires et les véhicules électriques importés.',
      more: 'Une caméra décalée d’un degré vise à côté de plusieurs mètres à cent mètres de distance. Le constructeur l’impose et l’assureur le rembourse avec le pare-brise. Sans calibrage, le freinage d’urgence et le maintien dans la voie peuvent réagir trop tard ou sans raison.',
      link: { label: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2696/assurance-bris-de-glace-que-couvre-t-elle', href: 'https://www.service-public.gouv.fr/' },
    },
    { q: 'Prix ?', a: 'Non.' },
    { q: 'Combien ?', a: 'Tout dépend.', link: { label: 'Voir', href: '#photo' } },
    { q: 'Anticorrosion/désoxydation/électrozingage compris ?', a: 'Oui.', more: 'Oui.' },
    { q: 'Puis-je écrire à administration.sinistres@carrosserie-paris-car-boulogne-billancourt.example.com ?', a: 'Oui.', more: 'Écrivez à administration.sinistres@carrosserie-paris-car-boulogne-billancourt.example.com avec votre numéro de contrat.' },
  ],
};

const courtService: Service = {
  ...services[3], slug: 'clim', name: 'Clim', summary: 'Recharge.', h1: 'Clim', lead: 'Recharge.', list: 'Gaz',
  yes: { items: ['Gaz'] }, chapters: [{ title: 'Étape', night: true, items: [{ title: 'Venez', text: 'Sans rendez-vous.' }] }],
  questions: [{ q: 'Prix ?', a: 'Au téléphone.' }],
};

const pirePairs: Pair[] = [
  { ...pairs[3], part: 'Aile arrière droite, entre la trappe à carburant, le feu et le passage de roue', note: 'Un pli en longueur de presque trente centimètres qui suit l’arête, avec un second creux plus petit juste derrière, causé par un poteau de parking souterrain.' },
  { ...pairs[0], part: 'Toit', note: 'Net.' },
  ...pairs.slice(1, 3),
];

const google = site.google;
export const jeux: Record<Cas, { services: Service[]; page?: Service; pairs: Pair[]; prices: Price[]; team: Person[]; google: Parameters<typeof import('../components/Reviews.astro').default>[0]['google'] }> = {
  demo: { services, page: services[0], pairs, prices: [...site.prices], team: site.team, google },
  pire: {
    services: [pireService, courtService, ...services.slice(0, 2), { ...services[2], name: 'Anticorrosion/désoxydation/électrozingage' }],
    page: pireService, pairs: pirePairs,
    prices: [
      { service: 'grele', name: 'Une remise en peinture complète de la carrosserie', from: 12800, varies: 'Selon la teinte, le nombre d’éléments à démonter, l’état de la tôle sous la peinture, la présence de capteurs derrière les pare-chocs et le délai demandé par l’assureur.' },
      { service: 'pneus', name: 'Anticorrosion/désoxydation/électrozingage', from: 5, varies: 'Oui.' },
    ],
    team: [
      { id: 'long', name: 'Aleksandra Wiśniewska-Kowalczyk', role: 'Cheffe d’atelier, débosseleuse et responsable des dossiers d’assurance', since: 1998, quote: 'sneaker', words: 'Aleksandra a pris le temps de tout m’expliquer, elle a appelé l’assurance à ma place, elle m’a prêté une voiture pendant une semaine et elle m’a rendu la mienne lavée, aspirée et sans la moindre trace.' },
      { id: 'court', name: 'Jo', role: 'Apprenti', quote: 'maryna', words: 'Top' },
      { id: 'trois', name: 'Jean-Baptiste', role: 'Peintre', quote: 'william', words: 'La teinte est parfaite.' },
    ],
    google: { ...google, rating: '4,95', count: 12841, quotes: [
      { id: 'long', text: 'J’avais une bosse énorme sur la portière conducteur, vraiment pas belle du tout, et trois garages m’avaient dit qu’il fallait changer la porte entière et tout repeindre', author: 'Marie-Christine de La Rochefoucauld-Montbel', about: 'une portière avant et une aile arrière enfoncées par un caddie', date: 'septembre 2026' },
      { id: 'court', text: 'Top', author: 'Jo', about: 'une bosse', date: 'mai 2025' },
      { id: 'insecable', text: 'Anticorrosion/désoxydation/électrozingage impeccables', author: 'Aleksandra Wiśniewska-Kowalczyk', about: 'un bas de caisse', date: 'août 2026' },
    ] },
  },
  vide: { services: [], pairs: [], prices: [], team: [], google: { ...google, quotes: [] } },
  un: { services: [courtService], page: courtService, pairs: pairs.slice(0, 1), prices: site.prices.slice(0, 1), team: site.team.slice(0, 1), google: { ...google, rating: '5', count: 1, replies: 0, quotes: google.quotes.slice(0, 1) } },
  beaucoup: {
    services: Array.from({ length: 24 }, (_, i) => ({ ...services[i % services.length], slug: `${services[i % services.length].slug}-${i}` })),
    pairs: Array.from({ length: 24 }, (_, i) => pairs[i % 6]),
    prices: Array.from({ length: 12 }, (_, i) => site.prices[i % site.prices.length]),
    team: Array.from({ length: 7 }, (_, i) => site.team[i % site.team.length]),
    google: { ...google, count: 1284, quotes: Array.from({ length: 8 }, (_, i) => google.quotes[i % google.quotes.length]) },
  },
};
