/** Une suite d'étapes. `band` pose une image au-dessus, `night` occupe toute la largeur sur fond bleu. */
export interface Chapter {
  title: string;
  band?: 'bosse' | 'peinture' | 'lustrage' | 'equilibre';
  night?: 'averse' | 'lignes';
  items: { title: string; text: string }[];
}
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
  questions: { q: string; a: string; source?: { label: string; href: string } }[];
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
      { q: 'Combien ça coûte ?', a: 'Le prix dépend de la taille, de l’endroit et de l’accès derrière la tôle. Sans apprêt, teinte ni vernis, c’est en général moins cher que de repeindre. Le devis est gratuit.' },
      { q: 'Combien de temps faut‑il ?', a: 'On vous donne un délai après avoir vu la photo ou la voiture. La peinture n’a pas à sécher, puisqu’on n’y touche pas.' },
      { q: 'Mon assurance peut‑elle payer ?', a: 'Oui, si votre contrat couvre la cause, par exemple la grêle, un accident ou un acte de vandalisme. La franchise prévue au contrat s’applique.' },
      { q: 'Est‑ce urgent ?', a: 'Pas si la peinture est intacte. Si elle a craqué, la rouille peut s’installer, mieux vaut venir vite.' },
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
          { title: 'Déclarez vite', text: 'Pour la grêle, le délai peut descendre à 4 jours. Le vôtre est écrit dans votre contrat.' },
          { title: 'Choisissez votre garage', text: 'L’assureur peut en proposer un. La loi vous laisse décider.' },
        ],
      },
    ],
    questions: [
      { q: 'Faut‑il démonter l’intérieur ?', a: 'Souvent pour le toit. On décroche la garniture de plafond pour passer derrière la tôle, puis on la remet en place.' },
      { q: 'Et si un impact a craqué la peinture ?', a: 'Ce panneau passe en peinture. Les autres restent en débosselage, ce qui limite la facture et l’attente.' },
      { q: 'Où vérifier le délai de déclaration ?', a: 'Dans vos conditions générales. Le site public Assurance Banque Épargne Info Service rappelle les délais minimums prévus par la loi.', source: { label: 'Lire la fiche officielle', href: 'https://www.abe-infoservice.fr/fr/assurance/se-preparer-sassurer/quoi-faut-il-faire-attention-pendant-la-vie-dun-contrat-dassurance-et-quand-le-resilier' } },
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
      { q: 'Mon assureur me propose un autre garage, puis‑je refuser ?', a: 'Oui. Le choix du réparateur vous revient, c’est l’article L211‑5‑1 du Code des assurances.' },
      { q: 'Dois‑je avancer les frais ?', a: 'Pas forcément. Quand l’indemnité est versée directement au garage, vous ne réglez que la franchise prévue au contrat.' },
      { q: 'Avez‑vous un véhicule de courtoisie ?', a: 'Oui, selon les disponibilités. Demandez-le au moment de prendre rendez-vous.' },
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
      { q: 'Faut‑il prendre rendez‑vous ?', a: 'C’est plus sûr. Appelez, on vous dit s’il reste de la place le jour même.' },
      { q: 'Un voyant est allumé, que faire ?', a: 'S’il est rouge, arrêtez-vous dès que possible et appelez. S’il est orange, passez pour un diagnostic sans trop attendre.' },
      { q: 'Puis‑je attendre sur place ?', a: 'Oui, avec un café et le Wi-Fi.' },
    ],
  },
  {
    slug: 'nettoyage-restitution',
    name: 'Nettoyage et restitution',
    summary: 'Avant de vendre ou de rendre une location longue durée. Intérieur, bosses, polissage.',
    title: 'Nettoyage auto avant vente ou restitution | Paris Car, Boulogne',
    description:
      'Fin de location longue durée ou vente, on nettoie l’intérieur, on efface les bosses et on polit la carrosserie. Devis gratuit à Boulogne-Billancourt.',
    h1: 'Nettoyage auto avant vente ou restitution',
    lead: 'Une fin de location ou une vente se joue sur les détails. On nettoie, on efface les bosses, on polit, tout au même endroit.',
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
      { q: 'Pourquoi réparer avant de rendre une location ?', a: 'Le loueur facture les dégâts qui dépassent l’usure normale, selon sa propre grille. Un devis avant l’état des lieux vous permet de comparer.' },
      { q: 'Peut‑on faire seulement le nettoyage ?', a: 'Oui. Dites-nous ce qui vous gêne, taches, odeurs ou poils, et on vous propose le nécessaire.' },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
