import type { Subject } from './checker.ts';
import { euros } from './site.ts';

/** Une suite d'étapes. `night` occupe toute la largeur sur fond bleu. */
export interface Chapter {
  title: string;
  night?: boolean;
  /** Des points sans ordre, donc sans numéro. */
  plain?: boolean;
  items: { title: string; text: string; source?: { label: string; href: string } }[];
}
/** `a` répond en une phrase, `more` donne le détail, `link` mène plus loin. */
export interface Question { q: string; a: string; more?: string; link?: { label: string; href: string } }
/** L'image d'un service, la même dans la liste de l'accueil et en haut de sa page. `made` quand elle est générée, le pied de page et les mentions légales le disent alors. */
export interface Cover {
  file: 'bosse' | 'grele' | 'peinture' | 'rayures' | 'pare-brise' | 'pneus' | 'freins' | 'polissage' | 'retour';
  alt: string;
  made?: boolean;
}
/** Une image parmi d'autres du même cadrage, pour que le visiteur compare avec sa voiture. */
export interface Shot { file: 'peinture-intacte' | 'peinture-partie' | 'rayure-vernis' | 'rayure-peinture' | 'rayure-metal'; alt: string; name: string; text: string; href?: string; link?: string }
export interface Service {
  slug: string;
  name: string;
  /** Le nom court du menu, et sa colonne. */
  menu: string;
  group: 'carrosserie' | 'entretien' | 'propre';
  summary: string;
  title: string;
  description: string;
  /** La ville est ajoutée par la page, sur sa propre ligne au téléphone. */
  h1: string;
  lead: string;
  cover: Cover;
  /** Ce que l'image du haut ne dit pas, juste en dessous. Une vraie réparation avant et après (`pair`) ou des images à comparer (`shots`). */
  explain?: { title: string; text: string; shots?: Shot[] };
  pair?: string;
  /** La ligne de prix en haut de la page, quand elle n'est pas en français. Sinon elle vient de `prices`, dans site.ts. */
  price?: string;
  /** Le nom de la pièce réparée, quand la page n'est pas en français. */
  part?: string;
  /** Le questionnaire. Sans `kind`, celui des bosses. Absent, la page propose d'appeler. */
  photo?: { heading: string; intro: string; kind?: 'nettoyage' | 'retour' | 'vitre'; subject?: Subject; cause?: string };
  /** Un avis laissé sur Google qui parle de ce service, par son `id` dans site.ts. */
  quote?: string;
  list: string;
  yes: { title?: string; items: string[] };
  no?: { title: string; items: { text: string; href?: string; link?: string }[] };
  /** Comment lire la taille d'un pneu, sur la page pneus. */
  tyre?: boolean;
  chapters: Chapter[];
  /** Les étapes passent avant la liste quand le visiteur doit agir vite. */
  chaptersFirst?: boolean;
  questions: Question[];
  /** Les pages qui intéressent le même visiteur, par leur `slug`. */
  related: string[];
}

/** Les colonnes du menu. */
export const groups = { carrosserie: 'Carrosserie', entretien: 'Entretien', propre: 'Remise en état' } as const;

export const services: Service[] = [
  {
    slug: 'debosselage-sans-peinture',
    name: 'Débosselage sans peinture',
    menu: 'Débosselage',
    group: 'carrosserie',
    summary: 'Coup de portière, choc léger. La peinture d’origine reste.',
    title: 'Débosselage sans peinture à Boulogne-Billancourt | Paris Car',
    description:
      'Coup de portière ou choc léger, la tôle est redressée sans mastic ni peinture au 57 rue Thiers. Envoyez une photo pour savoir si votre bosse s’y prête.',
    h1: 'Débosselage sans peinture',
    lead: 'Le débosselage sans peinture, ou DSP, repousse la tôle petit à petit jusqu’à ce qu’elle retrouve sa forme. La peinture d’origine reste en place.',
    cover: { file: 'bosse', alt: 'Capot bleu sous la lampe à bandes, les lignes blanches et orange se tordent sur une petite bosse' },
    pair: 'portiere',
    explain: { title: 'La même portière, avant et\u00a0après', text: 'Une zone ondulée sous la poignée.' },
    quote: 'dragan',
    photo: { heading: 'Montrez‑nous la vôtre', intro: 'Dites-nous où elle est et si la peinture a tenu. Vous avez tout de suite un premier avis.' },
    list: 'Avec ou sans peinture',
    yes: {
      title: 'Ce qui part sans peinture',
      items: [
        'Un coup de portière sur un parking',
        'Un petit choc sur un capot, une aile ou un toit',
        'Des impacts de grêle',
        'Un creux large et peu marqué',
      ],
    },
    no: {
      title: 'Ce qui demande autre chose',
      items: [
        { text: 'Une peinture craquée ou rayée jusqu’à la tôle.', href: '/carrosserie-peinture/', link: 'Voir carrosserie et peinture' },
        { text: 'Un pare-chocs, il est en plastique.', href: '/rayures-pare-chocs/', link: 'Voir rayures et pare-chocs' },
        { text: 'Un bord plié net ou une tôle étirée, à voir à l’atelier.' },
      ],
    },
    chapters: [
      {
        title: 'Du premier regard au contrôle',
        items: [
          { title: 'On lit la bosse', text: 'La lampe à bandes donne la taille et la profondeur réelles, souvent différentes de ce qu’on croit voir.' },
          { title: 'On choisit l’accès', text: 'Le débosseleur passe par l’intérieur de la portière quand c’est possible. Sinon il tire de l’extérieur, avec des plots collés puis retirés.' },
          { title: 'On contrôle', text: 'Même lampe, même angle. Tant qu’une ligne ondule, on continue.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Combien ça coûte ?',
        a: `Dès ${euros('debosselage-sans-peinture')}, en général moins que de repeindre.`,
        more: 'Il n’y a ni apprêt, ni teinte, ni vernis. Le prix dépend de la taille du creux, de sa profondeur et de la place pour passer derrière la tôle. Une photo suffit pour une première idée, et le devis est gratuit.',
        link: { label: 'Envoyer une photo', href: '#photo' },
      },
      {
        q: 'La bosse disparaît‑elle complètement ?',
        a: 'Le plus souvent, oui.',
        more: 'Un pli net ou une tôle étirée peut garder une légère trace. Dans ce cas on vous prévient avant de commencer, et c’est vous qui décidez.',
      },
      {
        q: 'Combien de temps ça prend ?',
        a: 'Souvent quelques heures pour une seule bosse.',
        more: 'Comptez davantage s’il y en a d’autres ou s’il faut démonter une garniture. La peinture n’a pas à sécher, puisqu’on n’y touche pas.',
      },
      {
        q: 'Mon assurance peut‑elle payer ?',
        a: 'Oui, si votre contrat couvre la cause, par exemple un accident, la grêle ou un acte de vandalisme.',
        more: 'Pour une petite bosse, comparez d’abord le devis à votre franchise. Elle coûte parfois plus cher que la réparation.',
      },
      {
        q: 'Est‑ce urgent ?',
        a: 'Non, tant que la peinture est intacte.',
        more: 'Si elle a craqué, l’eau atteint la tôle et la rouille s’installe. Là, mieux vaut venir vite.',
      },
      {
        q: 'Puis‑je l’enlever moi‑même avec une ventouse ?',
        a: 'On vous le déconseille.',
        more: 'Mal placée, une ventouse laisse un pli ou une pointe, plus longs à reprendre que la bosse de départ. Et un sèche-cheveux trop près abîme la peinture.',
      },
    ],
    related: ['grele', 'rayures-pare-chocs', 'restitution-lld'],
  },
  {
    slug: 'grele',
    name: 'Réparation après la grêle',
    menu: 'Grêle',
    group: 'carrosserie',
    summary: 'Toit, capot, coffre. Chaque creux est repoussé, la peinture reste si elle a tenu.',
    title: 'Voiture grêlée à Boulogne-Billancourt, réparation | Paris Car',
    description:
      'Toit, capot ou coffre marqués par la grêle, chaque impact est repoussé sans repeindre quand la peinture a tenu. Toutes assurances, devis gratuit.',
    h1: 'Réparer une\u00a0voiture grêlée',
    lead: 'Un orage laisse des dizaines de petits creux sur le toit, le capot et le coffre. On les reprend un\u00a0par\u00a0un. Si la peinture a tenu, elle reste.',
    cover: { file: 'grele', alt: 'Capot bleu couvert de petits creux ronds, chacun tord les lignes de la lampe', made: true },
    quote: 'william',
    photo: { heading: 'Montrez‑nous les impacts', intro: 'Choisissez le panneau le plus touché. Le message pour l’atelier se remplit tout seul.', subject: 'bosses', cause: 'grele' },
    list: 'Ce qu’on fait pour vous',
    chaptersFirst: true,
    yes: {
      items: [
        'Le comptage des impacts, panneau par panneau',
        'Un devis gratuit pour vous et votre assureur',
        'La réparation, quel que soit votre assureur',
        'Un véhicule de courtoisie, selon les disponibilités',
      ],
    },
    chapters: [
      {
        title: 'Dans quel ordre s’y prendre',
        night: true,
        items: [
          { title: 'Photographiez', text: 'Le toit, le capot et le coffre, de biais, avant de laver la voiture. Notez la date et le lieu de l’orage.' },
          {
            title: 'Déclarez vite',
            text: 'Pour la grêle, le délai peut descendre à 4\u00a0jours. Le vôtre est écrit dans votre contrat.',
            source: { label: 'Lire la fiche officielle', href: 'https://www.abe-infoservice.fr/fr/assurance/se-preparer-sassurer/quoi-faut-il-faire-attention-pendant-la-vie-dun-contrat-dassurance-et-quand-le-resilier' },
          },
          { title: 'Choisissez votre garage', text: 'L’assureur peut en proposer un. La loi vous laisse décider.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Mon assurance couvre‑t‑elle la grêle ?',
        a: 'En tous risques, le plus souvent oui.',
        more: 'Au tiers, seulement si votre contrat prévoit la grêle ou les événements climatiques. Dans tous les cas, la franchise reste à votre charge.',
      },
      {
        q: 'Est‑ce que je vais prendre un malus ?',
        a: 'Non.',
        more: 'Le malus sanctionne un accident dont vous êtes responsable, et personne n’est responsable d’un orage.',
      },
      {
        q: 'J’ai laissé passer le délai, est‑ce perdu ?',
        a: 'Pas forcément.',
        more: 'L’assureur ne peut refuser que si votre contrat le prévoit et s’il prouve que ce retard lui a nui. C’est l’article L113‑2 du Code des assurances. Déclarez quand même.',
        link: { label: 'Voir la lettre type pour l’assureur', href: 'https://www.inc-conso.fr/content/vous-avez-tarde-declarer-un-sinistre-lassureur-refuse-de-vous-indemniser' },
      },
      {
        q: 'Combien de temps serai‑je sans voiture ?',
        a: 'Une journée s’il y a peu d’impacts, plusieurs si toute la voiture est touchée.',
        more: 'Pour le toit, il faut souvent décrocher la garniture de plafond pour passer derrière la tôle, puis la remettre en place.',
      },
      {
        q: 'Puis‑je rouler en attendant ?',
        a: 'Oui, si les vitres et les phares sont intacts.',
        more: 'Des creux dans la tôle ne gênent ni la conduite ni le contrôle technique. Un pare-brise fissuré, lui, n’attend pas.',
        link: { label: 'Voir pare-brise et vitres', href: '/pare-brise/' },
      },
      {
        q: 'Et si un impact a fendu la peinture ?',
        a: 'On repeint ce panneau, et seulement celui‑là.',
        more: 'Les autres restent en débosselage, ce qui limite la facture et l’attente.',
        link: { label: 'Voir carrosserie et peinture', href: '/carrosserie-peinture/' },
      },
    ],
    related: ['debosselage-sans-peinture', 'pare-brise', 'carrosserie-peinture'],
  },
  {
    slug: 'carrosserie-peinture',
    name: 'Carrosserie et peinture',
    menu: 'Carrosserie',
    group: 'carrosserie',
    summary: 'Accident, tôle froissée, peinture craquée. On répare, puis on repeint.',
    title: 'Carrosserie et peinture à Boulogne-Billancourt | Paris Car',
    description:
      'Accident, tôle froissée, peinture craquée. Réparation et peinture toutes marques et toutes assurances au 57 rue Thiers, ouvert jusqu’à 19 h 30.',
    h1: 'Carrosserie et peinture',
    lead: 'Quand la peinture a craqué ou que la tôle est trop abîmée, le débosselage ne suffit plus. On répare, on repeint, sur toutes les marques.',
    cover: { file: 'peinture', alt: 'Aile masquée de papier, un pistolet couvre l’apprêt gris de peinture bleue', made: true },
    explain: {
      title: 'Redresser ou\u00a0repeindre\u00a0?',
      text: 'C’est surtout la peinture qui décide.',
      shots: [
        { file: 'peinture-intacte', alt: 'Une bosse dans une aile bleue, la peinture est lisse et brillante', name: 'Elle a tenu', text: 'On redresse la tôle, sans repeindre.', href: '/debosselage-sans-peinture/', link: 'Voir le débosselage' },
        { file: 'peinture-partie', alt: 'La même bosse, un éclat de peinture est parti et laisse voir l’apprêt gris', name: 'Elle est partie', text: 'On répare la tôle, puis on repeint.' },
      ],
    },
    photo: { heading: 'Montrez‑nous les dégâts', intro: 'Trois réponses suffisent pour préparer le message. La photo dira le reste.', subject: 'choc' },
    quote: 'sneaker',
    list: 'Ce qu’on prend en charge',
    yes: {
      items: [
        'La remise en état après un accident',
        'Un enfoncement ou une tôle froissée',
        'Une peinture craquée ou écaillée',
        'Les utilitaires autant que les voitures',
      ],
    },
    chapters: [
      {
        title: 'De la tôle à la teinte',
        items: [
          { title: 'On remet en forme', text: 'La tôle est redressée. Une pièce trop abîmée est remplacée.' },
          { title: 'On prépare', text: 'La zone est poncée puis couverte d’un apprêt mat. C’est lui qui fait tenir la peinture.' },
          { title: 'On peint', text: 'La teinte est cherchée d’après la voiture, puis protégée par un vernis.' },
        ],
      },
      {
        title: 'Avec votre assurance',
        night: true,
        items: [
          { title: 'Déclarez le sinistre', text: 'Le constat ou la déclaration part chez votre assureur, dans le délai de votre contrat.' },
          { title: 'Dites où vous allez', text: 'Donnez notre nom et notre adresse à votre assureur. L’expert passe à l’atelier ou travaille sur photos.' },
          { title: 'Laissez-nous la voiture', text: 'Après l’accord de l’expert, on commande les pièces et on vous annonce la date de sortie.' },
        ],
      },
    ],
    questions: [
      {
        q: 'De quoi dépend le prix ?',
        a: 'Des heures de travail sur la tôle, des pièces à changer et de la surface à peindre.',
        more: 'Le devis détaille les trois, et il est gratuit. Si l’assurance prend en charge, c’est l’expert qui valide le montant.',
      },
      {
        q: 'Combien de temps gardez‑vous la voiture ?',
        a: 'En général une journée pour une rayure, plusieurs jours après un accident.',
        more: 'La peinture et le vernis doivent sécher, et une pièce à commander ajoute son délai. Un véhicule de courtoisie peut vous être prêté, selon les disponibilités.',
      },
      {
        q: 'Mon assureur m’envoie chez un autre carrossier, puis‑je refuser ?',
        a: 'Oui, c’est à vous de choisir.',
        more: 'L’article L211‑5‑1 du Code des assurances le prévoit, et l’assureur doit vous le dire quand vous déclarez le sinistre.',
      },
      {
        q: 'Dois‑je avancer les frais ?',
        a: 'Pas forcément.',
        more: 'L’assureur peut nous payer directement, vous ne réglez alors que la franchise. L’article L211‑5‑2 du Code des assurances lui interdit de s’y opposer dans son contrat.',
      },
      {
        q: 'La couleur sera‑t‑elle la même ?',
        a: 'À l’œil, oui, la teinte se règle sur votre voiture.',
        more: 'Le code couleur ne suffit pas, une peinture change avec le soleil et les années. S’il reste un écart, on fond la couleur sur la pièce voisine et la limite disparaît.',
      },
      {
        q: 'Puis‑je demander une pièce d’occasion ?',
        a: 'Oui, la loi vous laisse le choix entre une pièce neuve et une pièce de réemploi.',
        more: 'Une portière, une aile ou un capot peut venir d’un centre agréé par l’État, s’il en existe un pour votre modèle. C’est souvent moins cher.',
        link: { label: 'Lire les règles sur ces pièces', href: '/mentions-legales/#pieces' },
      },
    ],
    related: ['rayures-pare-chocs', 'debosselage-sans-peinture', 'pare-brise'],
  },
  {
    slug: 'rayures-pare-chocs',
    name: 'Rayures et pare-chocs',
    menu: 'Rayures, pare‑chocs',
    group: 'carrosserie',
    summary: 'Trait de clé, frottement, pare-chocs fendu. On polit, on répare ou on repeint.',
    title: 'Rayures et pare-chocs à Boulogne-Billancourt | Paris Car',
    description:
      'Trait de clé, frottement de parking, pare-chocs fendu ou enfoncé. On vous dit si un polissage suffit ou s’il faut repeindre. Devis gratuit, 57 rue Thiers.',
    h1: 'Rayures et\u00a0pare-chocs',
    lead: 'Passez l’ongle sur la rayure, il dit s’il suffit de polir ou s’il faut repeindre. Un pare-chocs fendu ou enfoncé se répare souvent, lui aussi.',
    cover: { file: 'rayures', alt: 'Angle d’un pare-chocs bleu éraflé, la peinture est partie par endroits', made: true },
    explain: {
      title: 'Jusqu’où va la\u00a0rayure\u00a0?',
      text: 'Passez l’ongle dessus et comparez avec la vôtre.',
      shots: [
        { file: 'rayure-vernis', alt: 'Un trait blanc très fin sur une peinture bleue', name: 'Le vernis', text: 'L’ongle glisse, un polissage suffit souvent.' },
        { file: 'rayure-peinture', alt: 'Un trait gris et net, l’apprêt apparaît sous la peinture bleue', name: 'La peinture', text: 'L’ongle accroche, il faut repeindre la zone.' },
        { file: 'rayure-metal', alt: 'Une entaille large, le métal est à nu et commence à rouiller', name: 'Le métal', text: 'La tôle est à nu, elle rouille vite.' },
      ],
    },
    photo: { heading: 'Montrez‑nous la rayure', intro: 'Dites-nous où elle est et ce que sent l’ongle. Vous avez tout de suite un premier avis.', subject: 'rayure' },
    list: 'Ce qu’on reprend',
    yes: {
      items: [
        'Un trait de clé sur une portière',
        'Un frottement contre un mur ou un poteau',
        'Un pare-chocs fendu, enfoncé ou décroché',
        'Des éclats de peinture sur le capot',
      ],
    },
    chapters: [
      {
        title: 'Un pare-chocs, de\u00a0la\u00a0fente à\u00a0la\u00a0teinte',
        items: [
          { title: 'On regarde derrière', text: 'Le pare-chocs est déposé. Les fixations et les capteurs cachés comptent autant que ce qu’on voit.' },
          { title: 'On répare le plastique', text: 'Une fente se soude ou se colle. Trop déchiré, il est remplacé, par du neuf ou par une pièce de réemploi.' },
          { title: 'On repeint, on contrôle', text: 'La teinte est cherchée d’après la voiture, et les capteurs de stationnement sont vérifiés au remontage.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Combien ça coûte ?',
        a: `Dès ${euros('rayures-pare-chocs')} si on polit, davantage s’il faut repeindre.`,
        more: 'Un polissage ne consomme presque que du temps. Une peinture se compte par élément, une portière ou un pare-chocs entier. Le devis est gratuit, une photo suffit pour commencer.',
        link: { label: 'Envoyer une photo', href: '#photo' },
      },
      {
        q: 'Un stylo de retouche suffit‑il ?',
        a: 'Il cache la rayure, il ne la répare pas.',
        more: 'Sur un éclat minuscule, avec le bon code couleur, ça peut suffire. Méfiez-vous des pâtes à polir, trop appuyer abîme le vernis tout autour.',
      },
      {
        q: 'Un pare‑chocs enfoncé peut‑il reprendre sa forme ?',
        a: 'Souvent, s’il n’est ni déchiré ni plié net.',
        more: 'Le plastique se chauffe puis se repousse. L’astuce de l’eau bouillante peut marquer la peinture, montrez-le-nous avant d’essayer.',
      },
      {
        q: 'Les capteurs marcheront‑ils encore après ?',
        a: 'Oui, à condition de les contrôler.',
        more: 'Sur une voiture récente, un radar se cache parfois derrière le pare-chocs. Trop de peinture ou de mastic devant lui le gêne, et certains constructeurs l’interdisent. Dites-nous si la vôtre en a un.',
      },
      {
        q: 'Puis‑je demander un pare‑chocs d’occasion ?',
        a: 'Oui, la loi vous laisse le choix.',
        more: 'S’il en existe un pour votre modèle, il vient d’un centre agréé par l’État et il est repeint à votre teinte.',
        link: { label: 'Lire les règles sur ces pièces', href: '/mentions-legales/#pieces' },
      },
      {
        q: 'On a rayé ma voiture, l’assurance paie‑t‑elle ?',
        a: 'Oui, si votre contrat couvre le vandalisme ou les dommages tous accidents.',
        more: 'Prenez des photos, déposez plainte, puis déclarez-le dans les 5\u00a0jours ouvrés. Comparez aussi le devis à votre franchise, elle est parfois plus élevée.',
      },
    ],
    related: ['debosselage-sans-peinture', 'carrosserie-peinture', 'restitution-lld'],
  },
  {
    slug: 'pare-brise',
    name: 'Pare-brise et vitres',
    menu: 'Pare‑brise, vitres',
    group: 'carrosserie',
    summary: 'Impact, fissure, vitre cassée. Un premier avis tout de suite, puis la pose.',
    title: 'Pare-brise et vitres auto à Boulogne-Billancourt | Paris Car',
    description:
      'Impact, fissure ou vitre brisée. Montrez l’endroit touché pour savoir s’il se répare, et faites poser le verre au 57 rue Thiers, sans pause à midi.',
    h1: 'Pare-brise et\u00a0vitres auto',
    lead: 'Un petit impact peut souvent s’arrêter là. Une fissure, une vitre brisée ou un éclat devant vos yeux, et il faut changer le verre.',
    cover: { file: 'pare-brise', alt: 'Deux mains gantées posent un pare-brise avec des ventouses, un cordon de colle court le long du cadre', made: true },
    photo: { heading: 'Réparer ou\u00a0remplacer\u00a0?', intro: 'Montrez où est l’impact et sa taille. Vous avez un premier avis et un message prêt pour l’atelier.', kind: 'vitre' },
    list: 'Ce qu’on remplace',
    yes: {
      items: [
        'Le pare-brise',
        'Une vitre de portière',
        'La lunette arrière',
        'Les vitres d’un utilitaire',
      ],
    },
    chapters: [
      {
        title: 'La pose, étape par étape',
        items: [
          { title: 'On trouve la bonne vitre', text: 'Un même modèle en a plusieurs, avec capteur de pluie, caméra, verre teinté ou chauffant. La carte grise suffit pour chercher.' },
          { title: 'On dépose, on colle', text: 'L’ancienne vitre est découpée et le cadre nettoyé. La nouvelle est posée sur un joint de colle neuf.' },
          { title: 'On laisse prendre', text: 'La colle doit durcir avant de rouler. On vous dit à quelle heure reprendre la voiture.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Un impact peut‑il se réparer ?',
        a: 'Souvent, s’il est plus petit qu’une pièce de 2\u00a0€, à plus de 5\u00a0cm du bord et hors de votre champ de vision.',
        more: 'En attendant, collez dessus un morceau d’adhésif transparent. La poussière et l’humidité rendent la réparation plus difficile.',
      },
      {
        q: 'Est‑ce que je vais prendre un malus ?',
        a: 'Non, pas pour un bris de glace seul.',
        more: 'Regardez plutôt la franchise. Elle change d’un contrat à l’autre, et peut être plus basse pour une réparation que pour un remplacement.',
      },
      {
        q: 'Mon assureur m’envoie ailleurs, puis‑je venir quand même ?',
        a: 'Oui, vous choisissez votre réparateur.',
        more: 'L’article L211‑5‑1 du Code des assurances le prévoit. Demandez simplement à votre assureur si la franchise change en dehors de son réseau.',
      },
      {
        q: 'Une caméra derrière le pare‑brise, ça change quoi ?',
        a: 'Elle doit être recalibrée après la pose.',
        more: 'C’est elle qui commande le freinage d’urgence ou le maintien dans la voie. Signalez-la quand vous demandez le devis, pour que le calibrage soit prévu.',
      },
      {
        q: 'Un pare‑brise abîmé passe‑t‑il au contrôle technique ?',
        a: 'Pas toujours.',
        more: 'Dans la zone balayée par les essuie-glaces, un impact de plus de 3\u00a0cm ou une fissure de plus de 30\u00a0cm oblige à une contre-visite.',
        link: { label: 'Voir la règle des contrôleurs', href: 'https://fna.fr/wp-content/uploads/2023/05/IT-VL-F3E-VISIBILITE-051119.pdf' },
      },
      {
        q: 'Puis‑je rouler en attendant ?',
        a: 'Avec un petit impact, oui, sans tarder à le montrer.',
        more: 'Évitez les coups de chaud et de froid, comme l’eau chaude sur un verre gelé, c’est ce qui fait filer la fissure. Si elle gêne votre vue, ne prenez pas la route.',
      },
    ],
    related: ['carrosserie-peinture', 'grele', 'entretien'],
  },
  {
    slug: 'pneus',
    name: 'Montage de pneus',
    menu: 'Pneus',
    group: 'entretien',
    summary: 'Montés et équilibrés. On reçoit aussi ceux que vous achetez en ligne.',
    title: 'Montage de pneus à Boulogne-Billancourt | Paris Car',
    description:
      'Pneus montés et équilibrés au 57 rue Thiers. Achetez-les en ligne et faites-les livrer à l’atelier, vous ne venez que pour la pose. Jusqu’à 19 h 30.',
    h1: 'Montage de pneus',
    lead: 'Montage, équilibrage, géométrie. Les pneus achetés en ligne arrivent directement à l’atelier, vous ne venez que pour la pose.',
    cover: { file: 'pneus', alt: 'Un pneu neuf posé à la main sur sa jante, sur la machine de l’atelier' },
    quote: 'jerome',
    tyre: true,
    list: 'Ce qu’on fait sur vos roues',
    yes: {
      items: [
        'Pneus montés et équilibrés',
        'Pneus achetés en ligne et livrés chez nous',
        'Pneus été, hiver, toutes saisons et runflat',
        'Contrôle de la géométrie',
      ],
    },
    chapters: [
      {
        title: 'Vos pneus viennent d’ailleurs ?',
        items: [
          { title: 'Appelez-nous d’abord', text: 'On vérifie la taille avec vous et on vous donne une date.' },
          { title: 'Faites-les livrer', text: 'Au 57 rue Thiers, à votre nom. L’atelier les reçoit pour vous.' },
          { title: 'Passez les\u00a0faire monter', text: 'Montage, équilibrage, et vous repartez sur une roue qui tourne rond.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Faut‑il prendre rendez‑vous ?',
        a: 'Ce n’est pas obligatoire, mais un appel vous évite d’attendre.',
        more: 'On vous dit s’il reste une place dans la journée. Et si vous patientez sur place, il y a du café et du Wi‑Fi.',
      },
      {
        q: 'Mon pneu est crevé, peut‑on le réparer ?',
        a: 'Souvent, si le trou est petit et sur la bande de roulement.',
        more: 'Sur le flanc, il faut changer le pneu. Ne roulez pas à plat pour venir, cela détruit l’intérieur du pneu. Appelez‑nous d’abord.',
      },
      {
        q: 'Faut‑il changer les quatre pneus d’un coup ?',
        a: 'Non, deux suffisent, les deux de l’avant ou les deux de l’arrière.',
        more: 'Sur un même essieu, les pneus doivent être identiques, avec 5\u00a0mm d’écart d’usure au maximum.',
      },
      {
        q: 'Comment voir qu’un pneu est usé ?',
        a: 'Regardez au fond des rainures.',
        more: 'De petits pavés de gomme y sont moulés, hauts de 1,6\u00a0mm. Quand la surface du pneu arrive à leur niveau, c’est la limite légale et il faut le changer.',
      },
      {
        q: 'Ma voiture tire d’un côté, d’où ça vient ?',
        a: 'De la pression des pneus ou de l’angle des roues.',
        more: 'Vérifiez d’abord la pression, à froid. Si ça continue, ou si un pneu s’use plus d’un côté, faites contrôler la géométrie. Un trottoir ou un nid-de-poule suffit à la dérégler.',
      },
    ],
    related: ['entretien', 'debosselage-sans-peinture', 'pare-brise'],
  },
  {
    slug: 'entretien',
    name: 'Freins, clim et diagnostic',
    menu: 'Entretien',
    group: 'entretien',
    summary: 'Un bruit au freinage, un voyant, de l’air tiède. On cherche la cause, puis on répare.',
    title: 'Freins, clim et diagnostic à Boulogne-Billancourt | Paris Car',
    description:
      'Freins, liquides, climatisation et lecture des voyants au 57 rue Thiers. Votre garantie constructeur reste valable. Ouvert jusqu’à 19 h 30 en semaine.',
    h1: 'Freins, climatisation et diagnostic',
    lead: 'Un bruit au freinage, un voyant, de l’air tiède en plein été. On cherche la cause avant de changer une pièce.',
    cover: { file: 'freins', alt: 'Roue retirée, on voit le disque de frein, son étrier et une clé sur la vis du bas', made: true },
    list: 'Ce qu’on entretient',
    yes: {
      items: [
        'Les freins, plaquettes et disques',
        'La révision, vidange comprise',
        'La climatisation et sa recharge',
        'Les voyants, lus avec une valise de diagnostic',
      ],
    },
    chapters: [
      {
        title: 'Quand il faut s’arrêter tout de suite',
        night: true,
        plain: true,
        items: [
          { title: 'Un voyant rouge', text: 'Garez-vous dès que vous pouvez le faire sans danger, coupez le moteur, puis appelez.' },
          { title: 'Une pédale de frein molle', text: 'Si elle s’enfonce plus que d’habitude, ne reprenez pas la route. Le circuit peut fuir.' },
          { title: 'De la fumée', text: 'Arrêtez-vous à l’écart, coupez le moteur et éloignez-vous. S’il y a des flammes, appelez le\u00a0112.' },
        ],
      },
      {
        title: 'Avant de changer une pièce',
        items: [
          { title: 'Vous racontez', text: 'Quand ça arrive, à quelle vitesse, moteur froid ou chaud. Vos mots font gagner du temps.' },
          { title: 'On cherche', text: 'La valise de diagnostic lit les défauts enregistrés par la voiture. Un code donne une piste, pas toujours la pièce à changer.' },
          { title: 'Vous décidez', text: 'On vous dit ce qui presse et ce qui peut attendre. Rien n’est remplacé sans votre accord.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Un voyant s’est allumé, puis‑je rouler ?',
        a: 'Rouge, non. Orange, oui, le temps de venir.',
        more: 'Avec un voyant rouge, arrêtez‑vous dès que vous pouvez le faire sans danger, coupez le moteur et appelez. Si le voyant moteur orange clignote, arrêtez‑vous aussi.',
      },
      {
        q: 'Comment savoir si mes freins sont usés ?',
        a: 'Ils grincent, la pédale vibre ou la voiture met plus de temps à s’arrêter.',
        more: 'Un voyant peut aussi s’allumer. Des plaquettes avant tiennent en moyenne de 25\u00a0000 à 50\u00a0000\u00a0km, et moins si vous roulez surtout en ville.',
      },
      {
        q: 'Faut‑il vraiment changer le liquide de frein ?',
        a: 'Oui, en général tous les deux ans.',
        more: 'Il absorbe l’humidité de l’air et finit par moins bien freiner quand il chauffe. L’intervalle exact est dans votre carnet d’entretien.',
      },
      {
        q: 'Ma clim souffle tiède, suffit‑il de la recharger ?',
        a: 'Pas toujours, le circuit peut fuir.',
        more: 'Dans ce cas on répare d’abord la fuite. Recharger un circuit qui fuit est interdit, c’est l’article R543‑89 du Code de l’environnement.',
      },
      {
        q: 'Vais‑je perdre la garantie constructeur en venant ici ?',
        a: 'Non, l’entretien se fait dans le garage de votre choix.',
        more: 'Suivez le programme du constructeur et gardez les factures. Seule une panne couverte par la garantie se répare dans le réseau de la marque.',
      },
      {
        q: 'Combien ça va me coûter ?',
        a: 'Vous le savez avant qu’on commence.',
        more: `Chercher la cause est payant, dès ${euros('entretien')}. Le devis qui suit est gratuit, il sépare les pièces et la main-d’œuvre. Si on trouve autre chose en route, on vous appelle avant d’y toucher.`,
      },
    ],
    related: ['pneus', 'nettoyage', 'pare-brise'],
  },
  {
    slug: 'nettoyage',
    name: 'Nettoyage et polissage',
    menu: 'Nettoyage',
    group: 'propre',
    summary: 'Taches, odeurs, poils d’animaux, peinture ternie, phares jaunis.',
    title: 'Nettoyage auto et polissage à Boulogne-Billancourt | Paris Car',
    description:
      'Taches, odeurs et poils à l’intérieur, peinture ternie et phares jaunis à l’extérieur. Montrez-nous ce qui vous gêne en deux photos, le devis est gratuit.',
    h1: 'Nettoyage auto et polissage',
    lead: 'À l’intérieur, les taches, les odeurs et les poils. À l’extérieur, la peinture ternie et les phares jaunis. Avant une vente, ou simplement pour vous.',
    cover: { file: 'polissage', alt: 'Capot bleu partagé par un ruban, terne et rayé à gauche, brillant à droite sous la polisseuse', made: true },
    photo: { heading: 'Montrez‑nous ce qui vous gêne', intro: 'Cochez, le message pour l’atelier se remplit tout seul. Il ne manque que vos photos.', kind: 'nettoyage' },
    list: 'Ce qu’on remet en état',
    yes: {
      items: [
        'Les taches et les odeurs',
        'Les poils d’animaux',
        'La peinture ternie',
        'Les phares jaunis',
      ],
    },
    chapters: [
      {
        title: 'Avant de\u00a0nous la\u00a0laisser',
        items: [
          { title: 'Videz-la', text: 'La boîte à gants, le coffre, les portières. Retirez aussi les sièges enfant, c’est dessous que ça se cache.' },
          { title: 'Dites ce qui a taché', text: 'Du café, du lait, de l’encre, et depuis quand. Chaque tache demande son produit.' },
          { title: 'Laissez-lui le temps', text: 'Un siège lavé en profondeur met plusieurs heures à sécher. On vous dit quand la reprendre.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Combien ça coûte ?',
        a: `Dès ${euros('nettoyage')}, selon la voiture et ce qu’il y a à enlever.`,
        more: 'Des poils sur un tapis et un siège imprégné ne demandent pas le même travail. Deux photos suffisent pour une première idée, et le devis est gratuit.',
        link: { label: 'Envoyer des photos', href: '#photo' },
      },
      {
        q: 'Peut‑on faire seulement le nettoyage ?',
        a: 'Oui, avec ou sans réparation.',
        more: 'Dites‑nous ce qui vous gêne, taches, odeurs ou poils, et on vous propose ce qui suffit.',
      },
      {
        q: 'Une tache ou une odeur part‑elle toujours ?',
        a: 'Souvent, pas toujours.',
        more: 'Une tache récente part mieux qu’une ancienne, et une brûlure de cigarette ne se nettoie pas. On vous dit avant de commencer ce qu’on peut espérer.',
      },
      {
        q: 'Le polissage enlève‑t‑il les rayures ?',
        a: 'Les plus fines, oui.',
        more: 'Il retire une couche très mince de vernis, et les traces de lavage partent avec. Une rayure où l’ongle accroche reste, il faut alors repeindre.',
        link: { label: 'Voir rayures et pare-chocs', href: '/rayures-pare-chocs/' },
      },
      {
        q: 'Des phares jaunis, est‑ce grave ?',
        a: 'Oui, ils éclairent moins bien.',
        more: 'S’ils sont trop opaques, ils peuvent aussi vous valoir une contre-visite au contrôle technique. Un polissage leur rend leur transparence.',
      },
      {
        q: 'Est‑ce que ça vaut le coup avant une vente ?',
        a: 'Comparez le devis au rabais qu’on vous demanderait.',
        more: 'Une bosse ou un siège taché se voient dès les photos de l’annonce, et l’acheteur s’en sert pour négocier.',
      },
    ],
    related: ['restitution-lld', 'rayures-pare-chocs', 'entretien'],
  },
  {
    slug: 'restitution-lld',
    name: 'Retour de location',
    menu: 'Retour de LLD',
    group: 'propre',
    summary: 'Fin de LLD ou de LOA. On répare ce que le loueur vous facturerait.',
    title: 'Restitution LLD et LOA à Boulogne-Billancourt | Paris Car',
    description:
      'Fin de location longue durée. Bosses, rayures et taches sont traitées avant l’inspection du loueur. Le devis est gratuit, comparez-le à sa grille de frais.',
    h1: 'Remise en\u00a0état de\u00a0fin de\u00a0LLD ou\u00a0de\u00a0LOA',
    lead: 'Le loueur facture chaque dégât au prix de sa grille. On chiffre les mêmes réparations avant l’inspection, et vous gardez ce qui vaut la peine.',
    cover: { file: 'retour', alt: 'Fiche posée sur un capot, deux défauts entourés en rouge sur le dessin de la voiture, la clé à côté', made: true },
    pair: 'arete',
    explain: { title: 'Le même flanc, avant et\u00a0après', text: 'Un creux allongé que l’œil nu repère mal.' },
    photo: { heading: 'Montrez‑nous ses défauts', intro: 'Cochez ce que vous avez repéré et la date de retour. Le message pour l’atelier se remplit tout seul.', kind: 'retour' },
    list: 'Ce qu’on répare avant l’inspection',
    yes: {
      items: [
        'Les bosses et les coups de portière',
        'Les rayures et les pare-chocs frottés',
        'Les taches, les odeurs et les poils',
        'La peinture ternie et les phares jaunis',
      ],
    },
    chapters: [
      {
        title: 'Un mois avant la fin du contrat',
        items: [
          { title: 'Relisez votre contrat', text: 'La grille de frais ou le guide de restitution dit ce qui est accepté et ce qui est facturé.' },
          { title: 'Faites chiffrer', text: 'Le devis est gratuit. Posez-le à côté de la grille du loueur, ligne par ligne.' },
          { title: 'Gardez les preuves', text: 'La facture et les photos après réparation, à présenter le jour de la restitution.' },
        ],
      },
      {
        title: 'Le jour de l’inspection',
        night: true,
        plain: true,
        items: [
          { title: 'Venez avec une\u00a0voiture propre', text: 'Sale, elle cache des défauts, et certains loueurs facturent un forfait de nettoyage.' },
          { title: 'Restez pendant l’examen', text: 'Vous voyez ce qui est noté et vous pouvez répondre. Un examen fait sans vous se discute mal après coup.' },
          { title: 'Lisez avant de signer', text: 'Faites écrire vos remarques sur le procès-verbal, et prenez vos propres photos.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Faut‑il tout réparer avant de rendre la voiture ?',
        a: 'Non, les petites marques d’usure sont tolérées.',
        more: 'Que votre leasing soit une location longue durée (LLD) ou avec option d’achat (LOA), le contrat fixe la taille à ne pas dépasser pour une rayure ou une bosse. On ne répare que ce qui dépasse.',
      },
      {
        q: 'À partir de quelle taille une rayure est‑elle facturée ?',
        a: 'Souvent à partir de 3 à 5\u00a0cm, selon le loueur.',
        more: 'Le syndicat des loueurs prend pour repère une rayure de 3\u00a0cm ou un impact de la taille d’une pièce de 1\u00a0€. Seul le barème joint à votre contrat compte vraiment.',
      },
      {
        q: 'Quand faut‑il venir ?',
        a: 'Un mois avant la fin du contrat, si vous le pouvez.',
        more: 'Certains loueurs font passer un expert avant la restitution. Mieux vaut que la voiture soit prête ce jour‑là.',
      },
      {
        q: 'Ai‑je le droit de réparer hors du réseau du loueur ?',
        a: 'En général oui, si le travail est bien fait.',
        more: 'Une réparation mal faite peut être facturée à son tour. Vérifiez votre contrat et gardez la facture, elle montre qu’un professionnel s’en est chargé.',
      },
      {
        q: 'Je conteste la facture du loueur, que faire ?',
        a: 'Écrivez-lui d’abord, avec vos photos et le procès-verbal.',
        more: 'Si sa réponse ne vous convient pas, vous pouvez saisir gratuitement le médiateur indiqué dans votre contrat.',
      },
    ],
    related: ['debosselage-sans-peinture', 'rayures-pare-chocs', 'nettoyage'],
  },
];

export const serviceBySlug = (slug: string) => {
  const found = services.find((s) => s.slug === slug);
  if (!found) throw new Error(`Le service « ${slug} » n’existe pas dans services.ts.`);
  return found;
};
