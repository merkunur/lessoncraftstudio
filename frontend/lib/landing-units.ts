/**
 * Worksheet landing → the unit lessons that teach with its worksheets (operator standing rule 2026-12-08), for the
 * Next landing route. The logic is scripts/lib/landing-units.js, shared with the static landing renderer
 * (scripts/seo-landing/render-landing-html.js), so both surfaces link the same lessons.
 */
import { getUnits } from '@/lib/units';
import { getAllLandings, Landing } from '@/lib/seo/landing-content';
import typeFamilies from '@/content/teaching-graph/type-families.json';
import * as landingUnits from '../../scripts/lib/landing-units.js';

export interface LandingUnitLink { href: string; text: string }
export interface LandingUnitSection { title: string; items: LandingUnitLink[] }

type Index = { lessonsForLanding: (l: Landing) => unknown[] };
const _index: Record<string, Promise<Index>> = {};
function indexFor(locale: string): Promise<Index> {
  if (!_index[locale]) {
    _index[locale] = getUnits(locale).then((units) => landingUnits.buildIndex({ locale, units, landings: getAllLandings(locale), families: typeFamilies }) as Index);
  }
  return _index[locale];
}

/** the "Used in these lesson plans" section of a landing, or null when no live lesson teaches with its worksheets */
export async function landingUnitSection(locale: string, landing: Landing): Promise<LandingUnitSection | null> {
  if (landing.coordinate.target) return null;
  const refs = (await indexFor(locale)).lessonsForLanding(landing);
  if (!refs.length) return null;
  return landingUnits.sectionText(locale, refs) as LandingUnitSection;
}
