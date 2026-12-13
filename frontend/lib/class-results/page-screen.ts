/**
 * Does a published page give a child something to check on screen? (moved out of db.ts on 2026-12-13 so that the
 * "Assign to my class" button can ask the same question without importing the database layer; db.ts re-exports it.)
 */
import fs from 'fs';
import path from 'path';

const DECKS_DIR = process.env.DECKS_DIR || '/var/www/lcs-media/decks';

/**
 * Does the published page give a child something to check on screen? Read from THE PAGE ITSELF (its Check button or
 * its celebration) rather than from the hand-kept list of interactive families (lib/level-sets.ts pageIsInteractive).
 * Measured over all 172,996 published pages (docs/daily-teaching-system/graph/FINDINGS.md): the list is right, but on
 * 143 pages whose address carries a unit after the type code the site cannot read the code and calls a print-only page
 * playable. Reading the page has no such gap and cannot drift when a family gains or loses its screen. Unreadable file =
 * no (a refusal can be retried; a child stuck on a page cannot).
 */
export function pageHasScreen(locale: string, slug: string): boolean {
  if (!/^[a-z]{2}$/.test(locale) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return false;
  try {
    const html = fs.readFileSync(path.join(DECKS_DIR, locale, slug, 'deck.html'), 'utf8');
    return html.includes('id="lcs-check"') || html.includes('id="lcs-celebration"');
  } catch {
    return false;
  }
}
