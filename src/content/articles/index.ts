import type { Article } from '../types';
import { tirnakKesimi } from './tirnak-kesimi';
import { ayakkabiSecimi } from './ayakkabi-secimi';
import { ayakTerlemesi } from './ayak-terlemesi';

export const articles: Article[] = [tirnakKesimi, ayakkabiSecimi, ayakTerlemesi];

export function articleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function articlePath(slug: string): string {
  return `/rehber/${slug}/`;
}
