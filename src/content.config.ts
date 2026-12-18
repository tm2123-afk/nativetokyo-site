import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    // true の記事はブログ一覧の1ページ目の一番上に固定表示する
    pinned: z.boolean().default(false),
    image: z.string().optional(),
    // trueにすると、記事の冒頭の大きい画像を出さない（OGP画像としては使う）
    hideHero: z.boolean().optional(),
    imageAlt: z.string().optional(),
    // 記事ページのタイトルの下に出す、短い導入文（任意）
    dek: z.string().optional(),
    // personal にすると、ブログ一覧と関連記事から外し、個人の方へのページにだけ一覧で出す（URLと検索はそのまま）
    audience: z.enum(['corporate', 'personal']).default('corporate'),
  }),
});

export const collections = { blog };
