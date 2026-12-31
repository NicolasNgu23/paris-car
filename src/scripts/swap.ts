/** Met un bouton à la place d'un autre. Le clavier suit, le focus passe sur celui qui arrive. */
export function swap(from: HTMLElement, to: HTMLElement) {
  to.hidden = false;
  if (document.activeElement === from) to.focus({ preventScroll: true });
  from.hidden = true;
}
