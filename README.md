# Fundación Nuevo Hemisferio · sitio web

Sitio estático (Astro) en Cloudflare Pages, editable con Pages CMS. Sin bases de datos ni pagos.

## Publicar en 3 pasos
1. **GitHub:** crea un repositorio y sube el contenido de esta carpeta.
2. **Cloudflare Pages:** conecta el repositorio. Framework Astro, comando `npm run build`, carpeta `dist`.
3. **Pages CMS:** entra en app.pagescms.org con GitHub y elige el repositorio.

## Qué se edita dónde
- `src/data/*.json`: textos de inicio, quiénes somos, contacto, fundadores y línea de tiempo.
- `src/content/prensa`, `proyectos`, `paginas`: textos largos en Markdown.
- `public/img`: fotos (en WebP; el CMS también acepta JPG y PNG).
- `.pages.yml`: define lo que aparece en el CMS.

## Desarrollo local (opcional)
```
npm install
npm run dev
```
