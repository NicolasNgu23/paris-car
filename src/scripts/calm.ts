// Ce qui bouge tout seul s'arrête au bout de cinq secondes sans geste du visiteur, et repart au premier.
// C'est la règle d'accessibilité sur les mouvements automatiques (WCAG 2.2.2), et ça ménage la batterie.
let last = performance.now();
const wake = () => { last = performance.now(); };
for (const type of ['pointermove', 'pointerdown', 'scroll', 'keydown'] as const) addEventListener(type, wake, { passive: true });

/** 1 tant que la page est en mouvement, 0 quand elle s'est posée. */
export function calm() {
  const rest = Math.min(1, Math.max(0, (performance.now() - last - 3400) / 1400));
  return 1 - rest * rest * (3 - 2 * rest);
}
