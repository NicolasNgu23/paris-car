// Le bloc de résultat. On lui donne un avis et un message, il tient à jour le texte, le lien SMS, le QR code et la copie.
import { smsCode } from '../data/checker';
import { site } from '../data/site';
import { qrPath } from '../lib/qr';

export function mountResult(form: HTMLElement) {
  const $ = <T extends Element>(s: string) => form.querySelector<T>(s)!;
  const title = $<HTMLElement>('[data-title]');
  const text = $<HTMLElement>('[data-text]');
  const preview = $<HTMLElement>('[data-message]');
  const sms = $<HTMLAnchorElement>('[data-sms]');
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

  return (advice: { title: string; text: string }, body: string) => {
    if (title.textContent !== advice.title) title.textContent = advice.title;
    if (text.textContent !== advice.text) text.textContent = advice.text;
    preview.textContent = body;
    sms.href = `sms:${site.phone.intl}?&body=${encodeURIComponent(body)}`;
    if (!desk) return;
    const { size, d } = qrPath(smsCode(site.phone.intl, body), version);
    code.setAttribute('viewBox', `0 0 ${size} ${size}`);
    code.firstElementChild!.setAttribute('d', d);
  };
}
