import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const linkSchema = z
  .string()
  .refine(
    (val) => val.startsWith('/') || /^https?:\/\//.test(val),
    'Must be a root-relative path (/...) or an http(s) URL',
  );

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    status: z.enum(['active', 'completed', 'preprint', 'archived']).default('active'),
    tags: z.array(z.string()).default([]),
    repoUrl: linkSchema.optional(),
    repoLabel: z.string().optional(),
    paperUrl: linkSchema.optional(),
    paperLabel: z.string().optional(),
    demoUrl: linkSchema.optional(),
    demoLabel: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, research };
