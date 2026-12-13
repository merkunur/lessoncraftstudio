/**
 * Class links made clear (Daily Teaching System, Part 9; brief 2026-12-13 "crystal clear"): the words and pictures of
 * the public page /<locale>/class-links, of the "Assign to my class" button on every assignable page, of the homepage
 * door and of the pricing line.
 *
 * Everything here exists only while the server switch CLASS_RESULTS_ENABLED=1 is set (lib/class-results/http.ts reads
 * the same variable for the APIs). With the switch off the page answers 404, no button, door or line is rendered and
 * no sitemap entry is written.
 *
 * Words: content/class-links/ui.<locale>.json (11 languages, the same keys; gate scripts/class-results/tests/strings.js).
 * Pictures: content/class-links/looks.json, written by scripts/class-results/class-links-shots.js — screenshots of the
 * real teacher screen and class page from the local preview, one set per language, served from
 * /teaching-looks/classes/<locale>/ (uploaded by scripts/class-results/upload-class-looks.sh; nginx location of
 * scripts/units/patch-nginx-teaching-looks.py).
 */
import en from '@/content/class-links/ui.en.json';
import de from '@/content/class-links/ui.de.json';
import fr from '@/content/class-links/ui.fr.json';
import es from '@/content/class-links/ui.es.json';
import pt from '@/content/class-links/ui.pt.json';
import it from '@/content/class-links/ui.it.json';
import nl from '@/content/class-links/ui.nl.json';
import sv from '@/content/class-links/ui.sv.json';
import da from '@/content/class-links/ui.da.json';
import no from '@/content/class-links/ui.no.json';
import fi from '@/content/class-links/ui.fi.json';
import looks from '@/content/class-links/looks.json';

export const CLASS_LINK_LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'] as const;

export type ClassLinksUi = typeof en;
const UI: Record<string, ClassLinksUi> = { en, de, fr, es, pt, it, nl, sv, da, no, fi };

/** the server switch: the page, the buttons, the door, the pricing line and the sitemap entry exist only while it is on */
export const classLinksEnabled = (): boolean => process.env.CLASS_RESULTS_ENABLED === '1';

export const classLinksUi = (locale: string): ClassLinksUi => UI[locale] || UI.en;

/** "{plan}" and the other {placeholders} filled */
export const fillIn = (s: string, vars: Record<string, string | number>): string =>
  Object.keys(vars).reduce((out, k) => out.split('{' + k + '}').join(String(vars[k])), s);

export const classLinksPath = (locale: string) => `/${locale}/class-links`;

/** one screenshot of the real screens: the step it shows, in the page's language */
export interface ClassLinksLook { src: string; width: number; height: number }
export type ClassLinksShot = 'new' | 'seats' | 'assign' | 'link' | 'child' | 'results' | 'settings';
export function classLinksLook(locale: string, shot: ClassLinksShot): ClassLinksLook | null {
  const byLocale = (looks as { looks: Record<string, Partial<Record<ClassLinksShot, ClassLinksLook>>> }).looks;
  return (byLocale[locale] && byLocale[locale][shot]) || null;
}
