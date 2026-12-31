// Le questionnaire du pare-brise. L'endroit, l'aspect, un premier avis et le message pour l'atelier.
import type { Advice } from './checker.ts';

/** Le pare-brise vu du siège, volant à gauche. `at` est le centre de la zone, dans les unités du dessin. Le bord est dessous, les deux autres se posent dessus. */
export const areas = [
  { id: 'bord', label: 'Près du bord', said: 'sur le pare-brise, tout près du bord', at: [170, 147], d: 'M70 17C136 8 204 8 270 17C280 18 286 23 287.5 33L304 146C306 159 299 167 286 165C208 153 132 153 54 165C41 167 34 159 36 146L52.5 33C54 23 60 18 70 17Z' },
  { id: 'conducteur', label: 'Devant le conducteur', said: 'sur le pare-brise, devant le conducteur', at: [108, 88], d: 'M84 37C108 33.8 133 32 158 31.6L156 136.6C128 137.2 100 139.6 73 143.5C63 145 57.5 140 59 130L71 49C72 42 76 38 84 37Z' },
  { id: 'passager', label: 'Au centre ou côté passager', said: 'sur le pare-brise, au centre ou côté passager', at: [218, 86], d: 'M164 31.5C195 31.4 226 33 256 37C264 38 268 42 269 49L281 130C282.5 140 277 145 267 143.5C232 138.4 197 136.2 162 136.5Z' },
] as const;

export const panes = [
  { id: 'autre', label: 'C’est une autre vitre', said: 'sur une vitre de portière ou à l’arrière' },
] as const;

export const looks = [
  { id: 'petit', label: 'Plus petit qu’une pièce de 2\u00a0€', said: 'un impact plus petit qu’une pièce de 2\u00a0€' },
  { id: 'grand', label: 'Plus grand', said: 'un impact plus grand qu’une pièce de 2\u00a0€' },
  { id: 'fissure', label: 'Une fissure', said: 'une fissure' },
  { id: 'brisee', label: 'La vitre est brisée', said: 'une vitre brisée' },
] as const;

export interface Damage { area?: string; look?: string }

/** Un premier avis. Les seuils sont ceux des assureurs et des poseurs, à faire valider par l'atelier. */
export function glassAdvice({ area, look }: Damage): Advice {
  if (look === 'brisee' && area && area !== 'autre') return { call: true, title: 'Le pare-brise se remplace', text: 'Ne roulez pas avec, la vue est trop gênée et le verre peut céder. Appelez, on vous dit comment faire.' };
  if (look === 'brisee') return { title: 'Cette vitre se remplace', text: 'Une vitre de côté casse d’un coup, elle ne se répare pas. Couvrez l’ouverture d’un film plastique et ne laissez rien de visible.' };
  if (area === 'autre' && look) return { title: 'Elle se remplace le plus souvent', text: 'La résine ne sert que sur un pare-brise, fait de deux verres collés. Les autres vitres sont en général d’une seule pièce.' };
  if (area === 'autre') return { title: 'Dites-nous comment elle est', text: 'Une vitre de côté ou arrière se remplace presque toujours. La carte grise nous aidera à trouver la bonne.' };
  if (look === 'fissure') return { title: 'Plutôt un remplacement', text: 'Une fissure s’allonge avec les secousses et le froid. Évitez l’eau chaude et le chauffage à fond sur le verre.' };
  if (look === 'grand') return { title: 'Plutôt un remplacement', text: 'Au-delà d’une pièce de 2\u00a0€, le verre est en général trop affaibli pour être réparé.' };
  if (look === 'petit' && area === 'conducteur') return { title: 'Plutôt un remplacement', text: 'Même bien réparé, un impact laisse une petite trace. Devant vos yeux, elle gênerait la conduite.' };
  if (look === 'petit' && area === 'bord') return { title: 'Plutôt un remplacement', text: 'Près du bord, le verre est sous tension et la fissure part facilement. La photo le confirmera.' };
  if (look === 'petit' && area === 'passager') return { title: 'Il peut souvent se réparer', text: 'Collez dessus un adhésif transparent pour le garder propre et sec, puis envoyez la photo. Plus c’est tôt, mieux c’est.' };
  return { title: 'Une photo suffit pour commencer', text: 'Posez une pièce de 2\u00a0€ à côté de l’impact, sans appuyer, puis reculez pour montrer où il se trouve.' };
}

export function glassMessage({ area, look }: Damage) {
  const where = [...areas, ...panes].find((a) => a.id === area)?.said ?? 'sur ma voiture';
  const what = looks.find((l) => l.id === look)?.said ?? 'un impact';
  const other = area === 'autre';
  const said = look === 'brisee' ? (other ? 'une vitre de portière ou arrière est brisée' : area ? 'mon pare-brise est brisé' : 'j’ai une vitre brisée')
    : other && !look ? 'j’ai une vitre abîmée, à une portière ou à l’arrière'
    : `j’ai ${what} ${where}`;
  return ['Bonjour,', `${said}.`, 'Voiture (marque et modèle)\u00a0:', 'Je joins une photo.'].join('\n');
}
