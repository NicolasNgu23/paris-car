// Ce qui bouge tout seul s'arrête au bout de cinq secondes sans geste du visiteur, et repart au premier.
// C'est la règle d'accessibilité sur les mouvements automatiques (WCAG 2.2.2), et ça ménage la batterie.
let last = performance.now();
const sleepers = new Set<() => void>();
const wake = () => { last = performance.now(); sleepers.forEach((start) => start()); };
for (const type of ['pointermove', 'pointerdown', 'scroll', 'keydown'] as const) addEventListener(type, wake, { passive: true });
// Une page ouverte dans un onglet caché commence quand on la regarde
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

/** Une boucle endormie se relance au premier geste. */
export const onWake = (start: () => void) => { sleepers.add(start); };

/** 1 tant que la page est en mouvement, 0 quand elle s'est posée. */
export function calm() {
  const rest = Math.min(1, Math.max(0, (performance.now() - last - 3400) / 1400));
  return 1 - rest * rest * (3 - 2 * rest);
}
