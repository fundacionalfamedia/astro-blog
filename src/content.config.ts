import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Aquí definimos la estructura ("molde") de cada publicación en src/content/blog/.
// Astro valida estos campos al construir el sitio para evitar errores rotos.
const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '*.md',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      category: z.string().optional(),
      author: z.string().optional(),
      cover: image().optional(),
      date: z.coerce.date(),
    }),
});

export const collections = { blog };
