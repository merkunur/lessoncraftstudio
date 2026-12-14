/**
 * (Stage F, track T3, 2026-12-13) THE CHECKS ON SCREEN — the website's side. A published check form that a child can
 * take on screen has a screen form: CHECK_SCREENS_DIR/<locale>/<check id>/<a|b>.json, written by
 * `node scripts/assessments/build-checks.js --screen` from the very cards of the paper form (their fingerprints are the
 * committed ones) and uploaded by scripts/assessments/upload-check-screens.sh. It holds the cards with the answers taken
 * out of their markup, and the answers beside them: the server grades (store.ts gradeCheck); a child's page receives
 * store.ts childForm(), never the file. On the PC (next dev) CHECK_SCREENS_DIR points at out/check-screens.
 *
 * A form is offered only for a LIVE check (the same lists the assessments pages show) with a screen form on disk.
 */
import fs from 'fs';
import path from 'path';
import { getUnitCheck, listedPlacement, listedYearPages } from '@/lib/assessments';
import { getUnits, paperHref } from '@/lib/units';
import type { CheckFamily, CheckForm, CheckInfo, CheckLayout, CheckScreenForm } from './store';
import { layoutOf } from './store';
import { checkInfoOf, partsOf } from './check-screens-core';

export const CHECK_SCREENS_DIR = process.env.CHECK_SCREENS_DIR || '/var/www/lcs-media/check-screens';
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOC_RE = /^[a-z]{2}$/;

const cache = new Map<string, { mtime: number; form: CheckScreenForm | null }>();
/** the screen form of a check (with its answers: server side only); null = none on disk or unreadable */
export function readScreenForm(locale: string, id: string, form: CheckForm): CheckScreenForm | null {
  if (!LOC_RE.test(locale) || !ID_RE.test(id) || (form !== 'A' && form !== 'B')) return null;
  const file = path.join(CHECK_SCREENS_DIR, locale, id, form.toLowerCase() + '.json');
  try {
    const st = fs.statSync(file);
    const hit = cache.get(file);
    if (hit && hit.mtime === st.mtimeMs) return hit.form;
    const j = JSON.parse(fs.readFileSync(file, 'utf8')) as CheckScreenForm & { id?: string; form?: string };
    const ok = j && j.id === id && j.form === form && Array.isArray(j.sections) ? j : null;
    cache.set(file, { mtime: st.mtimeMs, form: ok });
    return ok;
  } catch {
    return null;
  }
}

/** a live check of the language, by its id: its family and its content entry */
export async function liveCheck(locale: string, id: string): Promise<{ family: CheckFamily; check: Record<string, unknown> } | null> {
  if (!LOC_RE.test(locale) || !ID_RE.test(id)) return null;
  const unit = await getUnitCheck(locale, id);
  if (unit) return { family: 'unit', check: unit as unknown as Record<string, unknown> };
  for (const p of await listedYearPages(locale)) { const c = p.checks.find((x) => x.id === id); if (c) return { family: 'year', check: c as unknown as Record<string, unknown> }; }
  const pl = (await listedPlacement(locale)).find((x) => x.id === id);
  return pl ? { family: 'placement', check: pl as unknown as Record<string, unknown> } : null;
}

/** does this live check's form have a part a child can answer on screen? (the "Assign to my class" button asks) */
export async function checkHasScreen(locale: string, id: string, form: CheckForm): Promise<boolean> {
  if (!(await liveCheck(locale, id))) return false;
  const f = readScreenForm(locale, id, form);
  return !!f && layoutOf(f).parts.some((p) => !p.paper && p.n > 0);
}

/** ClassDb.resolveCheck: the title and the parts of a live check's form on screen */
export async function resolveCheck(locale: string, id: string, form: CheckForm): Promise<{ id: string; title: string; family: CheckFamily; layout: CheckLayout } | null> {
  const live = await liveCheck(locale, id);
  const f = live ? readScreenForm(locale, id, form) : null;
  return live && f ? { id, title: f.title, family: live.family, layout: layoutOf(f) } : null;
}

/** ClassDb.checkInfo: per part the lesson and the check's own "what next" (read now: the links follow the site) */
export async function checkInfo(locale: string, id: string): Promise<CheckInfo | null> {
  const live = await liveCheck(locale, id);
  if (!live) return null;
  const units = await getUnits(locale);
  const f = readScreenForm(locale, id, 'A') || readScreenForm(locale, id, 'B');
  const name = f ? f.title : id;
  return checkInfoOf(locale, id, live.family, name, partsOf(live.family, live.check), (slug) => (units.find((u) => u.slug === slug) as never) || null, paperHref);
}
