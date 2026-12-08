import { defineCollection, z } from 'astro:content';

const columnas = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    category: z.string().default('Opinión'),
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    ejemplo: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { columnas };
