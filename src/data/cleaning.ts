// Le questionnaire de la page nettoyage. Ce qui gêne, à quoi sert la voiture ensuite, et le message.
export const troubles = [
  { id: 'taches', label: 'Des taches', said: 'des taches' },
  { id: 'odeurs', label: 'Des odeurs', said: 'des odeurs' },
  { id: 'poils', label: 'Des poils d’animaux', said: 'des poils d’animaux' },
  { id: 'peinture', label: 'Une peinture ternie', said: 'une peinture ternie' },
  { id: 'phares', label: 'Des phares jaunis', said: 'des phares jaunis' },
  { id: 'bosse', label: 'Une bosse', said: 'une bosse' },
] as const;

export const purposes = [
  { id: 'vendre', label: 'La vendre', said: ' avant de la vendre' },
  { id: 'rendre', label: 'La rendre au loueur', said: ' avant de la rendre au loueur' },
  { id: 'garder', label: 'La garder', said: '' },
] as const;

export interface Wish { troubles: string[]; purpose?: string }

export function cleaningAdvice({ troubles: picked, purpose }: Wish) {
  if (picked.includes('bosse')) return { title: 'La bosse d’abord, le reste ensuite', text: 'Prenez-la de biais, avec un reflet dans la tôle. On vous dit si elle part sans peinture.' };
  if (purpose === 'rendre') return { title: 'Comparez avant de la rendre', text: 'Le devis est gratuit. Posez-le à côté de la grille de frais de votre loueur.' };
  if (purpose === 'vendre') return { title: 'Avant les photos de l’annonce', text: 'Un intérieur propre et des phares clairs se voient sur la première image.' };
  return { title: 'Deux ou trois photos suffisent', text: 'Une vue d’ensemble, puis une de près de ce qui vous gêne le plus.' };
}

export function cleaningMessage({ troubles: picked, purpose }: Wish) {
  const list = troubles.filter((t) => picked.includes(t.id)).map((t) => t.said as string);
  const last = list.pop();
  const found = last && `Il y a ${list.length ? `${list.join(', ')} et ${last}` : last}.`;
  return [
    'Bonjour,',
    `je voudrais faire nettoyer ma voiture${purposes.find((p) => p.id === purpose)?.said ?? ''}.`,
    found,
    'Voiture (marque et modèle) :',
    'Je joins des photos.',
  ].filter(Boolean).join('\n');
}
