import { getCollection, type CollectionEntry } from 'astro:content';

export type Columna = CollectionEntry<'columnas'>;

export async function columnasOrdenadas(): Promise<Columna[]> {
  const todas = await getCollection('columnas', ({ data }) => !data.draft);
  return todas.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const fechaCorta = (d: Date) =>
  d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const minutos = (t = '') => Math.max(1, Math.round(t.split(/\s+/).length / 180));
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const categorias = (cols: Columna[]) => [...new Set(cols.map((c) => c.data.category))];
