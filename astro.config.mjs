import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Cambia "site" por tu dominio *.pages.dev (o dominio propio) cuando lo conozcas.
export default defineConfig({
  site: 'https://blog-gonzalo.pages.dev',
  output: 'static',
  integrations: [tailwind()],
});
