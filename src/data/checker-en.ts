// The English page asks in English and writes to the workshop in French. Same shapes, same answers as checker.ts.
import { forms, message as french, zones, type Advice, type Answers, type Form, type Subject } from './checker.ts';

const names: Record<string, string> = {
  'pare-chocs-avant': 'Front bumper', capot: 'Bonnet', toit: 'Roof', coffre: 'Boot', 'pare-chocs-arriere': 'Rear bumper',
  'aile-avant-gauche': 'Front left wing', 'aile-avant-droite': 'Front right wing', 'aile-arriere-gauche': 'Rear left wing', 'aile-arriere-droite': 'Rear right wing',
  'portiere-avant-gauche': 'Front left door', 'portiere-avant-droite': 'Front right door', 'portiere-arriere-gauche': 'Rear left door', 'portiere-arriere-droite': 'Rear right door',
};
const words: Record<string, string> = {
  portiere: 'Another car’s door', grele: 'Hail', choc: 'Accident or parking', inconnue: 'I don’t know',
  intacte: 'Smooth, intact', abimee: 'Scratched or cracked',
};
const label = <T extends { id: string }>(list: T[]) => list.map((item) => ({ ...item, label: words[item.id] }));

export const labelOf = (zone?: string) => (zone ? names[zone] : undefined);
export const form: Form = {
  where: 'Where is the damage?', origin: 'What happened?', feel: 'How does the paint feel?', said: forms.degat.said,
  causes: label(forms.degat.causes), paints: label(forms.degat.paints),
};

/** A first opinion, never a diagnosis. */
export function verdict({ zone, cause, paint }: Answers, _subject?: Subject): Advice {
  if (zones.find((z) => z.id === zone)?.plastic) return { title: 'A bumper is repaired differently', text: 'It is plastic, not metal. Depending on the damage, it is reshaped and repainted, or replaced.' };
  if (paint === 'abimee') return { title: 'Probably bodywork and paint', text: 'Cracked paint cannot be saved without repainting. The photo will show how large the area is.' };
  if (paint === 'intacte' && cause === 'grele') return { title: 'It should come out, dent by dent', text: 'The paint has held, so each dent can be pushed back. Tell your insurer about the hail without waiting.' };
  if (paint === 'intacte') return { title: 'It should come out without paint', text: 'The paint has held, and that matters most. The photo will confirm the depth and the access.' };
  if (paint === 'inconnue') return { title: 'A photo will tell', text: 'Run a fingernail over the area. If it catches, the paint is probably damaged. If in doubt, send the photo.' };
  return { title: 'One photo is enough to start', text: 'Stand at an angle and look for a reflection in the panel. That is what shows the depth.' };
}

export const message = (answers: Answers, _subject?: Subject) => `${french(answers, 'degat')}\nMerci de me répondre en anglais.`;
