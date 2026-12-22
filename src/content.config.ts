import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each walking guide is one Markdown file in src/content/guides/<slug>.md.
// The file name becomes the URL: /guides/<slug>/
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),         // <title> and og:title
    description: z.string(),   // meta description
    h1: z.string(),
    crumb: z.string(),         // last breadcrumb label
    datePublished: z.string(), // YYYY-MM-DD
    dateModified: z.string(),  // YYYY-MM-DD
    readMins: z.number(),
    order: z.number(),         // position in the /guides/ list
    cardTitle: z.string(),
    cardDescription: z.string(),
  }),
});

export const collections = { guides };
