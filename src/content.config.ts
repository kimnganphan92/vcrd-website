import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Trường trống từ trang quản trị có thể là null hoặc thiếu: quy về chuỗi rỗng
const text = z.string().nullish().transform((v) => v ?? '');

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    title_en: text,
    date: z.coerce.date(),
    cover: text,
    summary: text,
    summary_en: text,
    body_en: text,
    draft: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

export const collections = { posts };
