import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;
export type ResearchEntry = CollectionEntry<'research'>;

const INCLUDE_DRAFTS = import.meta.env.DEV;

export async function getPublishedPosts(): Promise<BlogEntry[]> {
  const posts = await getCollection('blog', ({ data }) =>
    INCLUDE_DRAFTS ? true : !data.draft,
  );
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export async function getPublishedResearch(): Promise<ResearchEntry[]> {
  const projects = await getCollection('research', ({ data }) =>
    INCLUDE_DRAFTS ? true : !data.draft,
  );
  return projects.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

export function estimateReadingTime(body: string | undefined): string {
  if (!body) return '1 min read';
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

export function groupByYear<T>(
  items: T[],
  getDate: (item: T) => Date,
): Array<{ year: number; items: T[] }> {
  const map = new Map<number, T[]>();
  for (const item of items) {
    const year = getDate(item).getUTCFullYear();
    const list = map.get(year) ?? [];
    list.push(item);
    map.set(year, list);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => b - a)
    .map(([year, grouped]) => ({ year, items: grouped }));
}

export function extractRepoName(url: string): string {
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.replace(/^\/|\/$/g, '').split('/');
    if (parts.length >= 2) {
      return `${parts[0]}/${parts[1]}`;
    }
    return parsed.hostname + parsed.pathname;
  } catch {
    return url;
  }
}
