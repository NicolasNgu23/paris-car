// Le bloc de résultat. On lui donne un avis et un message, il tient à jour le texte, le lien SMS, le QR code et la copie.
import { smsCode, type Advice } from '../data/checker';
import { site } from '../data/site';
import { qrPath } from '../lib/qr';

export function mountResult(form: HTMLElement) {
  const $ = <T extends Element>(s: string) => form.querySelector<T>(s)!;
  const title = $<HTMLElement>('[data-title]');
  const text = $<HTMLElement>('[data-text]');
  const preview = $<HTMLElement>('[data-message]');
  const sms = $<HTMLAnchorElement>('[data-sms]');
  const tel = $<HTMLAnchorElement>('[data-tel]');
  const copy = $<HTMLButtonElement>('[data-copy]');
  const copyLabel = $<HTMLElement>('[data-copy-label]');
  const rest = copyLabel.textContent!;
  const code = $<SVGSVGElement>('[data-code]');
  const version = Number($<HTMLElement>('.result').dataset.version);
  // Le QR code ne sert que là où il se voit, à la souris
  const desk = matchMedia('(pointer: fine)').matches;

  let timer = 0;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(preview.textContent ?? '');
      copy.dataset.copied = '';
      copyLabel.textContent = copyLabel.dataset.done!;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(preview);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      copyLabel.textContent = copyLabel.dataset.selected!;
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => { delete copy.dataset.copied; copyLabel.textContent = rest; }, 2400);
  });

  // La barre du bas s'efface quand les vrais boutons sont à l'écran
  new IntersectionObserver(([e]) => document.documentElement.classList.toggle('tool-open', e.isIntersecting)).observe($('[data-actions]'));

  // Dans le questionnaire, le bouton bleu de la barre avance au lieu de remonter. Au doigt il ouvre le message prêt, à la souris il y mène.
  const bar = document.querySelector<HTMLAnchorElement>('[data-bar-photo]');
  const barCall = document.querySelector('[data-bar-call]');
  const barLabel = bar?.querySelector('span');
  const start = { href: bar?.getAttribute('href') ?? '', label: barLabel?.textContent ?? '' };
  let inside = false;
  let calls = false;
  const lead = () => {
    if (!bar || !barLabel || !barCall) return;
    const ready = inside && !desk;
    bar.toggleAttribute('data-ready', ready);
    bar.setAttribute('href', ready ? sms.href : inside ? '#message' : start.href);
    barLabel.textContent = ready ? bar.dataset.smsLabel! : start.label;
    bar.classList.toggle('btn--quiet', ready && calls);
    barCall.classList.toggle('btn--quiet', !(ready && calls));
  };
  if (bar) new IntersectionObserver(([e]) => { inside = e.isIntersecting; lead(); }, { rootMargin: '-45% 0px -20% 0px' }).observe(form);

  return (advice: Advice, body: string) => {
    // Quand l'avis dit d'appeler, le bouton plein appelle, et il passe devant
    if (calls !== !!advice.call) {
      calls = !calls;
      tel.classList.toggle('btn--quiet', !calls);
      sms.classList.toggle('btn--quiet', calls);
      if (calls) sms.before(tel); else copy.after(tel);
    }
    if (title.textContent !== advice.title) title.textContent = advice.title;
    if (text.textContent !== advice.text) text.textContent = advice.text;
    preview.textContent = body;
    sms.href = `sms:${site.phone.intl}?&body=${encodeURIComponent(body)}`;
    lead();
    if (!desk) return;
    const { size, d } = qrPath(smsCode(site.phone.intl, body), version);
    code.setAttribute('viewBox', `0 0 ${size} ${size}`);
    code.firstElementChild!.setAttribute('d', d);
  };
}
