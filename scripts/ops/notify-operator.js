#!/usr/bin/env node
/**
 * notify-operator.js — e-mail an alert to the operator from server scripts (deploy.sh, payment-monitor.js).
 *
 * Until 2026-12-03 the server's alerts went only to /var/log/lcs-alerts.log, which nobody reads (892 lines). This
 * sends them to EMAIL_REPLY_TO (support@ → the operator's Gmail) over the site's own SMTP settings, in plain words.
 *
 * De-duplicated by KEY: an alert that is still open is sent again at most every 6 hours, and when the condition
 * clears (`clear(key)` / --clear=<key>) one "back to normal" e-mail follows. State: /var/lib/lcs-alerts/state.json.
 * Every call also appends one line to /var/log/lcs-alerts.log.
 *
 * Needs the SMTP env (EMAIL_PROVIDER, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_SECURE, EMAIL_REPLY_TO):
 * callers source frontend/.env.production first.
 *
 * CLI:
 *   node scripts/ops/notify-operator.js --key=payment-canary --subject="..." --line="..." [--line="..."]
 *   node scripts/ops/notify-operator.js --clear=payment-canary --subject="The payment canary passes again"
 *   node scripts/ops/notify-operator.js --test      (one test e-mail, no de-duplication)
 * Exit 0 = sent / suppressed as a repeat / nothing to clear; 1 = could not send.
 */
const fs = require('fs');
const path = require('path');

const STATE_DIR = process.env.LCS_ALERT_STATE_DIR || '/var/lib/lcs-alerts';
const STATE_FILE = path.join(STATE_DIR, 'state.json');
const LOG_FILE = process.env.LCS_ALERT_LOG || '/var/log/lcs-alerts.log';
const RESEND_MS = 6 * 3600 * 1000;

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function saveState(state) {
  try {
    fs.mkdirSync(STATE_DIR, { recursive: true });
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
  } catch (e) {
    console.error(`notify-operator: could not save state (${e.message})`);
  }
}

function logLine(text) {
  try {
    fs.appendFileSync(LOG_FILE, `${new Date().toISOString()} ${text}\n`);
  } catch {
    /* the log is a convenience */
  }
}

function nodemailer() {
  return require(path.resolve(__dirname, '..', '..', 'frontend', 'node_modules', 'nodemailer'));
}

async function sendMail(subject, lines) {
  const to = process.env.EMAIL_REPLY_TO || 'support@lessoncraftstudio.com';
  if ((process.env.EMAIL_PROVIDER || 'console') === 'console' || !process.env.SMTP_HOST) {
    throw new Error('no SMTP settings in the environment (source frontend/.env.production first)');
  }
  const transporter = nodemailer().createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: process.env.SMTP_USER || '', pass: process.env.SMTP_PASSWORD || '' },
  });
  const fromEmail = process.env.SMTP_FROM_EMAIL || process.env.EMAIL_FROM_ADDRESS || 'noreply@lessoncraftstudio.com';
  const fromName = process.env.SMTP_FROM_NAME || process.env.EMAIL_FROM_NAME || 'LessonCraftStudio';
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const linkify = (v) => esc(v).replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>');
  // 2026-12-24: the SEO watch uses the same mail; its hint is not the payments runbook, and its weekly report is not red
  const seo = subject.includes('Google visibility');
  const hint = seo ? 'Claude can do every step for you (scripts/seo/seo-watch.js).' : 'What each alert means and what to do: docs/ops/payments-runbook.md (Claude can do every step for you).';
  const info = await transporter.sendMail({
    from: `${fromName} <${fromEmail}>`,
    to,
    subject: `[LCS] ${subject}`,
    text: `${subject}\n\n${lines.join('\n\n')}\n\n${hint}\n`,
    html:
      `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#222;line-height:1.5">` +
      `<h2 style="color:${seo && subject.includes('week in short') ? '#1E5B4F' : '#B3261E'};margin:0 0 12px">${esc(subject)}</h2>` +
      lines.map((l) => `<p style="margin:0 0 10px">${linkify(l)}</p>`).join('') +
      `<p style="color:#666;font-size:13px;margin-top:18px">Sent by the website's server checks. ${hint}</p>` +
      `</body></html>`,
  });
  return info && info.response;
}

/** Send an alert unless the same key was sent less than 6 hours ago. Returns 'sent' | 'repeat'. Throws when it cannot send. */
async function notify({ key, subject, lines }) {
  const state = loadState();
  const now = Date.now();
  const open = state[key];
  logLine(`[ALERT ${key}] ${subject} :: ${lines.join(' | ')}`);
  if (open && now - open.lastSent < RESEND_MS) {
    open.lastSeen = now;
    open.count = (open.count || 1) + 1;
    saveState(state);
    return 'repeat';
  }
  const firstSeen = open ? open.firstSeen : now;
  const extra = open ? [`(Still happening since ${new Date(firstSeen).toISOString().slice(0, 16).replace('T', ' ')} UTC.)`] : [];
  await sendMail(subject, [...lines, ...extra]);
  state[key] = { subject, firstSeen, lastSent: now, lastSeen: now, count: (open && open.count) || 1 };
  saveState(state);
  return 'sent';
}

/** The condition behind `key` is gone: one "back to normal" e-mail if it had been alerted. Returns 'cleared' | 'none'. */
async function clear(key, subject) {
  const state = loadState();
  const open = state[key];
  if (!open) return 'none';
  logLine(`[CLEAR ${key}] ${subject || 'back to normal'}`);
  await sendMail(subject || `Back to normal: ${open.subject}`, [
    `This problem has gone away by itself: "${open.subject}".`,
    `It was first seen ${new Date(open.firstSeen).toISOString().slice(0, 16).replace('T', ' ')} UTC. Nothing more to do.`,
  ]);
  delete state[key];
  saveState(state);
  return 'cleared';
}

module.exports = { notify, clear, sendMail };

if (require.main === module) {
  const args = process.argv.slice(2);
  const get = (name) => {
    const a = args.find((x) => x.startsWith(`--${name}=`));
    return a ? a.slice(name.length + 3) : null;
  };
  const lines = args.filter((x) => x.startsWith('--line=')).map((x) => x.slice(7));
  (async () => {
    if (args.includes('--test')) {
      const r = await sendMail('Test alert from the website', ['This is a test of the alert e-mails. If you read this, alerts reach you. Nothing to do.']);
      console.log(`notify-operator: test e-mail sent (${r})`);
      return;
    }
    if (get('clear')) {
      console.log(`notify-operator: ${await clear(get('clear'), get('subject'))}`);
      return;
    }
    const key = get('key');
    const subject = get('subject');
    if (!key || !subject) {
      console.error('usage: notify-operator.js --key=<key> --subject="..." --line="..." | --clear=<key> | --test');
      process.exit(2);
    }
    console.log(`notify-operator: ${await notify({ key, subject, lines })}`);
  })().catch((e) => {
    console.error(`notify-operator: could not send (${e.message})`);
    logLine(`[SEND-FAILED] ${e.message}`);
    process.exit(1);
  });
}
