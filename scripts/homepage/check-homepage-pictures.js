#!/usr/bin/env node
/**
 * No card of a homepage without its picture, in any language (operator 2026-12-21: the "Lernkontrollen" card of the
 * German homepage hung an empty frame, and not for the first time). It reads the FINISHED page, not the data behind it,
 * so it does not matter why a picture is missing:
 *   1. every picture frame (.hv10-work-frame) of the homepage holds a picture
 *   2. every <img> of the homepage has an address that answers 200 with an image
 *
 *   node scripts/homepage/check-homepage-pictures.js --release=<dir>   deploy.sh, BEFORE the switch: starts the new
 *                                                      release on 127.0.0.1:3098 (not public), checks it, stops it
 *   node scripts/homepage/check-homepage-pictures.js --port=3000       a server that is already running
 *   --poison   the check must refuse a frame whose picture was taken out, and a picture that does not exist
 * SERVER: pictures nginx serves itself (/teaching-looks, /samples, …) are asked of nginx on this machine; one it does
 * not have may still come with the new release, so the release is asked next.
 */
'use strict';
const http = require('http');
const https = require('https');
const { spawn } = require('child_process');
const path = require('path');
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const HOST = 'www.lessoncraftstudio.com';
const REL = arg('release');
const PORT = Number(arg('port') || (REL ? 3098 : 3000));

function get(opts, tls) {
  return new Promise((done) => {
    const req = (tls ? https : http).request({ host: '127.0.0.1', method: 'GET', timeout: 60000, ...opts, headers: { Host: HOST, 'X-Forwarded-Proto': 'https', ...(opts.headers || {}) } }, (res) => {
      const parts = []; res.on('data', (c) => parts.push(c)); res.on('end', () => done({ status: res.statusCode, type: String(res.headers['content-type'] || ''), body: Buffer.concat(parts) }));
    });
    req.on('timeout', () => req.destroy(new Error('timeout'))); req.on('error', (e) => done({ status: 0, type: '', body: Buffer.alloc(0), error: e.message })); req.end();
  });
}
const seen = new Map();
async function pictureAnswers(src) {
  if (!seen.has(src)) seen.set(src, (async () => {
    const good = (r) => r.status === 200 && /^image\//.test(r.type) && r.body.length > 100;
    if (good(await get({ port: 443, path: src, servername: HOST, rejectUnauthorized: false }, true))) return true;
    return good(await get({ port: PORT, path: src }));
  })());
  return seen.get(src);
}
const text = (s) => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);

/** the problems of one homepage */
async function problems(loc, html) {
  const out = [];
  const frames = [...html.matchAll(/<span class="hv10-work-frame[^"]*"[^>]*>/g)];
  if (!frames.length) out.push('no picture frame found: the page has changed, this check must follow it');
  for (const m of frames) {
    const rest = html.slice(m.index + m[0].length);
    if (/^\s*<\/span>/.test(rest)) out.push('an EMPTY picture frame on the card "' + text(rest.slice(0, 600)) + '"');
  }
  const srcs = new Set();
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const src = (/\ssrc="([^"]*)"/.exec(m[0]) || [])[1];
    if (!src) { out.push('an <img> without an address: ' + m[0].slice(0, 120)); continue; }
    if (src.startsWith('data:')) continue;
    const u = src.replace(/&amp;/g, '&').replace(/^https:\/\/www\.lessoncraftstudio\.com/, '');
    if (u.startsWith('/')) srcs.add(u); else out.push('a picture from another site: ' + src);
  }
  for (const src of srcs) if (!(await pictureAnswers(src))) out.push('the picture ' + src + ' does not answer');
  return { out, frames: frames.length, pictures: srcs.size };
}

async function main() {
  let bad = 0, frames = 0, pictures = 0, sample = null;
  for (const loc of LOCALES) {
    let r = await get({ port: PORT, path: '/' + loc });
    if (r.status !== 200) r = await get({ port: PORT, path: '/' + loc });
    if (r.status !== 200) { console.log('FAIL  /' + loc + ' answered ' + (r.status || r.error)); bad++; continue; }
    const html = r.body.toString('utf8').replace(/<script\b[\s\S]*?<\/script>/g, '');
    const p = await problems(loc, html);
    for (const x of p.out) { console.log('FAIL  /' + loc + ': ' + x); bad++; }
    frames += p.frames; pictures += p.pictures; sample = sample || html;
  }
  if (process.argv.includes('--poison') && sample) {
    const noPicture = sample.replace(/(<span class="hv10-work-frame[^"]*"[^>]*>)\s*<img\b[^>]*>/, '$1');
    const wrong = sample.replace(/<img\b([^>]*?)\ssrc="[^"]*"/, '<img$1 src="/teaching-looks/zz/not-there.webp"');
    const a = (await problems('poison', noPicture)).out.some((x) => /EMPTY/.test(x)), b = (await problems('poison', wrong)).out.some((x) => /not-there/.test(x));
    if (!a || !b) { console.log('FAIL  the check did not notice ' + (!a ? 'an empty frame' : 'a picture that does not exist')); bad++; }
  }
  console.log(bad ? bad + ' problem(s) on the homepages' : 'homepage pictures: ' + LOCALES.length + ' languages, ' + frames + ' frames filled, ' + pictures + ' pictures answer');
  return bad ? 1 : 0;
}

(async () => {
  let child = null;
  const stop = () => { if (child) { try { process.kill(-child.pid, 'SIGKILL'); } catch { /* already gone */ } child = null; } };
  process.on('exit', stop); process.on('SIGINT', () => process.exit(1)); process.on('SIGTERM', () => process.exit(1));
  if (REL) {
    if ((await get({ port: PORT, path: '/en' })).status) { console.log('FAIL  something already listens on :' + PORT); process.exit(1); }
    // -H localhost (it listens on 127.0.0.1 only): with -H 127.0.0.1 Next sends every page request back to itself → 500
    child = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT), '-H', 'localhost'], { cwd: path.resolve(REL), env: { ...process.env, NODE_ENV: 'production' }, detached: true, stdio: 'ignore' });
    let up = false;
    for (let i = 0; i < 90 && !up; i++) { await new Promise((r) => setTimeout(r, 1000)); up = (await get({ port: PORT, path: '/api/health/database' })).status === 200; }
    if (!up) { console.log('FAIL  the new release did not start on :' + PORT); process.exit(1); }
  }
  const code = await main();
  stop(); process.exit(code);
})();
