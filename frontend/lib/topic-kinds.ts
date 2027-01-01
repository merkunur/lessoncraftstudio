import topicKinds from '@/content/topic-kinds.json';

/**
 * The complete variety on a topic page (operator, 2027-01-01: "the users should be able to see the complete variety of
 * the worksheets"). Two rules:
 *  1. An exercise-type page also shows the worksheets of other families that practise the same skill
 *     (content/topic-kinds.json): /topic/addition showed only the 231 sheets of one old generator, while number bonds,
 *     fact families, number walls, ten frames and word problems stood under other names.
 *  2. Every kind stands in the list once; the other worksheets of the kind are behind "57 more like this" (`?kind=`).
 *     No page is filled with worksheets of one template (operator, the same day), and none is out of reach.
 * A KIND is the worksheet type (its number stands in the address: `-g1238-`, `-k448`); a worksheet of the old
 * generators has none, there the family and its mode are the kind.
 */
type Rule = { families?: string[]; codes?: Record<string, string[]>; except?: string[] };
const RULES = (topicKinds as unknown as { topics: Record<string, Rule> }).topics;

export interface KindRow { id: string; slug: string; exerciseType: string; exerciseMode: string | null; indexable: boolean }

/** `addition-easy-g1238-3` -> `G1-238`; null for a worksheet of the old generators. */
export function kindCode(slug: string): string | null {
  const m = /-(?:g([123])(\d{3})|k(\d{3}))(?=-|$)/.exec(slug);
  return m ? (m[3] ? `K-${m[3]}` : `G${m[1]}-${m[2]}`) : null;
}

/** The families to read from the database for an exercise-type page: its own first. */
export function familiesOfTopic(topic: string): string[] {
  const r = RULES[topic];
  return Array.from(new Set([topic, ...(r?.families ?? []), ...Object.keys(r?.codes ?? {})]));
}

export function belongsToTopic(topic: string, row: { slug: string; exerciseType: string }): boolean {
  if (row.exerciseType === topic) return true;
  const r = RULES[topic];
  if (!r) return false;
  const code = kindCode(row.slug);
  if (code && r.except?.includes(code)) return false;
  if (r.families?.includes(row.exerciseType)) return true;
  return !!code && !!r.codes?.[row.exerciseType]?.includes(code);
}

/** The kind of a worksheet, as it stands in the address of its own list (`?kind=G1-101`, `?kind=addition.mixed`). */
export function kindOf(row: { slug: string; exerciseType: string; exerciseMode: string | null }): string {
  return kindCode(row.slug) ?? `${row.exerciseType}.${row.exerciseMode ?? ''}`;
}
export const isKindKey = (v: string): boolean => /^(?:K|G[123])-\d{3}$|^[a-z0-9-]+\.[a-z0-9_-]*$/i.test(v);

/** How often one kind may stand in the list of a page: once, and only with very few kinds two or three times. */
export const timesPerKind = (kinds: number): number => (kinds >= 12 ? 1 : kinds >= 4 ? 2 : kinds >= 2 ? 3 : 6);

const hash = (v: string): number => { let h = 7; for (let i = 0; i < v.length; i++) h = (h * 31 + v.charCodeAt(i)) >>> 0; return h; };
const isBw = (slug: string): boolean => /-(?:bw|b-w|black-white)(?:-|$)/.test(slug);
const isLevelCopy = (slug: string): boolean => /-(?:easy|hard)-/.test(slug);

/**
 * The worksheets that stand for the kinds: every kind once (timesPerKind), families taking turns, `own` = the family of
 * the page first. With a date or a name as the order the same worksheets come in that order. The other worksheets of a
 * kind are one click away ("57 more like this", `?kind=`), so no page is filled with one template.
 */
export function varietyPicks<T extends KindRow>(rows: T[], own?: string, keepOrder = false): { picks: T[]; sizes: Map<string, number> } {
  const kinds = new Map<string, T[]>();
  for (const r of rows) { const k = kindOf(r); const list = kinds.get(k); if (list) list.push(r); else kinds.set(k, [r]); }
  const sizes = new Map(Array.from(kinds.entries()).map(([k, list]) => [k, list.length] as const));
  const times = timesPerKind(kinds.size);
  // the page of a kind that is open for search comes first, then colour before black and white; the rest is mixed, so the
  // pictures of a page differ (by address every kind would show its "4th of July" copy)
  const rank = (r: T) => (r.indexable ? 0 : 4) + (isLevelCopy(r.slug) ? 2 : 0) + (isBw(r.slug) ? 1 : 0);
  const best = (list: T[]) => (keepOrder ? list : [...list].sort((a, b) => rank(a) - rank(b) || hash(a.slug) - hash(b.slug))).slice(0, times);
  const grade = (k: string) => (/^K-/.test(k) ? 1 : /^G\d-/.test(k) ? 1 + Number(k[1]) : 0);
  const families = new Map<string, string[]>();
  for (const [k, list] of Array.from(kinds.entries())) families.set(list[0].exerciseType, [...(families.get(list[0].exerciseType) ?? []), k]);
  const ordered = Array.from(families.entries())
    .map(([family, keys]) => ({ family, keys: keys.sort((a, b) => grade(a) - grade(b) || (a < b ? -1 : 1)) }))
    .sort((a, b) => Number(b.family === own) - Number(a.family === own) || b.keys.length - a.keys.length || (a.family < b.family ? -1 : 1));
  const turns: string[] = [];
  for (let i = 0; ordered.some((f) => i < f.keys.length); i++) for (const f of ordered) if (f.keys[i]) turns.push(f.keys[i]);
  const chosen = new Map(turns.map((k) => [k, best(kinds.get(k) as T[])] as const));
  const picks: T[] = [];
  for (let round = 0; round < times; round++) for (const k of turns) { const r = chosen.get(k)?.[round]; if (r) picks.push(r); }
  if (!keepOrder) return { picks, sizes };
  const wanted = new Set(picks.map((r) => r.id));
  return { picks: rows.filter((r) => wanted.has(r.id)), sizes };
}
