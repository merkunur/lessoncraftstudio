/**
 * (Stage F, track T3, 2026-12-13) A CHECK ON SCREEN — the page a child opens through a class link:
 * /c/check/<locale>/<check id>/<a|b>#lcs=<token> (app/c/check/[locale]/[id]/[form]/route.ts).
 *
 * One static document for every check: it reads its token from its own address and asks /api/class/check for the
 * form — the very cards of the paper form, with their answers taken out (store.ts childForm). The child sees one part
 * at a time: the worksheet's instruction, then its cards. A box to write in is tapped and filled from the keys at the
 * foot of the screen (digits, or the letters of the language, as the part needs: the type pads of the interactive
 * worksheets); a picture or a word to choose is tapped (tap again to take the mark away). Next and Back move between
 * the parts; nothing moves on by itself, no box tells how long its answer is.
 *
 * What the child never sees: an answer, a mark of right or wrong, a score, a streak, a timer or a ranking. The last part
 * ends with "I am done" and a calm "All done!" card that leads back to the class page. The answers go to the server at
 * the end (/api/class/report), which grades them; a placement check asks the server after each step whether the child
 * goes on (its stop rule), and the reply names no mark either.
 *
 * Each card is drawn in its own shadow root with the form's style sheet (the check's page CSS + the part's own styles),
 * scaled to the width of the screen; the boxes and choices are buttons laid over the card where they sit.
 *
 * Privacy as the class page (child-page.ts): no third party, no analytics, no referrer, no cookie; the answers wait in
 * this tab (sessionStorage) until they are sent. ES5 in the page script on purpose: this runs on whatever tablet a
 * school has.
 */
import { CHECK_STRINGS } from './check-strings';
import { CLASS_BACK_LABEL } from './back-label';
import { CHILD_STRINGS } from './child-strings';

const FONTS = '/makers-assets/fonts';

const CSS = `
@font-face{font-family:'Baloo 2';font-weight:700;font-display:swap;src:url(${FONTS}/baloo2-700-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Baloo 2';font-weight:700;font-display:swap;src:url(${FONTS}/baloo2-700-latin-ext.woff2) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:'Nunito';font-weight:700;font-display:swap;src:url(${FONTS}/nunito-700-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Nunito';font-weight:700;font-display:swap;src:url(${FONTS}/nunito-700-latin-ext.woff2) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:#FBF3E4;color:#14322D;font-family:'Nunito',system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:700;min-height:100vh}
body.k-padopen{padding-bottom:var(--pad-h,300px)}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:4px solid #14322D;outline-offset:3px}
.k-top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;max-width:1040px;margin:0 auto;padding:10px 16px;background:#FBF3E4}
.k-home{flex:none;display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:#FFFDF8;border:3px solid #E6D9BF;color:#146B5E;text-decoration:none}
.k-home svg{width:28px;height:28px}
.k-dots{flex:1;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0;padding:0;list-style:none}
.k-dots li{width:14px;height:14px;border-radius:50%;background:#E6D9BF}
.k-dots li.k-on{background:#146B5E;transform:scale(1.25)}
.k-dots li.k-seen{background:#9CCBB9}
.k-spacer{flex:none;width:56px}
main{max-width:1040px;margin:0 auto;padding:6px 16px 28px}
.k-instr{display:flex;gap:12px;align-items:flex-start;margin:4px 0 6px;font-family:'Baloo 2','Nunito',sans-serif;font-size:1.45rem;line-height:1.25;color:#14322D}
.k-instr .k-num{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#146B5E;color:#FBF3E4;font-size:1.4rem;line-height:1}
.k-hint{margin:0 0 14px 56px;font-size:1.05rem;line-height:1.3;color:#6B6257}
.k-cards{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;align-items:flex-start}
.k-card{position:relative;padding:4px 0;overflow:visible}
.k-card>div{position:relative}
.k-foot{display:flex;gap:14px;justify-content:space-between;align-items:center;margin:26px 0 0}
.k-btn{min-height:60px;padding:12px 28px;border-radius:999px;font-size:1.2rem;display:inline-flex;align-items:center;gap:10px}
.k-btn svg{width:26px;height:26px}
.k-go{background:#146B5E;color:#FBF3E4;border:0;margin-left:auto}
.k-back{background:#FFFDF8;color:#146B5E;border:3px solid #146B5E}
.k-btn[disabled]{opacity:.55}
.k-cardmsg{max-width:520px;margin:48px auto 0;padding:28px 22px;text-align:center;background:#FFFDF8;border:3px solid #E6D9BF;border-radius:26px}
.k-cardmsg svg{width:84px;height:84px;color:#146B5E}
.k-cardmsg h1{font-family:'Baloo 2','Nunito',sans-serif;font-size:1.9rem;line-height:1.15;margin:12px 0 8px}
.k-cardmsg p{margin:0 0 18px;font-size:1.15rem;line-height:1.4}
.k-note{font-size:1.15rem;line-height:1.4;margin:28px 0;text-align:center}
.k-pad{position:fixed;left:0;right:0;bottom:0;z-index:10;background:#14322D;padding:10px 8px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -6px 18px rgba(20,50,45,.25)}
.k-pad[hidden]{display:none}
.k-rows{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:7px}
.k-row{display:flex;gap:6px;justify-content:center}
.k-key{flex:1 1 0;max-width:64px;min-width:0;height:54px;border:0;border-radius:12px;background:#FFFDF8;color:#14322D;font-family:'Baloo 2','Nunito',sans-serif;font-size:1.6rem;line-height:1;box-shadow:0 3px 0 #B8AE9C;padding:0}
.k-key:active{transform:translateY(2px);box-shadow:0 1px 0 #B8AE9C}
.k-key.k-wide{max-width:150px;flex:2 1 0;font-family:'Nunito',sans-serif;font-size:1.1rem}
.k-key.k-ok{background:#F2784B;color:#FFFDF8;box-shadow:0 3px 0 #B3502C}
.k-key.k-fn{background:#DDEFE6;color:#146B5E}
.k-key svg{width:28px;height:28px;vertical-align:middle}
.k-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.k-foot2{max-width:1040px;margin:0 auto;padding:0 16px 32px;text-align:center}
.k-foot2 a{display:inline-block;min-height:44px;line-height:44px;padding:0 12px;font-size:14px;color:#6B6257;text-decoration:underline}
@media (max-width:480px){.k-instr{font-size:1.25rem}.k-hint{margin-left:0}.k-key{height:50px;font-size:1.4rem}.k-btn{padding:12px 20px}}
@media (prefers-reduced-motion:reduce){.k-key:active{transform:none}.k-dots li.k-on{transform:none}}
`;

/* what lies over a card, inside its shadow root (the card's own CSS cannot reach it, nor it the page) */
const OVERLAY_CSS = `
.sc-in{position:relative;transform-origin:0 0;display:grid}
.sc-ov{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none}
.sc-w,.sc-o{position:absolute;pointer-events:auto;margin:0;padding:0;border:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent;font:inherit}
.sc-w{display:flex;align-items:center;justify-content:center;border-radius:10px;color:#14322D;font-family:'Baloo 2','Nunito',sans-serif;font-weight:700;line-height:1;white-space:nowrap;overflow:visible}
.sc-w.sc-round{border-radius:50%}
.sc-w.sc-act{box-shadow:0 0 0 4px #F2784B;background:rgba(242,120,75,.10)}
.sc-o{border-radius:16px}
.sc-o.sc-round{border-radius:50%}
.sc-o.sc-on{box-shadow:0 0 0 5px #F2784B;background:rgba(242,120,75,.12)}
.sc-w:focus-visible,.sc-o:focus-visible{outline:3px solid #14322D;outline-offset:2px}
`;

/* The page script. `S` = the words of the 11 languages, `B` = the class page's "Back" label; `LOC` = the check's language. */
const SCRIPT = `
(function () {
  'use strict';
  var S = __STRINGS__, B = __BACK__, OVERLAY = __OVERLAY__;
  var LOC = document.documentElement.lang;
  var T = S[LOC] || S.en;
  var view = document.getElementById('k-view'), dots = document.getElementById('k-dots'), home = document.getElementById('k-home');
  var m = /lcs=([A-Za-z0-9]{20})/.exec(location.hash || '');
  var token = m ? m[1] : null;
  var back = (function () { try { var b = sessionStorage.getItem('lcs-class-back'); return b && /^\\/c\\/[a-z2-9]{10}$/.test(b) ? b : null; } catch (e) { return null; } })();
  if (home) { if (back) home.setAttribute('href', back); home.setAttribute('aria-label', B[LOC] || B.en); }
  var priv = document.getElementById('k-privacy');
  if (priv) { priv.setAttribute('href', '/' + LOC + '/privacy#classes'); }

  var ICON = {
    done: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    teacher: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6"/></svg>',
    erase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="M17 9l-6 6M11 9l6 6"/></svg>'
  };

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function clear() { while (view.firstChild) view.removeChild(view.firstChild); }
  function api(path, body, cb) {
    fetch(path, { method: 'POST', credentials: 'omit', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { cb(r.status, j); }, function () { cb(r.status, null); }); }, function () { cb(0, null); });
  }
  /* a change of the window size draws the PART again, never a message (2026-12-22: turning the phone brought the last part back over "done") */
  var partShown = false;
  function message(icon, title, body, btn, act) {
    partShown = false;
    closePad(); clear(); dots.innerHTML = '';
    var c = el('div', 'k-cardmsg');
    c.innerHTML = icon;
    c.appendChild(el('h1', null, title));
    if (body) c.appendChild(el('p', null, body));
    if (btn) { var b = el('button', 'k-btn k-go', btn); b.type = 'button'; b.style.margin = '0 auto'; b.addEventListener('click', act); c.appendChild(b); }
    view.appendChild(c);
  }
  function failed(again) { message(ICON.teacher, T.error, '', T.ok, again); }
  function finishCard(to) {
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    message(ICON.done, T.doneTitle, T.doneBody, T.toClass, function () { location.href = to || back || '/'; });
  }

  /* ---- the form and the child's answers (kept in this tab until they are sent) ---- */
  var F = null, KEY = 'lcs-check-' + (token || ''), at = 0, alt = {}, altOn = {};
  var ans = [];      /* per part on screen: per card: per box a text (write) or a list of options (choice) */
  var altAns = {};   /* per part number: the other form's card (a placement step of one task) */
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify({ a: ans, x: altAns, o: altOn, at: at })); } catch (e) {} }
  function restore() { try { var v = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (v && v.a && v.a.length === F.sections.length) { ans = v.a; altAns = v.x || {}; altOn = v.o || {}; at = Math.min(v.at || 0, F.sections.length - 1); } } catch (e) {} }

  /* the @font-face rules of the form's CSS go to the page (a shadow root does not load fonts); the rest stays with the cards */
  var cardCss = '';
  /* a part brings fonts of its own (French cursive, 2026-12-22: it stood there as print letters): its @font-face rules
     go to the page too, each once */
  var facesSeen = {};
  function facesToPage(css) {
    var faces = [];
    css = css.replace(/@font-face\\s*\\{[^}]*\\}/g, function (f) { if (!facesSeen[f]) { facesSeen[f] = 1; faces.push(f); } return ''; });
    if (faces.length) { var st = document.createElement('style'); st.textContent = faces.join('\\n'); document.head.appendChild(st); }
    return css;
  }
  function prepareCss() { cardCss = facesToPage((F.css || []).join('\\n')) + '\\n' + OVERLAY; }

  /* ---- the keys ---- */
  var pad = document.getElementById('k-pad'), active = null, upper = false;
  function closePad() { if (active) { active.btn.classList.remove('sc-act'); active = null; } pad.hidden = true; document.body.classList.remove('k-padopen'); }
  function padFor(p) {
    pad.innerHTML = '';
    var rows = el('div', 'k-rows');
    function row(chars) { var r = el('div', 'k-row'); for (var i = 0; i < chars.length; i++) r.appendChild(key(chars[i])); rows.appendChild(r); return r; }
    function key(ch) { var k = el('button', 'k-key', ch); k.type = 'button'; k.addEventListener('click', function () { type(ch); }); return k; }
    var letters = p && p.letters ? p.letters : '';
    var caps = p && p.upper && !p.lower;
    if (p && p.digits) row('1234567890'.split(''));
    if (letters) {
      var ls = letters.split(''), per = Math.ceil(ls.length / 3);
      for (var i = 0; i < ls.length; i += per) row(ls.slice(i, i + per).map(function (c) { return (caps || upper) ? c.toLocaleUpperCase(LOC) : c; }));
    }
    var last = el('div', 'k-row');
    if (p && p.extra) for (var j = 0; j < p.extra.length; j++) last.appendChild(key(p.extra.charAt(j)));
    if (letters && p.upper && p.lower) {
      var sh = el('button', 'k-key k-wide k-fn', upper ? 'abc' : 'ABC'); sh.type = 'button';
      sh.addEventListener('click', function () { upper = !upper; padFor(p); }); last.appendChild(sh);
    }
    if (p && p.space) { var sp = el('button', 'k-key k-wide k-fn', '␣'); sp.type = 'button'; sp.setAttribute('aria-label', T.space); sp.addEventListener('click', function () { type(' '); }); last.appendChild(sp); }
    var er = el('button', 'k-key k-wide k-fn'); er.type = 'button'; er.innerHTML = ICON.erase; er.setAttribute('aria-label', T.erase); er.addEventListener('click', erase); last.appendChild(er);
    var ok = el('button', 'k-key k-wide k-ok', T.ok); ok.type = 'button'; ok.addEventListener('click', closePad); last.appendChild(ok);
    rows.appendChild(last);
    pad.appendChild(rows);
  }
  function openPad(box) {
    if (active) active.btn.classList.remove('sc-act');
    active = box; box.btn.classList.add('sc-act');
    upper = false; padFor(box.pad);
    pad.hidden = false;
    document.body.classList.add('k-padopen');
    document.body.style.setProperty('--pad-h', (pad.offsetHeight + 16) + 'px');
    var r = box.btn.getBoundingClientRect();
    if (r.bottom > window.innerHeight - pad.offsetHeight - 12 || r.top < 80) window.scrollBy(0, r.bottom - (window.innerHeight - pad.offsetHeight - 24));
  }
  function setText(box, v) {
    box.set(v); box.btn.textContent = v;
    box.btn.setAttribute('aria-label', v || '…');
    save();
  }
  function type(ch) { if (!active) return; var v = active.get(); if (v.length >= 12) return; setText(active, v + ch); }
  function erase() { if (!active) return; var v = active.get(); setText(active, v.slice(0, -1)); }
  document.addEventListener('keydown', function (e) {
    if (!active || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Backspace') { erase(); e.preventDefault(); return; }
    if (e.key === 'Enter' || e.key === 'Escape') { closePad(); e.preventDefault(); return; }
    if (e.key && e.key.length === 1) { type(e.key); e.preventDefault(); }
  });

  /* ---- one card: its markup in a shadow root, scaled to the room, the boxes and choices laid over it ---- */
  function cardView(look, store, padSpec, room) {
    var s = Math.min(1, room / (look.w + 8));
    var wrap = el('div', 'k-card');
    var host = el('div');
    host.style.width = Math.round(look.w * s) + 'px'; host.style.height = Math.round(look.h * s) + 'px';
    wrap.appendChild(host);
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var styles = '<style>' + cardCss + '</style>' + facesToPage((look.styles || []).join(''));
    root.innerHTML = styles + '<div class="sc-in" style="width:' + look.w + 'px;height:' + look.h + 'px;grid-template-columns:' + look.w + 'px;grid-auto-rows:' + look.h + 'px;transform:scale(' + s + ')">' + look.html + '<div class="sc-ov"></div></div>';
    var inner = root.querySelector('.sc-in'), ov = root.querySelector('.sc-ov');
    function place() {
      ov.innerHTML = '';
      var base = inner.getBoundingClientRect();
      function at(e, b) { var r = e.getBoundingClientRect(); b.style.left = ((r.left - base.left) / s) + 'px'; b.style.top = ((r.top - base.top) / s) + 'px'; b.style.width = (r.width / s) + 'px'; b.style.height = (r.height / s) + 'px'; return r; }
      var round = function (e, r) { var t = (e.tagName || '').toLowerCase(); return t === 'circle' || t === 'ellipse' || (r.width > 0 && Math.abs(r.width - r.height) / r.width < 0.12 && /round|circle|bubble/.test(e.getAttribute('class') || '')); };
      var ws = root.querySelectorAll('[data-sc-w]');
      for (var i = 0; i < ws.length; i++) (function (e) {
        var k = +e.getAttribute('data-sc-w');
        if (typeof store[k] !== 'string') store[k] = '';
        var b = document.createElement('button'); b.type = 'button'; b.className = 'sc-w';
        var r = at(e, b);
        if (round(e, r)) b.className += ' sc-round';
        b.style.fontSize = Math.max(16, Math.min(r.height / s * 0.62, 44)) + 'px';
        var box = { btn: b, pad: padSpec, get: function () { return store[k]; }, set: function (v) { store[k] = v; } };
        b.textContent = store[k]; b.setAttribute('aria-label', store[k] || '…');
        b.addEventListener('click', function () { openPad(box); });
        ov.appendChild(b);
      })(ws[i]);
      var os = root.querySelectorAll('[data-sc-o]');
      for (var j = 0; j < os.length; j++) (function (e) {
        var gi = e.getAttribute('data-sc-o').split(':'), g = +gi[0], o = +gi[1];
        if (!(store[g] instanceof Array)) store[g] = [];
        var b = document.createElement('button'); b.type = 'button'; b.className = 'sc-o';
        var r = at(e, b);
        if (round(e, r)) b.className += ' sc-round';
        var on = function () { return store[g].indexOf(o) >= 0; };
        var show = function () { b.classList.toggle('sc-on', on()); b.setAttribute('aria-pressed', on() ? 'true' : 'false'); };
        b.setAttribute('aria-label', (e.textContent || '').trim() || (e.querySelector && e.querySelector('img') ? '◯' : '◯'));
        show();
        b.addEventListener('click', function () { closePad(); var i2 = store[g].indexOf(o); if (i2 >= 0) store[g].splice(i2, 1); else store[g].push(o); show(); save(); });
        ov.appendChild(b);
      })(os[j]);
    }
    return { node: wrap, place: place, root: root };
  }

  /* ---- one part ---- */
  function partView() {
    partShown = true;
    closePad(); clear();
    var sec = F.sections[at], showAlt = !!altOn[sec.part];
    dots.innerHTML = '';
    for (var d = 0; d < F.sections.length; d++) { var li = el('li', d === at ? 'k-on' : d < at ? 'k-seen' : ''); dots.appendChild(li); }
    dots.setAttribute('aria-label', T.partOf.replace('{n}', at + 1).replace('{m}', F.sections.length));
    var h = el('p', 'k-instr'); h.appendChild(el('span', 'k-num', String(at + 1))); h.appendChild(el('span', null, sec.instruction)); view.appendChild(h);
    var html = sec.cards.map(function (c) { return c.html; }).join('');
    var writes = /data-sc-w=/.test(showAlt ? sec.alt.html : html), taps = /data-sc-o=/.test(showAlt ? sec.alt.html : html);
    view.appendChild(el('p', 'k-hint', writes && !taps ? T.hintWrite : taps && !writes ? T.hintTap : writes ? T.hintWrite + ' ' + T.hintTap : ''));
    var grid = el('div', 'k-cards'); view.appendChild(grid);
    var room = Math.min(view.clientWidth || window.innerWidth - 32, 1008);
    var perRow = Math.max(1, Math.min(sec.perRow || 1, Math.floor((room + 16) / ((sec.w || 300) * 0.8 + 42)) || 1));
    var each = perRow > 1 ? (room - 16 * (perRow - 1)) / perRow : room;
    var views = [];
    if (showAlt) {
      if (!altAns[sec.part]) altAns[sec.part] = [];
      views.push(cardView({ html: sec.alt.html, w: sec.alt.w, h: sec.alt.h, styles: sec.styles }, altAns[sec.part], sec.alt.pad || sec.pad, room));
    } else {
      if (!ans[at]) ans[at] = [];
      for (var i = 0; i < sec.cards.length; i++) {
        if (!ans[at][i]) ans[at][i] = [];
        var c = sec.cards[i];
        views.push(cardView({ html: c.html, w: c.w, h: c.h, styles: sec.styles }, ans[at][i], sec.pad, each));
      }
    }
    for (var v = 0; v < views.length; v++) grid.appendChild(views[v].node);
    var foot = el('div', 'k-foot');
    if (at > 0 && F.family !== 'placement') { var bk = el('button', 'k-btn k-back'); bk.type = 'button'; bk.innerHTML = ICON.prev; bk.appendChild(el('span', null, T.back)); bk.addEventListener('click', function () { at--; save(); partView(); window.scrollTo(0, 0); }); foot.appendChild(bk); }
    var last = at === F.sections.length - 1;
    var go = el('button', 'k-btn k-go'); go.type = 'button';
    go.appendChild(el('span', null, last ? T.finish : T.next));
    if (!last) go.insertAdjacentHTML('beforeend', ICON.next);
    go.addEventListener('click', function () { forward(go); });
    foot.appendChild(go);
    view.appendChild(foot);
    var placeAll = function () { for (var k = 0; k < views.length; k++) views[k].place(); };
    placeAll();
    /* the pictures and the fonts of a card can change where its boxes sit: lay the buttons again once they are in */
    for (var k2 = 0; k2 < views.length; k2++) { var imgs = views[k2].root.querySelectorAll('img'); for (var q = 0; q < imgs.length; q++) if (!imgs[q].complete) imgs[q].addEventListener('load', placeAll); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeAll);
    save();
  }

  /* the answers of a part as the server reads them: per card, per box (a box never tapped is an empty one) */
  function answersOf(i) {
    var sec = F.sections[i];
    return sec.cards.map(function (c, ci) {
      var n = count(c.html), got = (ans[i] || [])[ci] || [];
      var out = []; for (var b = 0; b < n.length; b++) out.push(n[b] === 'w' ? (typeof got[b] === 'string' ? got[b] : '') : (got[b] instanceof Array ? got[b] : []));
      return out;
    });
  }
  function altOf(part) {
    var sec = null; for (var i = 0; i < F.sections.length; i++) if (F.sections[i].part === part) sec = F.sections[i];
    var n = count(sec.alt.html), got = altAns[part] || [], out = [];
    for (var b = 0; b < n.length; b++) out.push(n[b] === 'w' ? (typeof got[b] === 'string' ? got[b] : '') : (got[b] instanceof Array ? got[b] : []));
    return out;
  }
  /* the boxes of a card, in order: 'w' a box to write in, 'c' a choice */
  function count(html) {
    var kinds = [], re = /data-sc-(w|o)="(\\d+)/g, mm;
    while ((mm = re.exec(html))) { var k = +mm[2]; kinds[k] = mm[1] === 'w' ? 'w' : 'c'; }
    for (var i = 0; i < kinds.length; i++) if (!kinds[i]) kinds[i] = 'w';
    return kinds;
  }

  var sending = false;
  function forward(btn) {
    if (sending) return;
    closePad();
    var last = at === F.sections.length - 1;
    if (F.family === 'placement') {
      var sec = F.sections[at], step = { part: sec.part, responses: answersOf(at) };
      if (altOn[sec.part]) step.alt = altOf(sec.part);
      sending = true; btn.disabled = true;
      api('/api/class/check', { token: token, step: step }, function (status, j) {
        sending = false; btn.disabled = false;
        if (status !== 200 || !j || !j.next) { if (j && j.done) { finishCard(j.back); return; } failed(partView); return; }
        if (j.next === 'other') { altOn[sec.part] = true; save(); partView(); window.scrollTo(0, 0); return; }
        if (j.next === 'stop' || last) { send(at); return; }
        at++; save(); partView(); window.scrollTo(0, 0);
      });
      return;
    }
    if (!last) { at++; save(); partView(); window.scrollTo(0, 0); return; }
    send(at);
  }
  /* the end: every part on screen (a placement check: nothing after the step it stopped at) */
  function send(upTo) {
    var responses = [], alts = {};
    for (var i = 0; i < F.sections.length; i++) responses.push(i <= upTo ? answersOf(i) : null);
    for (var p in altOn) if (altOn[p]) alts[p] = altOf(+p);
    sending = true;
    message(ICON.done, T.loading, '');
    api('/api/class/report', { token: token, responses: responses, alts: alts }, function (status, j) {
      sending = false;
      if (status === 200 && j && j.done) { finishCard(j.back); return; }
      message(ICON.teacher, T.error, '', T.finish, function () { send(upTo); });
    });
  }

  function load() {
    clear(); view.appendChild(el('p', 'k-note', T.loading));
    if (!token) { message(ICON.teacher, T.notOpen, T.askTeacher); return; }
    api('/api/class/check', { token: token }, function (status, j) {
      if (status === 200 && j && j.done) { finishCard(j.back); return; }
      if (status === 200 && j && j.inactive) { message(ICON.teacher, T.notOpen, T.askTeacher); return; }
      if (status !== 200 || !j || !j.sections || !j.sections.length) { if (status === 404 || status === 409) { message(ICON.teacher, T.notOpen, T.askTeacher); return; } failed(load); return; }
      F = j;
      document.title = j.title;
      prepareCss(); restore(); partView();
    });
  }
  var rt = 0;
  window.addEventListener('resize', function () { if (!F || !F.sections) return; clearTimeout(rt); rt = setTimeout(function () { if (!active && partShown) partView(); }, 200); });
  load();
})();
`;

/** the check page document (the same for every check; `locale` is the check's language: its words and lang="") */
export function checkPageHtml(locale: string): string {
  const loc = CHECK_STRINGS[locale] ? locale : 'en';
  const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');
  const home = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M6 10v9.5h12V10"/></svg>';
  return '<!doctype html>\n<html lang="' + loc + '">\n<head>\n<meta charset="utf-8">\n'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + '<meta name="robots" content="noindex, nofollow">\n'
    + '<meta name="referrer" content="no-referrer">\n'
    + '<title>LessonCraftStudio</title>\n<link rel="icon" href="data:,">\n'
    + '<style>' + CSS + '</style>\n</head>\n<body>\n'
    + '<header class="k-top"><a id="k-home" class="k-home" href="/">' + home + '</a><ol id="k-dots" class="k-dots"></ol><span class="k-spacer"></span></header>\n'
    + '<main><div id="k-view" aria-live="polite"></div></main>\n'
    + '<footer class="k-foot2"><a id="k-privacy" href="/' + loc + '/privacy#classes" target="_blank" rel="noopener">' + (CHILD_STRINGS[loc] || CHILD_STRINGS.en).privacy + '</a></footer>\n'
    + '<div id="k-pad" class="k-pad" hidden></div>\n'
    + '<script>' + SCRIPT.replace('__STRINGS__', () => json(CHECK_STRINGS)).replace('__BACK__', () => json(CLASS_BACK_LABEL)).replace('__OVERLAY__', () => json(OVERLAY_CSS)) + '</script>\n</body>\n</html>\n';
}
