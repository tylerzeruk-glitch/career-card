import { hydrate } from './derived';
import type { State, Visibility } from './types';
import tzeruk from '@/data/tzeruk.json';

/** `styles`: the trial styles the owner has been granted, or null when the read predates grants (see lib/styles.ts). */
export type PublicPage = { S: State; visibility: Visibility; updatedAt: string | null; styles: string[] | null };

type Snapshot = { data: Partial<State>; visibility: Visibility; updated_at: string | null; styles: string[] };

/**
 * CareerCards is retired: there are no accounts any more, so shared pages are no longer read from a database. The few
 * kept are frozen here, card and portraits (public/snapshots/<slug>), as they stood when the site closed.
 */
const SNAPSHOTS: Record<string, Snapshot> = { tzeruk: tzeruk as unknown as Snapshot };

/** A kept card by its address, or null for any other address (the page 404s). The career half only, never the job hunt. */
export async function loadPublicPage(slug: string): Promise<PublicPage | null> {
  const row = Object.prototype.hasOwnProperty.call(SNAPSHOTS, slug) ? SNAPSHOTS[slug] : null;
  if (!row || !Array.isArray(row.data.roles)) return null;
  return { S: hydrate({ ...row.data, events: [] }), visibility: row.visibility === 'public' ? 'public' : 'unlisted', updatedAt: row.updated_at, styles: row.styles };
}

/** The card alone, for the share image and the resume. */
export async function loadPublicCard(slug: string): Promise<State | null> {
  return (await loadPublicPage(slug))?.S ?? null;
}

/** Every kept card that was public, for the sitemap. */
export async function publicSlugs(): Promise<{ slug: string; updatedAt: string | null }[]> {
  return Object.entries(SNAPSHOTS).filter(([, r]) => r.visibility === 'public').map(([slug, r]) => ({ slug, updatedAt: r.updated_at }));
}
