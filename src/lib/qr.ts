// Un QR code réduit à ce qu'il faut ici : du texte en UTF-8, correction L, versions 1 à 20.
// D'après la norme ISO/IEC 18004. Aucune dépendance, le même code sert au serveur et au navigateur.
const LENGTH = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28];
const BLOCKS = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8];

function rawBits(v: number) {
  let bits = (16 * v + 128) * v + 64;
  if (v >= 2) { const n = Math.floor(v / 7) + 2; bits -= (25 * n - 10) * n - 55; if (v >= 7) bits -= 36; }
  return bits;
}
const dataBytes = (v: number) => Math.floor(rawBits(v) / 8) - LENGTH[v] * BLOCKS[v];

function times(x: number, y: number) {
  let z = 0;
  for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; }
  return z;
}
function divisor(degree: number) {
  const out = Array<number>(degree).fill(0);
  out[degree - 1] = 1;
  for (let i = 0, root = 1; i < degree; i++, root = times(root, 2)) {
    for (let j = 0; j < degree; j++) { out[j] = times(out[j], root); if (j + 1 < degree) out[j] ^= out[j + 1]; }
  }
  return out;
}
function remainder(data: number[], by: number[]) {
  const out = by.map(() => 0);
  for (const b of data) { const f = b ^ out.shift()!; out.push(0); by.forEach((c, i) => { out[i] ^= times(c, f); }); }
  return out;
}

const MASKS: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0, (_, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

export function qrModules(text: string, minVersion = 1): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  let v = minVersion;
  while (v <= 20 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > dataBytes(v) * 8) v++;
  if (v > 20) throw new Error('Texte trop long pour un QR code');

  // Données, puis remplissage
  const bits: number[] = [];
  const put = (value: number, length: number) => { for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1); };
  put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach((b) => put(b, 8));
  const room = dataBytes(v) * 8;
  put(0, Math.min(4, room - bits.length)); put(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < room; pad ^= 0xec ^ 0x11) put(pad, 8);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));

  // Blocs et correction d'erreurs, entrelacés
  const count = BLOCKS[v], ecc = LENGTH[v], raw = Math.floor(rawBits(v) / 8);
  const shorts = count - (raw % count), short = Math.floor(raw / count), by = divisor(ecc);
  const blocks: number[][] = [];
  for (let i = 0, k = 0; i < count; i++) {
    const part = data.slice(k, k + short - ecc + (i < shorts ? 0 : 1)); k += part.length;
    const check = remainder(part, by);
    if (i < shorts) part.push(0);
    blocks.push(part.concat(check));
  }
  const all: number[] = [];
  for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== short - ecc || j >= shorts) all.push(b[i]); });

  // Motifs fixes
  const n = v * 4 + 17;
  const dark = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const fixed = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const set = (x: number, y: number, on: boolean) => { dark[y][x] = on; fixed[y][x] = true; };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const x = cx + dx, y = cy + dy, far = Math.max(Math.abs(dx), Math.abs(dy));
    if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, far !== 2 && far !== 4);
  }
  if (v > 1) {
    const many = Math.floor(v / 7) + 2, step = Math.floor((v * 4 + many * 2 + 1) / (many * 2 - 2)) * 2;
    const spots = [6]; for (let p = n - 7; spots.length < many; p -= step) spots.splice(1, 0, p);
    spots.forEach((x, i) => spots.forEach((y, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === many - 1) || (i === many - 1 && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
  }
  if (v >= 7) {
    let rem = v; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const info = (v << 12) | rem;
    for (let i = 0; i < 18; i++) { const on = ((info >>> i) & 1) === 1, a = n - 11 + (i % 3), b = Math.floor(i / 3); set(a, b, on); set(b, a, on); }
  }
  const format = (mask: number) => {
    const head = (1 << 3) | mask; let rem = head;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const info = ((head << 10) | rem) ^ 0x5412, bit = (i: number) => ((info >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
    set(8, n - 8, true);
  };
  format(0);

  // Données en zigzag
  for (let right = n - 1, i = 0; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < n; step++) for (let j = 0; j < 2; j++) {
      const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - step : step;
      if (!fixed[y][x] && i < all.length * 8) { dark[y][x] = ((all[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
    }
  }

  // Le masque le plus lisible : peu de longues suites, peu de pavés, équilibre entre clair et foncé
  const flip = (mask: number) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixed[y][x] && MASKS[mask](x, y)) dark[y][x] = !dark[y][x]; };
  const score = () => {
    let total = 0, on = 0;
    for (let a = 0; a < n; a++) for (const at of [(b: number) => dark[a][b], (b: number) => dark[b][a]]) {
      for (let b = 1, run = 1; b <= n; b++) { if (b < n && at(b) === at(b - 1)) run++; else { if (run >= 5) total += run - 2; run = 1; } }
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (dark[y][x]) on++;
      if (x && y && dark[y][x] === dark[y - 1][x] && dark[y][x] === dark[y][x - 1] && dark[y][x] === dark[y - 1][x - 1]) total += 3;
    }
    return total + Math.floor(Math.abs(on * 20 - n * n * 10) / (n * n)) * 10;
  };
  let best = 0, low = Infinity;
  for (let m = 0; m < 8; m++) { flip(m); format(m); const s = score(); if (s < low) { low = s; best = m; } flip(m); }
  flip(best); format(best);
  return dark;
}

/** Le même code en tracé SVG, avec sa marge blanche de 4 modules. */
export function qrPath(text: string, minVersion = 1) {
  const rows = qrModules(text, minVersion);
  let d = '';
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (row[x]) { let w = 1; while (row[x + w]) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`; x += w; }
  });
  return { size: rows.length + 8, d };
}
