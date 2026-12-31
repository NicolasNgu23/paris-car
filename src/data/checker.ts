// Les zones de la voiture vue de dessus, et le premier avis donné sur la bosse.
/** `at` est le centre de la zone, dans les unités du dessin. Le bouton radio s'y pose, pour le clavier et les lecteurs d'écran. */
export interface Zone { id: string; label: string; said: string; d: string; at: [number, number]; plastic?: boolean }

export const zones: Zone[] = [
  { id: 'pare-chocs-avant', label: 'Pare-chocs avant', said: 'sur le pare-chocs avant', plastic: true, at: [100, 20], d: 'M33 46C35 22 62 8 100 8s65 14 67 38l-13 6c-6-13-26-21-54-21s-48 8-54 21z' },
  { id: 'capot', label: 'Capot', said: 'sur le capot', at: [100, 84], d: 'M50 57c5-13 23-21 50-21s45 8 50 21l3 72c-14-7-31-10-53-10s-39 3-53 10z' },
  { id: 'aile-avant-gauche', label: 'Aile avant gauche', said: 'sur l’aile avant gauche', at: [37, 96], d: 'M31 52l13 7-3 73-14 7c-4-28-3-62 4-87z' },
  { id: 'aile-avant-droite', label: 'Aile avant droite', said: 'sur l’aile avant droite', at: [163, 96], d: 'M169 52l-13 7 3 73 14 7c4-28 3-62-4-87z' },
  { id: 'portiere-avant-gauche', label: 'Portière avant gauche', said: 'sur la portière avant gauche', at: [39, 186], d: 'M27 145l14-7 11 33v44H28c-2-23-2-47-1-70z' },
  { id: 'portiere-avant-droite', label: 'Portière avant droite', said: 'sur la portière avant droite', at: [161, 186], d: 'M173 145l-14-7-11 33v44h24c2-23 2-47 1-70z' },
  { id: 'toit', label: 'Toit', said: 'sur le toit', at: [100, 230], d: 'M58 174c11-5 25-7 42-7s31 2 42 7v112c-11 4-25 6-42 6s-31-2-42-6z' },
  { id: 'portiere-arriere-gauche', label: 'Portière arrière gauche', said: 'sur la portière arrière gauche', at: [39, 254], d: 'M28 221h24v66l-10 14c-5-6-12-10-14-14-1-22-1-44 0-66z' },
  { id: 'portiere-arriere-droite', label: 'Portière arrière droite', said: 'sur la portière arrière droite', at: [161, 254], d: 'M172 221h-24v66l10 14c5-6 12-10 14-14 1-22 1-44 0-66z' },
  { id: 'aile-arriere-gauche', label: 'Aile arrière gauche', said: 'sur l’aile arrière gauche', at: [37, 342], d: 'M28 295c4 4 9 7 13 13l5 27-2 41-13 5c-4-27-4-59-3-86z' },
  { id: 'aile-arriere-droite', label: 'Aile arrière droite', said: 'sur l’aile arrière droite', at: [163, 342], d: 'M172 295c-4 4-9 7-13 13l-5 27 2 41 13 5c4-27 4-59 3-86z' },
  { id: 'coffre', label: 'Coffre', said: 'sur le coffre', at: [100, 365], d: 'M52 336c13 5 29 7 48 7s35-2 48-7l-2 42c-13 6-28 8-46 8s-33-2-46-8z' },
  { id: 'pare-chocs-arriere', label: 'Pare-chocs arrière', said: 'sur le pare-chocs arrière', plastic: true, at: [100, 404], d: 'M32 387l14-5c14 7 32 10 54 10s40-3 54-10l14 5c-3 19-29 29-68 29s-65-10-68-29z' },
];

export const causes = [
  { id: 'portiere', label: 'Coup de portière', said: 'un coup de portière' },
  { id: 'grele', label: 'Grêle', said: 'la grêle' },
  { id: 'choc', label: 'Accident ou manœuvre', said: 'un accrochage' },
  { id: 'inconnue', label: 'Je ne sais pas', said: '' },
] as const;

export const paints = [
  { id: 'intacte', label: 'Lisse, intacte', said: 'La peinture semble intacte.' },
  { id: 'abimee', label: 'Rayée ou craquée', said: 'La peinture est rayée ou craquée.' },
  { id: 'inconnue', label: 'Je ne sais pas', said: 'Je ne sais pas si la peinture est touchée.' },
] as const;

export type Subject = 'bosse' | 'bosses' | 'choc';
/** Ce dont on parle, avec les accords qui vont avec. */
export const subjects: Record<Subject, { where: string; origin: string; said: string }> = {
  bosse: { where: 'Où est la bosse ?', origin: 'D’où vient‑elle ?', said: 'j’ai une bosse' },
  bosses: { where: 'Où sont les bosses ?', origin: 'D’où viennent‑elles ?', said: 'j’ai des bosses' },
  choc: { where: 'Où est le choc ?', origin: 'D’où vient‑il ?', said: 'ma voiture a pris un choc' },
};

export interface Answers { zone?: string; cause?: string; paint?: string }

/** Un premier avis, jamais un diagnostic. La photo ou la voiture tranche. */
export function verdict({ zone, cause, paint }: Answers) {
  const z = zones.find((item) => item.id === zone);
  if (z?.plastic) return { title: 'Un pare-chocs se répare autrement', text: 'Il est en plastique, pas en tôle. Selon la déformation, il se reprend et se repeint, ou il se remplace.' };
  if (paint === 'abimee') return { title: 'Plutôt carrosserie et peinture', text: 'Une peinture craquée ne se rattrape pas sans repeindre. La photo dira sur quelle surface.' };
  if (paint === 'intacte' && cause === 'grele') return { title: 'Ça devrait partir, impact par impact', text: 'La peinture a tenu, chaque creux peut être repoussé. Pensez à déclarer la grêle à votre assureur sans attendre.' };
  if (paint === 'intacte') return { title: 'Ça devrait partir sans peinture', text: 'La peinture a tenu, c’est ce qui compte le plus. La photo confirmera la profondeur et l’accès.' };
  if (paint === 'inconnue') return { title: 'Une photo tranchera', text: 'Passez l’ongle sur l’endroit touché. S’il accroche, la peinture est sans doute touchée. Dans le doute, envoyez la photo.' };
  return { title: 'Une photo suffit pour commencer', text: 'Placez-vous de biais et cherchez un reflet dans la tôle. C’est lui qui montre la profondeur.' };
}

export function message({ zone, cause, paint }: Answers, subject: Subject = 'bosse') {
  const z = zones.find((item) => item.id === zone);
  const c = causes.find((item) => item.id === cause);
  const p = paints.find((item) => item.id === paint);
  // La grêle laisse toujours plusieurs bosses, quelle que soit la page
  const topic = cause === 'grele' ? 'bosses' : subject;
  const why = topic === 'choc' && cause === 'choc' ? '' : c?.said;
  return [
    'Bonjour,',
    `${subjects[topic].said} ${z ? z.said : topic === 'choc' ? '' : 'sur ma voiture'}${why ? `, après ${why}` : ''}.`.replace(/ +([,.])/, '$1'),
    p?.said,
    'Voiture (marque et modèle) :',
    'Je joins une photo.',
  ].filter(Boolean).join('\n');
}

/** Le même message pour un QR code, au format que les appareils photo des téléphones ouvrent dans les SMS. */
export const smsCode = (number: string, body: string) => `SMSTO:${number}:${body.replace(/’/g, "'")}`;
