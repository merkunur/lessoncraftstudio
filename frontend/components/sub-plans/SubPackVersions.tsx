'use client';
/* "What do you need?": the full day, a half day or a single lesson of one sub day (Daily Teaching System, Part 5;
 * PLAN.md §13 "half days and single-subject lessons", 2026-12-14).
 *
 * A version is not a page of its own: the day's page offers it here. The choice changes what the two Teacher-only
 * buttons give: the whole file joined in the browser (the version's guest teacher pages and only its worksheets, in the
 * order of the day) and the guest teacher pages alone. Everything is server-rendered with the full day chosen, so the
 * page is the same for everyone and works without script (the full day). */
import { useState } from 'react';
import UnitBundleButton from '@/components/units/UnitBundleButton';

export interface SubVersionOption {
  id: string;
  label: string;
  facts: string;
  /** the version's own note for the guest teacher (null for the full day: the page says what is in the pack) */
  note: string | null;
  guideHref: string;
  pdfs: string[];
  fileName: string;
}
interface Labels { legend: string; scriptBtn: string; button: string; working: string; done: string; failed: string }

export default function SubPackVersions({ locale, options, labels }: { locale: string; options: SubVersionOption[]; labels: Labels }) {
  const [chosen, setChosen] = useState(options[0].id);
  const v = options.find((o) => o.id === chosen) ?? options[0];
  return (
    <div className="sp-versions">
      <fieldset className="sp-versions-set">
        <legend className="sp-versions-legend">{labels.legend}</legend>
        {options.map((o) => (
          <label key={o.id} className={`sp-version${o.id === chosen ? ' is-chosen' : ''}`}>
            <input type="radio" name="sp-version" value={o.id} checked={o.id === chosen} onChange={() => setChosen(o.id)} />
            <span className="sp-version-text">
              <span className="sp-version-name">{o.label}</span>
              <span className="sp-version-facts">{o.facts}</span>
            </span>
          </label>
        ))}
      </fieldset>
      {v.note ? <p className="sp-version-note" aria-live="polite">{v.note}</p> : null}
      <UnitBundleButton
        key={v.id}
        locale={locale}
        guideHref={v.guideHref}
        pdfs={v.pdfs}
        fileName={v.fileName}
        labels={{ button: labels.button, working: labels.working, done: labels.done, failed: labels.failed }}
      />
      <a className="un-btn un-btn-ghost" href={v.guideHref} rel="nofollow">{labels.scriptBtn}</a>
    </div>
  );
}
