import { site } from '../data/site.ts';

const { open, close, days } = site.hours;
const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
const words = {
  fr: {
    days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], tomorrow: 'demain',
    time: (h: number, m: string) => `${h}\u00a0h\u00a0${m}`,
    holiday: 'Jour férié, appelez avant de venir', until: (t: string) => `Ouvert jusqu’à ${t}`,
    later: (t: string) => `Fermé, ouvre à ${t}`, next: (day: string, t: string) => `Fermé, ouvre ${day} à ${t}`, closed: 'Fermé',
  },
  en: {
    days: ['on Sunday', 'on Monday', 'on Tuesday', 'on Wednesday', 'on Thursday', 'on Friday', 'on Saturday'], tomorrow: 'tomorrow',
    time: (h: number, m: string) => `${h % 12 || 12}.${m}\u00a0${h < 12 ? 'am' : 'pm'}`,
    holiday: 'Public holiday, call before you come', until: (t: string) => `Open until ${t}`,
    later: (t: string) => `Closed, opens at ${t}`, next: (day: string, t: string) => `Closed, opens ${day} at ${t}`, closed: 'Closed',
  },
};

/** Date et heure de Paris, quel que soit le fuseau du visiteur. */
function paris(date: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(date).map((p) => [p.type, p.value]),
  );
  const y = Number(parts.year), m = Number(parts.month), d = Number(parts.day);
  return { y, m, d, day: new Date(Date.UTC(y, m - 1, d)).getUTCDay(), min: Number(parts.hour) * 60 + Number(parts.minute) };
}

/** Jours fériés français, Pâques compris (algorithme de Meeus). */
export function isHoliday(y: number, m: number, d: number) {
  const fixed = ['1-1', '5-1', '5-8', '7-14', '8-15', '11-1', '11-11', '12-25'];
  if (fixed.includes(`${m}-${d}`)) return true;
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  const easter = Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  const today = Date.UTC(y, m - 1, d);
  return [1, 39, 50].some((offset) => easter + offset * 86_400_000 === today);
}

export function status(now = new Date(), lang: keyof typeof words = 'fr'): { open: boolean; label: string } {
  const say = words[lang];
  const spoken = (hhmm: string) => say.time(Number(hhmm.slice(0, 2)), hhmm.slice(3));
  const t = paris(now);
  if (isHoliday(t.y, t.m, t.d)) return { open: false, label: say.holiday };
  const works = (day: number) => (days as readonly number[]).includes(day);
  if (works(t.day) && t.min >= minutes(open) && t.min < minutes(close)) return { open: true, label: say.until(spoken(close)) };
  if (works(t.day) && t.min < minutes(open)) return { open: false, label: say.later(spoken(open)) };
  for (let i = 1; i <= 10; i++) {
    const next = new Date(Date.UTC(t.y, t.m - 1, t.d + i));
    const day = next.getUTCDay();
    if (!works(day) || isHoliday(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate())) continue;
    return { open: false, label: say.next(i === 1 ? say.tomorrow : say.days[day], spoken(open)) };
  }
  return { open: false, label: say.closed };
}
