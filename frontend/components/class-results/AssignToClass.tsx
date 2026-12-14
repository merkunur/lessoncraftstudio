import { getTranslations } from 'next-intl/server';
import { PRICING_PUBLIC } from '@/config/subscription-launch';
import { TEACHER_STRINGS } from '@/lib/class-results/teacher-strings';
import { ASSIGN_TEACHER_KEYS, ASSIGN_UI_KEYS } from '@/lib/class-results/assign-widget';
import { pageHasScreen } from '@/lib/class-results/page-screen';
import { checkHasScreen } from '@/lib/class-results/check-screens';
import { CLASS_LINK_LOCALES, classLinksEnabled, classLinksPath, classLinksUi } from '@/lib/class-links';
import AssignToClassClient from './AssignToClassClient';

/**
 * "Assign to my class" (brief 2026-12-13) for a server-rendered page: hands the page's own address to the button.
 * Renders NOTHING while class links are switched off (CLASS_RESULTS_ENABLED ≠ 1), so the switch-off page is byte for
 * byte what it was. Only the words the button uses travel to the browser (the two key lists of assign-widget.ts).
 *
 *   <AssignToClass locale="en" pageRef="/en/worksheets/telling-time-..." screenDeck="telling-time-easy-g1148-2" />
 *
 * screenDeck: the published page behind the address; the button shows only when that page can be checked on screen
 * (the same reading of the page the server does when the button is pressed: page-screen.ts). A print-only page gets no
 * button rather than a refusal after the press.
 *
 * check (Stage F, T3): one form of a published check (unit, year or placement). The address handed on is the check's
 * own, /<loc>/assessments?check=<id>&form=<a|b>; the button says which form, and it shows only when that form has a
 * part a child can answer on screen (out of build-checks.js --screen, CHECK_SCREENS_DIR).
 *
 *   <AssignToClass locale="en" check={{ id: 'g1-add-subtract-within-10', form: 'a' }} compact />
 */
export default async function AssignToClass({ locale, pageRef, screenDeck, check, compact, center, className }: { locale: string; pageRef?: string; screenDeck?: string; check?: { id: string; form: 'a' | 'b' }; compact?: boolean; center?: boolean; className?: string }) {
  if (!classLinksEnabled()) return null;
  const loc = (CLASS_LINK_LOCALES as readonly string[]).includes(locale) ? locale : 'en';
  if (screenDeck !== undefined && !pageHasScreen(loc, screenDeck)) return null;
  if (check && !(await checkHasScreen(loc, check.id, check.form === 'a' ? 'A' : 'B'))) return null;
  const ref = check ? `/${loc}/assessments?check=${encodeURIComponent(check.id)}&form=${check.form}` : pageRef;
  if (!ref) return null;
  const all = classLinksUi(loc) as unknown as Record<string, string>;
  const teacherAll = TEACHER_STRINGS[loc] || TEACHER_STRINGS.en;
  const ui: Record<string, string> = {};
  for (const k of ASSIGN_UI_KEYS) ui[k] = all[k];
  if (check && all.assignCheckBtn) ui.assignBtn = all.assignCheckBtn.replace('{form}', check.form.toUpperCase());
  const teacher: Record<string, string> = {};
  for (const k of ASSIGN_TEACHER_KEYS) teacher[k] = teacherAll[k];
  const tier = await getTranslations({ locale: loc, namespace: 'pricingPage.tier' });
  return (
    <AssignToClassClient
      className={className}
      locale={loc}
      pageRef={ref}
      ui={ui}
      teacher={teacher}
      plan={tier('name')}
      learnUrl={classLinksPath(loc)}
      classesUrl={`/${loc}/workspace/classes`}
      signInUrl={`/${loc}/auth/signin`}
      pricingUrl={PRICING_PUBLIC ? `/${loc}/pricing` : null}
      origin="https://www.lessoncraftstudio.com"
      compact={compact}
      center={center}
    />
  );
}
