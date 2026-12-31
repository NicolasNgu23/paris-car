// Les questionnaires à cocher. Pour un nettoyage, ce qui gêne et à quoi sert la voiture ensuite. Pour un retour de location, ce qui serait facturé et la date.
import type { Advice } from './checker.ts';
export const troubles = [
  { id: 'taches', label: 'Des taches', said: 'des taches' },
  { id: 'odeurs', label: 'Des odeurs', said: 'des odeurs' },
  { id: 'poils', label: 'Des poils d’animaux', said: 'des poils d’animaux' },
  { id: 'peinture', label: 'Une peinture ternie', said: 'une peinture ternie' },
  { id: 'phares', label: 'Des phares jaunis', said: 'des phares jaunis' },
  { id: 'bosse', label: 'Une bosse', said: 'une bosse' },
] as const;
/** Ce qu'un loueur facture, dans l'ordre où on le remarque. */
export const damages = [
  { id: 'bosse', label: 'Des bosses', said: 'des bosses' },
  { id: 'rayure', label: 'Des rayures', said: 'des rayures' },
  { id: 'pare-chocs', label: 'Un pare-chocs abîmé', said: 'un pare-chocs abîmé' },
  { id: 'taches', label: 'Des taches ou des odeurs', said: 'des taches ou des odeurs' },
  { id: 'peinture', label: 'Une peinture ternie', said: 'une peinture ternie' },
  { id: 'phares', label: 'Des phares jaunis', said: 'des phares jaunis' },
] as const;
export const delays = [
  { id: 'semaine', label: 'Cette semaine', said: ' cette semaine' },
  { id: 'mois', label: 'Dans le mois', said: ' dans le mois' },
  { id: 'apres', label: 'Plus tard', said: '' },
] as const;

export const purposes = [
  { id: 'vendre', label: 'La vendre', said: ' avant de la vendre' },
  { id: 'rendre', label: 'La rendre au loueur', said: ' avant de la rendre au loueur' },
  { id: 'garder', label: 'La garder', said: '' },
] as const;

export interface Wish { troubles: string[]; purpose?: string; delay?: string }

export function cleaningAdvice({ troubles: picked, purpose }: Wish): Advice {
  if (picked.includes('bosse')) return { title: 'La bosse d’abord, le reste ensuite', text: 'Prenez-la de biais, avec un reflet dans la tôle. On vous dit si elle part sans peinture.' };
  if (purpose === 'rendre') return { title: 'Comparez avant de la rendre', text: 'Le devis est gratuit. Posez-le à côté de la grille de frais de votre loueur.' };
  if (purpose === 'vendre') return { title: 'Avant les photos de l’annonce', text: 'Un intérieur propre et des phares clairs se voient sur la première image.' };
  return { title: 'Deux ou trois photos suffisent', text: 'Une vue d’ensemble, puis une de près de ce qui vous gêne le plus.' };
}

/** « des bosses, des rayures et une peinture ternie » */
function listed(items: readonly { id: string; said: string }[], picked: string[]) {
  const list = items.filter((t) => picked.includes(t.id)).map((t) => t.said);
  const last = list.pop();
  return last && `Il y a ${list.length ? `${list.join(', ')} et ${last}` : last}.`;
}

export function cleaningMessage({ troubles: picked, purpose }: Wish) {
  return [
    'Bonjour,',
    `je voudrais faire nettoyer ma voiture${purposes.find((p) => p.id === purpose)?.said ?? ''}.`,
    listed(troubles, picked),
    'Voiture (marque et modèle)\u00a0:',
    'Je joins des photos.',
  ].filter(Boolean).join('\n');
}

export function returnAdvice({ troubles: picked, delay }: Wish): Advice {
  if (delay === 'semaine') return { call: true, title: 'Appelez plutôt, ça ira plus vite', text: 'On vous dit ce qui est faisable d’ici là. Une peinture demande plusieurs jours, une bosse souvent quelques heures.' };
  if (picked.length > 2) return { title: 'Tout ne vaut pas la peine', text: 'On chiffre ligne par ligne. Vous comparez à la grille du loueur et vous ne gardez que ce qui coûte moins cher ici.' };
  if (picked.length) return { title: 'Demandez le prix avant de décider', text: 'Le devis est gratuit. Posez-le à côté de la grille de frais de votre loueur, elle est jointe au contrat.' };
  return { title: 'Faites le tour en plein jour', text: 'La voiture lavée, regardez chaque côté de biais. C’est ainsi que l’inspecteur la verra.' };
}

export function returnMessage({ troubles: picked, delay }: Wish) {
  return [
    'Bonjour,',
    `je dois rendre ma voiture au loueur${delays.find((d) => d.id === delay)?.said ?? ''} et je voudrais un devis.`,
    listed(damages, picked),
    'Voiture (marque et modèle)\u00a0:',
    'Je joins des photos.',
  ].filter(Boolean).join('\n');
}
