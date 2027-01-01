// L'image de chaque service, en trois cadrages. Portrait dans la liste à l'ordinateur, large en haut de sa page, carré au téléphone.
// Pour en remplacer une, trois fichiers dans src/assets/services (`nom`-portrait, -large et -carre) et sa légende dans services.ts.
import type { Cover } from './services';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/services/*.jpg', { eager: true });
export function cover(file: Cover['file'], shape: 'portrait' | 'large' | 'carre'): ImageMetadata {
  const found = files[`../assets/services/${file}-${shape}.jpg`];
  if (!found) throw new Error(`L’image ${file}-${shape}.jpg manque dans src/assets/services.`);
  return found.default;
}
