import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { serviceSlugs } from "./data/services";

const projets = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projets" }),
  schema: ({ image }) =>
    z.object({
      /** Headline of the story: the outcome, not the deliverable. */
      title: z.string(),
      client: z.string(),
      sector: z.string(),
      service: z.enum(serviceSlugs),
      year: z.number().int(),
      /** One or two sentences, used on cards and as the meta description. */
      summary: z.string().max(200),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      url: z.url().optional(),
      results: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(3)
        .default([]),
      quote: z.object({ text: z.string(), author: z.string(), role: z.string() }).optional(),
      stack: z.array(z.string()).default([]),
      order: z.number().default(0),
      /** Drafts show up in dev and in pull request previews, never in production. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projets };
