import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// ツリー上の置き場所。
//  - 格子に置く：{ kei, col, row }  col は 1〜8（各回生の前半・後半）、row はツリー定義の行番号
//  - 名前付きの枠に入れる：{ kei, box }  （例：4回生の「専門的科目」の大きい枠、課題研究）
const placement = z.object({
  kei: z.string(),
  col: z.number().int().min(1).max(8).optional(),
  row: z.number().int().min(1).optional(),
  box: z.string().optional(),
  order: z.number().optional(),     // 同じセル内の並び順（小さいほど上）
  label: z.string().optional(),     // ツリー上の表示名（科目名と変えたいとき）
  dx: z.number().optional(),        // 微調整（pt）
  dy: z.number().optional(),
  align: z.enum(['center', 'bottom']).optional(),
  size: z.number().optional(),      // 文字サイズ（pt）。既定 9.2
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './courses' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    numbering: z.string().optional(),
    classes: z.string().optional(),
    instructor: z
      .object({ dept: z.string(), rank: z.string(), name: z.string() })
      .optional(),
    language: z.string().optional(),
    credits: z.string().optional(),
    format: z.string().optional(),
    term: z.string().optional(),
    year: z.string().optional(),
    target: z.string().optional(),
    slot: z.string().optional(),
    main_faculty: z.string().optional(),
    tree: z.array(placement).default([]),
  }),
});

export const collections = { courses };
