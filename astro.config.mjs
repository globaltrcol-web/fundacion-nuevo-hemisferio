import { defineConfig } from 'astro/config';

// Sitio 100% estático. Cloudflare Pages: comando "npm run build", carpeta "dist".
export default defineConfig({
  output: 'static',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
});
