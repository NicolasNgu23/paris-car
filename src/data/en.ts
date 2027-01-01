// The page in English. Same shape as a service page, so it uses the same layout. Every fact is also in site.ts or services.ts.
import type { Service } from './services.ts';
import { site } from './site.ts';

const dent = `€${site.prices.find((p) => p.service === 'debosselage-sans-peinture')!.from}`;

export const english: Service = {
  slug: 'en',
  name: 'English',
  menu: 'English',
  group: 'carrosserie',
  summary: '',
  title: 'English-speaking car body shop near Paris 16 | Paris Car',
  description:
    'Dents pushed out without repainting, hail, bodywork, windscreens and tyres at 57 rue Thiers, 1 km from Paris 16. Text us a photo, we speak English.',
  h1: 'Dent repair and car bodywork',
  lead: 'Dents pushed out without repainting, bodywork after an accident, tyres. One kilometre from Paris 16, and we speak English.',
  cover: { file: 'bosse', alt: 'Blue bonnet under a striped lamp, the white and orange lines bend over a small dent' },
  explain: { title: 'The same wing, before and\u00a0after', text: 'A small dent behind the fuel cap, under the same lamp.' },
  price: `One dent from ${dent}`,
  pair: 'aile-arriere',
  part: 'Rear wing',
  photo: { heading: 'Show us the damage', intro: 'Answer in English and get a first opinion. The message to the workshop is written in French for you, just add the model and the photo.', subject: 'degat' },
  list: 'What we do',
  yes: {
    items: [
      'Dents, without repainting (PDR)',
      'Hail damage, dent by dent',
      'Bodywork and paint after an accident',
      'Scratches and bumpers',
      'Windscreens and windows',
      'Tyres, including those bought online',
      'Brakes, air conditioning, warning lights',
      'Interior cleaning and polishing',
      'Leased cars, before you hand them back',
      'Vans as well as cars',
    ],
  },
  chapters: [
    {
      title: 'How it works',
      items: [
        { title: 'Send a photo', text: 'Taken at an angle, with a reflection in the panel. That is what shows how deep the dent is.' },
        { title: 'Get a quote', text: 'We tell you if the original paint can stay. The quote is free, and nothing starts until you agree.' },
        { title: 'Leave the car', text: 'Monday to Friday until 7.30\u00a0pm, open over lunch. Ask about a courtesy car when you book.' },
      ],
    },
    {
      title: 'If your insurer is paying',
      night: true,
      items: [
        { title: 'Tell them quickly', text: 'Within 5 working days in most cases. For hail it can be as short as 4\u00a0days, so check your policy.' },
        { title: 'Choose your garage', text: 'French law leaves the choice to you, even if the insurer suggests another one. It is article L211‑5‑1 of the Insurance Code.' },
        { title: 'Pay only the excess', text: 'The insurer can pay us directly. You then pay what your policy calls the “franchise”.' },
      ],
    },
  ],
  questions: [
    {
      q: 'How much does it cost?',
      a: `From ${dent} for one dent, usually less than repainting.`,
      more: 'It depends on the size, the depth and the room behind the panel. A photo is enough for a first idea.',
      link: { label: 'Send a photo', href: '#photo' },
    },
    {
      q: 'How long will you keep the car?',
      a: 'Often a few hours for one dent, several days after an accident.',
      more: 'Paint has to dry, and a part to order adds its own delay. You get a date before you leave the car.',
    },
    {
      q: 'Do I need to speak French?',
      a: 'No, we speak English at the workshop.',
      more: 'The message you send from this page is in French to save time, and it asks us to reply in English.',
    },
    {
      q: 'Another driver hit me, what do I sign?',
      a: 'The “constat amiable”, the accident form kept in most French cars.',
      more: 'Fill it in together on the spot, then each driver sends a copy to their own insurer within 5 working days. Take photos before you move the cars.',
    },
    {
      q: 'My car is leased, can you prepare it?',
      a: 'Yes, we repair dents, scratches and stains before the inspection.',
      more: 'Compare our quote with the price list of the leasing company, and repair only what costs less here.',
    },
    {
      q: 'Can you fit tyres I bought online?',
      a: 'Yes, have them delivered to the workshop.',
      more: 'Call first, so we can check the size with you and set a date. You only come for the fitting.',
    },
  ],
  related: [],
};
