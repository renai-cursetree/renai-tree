import { load } from 'js-yaml';

const raw = import.meta.glob('../trees/*.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const trees = Object.values(raw).map((s) => load(s) as any);
export const getTree = (slug: string) => trees.find((t) => t.slug === slug);
