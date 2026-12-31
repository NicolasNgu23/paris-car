/** Surveille la fluidité. Quand plus d'une image sur trois tarde, sur quarante images de suite, on appelle `lower`.
    Un seul accroc ne suffit pas, et un écran à 50 Hz n'est pas pris pour un appareil lent. */
export function pace(lower: () => void) {
  let late = 0, counted = 0;
  return (delta: number) => {
    if (delta > 21) late++;
    if (++counted < 40) return;
    const slow = late > 13;
    late = counted = 0;
    if (slow) lower();
  };
}
