#!/usr/bin/env node
/**
 * normalize-email-case.js — store every account's e-mail address in lower case (one-time data fix, 2026-12-03).
 *
 * Registration used to store the address as typed, while sign-in, password reset and the payment webhooks look it
 * up in lower case. Measured 2026-12-03: 189 accounts with capitals, none of which had ever signed in, and 25
 * addresses that exist twice (once with capitals, once without).
 *   - an address with capitals and no lower-case twin → lower-cased (the account can sign in from then on);
 *   - an address with a twin → NOT changed, listed: merging two accounts is a decision for a person.
 * Registration now stores lower case (app/api/auth/register), so this is not needed again.
 *
 *   node scripts/ops/normalize-email-case.js            dry run: counts + the twins (addresses masked)
 *   node scripts/ops/normalize-email-case.js --apply    lower-case the addresses that have no twin
 * Env: DATABASE_URL (source frontend/.env.production). Run on the server.
 */
const path = require('path');
const { PrismaClient } = require(path.resolve(__dirname, '..', '..', 'frontend', 'node_modules', '@prisma', 'client'));

const mask = (e) => {
  const [u, d] = String(e).split('@');
  return `${u.slice(0, 2)}…@${d || '?'}`;
};

(async () => {
  const apply = process.argv.includes('--apply');
  const prisma = new PrismaClient();
  try {
    const rows = await prisma.$queryRaw`
      SELECT u.id, u.email, u.last_login_at AS "lastLoginAt",
             (SELECT count(*)::int FROM users t WHERE lower(trim(t.email)) = lower(trim(u.email))) AS n,
             EXISTS (SELECT 1 FROM subscriptions s WHERE s.user_id = u.id) AS "hasSub"
        FROM users u
       WHERE u.email <> lower(trim(u.email))`;
    const single = rows.filter((r) => r.n === 1);
    const twins = rows.filter((r) => r.n > 1);
    console.log(`accounts with capitals or spaces: ${rows.length} — ${single.length} without a twin (to lower-case), ${twins.length} with a twin (left alone)`);
    console.log(`  of those ever signed in: ${rows.filter((r) => r.lastLoginAt).length}; holding a subscription row: ${rows.filter((r) => r.hasSub).length}`);
    for (const t of twins) console.log(`  twin: ${mask(t.email)}${t.hasSub ? ' (has a subscription row)' : ''}`);
    if (!apply) {
      console.log('dry run: nothing changed (--apply lower-cases the accounts without a twin)');
      return;
    }
    const n = await prisma.$executeRaw`
      UPDATE users u SET email = lower(trim(u.email)), updated_at = now()
       WHERE u.email <> lower(trim(u.email))
         AND NOT EXISTS (SELECT 1 FROM users t WHERE t.id <> u.id AND lower(trim(t.email)) = lower(trim(u.email)))`;
    console.log(`lower-cased ${n} account address(es)`);
    const left = await prisma.$queryRaw`SELECT count(*)::int AS n FROM users WHERE email <> lower(trim(email))`;
    console.log(`left with capitals: ${left[0].n} (the twins)`);
  } finally {
    await prisma.$disconnect();
  }
})().catch((e) => {
  console.error(`normalize-email-case: ${e.message}`);
  process.exit(1);
});
