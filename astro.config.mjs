import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Banc d'essai avec des données extrêmes. La route n'existe qu'en développement.
const essais = {
  name: 'essais',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') injectRoute({ pattern: '/essais/[cas]', entrypoint: './src/dev/essais.astro' });
    },
  },
};

export default defineConfig({
  site: 'https://paris-car.com',
  trailingSlash: 'always',
  // Garde l'espace entre deux éléments. Le réglage par défaut d'Astro 7 l'enlève, et un robot lit « resteDébosselage ».
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !page.includes('/mentions-legales/') }), essais],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { service: { entrypoint: 'astro/assets/services/sharp' } },
});
