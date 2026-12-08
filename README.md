# Blog de Gonzalo Concha
Astro + Tailwind, 100 % estático. Contenido en `src/content/columnas/*.md` y `src/data/perfil.json`, editable con Pages CMS (`.pages.yml`).

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # genera /dist

Cloudflare Pages: build `npm run build`, salida `dist`, variable `NODE_VERSION=20`.
