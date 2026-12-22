// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { rename, rmdir } from 'node:fs/promises';

/**
 * Cloudflare sirve el 404.html más cercano a la ruta pedida, pero Astro solo
 * genera ese nombre en la raíz: en/404 sale como en/404/index.html.
 * @type {import('astro').AstroIntegration}
 */
const english404 = {
  name: 'english-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
      await rmdir(new URL('en/404/', dir));
    },
  },
};

export default defineConfig({
  site: 'https://alexandervillalva.uk',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [english404],
  vite: { plugins: [tailwindcss()] },
});
