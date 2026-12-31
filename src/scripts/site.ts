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
    const now = status();
    labels.forEach((el) => { el.textContent = now.label; el.toggleAttribute('data-open', now.open); });
  };
  update();
  setInterval(update, 60_000);
}
