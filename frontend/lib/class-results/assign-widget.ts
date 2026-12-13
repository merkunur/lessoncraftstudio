/**
 * "Assign to my class" — the button on every assignable page (brief 2026-12-13): a worksheet's page, a Level Set, an
 * activity, the on-screen page of a unit's lesson. The page hands the button its OWN address; the teacher never
 * pastes one. The server parses it with the same rule as a pasted address (store.ts parseAssignmentLink), so what the
 * button can assign is exactly what the workspace accepts.
 *
 * Framework-free, like the teacher screen (teacher-app.ts): the same module runs on the website (mounted by
 * components/class-results/AssignToClassClient.tsx) and on the local preview, where a robot presses it
 * (scripts/class-results/tests/assign-widget.js). Nothing is fetched until the button is pressed, so an ordinary visit
 * costs one small script and no request.
 *
 * What the press shows, decided by the server's answer to GET /api/classes, never by what the page assumed:
 *   404           the feature is switched off: the button removes itself
 *   401           signed out: one sentence (what it is, which plan), sign in, the class-links page
 *   canEdit=false a free account or a plan that ended: the same sentence (or the lapsed one), the class-links page
 *   no class      the new-class form (numbers only; the one-time confirmation when the server asks for it), then the page
 *   classes       a pick of the teacher's classes, then the page
 * Success: "Added to “Class 1B”." with the class link to copy and the way to the teacher's classes.
 */

export const ASSIGN_TEACHER_KEYS = [
  'loading', 'error', 'retry', 'formName', 'formNamePlaceholder', 'formNameHelp', 'formCount', 'confirmText', 'confirmPrivacy', 'confirmTerms',
  'errConfirm', 'errCount', 'errClassName', 'errClassCap', 'errPlan', 'errLink', 'errLinkNotFound', 'errPrintOnly', 'errWorkCap',
  'workExisting', 'childrenOne', 'childrenMany', 'worksheetsOne', 'worksheetsMany', 'linkTitle', 'linkCopy', 'linkCopied',
] as const;
export const ASSIGN_UI_KEYS = [
  'assignBtn', 'assignTitle', 'assignGo', 'assignDone', 'assignNoClass', 'assignMake', 'assignOut', 'assignLapsed', 'assignLearn',
  'assignSignIn', 'assignOpen', 'assignClose', 'planCta',
] as const;

export interface AssignOptions {
  locale: string;
  /** the page's own address on this site: /<loc>/worksheets/<slug>, /<loc>/worksheets?set=<code>, /<loc>/activities/<slug>, /<loc>/decks/<slug>/, /s/<id> */
  pageRef: string;
  /** ASSIGN_UI_KEYS of content/class-links/ui.<loc>.json */
  ui: Record<string, string>;
  /** ASSIGN_TEACHER_KEYS of messages/classes/<loc>.json */
  teacher: Record<string, string>;
  plan: string;
  learnUrl: string;
  classesUrl: string;
  signInUrl: string;
  pricingUrl: string | null;
  /** the class link a teacher copies is always the www address */
  origin: string;
  /** one button among others in a row (a smaller button); the panel still opens under it */
  compact?: boolean;
  /** the page centres its controls (an activity's header): the button and its panel are centred under them */
  center?: boolean;
}

const SEATS_MAX = 40; // = store.ts SEATS_PER_CLASS (this module carries no import of the rules: it is a page script)

const CSS = `
.lcsa{display:block;font-family:var(--font-nunito),Nunito,system-ui,sans-serif;color:#14322D;max-width:100%}
.lcsa *{box-sizing:border-box}
.lcsa-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 20px;border:2px solid #146B5E;border-radius:999px;background:#FFFDF8;color:#0E544A;font:700 15px/1.2 var(--font-nunito),Nunito,system-ui,sans-serif;cursor:pointer;transition:background-color .16s,color .16s,box-shadow .16s;text-align:left}
.lcsa-btn:hover{background:#E3EEEB}
.lcsa-btn[aria-expanded="true"]{background:#146B5E;color:#FFFDF8}
.lcsa-btn:focus-visible,.lcsa-panel a:focus-visible,.lcsa-panel button:focus-visible,.lcsa-panel input:focus-visible{outline:3px solid #F2784B;outline-offset:2px}
.lcsa-btn svg{width:20px;height:20px;flex:none}
.lcsa.is-center{text-align:center}
.lcsa.is-center .lcsa-panel{margin-left:auto;margin-right:auto}
.lcsa.is-compact .lcsa-btn{min-height:40px;padding:8px 16px;font-size:14px}
.lcsa-panel{position:relative;margin-top:10px;width:min(30rem,calc(100vw - 32px));max-width:100%;padding:18px 18px 16px;border:1px solid rgba(20,50,45,.16);border-radius:16px;background:#FFFDF8;box-shadow:0 18px 36px -18px rgba(20,50,45,.45),0 2px 6px rgba(20,50,45,.08);font-size:15px;line-height:1.5;text-align:left}
.lcsa-panel[hidden]{display:none}
.lcsa-close{position:absolute;top:8px;right:8px;width:40px;height:40px;border:0;border-radius:999px;background:transparent;color:#46504A;font:400 26px/1 system-ui,sans-serif;cursor:pointer}
.lcsa-close:hover{background:#F0E5CE}
.lcsa-h{margin:0 44px 10px 0;font-family:var(--font-baloo-2),'Baloo 2',system-ui,sans-serif;font-weight:700;font-size:19px;line-height:1.2;color:#14322D}
.lcsa-p{margin:0 0 12px}
.lcsa-muted{color:#46504A;font-size:14px}
.lcsa-err{margin:8px 0 0;color:#9A2E12;font-weight:700}
.lcsa-err:empty{display:none}
.lcsa-list{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px}
.lcsa-opt{display:flex;align-items:center;gap:12px;min-height:52px;padding:10px 12px;border:2px solid rgba(20,50,45,.14);border-radius:12px;background:#fff;cursor:pointer}
.lcsa-opt:has(input:checked){border-color:#146B5E;background:#EEF6F2}
.lcsa-opt input{width:20px;height:20px;accent-color:#146B5E;flex:none;margin:0}
.lcsa-opt b{display:block;font-weight:800;overflow-wrap:anywhere}
.lcsa-opt span span{display:block;font-size:13px;color:#46504A}
.lcsa-label{display:block;margin:12px 0 4px;font-weight:800}
.lcsa-input{display:block;width:100%;min-height:44px;padding:8px 12px;border:2px solid rgba(20,50,45,.22);border-radius:10px;background:#fff;color:#14322D;font:600 16px/1.3 var(--font-nunito),Nunito,system-ui,sans-serif}
.lcsa-input.is-num{width:7rem}
.lcsa-tick{display:flex;gap:10px;align-items:flex-start;margin-top:14px;font-size:13.5px;line-height:1.45;color:#2F3B36}
.lcsa-tick input{width:20px;height:20px;margin:2px 0 0;flex:none;accent-color:#146B5E}
.lcsa-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:14px}
.lcsa-go{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 22px;border:0;border-radius:14px;background:#F2784B;color:#2A1206;font:700 16px/1.2 var(--font-baloo-2),'Baloo 2',system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 18px -8px rgba(217,99,58,.6);text-decoration:none}
.lcsa-go:hover{background:#F08A62}
.lcsa-go[disabled]{opacity:.6;cursor:progress}
.lcsa-a{color:#0E544A;font-weight:800;text-decoration:underline;text-decoration-color:#F2784B;text-decoration-thickness:2px;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:44px}
.lcsa-done{display:flex;gap:10px;align-items:flex-start;margin:0 44px 10px 0;font-family:var(--font-baloo-2),'Baloo 2',system-ui,sans-serif;font-weight:700;font-size:19px;line-height:1.25}
.lcsa-done svg{width:26px;height:26px;flex:none;color:#2FA56A;margin-top:1px}
.lcsa-copy{display:flex;gap:8px;margin-top:4px}
.lcsa-copy .lcsa-input{flex:1;min-width:0;font-size:14px;font-weight:700}
.lcsa-copy button{min-height:44px;padding:8px 14px;border:2px solid #146B5E;border-radius:10px;background:#146B5E;color:#FFFDF8;font:700 14px/1.2 var(--font-nunito),Nunito,system-ui,sans-serif;cursor:pointer;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.lcsa-btn{transition:none}}
`;

type Kid = Node | string | null | false | undefined;
function h(tag: string, attrs?: Record<string, unknown> | null, ...kids: Kid[]): HTMLElement {
  const e = document.createElement(tag);
  if (attrs) for (const k of Object.keys(attrs)) {
    const v = attrs[k];
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') e.className = String(v);
    else if (k === 'text') e.textContent = String(v);
    else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2), v as EventListener);
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of kids) if (c) e.append(c);
  return e;
}
const SVG_NS = 'http://www.w3.org/2000/svg';
function icon(paths: string[], extra?: string): SVGElement {
  const s = document.createElementNS(SVG_NS, 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '2.2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
  for (const d of paths) { const p = document.createElementNS(SVG_NS, 'path'); p.setAttribute('d', d); s.append(p); }
  if (extra) s.setAttribute('class', extra);
  return s;
}
/** three children and a check: "for my class" */
const CLASS_ICON = ['M7.5 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M16.5 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M2.5 19c.6-3 2.5-4.8 5-4.8 1.3 0 2.4.5 3.2 1.3', 'M21.5 19c-.6-3-2.5-4.8-5-4.8-1 0-1.9.3-2.6.8', 'M13 19.5l2 2 4-4'];
const DONE_ICON = ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M7.5 12.5l3 3 6-6.5'];

interface ClassItem { id: string; name: string; code: string; seats: number; assignments: number }

let seq = 0;
export function mountAssign(root: HTMLElement, o: AssignOptions): { destroy: () => void } {
  const u = (k: string, vars?: Record<string, string | number>) => fill(o.ui[k] != null ? o.ui[k] : k, Object.assign({ plan: o.plan }, vars || {}));
  const t = (k: string, vars?: Record<string, string | number>) => fill(o.teacher[k] != null ? o.teacher[k] : k, Object.assign({ plan: o.plan }, vars || {}));
  let dead = false;
  const id = 'lcsa-' + (++seq);
  if (!document.getElementById('lcsa-style')) document.head.append(h('style', { id: 'lcsa-style', text: CSS }));
  root.classList.add('lcsa');
  if (o.compact) root.classList.add('is-compact');
  if (o.center) root.classList.add('is-center');
  root.setAttribute('data-lcs-assign', o.pageRef);

  const btn = h('button', { type: 'button', class: 'lcsa-btn', 'aria-expanded': 'false', 'aria-controls': id }, icon(CLASS_ICON), h('span', { text: u('assignBtn') }));
  const panel = h('div', { id, class: 'lcsa-panel', role: 'region', 'aria-label': u('assignBtn'), hidden: true });
  root.replaceChildren(btn, panel);

  const close = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); };
  const closeBtn = () => h('button', { type: 'button', class: 'lcsa-close', 'aria-label': u('assignClose'), title: u('assignClose'), text: '×', onclick: close });
  const show = (...kids: Kid[]) => { panel.replaceChildren(closeBtn(), ...(kids.filter(Boolean) as Node[])); };
  const learn = () => h('a', { class: 'lcsa-a', href: o.learnUrl, text: u('assignLearn') });

  async function api(method: string, path: string, body?: unknown): Promise<{ status: number; body: any }> { // eslint-disable-line @typescript-eslint/no-explicit-any
    try {
      const r = await fetch(path, { method, credentials: 'same-origin', cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
      let j = null;
      try { j = await r.json(); } catch { /* no body */ }
      return { status: r.status, body: j };
    } catch { return { status: 0, body: null }; }
  }
  const errorText = (r: { status: number; body: any }): string => { // eslint-disable-line @typescript-eslint/no-explicit-any
    const e = r.body && r.body.error;
    if (e === 'bad_name') return t('errClassName');
    if (e === 'confirm_first') return t('errConfirm');
    if (e === 'class_cap') return t('errClassCap', { n: 20 });
    if (e === 'bad_count') return t('errCount', { n: SEATS_MAX });
    if (e === 'subscription_required') return t('errPlan');
    if (e === 'bad_link') return t('errLink');
    if (e === 'link_not_found') return t('errLinkNotFound');
    if (e === 'print_only') return t('errPrintOnly');
    if (e === 'assignment_cap') return t('errWorkCap', { n: 60 });
    return t('error');
  };

  /** signed out, a free account, or a plan that ended: what it is, which plan, and the page that explains it */
  function outside(signedIn: boolean, lapsed: boolean): void {
    show(h('p', { class: 'lcsa-h', text: u('assignBtn') }),
      h('p', { class: 'lcsa-p', 'data-assign-state': signedIn ? (lapsed ? 'lapsed' : 'plan') : 'signin', text: lapsed ? u('assignLapsed') : u('assignOut') }),
      h('div', { class: 'lcsa-row' },
        !signedIn ? h('a', { class: 'lcsa-go', href: o.signInUrl + (o.signInUrl.indexOf('?') < 0 ? '?' : '&') + 'redirect=' + encodeURIComponent(location.pathname + location.search), text: u('assignSignIn') })
          : o.pricingUrl ? h('a', { class: 'lcsa-go', href: o.pricingUrl, text: u('planCta') }) : null,
        learn()));
  }

  function done(c: { name: string; code: string }, existing: boolean): void {
    const link = o.origin + '/c/' + c.code;
    const input = h('input', { class: 'lcsa-input', type: 'text', readonly: true, value: link, 'aria-label': t('linkTitle') }) as HTMLInputElement;
    const copy = h('button', { type: 'button', 'data-act': 'copy', text: t('linkCopy') });
    copy.addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(link); ok = true; } catch { /* no permission: copy the selection */ }
      if (!ok) { input.focus(); input.select(); try { ok = document.execCommand('copy'); } catch { ok = false; } }
      if (ok) copy.textContent = t('linkCopied');
    });
    show(h('p', { class: 'lcsa-done', role: 'status', 'data-assign-state': existing ? 'existing' : 'done' }, icon(DONE_ICON), h('span', { text: existing ? t('workExisting') : u('assignDone', { class: c.name }) })),
      h('label', { class: 'lcsa-label', text: t('linkTitle') }), h('div', { class: 'lcsa-copy' }, input, copy),
      h('div', { class: 'lcsa-row' }, h('a', { class: 'lcsa-go', href: o.classesUrl, text: u('assignOpen') }), learn()));
  }

  async function assignTo(c: ClassItem, msg: HTMLElement, go: HTMLButtonElement): Promise<void> {
    go.disabled = true;
    const r = await api('POST', '/api/classes/' + encodeURIComponent(c.id) + '/assignments', { link: o.pageRef });
    go.disabled = false;
    if (dead) return;
    if (r.status === 401) { outside(false, false); return; }
    if (r.status === 201) { done(c, false); return; }
    if (r.status === 200 && r.body && r.body.existing) { done(c, true); return; }
    msg.textContent = errorText(r);
  }

  function pick(items: ClassItem[]): void {
    const msg = h('p', { class: 'lcsa-err', role: 'alert' });
    const list = h('ul', { class: 'lcsa-list' });
    const name = 'lcsa-pick-' + id;
    items.forEach((c, i) => {
      const meta = (c.seats === 1 ? t('childrenOne') : t('childrenMany', { n: c.seats })) + ' · ' + (c.assignments === 1 ? t('worksheetsOne') : t('worksheetsMany', { n: c.assignments }));
      list.append(h('li', null, h('label', { class: 'lcsa-opt' }, h('input', { type: 'radio', name, value: c.id, checked: i === 0 }), h('span', null, h('b', { text: c.name }), h('span', { text: meta })))));
    });
    const go = h('button', { type: 'submit', class: 'lcsa-go', 'data-act': 'assign', text: u('assignGo') }) as HTMLButtonElement;
    const form = h('form', { novalidate: true, onsubmit: (ev: Event) => {
      ev.preventDefault(); msg.textContent = '';
      const chosen = (form.querySelector('input[type=radio]:checked') as HTMLInputElement | null);
      const c = items.find((x) => chosen && x.id === chosen.value);
      if (c) void assignTo(c, msg, go);
    } }, h('fieldset', { style: 'border:0;margin:0;padding:0' }, h('legend', { class: 'lcsa-h', text: u('assignTitle') }), list), msg, h('div', { class: 'lcsa-row' }, go, h('a', { class: 'lcsa-a', href: o.classesUrl, text: u('assignOpen') })));
    show(form);
    const first = form.querySelector('input[type=radio]') as HTMLInputElement | null;
    if (first) first.focus();
  }

  function newClass(confirmed: boolean, version: string): void {
    const msg = h('p', { class: 'lcsa-err', role: 'alert' });
    const nameId = id + '-name', countId = id + '-count', tickId = id + '-tick';
    const name = h('input', { id: nameId, class: 'lcsa-input', type: 'text', maxlength: 60, placeholder: t('formNamePlaceholder'), autocomplete: 'off' }) as HTMLInputElement;
    const count = h('input', { id: countId, class: 'lcsa-input is-num', type: 'number', min: 1, max: SEATS_MAX, inputmode: 'numeric' }) as HTMLInputElement;
    const tick = h('input', { id: tickId, type: 'checkbox' }) as HTMLInputElement;
    const go = h('button', { type: 'submit', class: 'lcsa-go', 'data-act': 'make', text: u('assignMake') }) as HTMLButtonElement;
    const form = h('form', { novalidate: true, 'data-assign-state': 'new', onsubmit: async (ev: Event) => {
      ev.preventDefault(); msg.textContent = '';
      const n = Number(count.value) || 0;
      if (!name.value.trim()) { msg.textContent = t('errClassName'); name.focus(); return; }
      if (!(n >= 1 && n <= SEATS_MAX)) { msg.textContent = t('errCount', { n: SEATS_MAX }); count.focus(); return; }
      if (!confirmed && !tick.checked) { msg.textContent = t('errConfirm'); tick.focus(); return; }
      go.disabled = true;
      const r = await api('POST', '/api/classes', Object.assign({ name: name.value, namesMode: 'numbers', locale: o.locale, count: n }, confirmed ? {} : { confirm: version }));
      go.disabled = false;
      if (dead) return;
      if (r.status === 401) { outside(false, false); return; }
      if (r.status !== 201) { msg.textContent = errorText(r); return; }
      await assignTo({ id: r.body.id, code: r.body.code, name: name.value.trim(), seats: n, assignments: 0 }, msg, go);
    } },
      h('p', { class: 'lcsa-h', text: u('assignBtn') }),
      h('p', { class: 'lcsa-p', text: u('assignNoClass') }),
      h('label', { class: 'lcsa-label', for: nameId, text: t('formName') }), name,
      h('p', { class: 'lcsa-muted', style: 'margin:4px 0 0', text: t('formNameHelp') }),
      h('label', { class: 'lcsa-label', for: countId, text: t('formCount') }), count,
      confirmed ? null : h('label', { class: 'lcsa-tick', for: tickId }, tick, h('span', null, h('span', { text: t('confirmText') }), h('span', { style: 'display:block;margin-top:4px' },
        h('a', { class: 'lcsa-a', style: 'min-height:0', href: '/' + o.locale + '/privacy#classes', target: '_blank', rel: 'noopener', text: t('confirmPrivacy') }), ' · ',
        h('a', { class: 'lcsa-a', style: 'min-height:0', href: '/' + o.locale + '/class-terms', target: '_blank', rel: 'noopener', text: t('confirmTerms') })))),
      msg, h('div', { class: 'lcsa-row' }, go, learn()));
    show(form);
    name.focus();
  }

  async function open(): Promise<void> {
    show(h('p', { class: 'lcsa-muted', text: t('loading') }));
    const r = await api('GET', '/api/classes');
    if (dead) return;
    if (r.status === 404) { root.replaceChildren(); root.hidden = true; return; } // switched off: no button at all
    if (r.status === 401) { outside(false, false); return; }
    if (r.status !== 200 || !r.body) { show(h('p', { class: 'lcsa-err', text: t('error') }), h('div', { class: 'lcsa-row' }, h('button', { type: 'button', class: 'lcsa-go', text: t('retry'), onclick: () => { void open(); } }))); return; }
    const items: ClassItem[] = Array.isArray(r.body.items) ? r.body.items : [];
    if (!r.body.canEdit) { outside(true, items.length > 0); return; }
    if (!items.length) { newClass(r.body.confirmed === true, typeof r.body.confirmVersion === 'string' ? r.body.confirmVersion : ''); return; }
    pick(items);
  }

  btn.addEventListener('click', () => {
    if (!panel.hidden) { close(); return; }
    panel.hidden = false; btn.setAttribute('aria-expanded', 'true');
    void open();
  });
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !panel.hidden && root.contains(document.activeElement)) close(); };
  document.addEventListener('keydown', onKey);
  return { destroy: () => { dead = true; document.removeEventListener('keydown', onKey); root.replaceChildren(); } };
}

function fill(s: string, vars: Record<string, string | number>): string {
  let out = s;
  for (const k of Object.keys(vars)) out = out.split('{' + k + '}').join(String(vars[k]));
  return out;
}
