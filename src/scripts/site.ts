// Ce qui tourne sur toutes les pages : menu, en-tête, statut d'ouverture, défilement.
import { status } from '../lib/hours';

const root = document.documentElement;

// Menu. Au clavier il s'ouvre et se ferme d'un coup, un clic fait au clavier ne compte aucun appui (`detail` vaut 0).
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
const keys = (on: boolean) => menu?.toggleAttribute('data-keys', on);
document.querySelector<HTMLElement>('[data-menu-open]')?.addEventListener('click', (e) => { keys(!e.detail); menu?.showModal(); });
document.querySelector<HTMLElement>('[data-menu-close]')?.addEventListener('click', (e) => { keys(!e.detail); menu?.close(); });
menu?.addEventListener('keydown', (e) => { if (e.key === 'Escape') keys(true); });
menu?.addEventListener('click', (e) => { if (e.target === menu || (e.target as Element).closest('a')) menu.close(); });

// L'en-tête s'écarte quand on descend et revient quand on remonte
let last = window.scrollY;
addEventListener('scroll', () => {
  const y = window.scrollY;
  if (Math.abs(y - last) < 6) return;
  root.classList.toggle('header-away', y > 120 && y > last);
  last = y;
}, { passive: true });

// Une ligne s'allume quand on la vise, pas quand la page défile sous une souris immobile
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let x = -1, y = -1, rolled = 0;
  const still = (on: boolean) => { if (on !== 'still' in root.dataset) root.toggleAttribute('data-still', on); };
  addEventListener('scroll', () => { rolled = performance.now(); still(true); }, { passive: true });
  addEventListener('pointermove', (e) => {
    const moved = e.clientX !== x || e.clientY !== y;
    [x, y] = [e.clientX, e.clientY];
    if (moved && performance.now() - rolled > 120) still(false);
  }, { passive: true, capture: true });
}

// Ouvert ou fermé, à l'heure de Paris. Le libellé d'origine reste pour l'impression, « fermé » ne veut plus rien dire sur papier.
const labels = document.querySelectorAll<HTMLElement>('[data-status]');
if (labels.length) {
  labels.forEach((el) => { el.dataset.hours ??= el.textContent ?? ''; });
  const update = () => {
    const now = status(new Date(), root.lang === 'en' ? 'en' : 'fr');
    labels.forEach((el) => { el.textContent = now.label; el.toggleAttribute('data-open', now.open); });
  };
  update();
  setInterval(update, 60_000);
}

// Un vieux navigateur ne sait pas ouvrir la liste des services, on l'emmène à celle de l'accueil
const list = document.querySelector<HTMLElement>('[data-services]');
if (list && !('popover' in list)) (list as HTMLElement).addEventListener('click', () => { location.href = '/#services'; });

// Ce que les visiteurs font sur la page, sans savoir qui ils sont. Sans mesure active, rien ne part.
const gestures = [['a[href^="tel:"]', 'Appel'], ['a[href^="sms:"]', 'SMS'], ['a[href^="mailto:"]', 'E-mail'], ['a[href*="/maps/dir/"]', 'Itinéraire'], ['[data-copy]', 'Message copié']] as const;
addEventListener('click', (e) => {
  const hit = gestures.find(([selector]) => (e.target as Element).closest?.(selector));
  if (hit) (window as { va?: (...args: unknown[]) => void }).va?.('event', { name: hit[1] });
});
