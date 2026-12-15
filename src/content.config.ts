import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    categories: z.array(z.enum(['ai', 'backend', 'cloud', 'fullstack'])).min(1),
    year: z.string(),
    role: z.string(),
    stack: z.array(z.string()).min(1),
    cover: z.enum(['roomiohub', 'urbansoul', 'rag', 'drones', 'finance', 'azure']),
    order: z.number().int(),
    featured: z.boolean().default(true),
    confidential: z.boolean().default(false),
    anonymized: z.boolean().default(true),
    repo: z.url().optional(),
  }),
});

export const collections = { projects };
