/** _fi-units-world-3-checks-figs.js: the pictures of the check cards of the 3. luokka units of ympäristöoppi, yhteiskunta and katsomusaineet (fi.units-world-3-checks.js):
 *    s:<name>  a picture string of _fi-world-3s-kit.js ('s:~kivi-1', 's:n3:mag-nz', 's:su/bjork') · y:<name> the same of _fi-world-3y-kit.js ·
 *    tk:<head>,<head>;<word>,<n>;… a small table */
'use strict';
const INK = '#3A3530';
const s3 = () => require('./_fi-world-3s-kit.js'), y3 = () => require('./_fi-world-3y-kit.js'), sv = () => require('./_sv-world-1-kit.js');
const of = (p) => (p[0] === 's' ? s3() : y3()).fig(p.slice(2));
/** a table of two columns; what stands in it is the pupil's to read, so it is text and no picture */
const tk = (s) => { const R = s.split(';').map((r) => r.split(',')), td = 'border:1.6px solid ' + INK + ';padding:1px 12px;text-align:center'; return `<table style="border-collapse:collapse;font:800 14.5px/1.35 Nunito,sans-serif;color:${INK};background:#FFFDF8">` + R.map((r, i) => '<tr>' + r.map((x) => `<${i ? 'td' : 'th'} style="${td}${i ? '' : ';background:#F1E9D8'}">${x}</${i ? 'td' : 'th'}>`).join('') + '</tr>').join('') + '</table>'; };
const OWN = { tk };
const own = (p) => { const i = p.indexOf(':'); return i > 1 && OWN[p.slice(0, i)] ? [p.slice(0, i), p.slice(i + 1)] : null; };
const pic = (p, px) => { const m = own(p); if (m) return OWN[m[0]](m[1], px); if (/^[sy]:/.test(p)) return sv().fig(of(p), px); throw new Error('unknown figure ' + p); };
const wide = (p) => (own(p) ? false : sv().isScene(of(p)));
module.exports = { pic, wide, top: (p) => /^tk:/.test(p) };
