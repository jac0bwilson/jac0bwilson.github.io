import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

const career = defineCollection({
    loader: glob({ base: 'src/data/career', pattern: '**/*.md' }),
    schema: z.object({
        company: z.string(),
        roles: z.array(
            z.object({
                position: z.number(),
                role: z.string(),
                start: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
                end: z
                    .string()
                    .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
                    .nullable(),
                location: z.string(),
                description: z.string(),
            }),
        ),
    }),
});

const links = defineCollection({
    loader: file('src/data/links.yaml'),
    schema: z.object({
        id: z.string(),
        name: z.string(),
        url: z.string(),
        colour: z.enum(['foreground', 'accent']),
    }),
});

export const collections = { career, links };
