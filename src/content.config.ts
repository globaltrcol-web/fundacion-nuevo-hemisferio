import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const prensa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/prensa' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date().optional(),
    medio: z.string().optional(),
    autor: z.string().optional(),
    enlace: z.string().optional(),
    resumen: z.string(),
    imagen: z.string().optional(),
    destacada: z.boolean().default(false),
  }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    imagen: z.string().optional(),
    imagen_alt: z.string().optional(),
    orden: z.number().default(10),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    titulo: z.string(),
    subtitulo: z.string().optional(),
    firma: z.string().optional(),
  }),
});

export const collections = { prensa, proyectos, paginas };
