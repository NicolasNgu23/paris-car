// Ce qui tourne sur toutes les pages : menu, en-tête, statut d'ouverture, défilement.
import { status } from '../lib/hours';

const root = document.documentElement;

// Menu
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu?.showModal());
document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu?.close());
menu?.addEventListener('click', (e) => { if (e.target === menu || (e.target as Element).closest('a')) menu.close(); });

// L'en-tête s'écarte quand on descend et revient quand on remonte
let last = window.scrollY;
addEventListener('scroll', () => {
  const y = window.scrollY;
  if (Math.abs(y - last) < 6) return;
  root.classList.toggle('header-away', y > 120 && y > last);
  last = y;
}, { passive: true });

// Ouvert ou fermé, à l'heure de Paris
const labels = document.querySelectorAll<HTMLElement>('[data-status]');
if (labels.length) {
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
const gestures = [['a[href^="tel:"]', 'Appel'], ['a[href^="sms:"]', 'SMS'], ['a[href*="/maps/dir/"]', 'Itinéraire'], ['[data-copy]', 'Message copié']] as const;
addEventListener('click', (e) => {
  const hit = gestures.find(([selector]) => (e.target as Element).closest?.(selector));
  if (hit) (window as { va?: (...args: unknown[]) => void }).va?.('event', { name: hit[1] });
});
