// Position des cercles en pourcentage de chaque photo, rx et ry compris.
// Pour ajouter un cas, deux photos dans src/assets/photos (`id`-avant.jpg et `id`-apres.jpg, 524 × 838 au moins) et une ligne ici, la plus récente en premier.
// `ring` entoure la bosse, `after` le même endroit une fois redressé. Le second est placé à l'œil, d'après les repères de la carrosserie.
export interface Ring { x: number; y: number; rx: number; ry: number; turn: number }
export interface Pair {
  id: string;
  part: string;
  note: string;
  /** Ce que cet endroit de la carrosserie a de particulier. Sur la page Réalisations. */
  place: string;
  ring: Ring;
  after: Ring;
  /** Agrandit la photo « après » jusqu'à l'échelle de la photo « avant ». */
  zoom: number;
  /** Montrée aussi à l'accueil. */
  home?: boolean;
}

export const pairs: Pair[] = [
  {
    id: 'aile-avant', part: 'Aile avant', note: 'Un creux net sur le rebord du passage de roue.',
    place: 'Un rebord est plus raide que le milieu d’un panneau. On y va par toutes petites poussées, pour garder l’arrondi.',
    home: true,
    ring: { x: 51, y: 53, rx: 10.5, ry: 7.5, turn: 4 }, after: { x: 53, y: 56, rx: 7, ry: 5, turn: 4 }, zoom: 1.5,
  },
  {
    id: 'flanc', part: 'Flanc, près du rétroviseur', note: 'Un creux en amande, pris entre deux reflets.',
    place: 'Petit, mais assez profond pour couper une ligne de lumière en deux. C’est la profondeur qui compte, plus que la taille.',
    ring: { x: 43.5, y: 43, rx: 9.5, ry: 8, turn: -8 }, after: { x: 48.5, y: 53, rx: 8, ry: 6.5, turn: -4 }, zoom: 1.35,
  },
  {
    id: 'aile-arriere', part: 'Aile arrière', note: 'Un petit creux derrière la trappe à carburant.',
    place: 'Une aile arrière est soudée à la voiture. La changer oblige à découper, la redresser évite d’en arriver là.',
    home: true,
    ring: { x: 49.5, y: 47, rx: 10, ry: 6.5, turn: -12 }, after: { x: 53.5, y: 48.5, rx: 8, ry: 5, turn: -12 }, zoom: 1.3,
  },
  {
    id: 'capot', part: 'Coin de capot', note: 'Un pli en longueur, tout près du bord.',
    place: 'Sous un capot, une armature laisse peu de place près des coins. Tout se joue sur le passage de la tige.',
    ring: { x: 62, y: 60, rx: 19, ry: 8.5, turn: 34 }, after: { x: 56, y: 64.5, rx: 11, ry: 6, turn: 30 }, zoom: 1.7,
  },
  {
    id: 'portiere', part: 'Portière', note: 'Une zone ondulée sous la poignée.',
    place: 'Une portière se reprend par l’intérieur, en passant par la garniture ou par la fente de la vitre. C’est l’un des panneaux les plus accessibles.',
    home: true,
    ring: { x: 47, y: 72, rx: 13.5, ry: 11, turn: 6 }, after: { x: 51, y: 72, rx: 11.5, ry: 10, turn: 6 }, zoom: 1.17,
  },
  {
    id: 'arete', part: 'Flanc, sous l’arête', note: 'Un creux allongé que l’œil nu repère mal.',
    place: 'Juste sous une arête, il faut rendre le creux sans émousser la ligne de la carrosserie.',
    ring: { x: 52, y: 66.5, rx: 18, ry: 5.5, turn: 3 }, after: { x: 52, y: 66, rx: 18, ry: 5.5, turn: -4 }, zoom: 1.0,
  },
];

export const pairById = (id: string) => pairs.find((p) => p.id === id)!;
