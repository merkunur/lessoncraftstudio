/**
 * _no-world-2-tells.js: what a clever child reads off a sheet of batch no-world-2 without knowing the subject (native review of 2026-12-22).
 * longest: is the right one of three options the longest; TELL: the answer stands in its own item or in another task of the sheet;
 * nyTre: the closed items of level 3 that levels 1 and 2 never ask. READ: the finds the author read one by one and that give nothing away.
 */
'use strict';
const { low } = require('./_no-world-2-read.js');
const STOP=new Set('dans eller ikke alle barn barnet noen over under etter være blir fordi hvor hvem hvilken hvilke hvilket hvordan hvorfor denne dette disse skal kan kunne ville slik også bare mange veldig sine hans hennes deres'.split(' '));
const st=s=>(low(s).replace(/#.*/,'').match(/[a-zæøåé]{3,}/g)||[]).filter(w=>w.length>3&&!STOP.has(w)).map(w=>w.replace(/(ene|en|et|er|a|e)$/,''));
const has=(S,K)=>K.length>0&&K.every(w=>S.some(x=>x===w||(w.length>4&&x.startsWith(w))||(x.length>4&&w.startsWith(x))));
/** the answer stands in its own item, or in another task of the sheet that speaks of the same thing; a wrong option that stands there as well makes it no tell */
function TELL(p,it){if(it.multi||!it.key||/^(eget svar|ja|nei|sant|usant|-?\d+ (liter|uker|min|cm|kr|år))$/.test(it.key)||!['ask','letters','gap','fill','sort'].includes(it.kind))return null;
 const W=it.opts.filter(o=>!o.right).map(o=>st(o.w)),all=st(it.key),k=all.filter(w=>!W.some(x=>x.includes(w))),q=st(it.t||'');if(!k.length)return null;
 const only=(T)=>has(T,k)&&!W.some(w=>has(T,w.filter(x=>!all.includes(x))));
 if(it.kind!=='sort'&&only(q))return 'OWN '+it.kind+': '+it.t+' => '+it.key;if(it.kind==='sort')return only(q)?'OWN sort: '+it.t+' => '+it.key:null;
 for(const o of p.items){if(o===it||o.part===it.part&&(it.kind!=='ask'))continue;const T=o.multi?o.opts.map(z=>z.w).join(' ¶ '):(o.t||'')+(['tf','ask','match'].includes(o.kind)?' '+o.key:'');const S=st(T);
  const sh=q.filter(w=>S.some(x=>x===w||(w.length>4&&x.startsWith(w)))&&!k.includes(w));if(only(S)&&sh.length>=(it.opts.length?1:2))return 'SHEET '+it.kind+': '+it.t+' => '+it.key+'  <<  '+o.kind+': '+T}
 return null}

const longest = (it) => { const r = it.opts.find((o) => o.right); return !!r && r.w.length > Math.max(...it.opts.filter((o) => !o.right).map((o) => o.w.length)); };
/** the closed items of a page, as the child meets them */
const lukket = (p) => p.items.filter((it) => !/^(eget svar|)$/.test(it.key) || it.multi).flatMap((it) => (it.multi ? it.opts.map((o) => o.w) : [(it.t || it.pic) + (it.kind === 'match' ? '|' + it.key : '')])).map(low);
const nyTre = (three, seen) => { const c = lukket(three); return [c.filter((x) => !seen.has(x)).length, c.length]; };
/* the same place or illness is the answer of two situations; the word that the answer shares with the question stands in the wrong options as well, or decides nothing */
const READ = {
  'G3-712': /=> feltsjiktet/, 'G2-133': /=> forkjølelse/, 'G2-904': /=> (tannlegen|fastlegen)/, 'G2-902': /Hvor mange grader/, 'G2-700': /=> nederst/, 'G2-601': /=> så blomster/, 'G2-596': /Smøret er mykt/,
  'G2-744': /bred skål/, 'G2-903': /Karsen i skapet er 8 cm/, 'G2-747': /stemme hemmelig/, 'G2-810': /(leke med en annen i dag|uenige om hvilken lek)/, 'G3-040': /bodd lengst/, 'G2-748': /for liten til å leke/,
};
const tells = (p) => p.items.map((it) => TELL(p, it)).filter((x) => x && !(READ[p.id] && READ[p.id].test(x)));
module.exports = { TELL, longest, lukket, nyTre, tells, READ };
