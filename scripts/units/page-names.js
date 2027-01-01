#!/usr/bin/env node
/**
 * The title a worksheet of a lesson prints, where its copy carries another title than its type ("Bakery Swirls", not "The
 * Spiral Gallery"): mazes, tracing pages, stories. Reads the first line of the live printable of every page of the units
 * whose live heading differs from the name the lesson uses, and writes scripts/units/page-names.json, which
 * scripts/units/assemble.js uses for every page without a label of its own in the definition.
 *
 *   node scripts/units/page-names.js --loc=nl      then assemble.js --loc=nl again   (2026-12-24)
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const REPO = path.join(__dirname, '..', '..');
const loc = ((process.argv.find((a) => a.startsWith('--loc=')) || '--loc=en').split('=')[1]);
const OUT = path.join(__dirname, 'page-names.json');
const KEY = path.join(os.homedir(), '.ssh', 'id_ed25519'), HOST = 'root@65.108.5.250';
const all = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { $comment: 'written by scripts/units/page-names.js', names: {} };
const strings = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'), 'utf8'));
const letters = (s) => String(s).normalize('NFC').toLowerCase().replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N}]/gu, '');
const { units } = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'units', 'units.' + loc + '.json'), 'utf8'));
const type = new Map();
for (const u of units) for (const l of u.lessons) for (const p of l.paper || []) type.set(p.core, p.type);
const own = (id) => { const s = strings[id]; return s ? s.printTitle || s.title : ''; };
const cores = [...type.keys()];
const js = 'const fs=require("fs");for(const s of fs.readFileSync(0,"utf8").split("\\n").filter(Boolean)){let h="";try{h=((fs.readFileSync("/var/www/lcs-media/decks/' + loc + '/"+s+"/deck.html","utf8").slice(0,80000).match(/<h1[^>]*>([\\s\\S]*?)<\\/h1>/)||[])[1]||"").replace(/\\s+/g," ")}catch(e){}console.log(s+"\\t"+h)}';
const heads = cp.execFileSync('ssh', ['-i', KEY, HOST, 'node -e "eval(Buffer.from(\'' + Buffer.from(js).toString('base64') + '\',\'base64\').toString())"'], { input: cores.join('\n') + '\n', maxBuffer: 1 << 27 }).toString().trim().split('\n').map((x) => x.split('\t'));
const look = heads.filter(([s, h]) => h && !/\{/.test(own(type.get(s))) && !letters(h).includes(letters(own(type.get(s))))).map(([s]) => s);
const plain = (x) => String(x || '').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/<[^>]*>/g, '');
const headOf = new Map(heads);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'page-names-'));
const names = {};
if (look.length) {
  const tar = cp.execFileSync('ssh', ['-i', KEY, HOST, 'cd /var/www/lcs-media/decks/' + loc + ' && tar -chf - -T -'], { input: look.map((s) => s + '/' + s + '-printable.pdf').join('\n') + '\n', maxBuffer: 1 << 30 });
  cp.execFileSync('tar', ['-xf', '-'], { cwd: dir, input: tar });
}
for (const s of look) {
  const f = path.join(dir, s, s + '-printable.pdf');
  if (!fs.existsSync(f)) continue;
  const t = cp.execFileSync('pdftotext', ['-enc', 'UTF-8', '-l', '1', f, '-']).toString().split(/Name:|Namn:|Prénom ?:|Naam:|Navn:|Nome:|Nombre:|Nimi:|\n\s*\n/)[0].replace(/\s+/g, ' ').trim();
  // a title of two lines ends here after the first: the page's heading has all of it
  const h = plain(headOf.get(s)).split(/ [\u2014\u2013] /)[0].trim();
  let name = letters(h).startsWith(letters(t)) ? h : t;
  if (loc === 'fr' || loc === 'it') name = name.replace(/'/g, '\u2019');
  if (/[:,]$/.test(name) || !letters(h).startsWith(letters(t))) console.log('  look: ' + s + ' | prints "' + t + '" | heading "' + h + '"');
  if (/[:,]$/.test(name)) continue;
  if (t && name.length < 90 && letters(name) !== letters(own(type.get(s)))) names[s] = name;
}
fs.rmSync(dir, { recursive: true, force: true });
all.names[loc] = Object.fromEntries(Object.keys(names).sort().map((k) => [k, names[k]]));
fs.writeFileSync(OUT, JSON.stringify(all, null, 1) + '\n');
console.log(loc + ': ' + cores.length + ' pages, ' + look.length + ' read, ' + Object.keys(names).length + ' with a title of their own');
