/** Une suite d'étapes. `band` pose une image au-dessus, `night` occupe toute la largeur sur fond bleu. */
export interface Chapter {
  title: string;
  band?: 'bosse' | 'peinture' | 'lustrage' | 'equilibre';
  night?: 'averse' | 'lignes';
  items: { title: string; text: string; source?: { label: string; href: string } }[];
}
/** `a` répond en une phrase, `more` donne le détail, `link` mène plus loin. */
export interface Question { q: string; a: string; more?: string; link?: { label: string; href: string } }
export interface Service {
  slug: string;
  name: string;
  summary: string;
  title: string;
  description: string;
  /** La ville est ajoutée par la page, sur sa propre ligne au téléphone. */
  h1: string;
  lead: string;
  /** Une réparation avant et après, deux photos de l'atelier, ou une tôle dessinée quand aucune photo ne montre le sujet. */
  pair?: string;
  photos?: { file: 'equilibrage' | 'pneus'; alt: string; caption: string }[];
  drawing?: 'grele' | 'fissure' | 'poli';
  note?: string;
  /** Le questionnaire photo. Absent, la page propose d'appeler. */
  photo?: { heading: string; intro: string; kind?: 'nettoyage'; subject?: 'bosse' | 'bosses' | 'choc'; cause?: string };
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
}

export const services: Service[] = [
  {
    slug: 'debosselage-sans-peinture',
    name: 'Débosselage sans peinture',
    summary: 'Coup de portière, choc léger. La peinture d’origine reste.',
    title: 'Débosselage sans peinture à Boulogne-Billancourt | Paris Car',
    description:
      'Coup de portière ou choc léger, la tôle est redressée sans mastic ni peinture au 57 rue Thiers. Envoyez une photo pour savoir si votre bosse s’y prête.',
    h1: 'Débosselage sans peinture',
    lead: 'La tôle est repoussée petit à petit jusqu’à retrouver sa forme. La peinture d’origine reste en place, sans mastic ni vernis neuf.',
    pair: 'portiere',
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
        { text: 'Un pare-chocs. Il est en plastique, il se répare autrement.' },
        { text: 'Un bord plié net ou une tôle étirée, à voir à l’atelier.' },
      ],
    },
    chapters: [
      {
        title: 'Du premier regard au contrôle',
        band: 'bosse',
        items: [
          { title: 'On lit la bosse', text: 'La lampe à bandes donne la taille et la profondeur réelles, souvent différentes de ce qu’on croit voir.' },
          { title: 'On choisit l’accès', text: 'Par l’intérieur de la portière quand c’est possible, sinon par l’extérieur, avec des plots collés puis retirés.' },
          { title: 'On contrôle', text: 'Même lampe, même angle. Tant qu’une ligne ondule, on continue.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Combien ça coûte ?',
        a: 'En général moins que de repeindre, puisqu’il n’y a ni apprêt, ni teinte, ni vernis.',
        more: 'Le prix dépend de la taille du creux, de sa profondeur et de la place pour passer derrière la tôle. Une photo suffit pour une première idée, et le devis est gratuit.',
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
  },
  {
    slug: 'grele',
    name: 'Réparation après la grêle',
    summary: 'Toit, capot, coffre. Chaque creux est repoussé, la peinture reste si elle a tenu.',
    title: 'Voiture grêlée à Boulogne-Billancourt, réparation | Paris Car',
    description:
      'Toit, capot ou coffre marqués par la grêle, chaque impact est repoussé sans repeindre quand la peinture a tenu. Toutes assurances, devis gratuit.',
    h1: 'Réparer une voiture grêlée',
    lead: 'Un orage laisse des dizaines de petits creux sur le toit, le capot et le coffre. On les reprend un\u00a0par\u00a0un. Si la peinture a tenu, elle reste.',
    drawing: 'grele',
    note: 'Dessin d’une tôle grêlée sous la lampe. Chaque rond est un impact à repousser.',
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
        title: 'Dans quel ordre s’y prendre',
        night: 'averse',
        items: [
          { title: 'Photographiez', text: 'Le toit, le capot et le coffre, de biais, avant de laver la voiture. Notez la date et le lieu de l’orage.' },
          {
            title: 'Déclarez vite',
            text: 'Pour la grêle, le délai peut descendre à 4 jours. Le vôtre est écrit dans votre contrat.',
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
      },
      {
        q: 'Et si un impact a fendu la peinture ?',
        a: 'On repeint ce panneau, et seulement celui‑là.',
        more: 'Les autres restent en débosselage, ce qui limite la facture et l’attente.',
        link: { label: 'Voir carrosserie et peinture', href: '/carrosserie-peinture/' },
      },
    ],
  },
  {
    slug: 'carrosserie-peinture',
    name: 'Carrosserie et peinture',
    summary: 'Accident, rayure profonde, peinture craquée. On répare la tôle, puis on repeint.',
    title: 'Carrosserie et peinture à Boulogne-Billancourt | Paris Car',
    description:
      'Accident, rayures, pare-chocs, peinture craquée. Réparation et peinture toutes marques et toutes assurances au 57 rue Thiers, ouvert jusqu’à 19 h 30.',
    h1: 'Carrosserie et peinture',
    lead: 'Quand la peinture a craqué ou que la tôle est trop abîmée, le débosselage ne suffit plus. On répare, on repeint, sur toutes les marques.',
    drawing: 'fissure',
    note: 'Dessin. Sur une bosse, la ligne se tord, on la redresse. Ici elle se brise, la peinture est fendue, il faut repeindre.',
    photo: { heading: 'Montrez‑nous les dégâts', intro: 'Trois réponses suffisent pour préparer le message. La photo dira le reste.', subject: 'choc' },
    list: 'Ce qu’on prend en charge',
    yes: {
      items: [
        'La remise en état après un accident',
        'Les rayures et la peinture abîmée',
        'Les pare-chocs',
        'Le polissage de la carrosserie et des phares',
        'Les vitres et le pare-brise',
      ],
    },
    chapters: [
      {
        title: 'De la tôle à la teinte',
        band: 'peinture',
        items: [
          { title: 'On remet en forme', text: 'La tôle est redressée. Une pièce trop abîmée est remplacée.' },
          { title: 'On prépare', text: 'La zone est poncée puis couverte d’un apprêt mat. C’est lui qui fait tenir la peinture.' },
          { title: 'On peint', text: 'La teinte est cherchée d’après la voiture, puis protégée par un vernis.' },
        ],
      },
      {
        title: 'Avec votre assurance',
        night: 'lignes',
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
        q: 'Ma rayure part‑elle au polissage ou faut‑il repeindre ?',
        a: 'Passez l’ongle dessus.',
        more: 'S’il glisse, seul le vernis est touché et un polissage suffit en général. S’il accroche, la rayure est plus profonde et il faut repeindre la zone.',
      },
      {
        q: 'La couleur sera‑t‑elle la même ?',
        a: 'À l’œil, oui, la teinte se règle sur votre voiture.',
        more: 'Le code couleur ne suffit pas, une peinture change avec le soleil et les années. S’il reste un écart, on fond la couleur sur la pièce voisine et la limite disparaît.',
      },
    ],
  },
  {
    slug: 'pneus-entretien',
    name: 'Pneus et entretien',
    summary: 'Montage, freins, climatisation, diagnostic. On reçoit vos pneus achetés en ligne.',
    title: 'Pneus et entretien auto à Boulogne-Billancourt | Paris Car',
    description:
      'Montage et équilibrage de pneus, freins, climatisation, diagnostic au 57 rue Thiers. Vos pneus achetés en ligne peuvent être livrés à l’atelier.',
    h1: 'Pneus et entretien auto',
    lead: 'Montage, équilibrage, freins, climatisation, diagnostic. L’entretien courant, dans le même atelier que la carrosserie.',
    photos: [
      { file: 'equilibrage', alt: 'Roue montée sur l’équilibreuse de l’atelier', caption: 'Équilibrage' },
      { file: 'pneus', alt: 'Deux pneus neufs posés devant un scooter à l’atelier', caption: 'Avant montage' },
    ],
    tyre: true,
    list: 'Ce qu’on fait à l’atelier',
    yes: {
      items: [
        'Pneus montés et équilibrés',
        'Pneus achetés en ligne et livrés chez nous',
        'Freins et liquides',
        'Recharge de climatisation',
        'Diagnostic électronique',
      ],
    },
    chapters: [
      {
        title: 'Vos pneus viennent d’ailleurs ?',
        band: 'equilibre',
        items: [
          { title: 'Appelez-nous d’abord', text: 'On vérifie la taille avec vous et on vous donne une date.' },
          { title: 'Faites-les livrer', text: 'Au 57 rue Thiers, à votre nom. L’atelier les reçoit pour vous.' },
          { title: 'Passez les faire monter', text: 'Montage, équilibrage, et vous repartez sur une roue qui tourne rond.' },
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
        q: 'Un voyant s’est allumé, puis‑je rouler ?',
        a: 'Rouge, non. Orange, oui, le temps de venir.',
        more: 'Avec un voyant rouge, arrêtez‑vous dès que vous pouvez le faire sans danger, coupez le moteur et appelez. Si le voyant moteur orange clignote, arrêtez‑vous aussi.',
      },
      {
        q: 'Mon pneu est crevé, peut‑on le réparer ?',
        a: 'Souvent, si le trou est petit et sur la bande de roulement.',
        more: 'Sur le flanc, il faut changer le pneu. Ne roulez pas à plat pour venir, cela détruit l’intérieur du pneu. Appelez‑nous d’abord.',
      },
      {
        q: 'Faut‑il changer les quatre pneus d’un coup ?',
        a: 'Non, deux suffisent, les deux de l’avant ou les deux de l’arrière.',
        more: 'Sur un même essieu, les pneus doivent être identiques, avec 5 mm d’écart d’usure au maximum.',
      },
      {
        q: 'Comment voir qu’un pneu est usé ?',
        a: 'Regardez au fond des rainures.',
        more: 'De petits pavés de gomme y sont moulés, hauts de 1,6 mm. Quand la surface du pneu arrive à leur niveau, c’est la limite légale et il faut le changer.',
      },
      {
        q: 'Vais‑je perdre la garantie constructeur en venant ici ?',
        a: 'Non, l’entretien se fait dans le garage de votre choix.',
        more: 'Suivez le programme du constructeur et gardez les factures. Seule une panne couverte par la garantie se répare dans le réseau de la marque.',
      },
    ],
  },
  {
    slug: 'nettoyage-restitution',
    name: 'Nettoyage et restitution',
    summary: 'Avant de vendre ou de rendre une location longue durée. Intérieur, bosses, polissage.',
    title: 'Nettoyage auto et restitution à Boulogne-Billancourt | Paris Car',
    description:
      'Fin de location longue durée ou vente, on nettoie l’intérieur, on efface les bosses et on polit la carrosserie. Devis gratuit à Boulogne-Billancourt.',
    h1: 'Nettoyage auto avant vente ou restitution',
    lead: 'Une fin de location longue durée ou une vente se joue sur les détails. On nettoie, on efface les bosses, on polit, tout au même endroit.',
    drawing: 'poli',
    note: 'Dessin. Le polissage enlève le voile et les micro-rayures, le reflet redevient net. Faites glisser pour comparer.',
    photo: { heading: 'Montrez‑nous ce qui vous gêne', intro: 'Cochez, le message pour l’atelier se remplit tout seul. Il ne manque que vos photos.', kind: 'nettoyage' },
    list: 'Ce qu’on remet en état',
    yes: {
      items: [
        'Les bosses et les coups de portière',
        'Les taches, les odeurs et les poils d’animaux',
        'La peinture ternie',
        'Les phares jaunis',
      ],
    },
    chapters: [
      {
        title: 'Avant l’état des lieux',
        band: 'lustrage',
        items: [
          { title: 'N’attendez pas la veille', text: 'Un devis, une réparation et un nettoyage demandent plusieurs jours.' },
          { title: 'Faites chiffrer', text: 'Le devis est gratuit. Comparez-le à la grille de frais de votre loueur.' },
          { title: 'Gardez les preuves', text: 'La facture et les photos après réparation, à présenter le jour de la restitution.' },
        ],
      },
    ],
    questions: [
      {
        q: 'Faut‑il tout réparer avant de rendre la voiture ?',
        a: 'Non, les petites marques d’usure sont tolérées.',
        more: 'En leasing, LLD ou LOA, votre contrat fixe la taille à ne pas dépasser pour une rayure ou une bosse. On ne reprend que ce qui dépasse.',
      },
      {
        q: 'Quand faut‑il venir ?',
        a: 'Un mois avant la fin du contrat, si vous le pouvez.',
        more: 'Certains loueurs font passer un expert avant la restitution. Mieux vaut que la voiture soit prête ce jour‑là.',
      },
      {
        q: 'Peut‑on faire seulement le nettoyage ?',
        a: 'Oui, avec ou sans réparation.',
        more: 'Dites‑nous ce qui vous gêne, taches, odeurs ou poils. Certains loueurs facturent un forfait quand la voiture revient sale.',
      },
      {
        q: 'Une tache ou une odeur part‑elle toujours ?',
        a: 'Souvent, pas toujours.',
        more: 'Une tache récente part mieux qu’une ancienne, et une brûlure de cigarette ne se nettoie pas. On vous dit avant de commencer ce qu’on peut espérer.',
      },
      {
        q: 'Est‑ce que ça vaut le coup avant une vente ?',
        a: 'Comparez le devis au rabais qu’on vous demanderait.',
        more: 'Une bosse ou un siège taché se voient dès les photos de l’annonce, et l’acheteur s’en sert pour négocier.',
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
