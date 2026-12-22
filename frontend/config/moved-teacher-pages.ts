/**
 * Pages of the Daily Teaching System (units, sub lessons, checks, curriculum pages) that were online and whose address is
 * gone after a rebuild: old path → the page that took its place. Read by middleware.ts (301). A rebuild that drops a live
 * slug adds its line here in the same commit.
 */
export const MOVED_TEACHER_PAGES: Record<string, string> = {
  // the förskoleklass year has one mathematics week lesson less (2026-12-22)
  '/sv/sub-plans/vikarielektion-matematik-forskoleklass-vecka-29': '/sv/sub-plans/vikarielektion-matematik-forskoleklass-vecka-28',
};
