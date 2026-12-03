#!/usr/bin/env node
/**
 * payment-contract.test.js — the payment system's wiring, read from the files themselves (deploy.sh, pre-build).
 *
 * Most deploys change content, not payments. This catches an UNRELATED edit that would quietly break taking money,
 * each check naming the file and the reason in plain words:
 *   1. middleware   — the site middleware must never run on /api (it would redirect Stripe's webhook calls).
 *   2. cloudflare   — the "skip bot checks for payment webhooks" rule exists, covers /api/webhooks/, skips every
 *                     bot / rate-limit / managed check, and comes before every block or challenge rule.
 *   3. schema       — the database fields the payment code reads and writes still exist, with their unique keys.
 *   4. stripe-route — the Stripe webhook answers POST, is dynamic, checks signatures and mode, handles every event
 *                     Stripe sends, and keeps the 2026-12-03 protections (out-of-order, paying twice, sandbox limit,
 *                     in-flight, alerts).
 *   5. ls-guard     — the Lemon Squeezy webhook never changes a row that moved to Stripe (else every migrated
 *                     subscriber turns free when LS cancels their old subscription).
 *   6. entitlements — the plan slug and the 14-day grace are unchanged.
 *   7. deletes      — both account-delete routes stop billing BEFORE deleting.
 *   8. checkout     — checkout uses Managed Payments, marks its subscriptions, refuses a second purchase (409).
 *   9. sync         — payments find accounts ignoring capital letters; the setup e-mail is sent at once.
 *  10. deploy       — deploy.sh keeps its payment steps in the right order (lock, env checks and this test before the
 *                     build, the secret scan after it, the pre-switch gate before the switch, the canary after it,
 *                     the secrets file copied with mode 600).
 *
 *   node scripts/payments/payment-contract.test.js            exit 0 = intact, 1 = a check failed
 *   node scripts/payments/payment-contract.test.js --poison   proves every check FAILS on a broken copy
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const F = {
  middleware: 'frontend/middleware.ts',
  cloudflare: 'scripts/ops/cloudflare-rules.js',
  schema: 'frontend/prisma/schema.prisma',
  stripeRoute: 'frontend/app/api/webhooks/stripe/route.ts',
  lsRoute: 'frontend/app/api/webhooks/lemonsqueezy/route.ts',
  entitlements: 'frontend/lib/entitlements.ts',
  gdpr: 'frontend/app/api/gdpr/delete/route.ts',
  adminDelete: 'frontend/app/api/admin/users/[id]/route.ts',
  checkout: 'frontend/app/api/checkout/route.ts',
  sync: 'frontend/lib/subscription-sync.ts',
  deploy: 'deploy.sh',
};

function read() {
  const t = {};
  for (const [k, rel] of Object.entries(F)) {
    const p = path.join(ROOT, rel);
    t[k] = fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : null;
  }
  return t;
}

/** The body of a Prisma model (null when absent). */
function model(schema, name) {
  const m = schema.match(new RegExp(`\\nmodel ${name} \\{([\\s\\S]*?)\\n\\}`));
  return m ? m[1] : null;
}

function need(problems, cond, msg) {
  if (!cond) problems.push(msg);
}

const CHECKS = [
  {
    name: 'middleware',
    run(t) {
      const p = [];
      need(p, t.middleware, `${F.middleware} is missing`);
      if (t.middleware) need(p, /matcher:\s*\[\s*'\/\(\(\?!api\|/.test(t.middleware), `${F.middleware}: the matcher no longer starts with (?!api| — the middleware would run on /api and could redirect Stripe's webhook calls`);
      return p;
    },
    poison: (t) => ({ ...t, middleware: t.middleware.replace("'/((?!api|", "'/((?!") }),
  },
  {
    name: 'cloudflare',
    run(t) {
      const p = [];
      const c = t.cloudflare;
      if (!c) return [`${F.cloudflare} is missing`];
      const skip = c.match(/const SKIP_ALL = \{[^\n]*\};/);
      need(p, skip && /'http_request_sbfm'/.test(skip[0]) && /'http_ratelimit'/.test(skip[0]) && /'http_request_firewall_managed'/.test(skip[0]), `${F.cloudflare}: SKIP_ALL no longer skips bot fight, rate limits and managed rules`);
      const rule = c.match(/\{ description: 'Skip bot checks for payment webhooks', action: 'skip', action_parameters: SKIP_ALL,\s*expression: 'starts_with\(' \+ P \+ ', "\/api\/webhooks\/"\)' \}/);
      need(p, rule, `${F.cloudflare}: the rule "Skip bot checks for payment webhooks" (skip, SKIP_ALL, /api/webhooks/) is missing or changed — Stripe's webhook calls could be challenged or blocked`);
      if (rule) {
        const at = rule.index;
        const custom = c.indexOf('http_request_firewall_custom: [');
        const firstBlock = c.indexOf("action: 'block'", custom);
        const firstChallenge = c.indexOf("action: 'managed_challenge'", custom);
        need(p, at < firstBlock && at < firstChallenge, `${F.cloudflare}: the payment-webhook skip rule must come before every block / challenge rule (Cloudflare evaluates in order)`);
      }
      return p;
    },
    poison: (t) => {
      // move the skip rule to the end of the custom phase
      const rule = t.cloudflare.match(/\n\s*\{ description: 'Skip bot checks for payment webhooks'[^\n]*\n[^\n]*\n/)[0];
      const without = t.cloudflare.replace(rule, '\n');
      return { ...t, cloudflare: without.replace('  ],\n  http_request_firewall_managed: [', rule.trimEnd() + '\n  ],\n  http_request_firewall_managed: [') };
    },
  },
  {
    name: 'schema',
    run(t) {
      const p = [];
      if (!t.schema) return [`${F.schema} is missing`];
      const want = {
        Subscription: ['userId\\s+String\\s+@unique', 'stripeSubscriptionId\\s+String\\?\\s+@unique', 'stripePriceId\\s+String\\?', 'lsSubscriptionId\\s+String\\?\\s+@unique', 'planName\\s+String', 'status\\s+String', 'currentPeriodEnd\\s+DateTime\\?', 'cancelAtPeriodEnd\\s+Boolean', 'pastDueAt\\s+DateTime\\?', 'unpaidInvoiceId\\s+String\\?', 'canceledAt\\s+DateTime\\?', 'billingInterval\\s+String\\?'],
        User: ['email\\s+String\\s+@unique', 'stripeCustomerId\\s+String\\?\\s+@unique', 'subscriptionTier\\s+String', 'isAdmin\\s+Boolean'],
        WebhookEvent: ['stripeEventId\\s+String\\s+@unique', 'status\\s+String', 'processedAt\\s+DateTime', 'payload\\s+Json\\?', 'errorMessage\\s+String\\?'],
        LSWebhookEvent: ['eventId\\s+String\\s+@unique', 'payload\\s+Json\\?'],
      };
      for (const [m, fields] of Object.entries(want)) {
        const body = model(t.schema, m);
        if (!body) {
          p.push(`${F.schema}: model ${m} is missing`);
          continue;
        }
        for (const f of fields) need(p, new RegExp(`\\n\\s*${f}`).test(body), `${F.schema}: model ${m} lost the field /${f.replace(/\\\\/g, '\\')}/ that the payment code uses`);
      }
      return p;
    },
    poison: (t) => ({ ...t, schema: t.schema.replace(/stripeSubscriptionId(\s+)String\? @unique/, 'stripeSubId$1String? @unique') }),
  },
  {
    name: 'stripe-route',
    run(t) {
      const p = [];
      const r = t.stripeRoute;
      if (!r) return [`${F.stripeRoute} is missing — Stripe could not deliver payments`];
      need(p, /export async function POST\(/.test(r), `${F.stripeRoute}: no POST handler`);
      need(p, /export const dynamic = 'force-dynamic'/.test(r), `${F.stripeRoute}: not force-dynamic`);
      need(p, /verifyStripeSignature\(rawBody/.test(r), `${F.stripeRoute}: the signature is not checked on the raw body`);
      need(p, /event\?\.livemode === true\) !== \(mode === 'live'\)/.test(r), `${F.stripeRoute}: the live/sandbox mode check is gone`);
      for (const ev of ['checkout.session.completed', 'customer.subscription.created', 'customer.subscription.updated', 'customer.subscription.deleted', 'invoice.paid', 'invoice.payment_failed', 'charge.refunded', 'charge.dispute.created']) {
        need(p, r.includes(`case '${ev}':`), `${F.stripeRoute}: the event ${ev} is no longer handled`);
      }
      const marks = {
        'const sub = await currentSubscription(mode, eventSub)': 'subscription events no longer use the current state from Stripe (out-of-order events could take access from a payer)',
        'await heldStillBills(mode, before.stripeSubscriptionId)': 'the paying-twice guard is gone',
        'await heldStillBills(mode, held.stripeSubscriptionId)': 'the signed-in paying-twice guard is gone (two checkouts opened at once would leave a second account charging)',
        'if (ctx.mode === \'test\' && !(await sandboxMayChange(userId)))': 'the sandbox limit is gone (a test payment could unlock a real account)',
        "existing?.status === 'processing' && Date.now()": 'the in-flight guard is gone',
        "existing?.status === 'processed'": 'the already-processed check is gone (a replay would run twice)',
      };
      for (const [m, why] of Object.entries(marks)) need(p, r.includes(m), `${F.stripeRoute}: ${why}`);
      return p;
    },
    poison: (t) => ({ ...t, stripeRoute: t.stripeRoute.replace("case 'invoice.payment_failed':", "case 'invoice.payment_failed_x':").replace('await heldStillBills(mode, before.stripeSubscriptionId)', "'no'") }),
  },
  {
    name: 'ls-guard',
    run(t) {
      const p = [];
      if (!t.lsRoute) return [`${F.lsRoute} is missing`];
      need(p, /startsWith\('subscription_'\) && \(await rowMovedToStripe\(guardSubId\)\)/.test(t.lsRoute), `${F.lsRoute}: the LS-shutdown guard is gone — when Lemon Squeezy cancels a migrated subscription the subscriber would turn free`);
      need(p, /async function rowMovedToStripe\(lsSubscriptionId: string\): Promise<boolean> \{[\s\S]{0,400}stripeSubscriptionId/.test(t.lsRoute), `${F.lsRoute}: rowMovedToStripe no longer checks the Stripe id`);
      return p;
    },
    poison: (t) => ({ ...t, lsRoute: t.lsRoute.replace('(await rowMovedToStripe(guardSubId))', 'false') }),
  },
  {
    name: 'entitlements',
    run(t) {
      const p = [];
      if (!t.entitlements) return [`${F.entitlements} is missing`];
      need(p, /LCS_PLAN_SLUG = 'lcs-subscription'/.test(t.entitlements), `${F.entitlements}: the plan slug is no longer 'lcs-subscription' (every paid row would lose access)`);
      need(p, /SUBSCRIPTION_GRACE_DAYS = 14\b/.test(t.entitlements), `${F.entitlements}: the 14-day grace after a failed payment changed`);
      return p;
    },
    poison: (t) => ({ ...t, entitlements: t.entitlements.replace("LCS_PLAN_SLUG = 'lcs-subscription'", "LCS_PLAN_SLUG = 'lcs-sub'") }),
  },
  {
    name: 'deletes',
    run(t) {
      const p = [];
      for (const k of ['gdpr', 'adminDelete']) {
        const s = t[k];
        if (!s) {
          p.push(`${F[k]} is missing`);
          continue;
        }
        const stop = s.indexOf('await stopBillingBeforeAccountDeletion(');
        const del = s.indexOf('await prisma.user.delete(');
        need(p, stop >= 0 && del > stop, `${F[k]}: billing is not stopped BEFORE the account is deleted (the teacher would keep being charged)`);
        need(p, /if \(!billing\.ok\) \{\s*return NextResponse\.json/.test(s), `${F[k]}: a failed billing stop no longer prevents the deletion`);
      }
      return p;
    },
    poison: (t) => ({ ...t, gdpr: t.gdpr.replace('await stopBillingBeforeAccountDeletion(', 'await Promise.resolve(') }),
  },
  {
    name: 'checkout',
    run(t) {
      const p = [];
      if (!t.checkout) return [`${F.checkout} is missing`];
      need(p, /managed_payments:\s*\{\s*enabled:\s*true\s*\}/.test(t.checkout), `${F.checkout}: Managed Payments is no longer enabled (Stripe would not collect VAT as merchant of record)`);
      need(p, /source:\s*'lcs-checkout'/.test(t.checkout), `${F.checkout}: subscriptions are no longer marked source=lcs-checkout (the webhook could not file them)`);
      need(p, /'already_subscribed' \}, \{ status: 409 \}/.test(t.checkout), `${F.checkout}: a subscriber can buy a second subscription (the 409 is gone)`);
      return p;
    },
    poison: (t) => ({ ...t, checkout: t.checkout.replace(/'already_subscribed' \}, \{ status: 409 \}/, "'already_subscribed' }, { status: 200 }") }),
  },
  {
    name: 'sync',
    run(t) {
      const p = [];
      if (!t.sync) return [`${F.sync} is missing`];
      need(p, /resolveOrCreateUserByEmail[\s\S]{0,600}findUserByEmailInsensitive\(email\)/.test(t.sync), `${F.sync}: payments look accounts up with capital letters mattering again (a payment could create a second account)`);
      need(p, /accountSetupText\(language\)\.subject, html \}, \{ immediate: true \}\)/.test(t.sync), `${F.sync}: the setup e-mail is queued again (a deploy restart loses it and the buyer cannot sign in)`);
      return p;
    },
    poison: (t) => ({ ...t, sync: t.sync.replace('html }, { immediate: true })', 'html })') }),
  },
  {
    name: 'deploy',
    run(t) {
      const p = [];
      const d = t.deploy;
      if (!d) return ['deploy.sh is missing'];
      const at = (s) => d.indexOf(s);
      const order = [
        ['flock -n 9', 'the deploy lock (two deploys at once)'],
        ['scripts/payments/check-payment-env.js', 'the payment settings check'],
        ['scripts/payments/payment-contract.test.js', 'this contract test'],
        ['npm run build', 'the build'],
        ['scripts/payments/scan-bundle-secrets.sh .next/static', 'the secret scan of the browser files'],
        ['chmod 600 "$RELEASE_DIR/.env.production"', 'the 600 mode on the copied secrets file'],
        ['scripts/payments/preflip-payment-gate.sh', 'the pre-switch payment gate'],
        ['mv -T releases/current.tmp releases/current', 'the switch'],
        ['scripts/payments/postflip-payment-canary.sh', 'the after-switch payment canary'],
      ];
      let last = -1;
      for (const [s, what] of order) {
        const i = at(s);
        if (i < 0) {
          p.push(`deploy.sh: ${what} is missing (${s})`);
          continue;
        }
        if (i < last) p.push(`deploy.sh: ${what} is out of order`);
        last = Math.max(last, i);
      }
      return p;
    },
    poison: (t) => ({ ...t, deploy: t.deploy.replace(/^.*scripts\/payments\/preflip-payment-gate\.sh.*$/m, '# (removed)') }),
  },
];

function runAll(t) {
  const out = [];
  for (const c of CHECKS) for (const msg of c.run(t)) out.push(`[${c.name}] ${msg}`);
  return out;
}

if (require.main === module) {
  const t = read();
  if (process.argv.includes('--poison')) {
    let bad = 0;
    const clean = runAll(t);
    if (clean.length) {
      console.error('payment-contract --poison: the real files do not pass, so the poison proves nothing:\n  - ' + clean.join('\n  - '));
      process.exit(1);
    }
    for (const c of CHECKS) {
      let broken;
      try {
        broken = c.poison(t);
      } catch (e) {
        console.log(`FAIL  ${c.name}: the poison could not be applied (${e.message})`);
        bad++;
        continue;
      }
      const n = c.run(broken).length;
      console.log(`${n ? 'PASS' : 'FAIL'}  ${c.name}: ${n ? `catches the broken copy (${n})` : 'did NOT notice the broken copy'}`);
      if (!n) bad++;
    }
    console.log(bad ? `payment-contract --poison: ${bad} check(s) cannot fail` : `payment-contract --poison: all ${CHECKS.length} checks catch their broken copy`);
    process.exit(bad ? 1 : 0);
  }
  const problems = runAll(t);
  if (problems.length) {
    console.error(`⛔ Payment contract broken (${problems.length}):\n  - ${problems.join('\n  - ')}`);
    process.exit(1);
  }
  console.log(`✅ Payment contract intact (${CHECKS.length} checks)`);
}
