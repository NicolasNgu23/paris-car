// L'image de chaque service, en trois cadrages. Portrait dans la liste à l'ordinateur, large en haut de sa page, carré au téléphone.
// Pour en remplacer une, trois fichiers dans src/assets/services (`nom`-portrait, -large et -carre) et sa description dans services.ts.
import { services, type Cover, type Shot } from './services';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/services/*.jpg', { eager: true });
const image = (name: string): ImageMetadata => {
  const found = files[`../assets/services/${name}.jpg`];
  if (!found) throw new Error(`L’image ${name}.jpg manque dans src/assets/services.`);
  return found.default;
};
export const cover = (file: Cover['file'], shape: 'portrait' | 'large' | 'carre') => image(`${file}-${shape}`);
export const shot = (file: Shot['file']) => image(file);

/** Les services illustrés par une vraie photo, en toutes lettres. « débosselage et pneus » */
const real = services.filter((s) => !s.cover.made).map((s) => s.menu[0].toLowerCase() + s.menu.slice(1));
export const photographed = [real.slice(0, -1).join(', '), real.at(-1)].filter(Boolean).join(' et ');
export const allReal = real.length === services.length;
