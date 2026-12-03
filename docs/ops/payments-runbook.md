# Payments runbook

What protects the payment system, what each alert e-mail means, and what to do. Written 2026-12-03, after the move
from Lemon Squeezy to Stripe Managed Payments. Alert e-mails go to `EMAIL_REPLY_TO` (support@lessoncraftstudio.com →
the operator's Gmail) with the subject `[LCS payments] …`. An alert from a check is sent again at most every 6 hours
while the problem lasts, and a "back to normal" e-mail follows when it clears.

## 1. The protections at a glance

| When | What | Where |
|---|---|---|
| Every deploy, before the build | the deploy lock (two deploys at once are refused) · the payment settings exist, have the right shape and are readable by root only · the payment contract test (10 checks: middleware, Cloudflare, schema, webhook, LS guard, access rule, deletions, checkout, sync, deploy order) · the Stripe unit tests · each check proves it can fail (poison runs) | `deploy.sh`, `scripts/payments/check-payment-env.js`, `payment-contract.test.js`, `test-stripe-lib.mts` |
| Every deploy, after the build | no Stripe or other secret in the browser JavaScript | `scripts/payments/scan-bundle-secrets.sh` |
| Every deploy, before the switch | the NEW version is started on `127.0.0.1:3099` and must pass the payment canary (signed Stripe + Lemon Squeezy events: purchase, renewal, failed payment, cancellation, ending, a test event aimed at a real account is refused) and open + close a live checkout per plan. A failure means the old version stays live. | `scripts/payments/preflip-payment-gate.sh` |
| Every deploy, after the switch | the same canary against the live site; an alert if it fails | `scripts/payments/postflip-payment-canary.sh` |
| Every 15 min | Stripe can reach the webhook from the internet · site up · Stripe key works · prices = the pricing page (amount, USD, VAT included, interval, active) · server clock · failed or stuck payment events | `payment-monitor.js --quick` |
| Every hour (:07) | every live Stripe subscription compared with the database and REPAIRED (its current state replayed through the website's own webhook); a customer paying twice; access that does not match the subscription (corrected) | `payment-monitor.js --reconcile` |
| Daily 06:23 | a live checkout page opened and closed per plan | `payment-monitor.js --checkout` |
| Every 5 min + every deploy | nginx hands both payment webhooks to the website | `scripts/ops/verify-nginx-contract.sh` |
| In the website itself | paying twice is caught and the second subscription cancelled · test events cannot touch real accounts · a late or out-of-order event cannot undo a newer one (the current state is fetched from Stripe) · deleting an account stops its billing first · refunds and disputes are reported | `app/api/webhooks/stripe/route.ts`, `lib/subscription-sync.ts` |
| Weekly (PC) | a copy of the server's settings files in `~/.lcs-secrets/server-env/` | `scripts/ops/pull-deck-backup.sh` |
| Every commit | any payment file needs an explicit `[PAYMENT]` override | `.git/hooks/pre-commit` |

Logs on the server: `/var/log/lcs-payment-monitor.log` (one line per run), `/var/log/lcs-alerts.log`,
`pm2 logs lessoncraftstudio` (lines starting `[PAYMENT-ALERT]`).

## 2. The alerts

### From the checks (`[LCS payments]` + subject)

| Subject | What it means | What to do |
|---|---|---|
| Stripe may not be able to reach the website | a test call to `/api/webhooks/stripe` from outside did not get the website's own answer | Cloudflare (`node scripts/ops/cloudflare-rules.js --check`), nginx (`bash scripts/ops/verify-nginx-contract.sh`), the site. Stripe retries for 3 days, and the hourly repair catches up afterwards. |
| The website is not answering on the server | the health check failed | `pm2 status`, `pm2 logs`, the last deploy; roll back if a deploy caused it (§3). |
| Stripe refuses the website key | 401/403 on the website's restricted key | first check the server's IP still is `65.108.5.250` (the key only works from there, §4). Otherwise make a new restricted key in Stripe (same permissions as `lessoncraft-website`, same access policy), put it in `frontend/.env.production` as `LCS_STRIPE_SECRET_KEY`, deploy. |
| The Stripe prices do not match the pricing page | a price was changed, archived, or set to exclude VAT | compare Stripe with `frontend/config/lemonsqueezy-product-config.ts`; fix whichever side is wrong. |
| The server's clock is wrong | more than 2 minutes off Stripe; above 5 minutes every webhook is refused | `timedatectl status`; restart time sync. |
| A payment event could not be processed | a webhook event failed or got stuck | read the error in the e-mail; Stripe retries for 3 days and the hourly repair fixes the subscription itself. |
| A paying subscriber may have no access | a live subscription could not be matched or repaired | link it: `scripts/payments/link-stripe-migration.js subscriptions` (migrated ones) or by hand. |
| An account has access from a subscription Stripe does not know | an active row whose Stripe subscription is not live | check the account; it may have free access by mistake. |
| A customer is paying for two subscriptions | one customer, two charging subscriptions | `stripe-ops.js live refund-and-cancel <newer sub>` (dry run first). |
| Some accounts' access does not match their subscription | the automatic correction failed, or more than 20 accounts would change at once (looks like a fault, nothing changed) | look before changing anything. |
| A buyer may not be able to pay | the daily checkout test failed | urgent: test the pricing page in a browser; check the Stripe dashboard for "action required". |
| The payment check itself is failing | the monitor could not run | `tail /var/log/lcs-payment-monitor.log`. |
| Deploy stopped / payment canary failed (`payment-preflip`, `payment-canary`) | a deploy's payment test failed | before the switch: nothing changed on the site, fix and deploy again. After the switch: roll back (§3). |

### From the website (sent when it happens)

| Subject | What to do |
|---|---|
| A teacher paid twice | the second subscription was cancelled automatically when the website key allows it; refund its payment (link in the e-mail). If the e-mail says it could NOT cancel, cancel it in Stripe first. |
| A teacher may be paying twice / A paying subscriber is not linked to an account | see the links in the e-mail; usually a migrated subscriber with a different e-mail. |
| A payment matched two accounts | two accounts differ only in capital letters; check the access landed on the one the teacher uses. |
| A new subscriber did not get their password e-mail | ask them to use "Forgot password" on the sign-in page, or send it again. |
| Refund: … | a refund alone does NOT stop the subscription. If the subscription is still running, cancel it (link in the e-mail). |
| A bank dispute was opened | answer it in the Stripe dashboard before the due date in the e-mail, with the receipt and the account's use. |
| A Lemon Squeezy renewal could not be stopped | cancel that subscription in the Lemon Squeezy dashboard, or they are charged twice. |
| An account deletion was stopped: its subscription is still charging | cancel the subscription in Stripe, then delete the account again. |
| A test payment tried to change a real account | a sandbox event named a real account and was ignored. If you did not cause it, roll the sandbox webhook secret. |

## 3. Procedures

**Roll back a bad deploy:** `bash /opt/lessoncraftstudio/server-scripts/rollback-release.sh` (newest previous
release; `--list` shows them; give a BUILD_ID to pick one). It reloads the site and runs the payment canary. Nothing is
deleted; `deploy.sh` goes forward again. ⚠ An older release runs against today's database: fine unless a migration ran.

**A deploy that changes `deploy.sh` itself:** run `git pull` in `/opt/lessoncraftstudio` FIRST, then `bash deploy.sh`.
(`deploy.sh` pulls inside itself, after bash has already read the old file.)

**Deploy with the payment gate overridden** (only when the gate itself is wrong and payments are known to work):
`PAYMENT_GATE_OVERRIDE=1 bash deploy.sh`. Fix the gate the same day.

**A refund request** (the rule: a full refund on request within 14 days of the FIRST payment; no refunds after that
or for renewals, except where the law requires it): on the PC,
`node scripts/payments/stripe-ops.js live refund-and-cancel <sub_…>` shows what it would do; add `--confirm` to end
the subscription now and refund what has not been refunded yet. A refund alone never stops a subscription.

**Run a check by hand (server):** `bash scripts/payments/run-payment-monitor.sh --quick` (or `--reconcile`,
`--checkout`); the dry run that changes nothing: `set -a; . frontend/.env.production; set +a; node
scripts/payments/payment-monitor.js --reconcile --dry-run`. Install / remove the cron:
`bash server-scripts/install-payment-monitor.sh [--remove]`. Test alert e-mail:
`set -a; . frontend/.env.production; set +a; node scripts/ops/notify-operator.js --test`.

**Test the whole purchase path without real money (PC, Stripe sandbox, production site):**
`node scripts/payments/e2e-stripe-sandbox.js` (buy → cancel at period end → end) and
`node scripts/payments/e2e-stripe-protections.js` (buy → buy again, the second is cancelled → refund alert → the
account deletes itself, billing stopped first). The second sends one `[TEST] … Refund` e-mail. Run both after any
change to the webhook, the checkout or the account deletion.

**Lost server settings:** the latest copy is on the PC in `C:\Users\rkgen\.lcs-secrets\server-env\` (and
`.previous`). Copy it back to `/opt/lessoncraftstudio/frontend/.env.production`, `chmod 600`, deploy.

## 4. Operator settings in the Stripe dashboard

- ✅ DONE 2026-12-03: the `lessoncraft-website` restricted key carries the access policy **"LessonCraft server only"**
  (IP `65.108.5.250`). Verified: it works from the server and is refused anywhere else ("does not allow requests from
  your IP address"). ⚠ If the server ever moves to a new IP, edit that policy FIRST or every payment call fails (the
  15-minute check then alerts "Stripe refuses the website key"). A replacement website key must be added to the same
  policy. Do NOT put `claude-ops` (the PC key) under it.
- ✅ DONE 2026-12-03: it has **Subscriptions: Write** (verified: a cancel of a non-existent subscription answers
  "no such subscription", not "permission denied"), so the website cancels a double purchase and a deleted account's
  subscription by itself.
- Two-step login on the Stripe account.
- Act on every Stripe e-mail that says "action required": unanswered verification requests pause payouts.

## 5. Calendar

| When | What |
|---|---|
| ~16 Dec 2026 | Lemon Squeezy moves the card subscribers to Stripe: watch the hourly repair, run `link-stripe-migration.js subscriptions --apply`, check every one is active with full access. |
| early March 2027 | the 4 PayPal subscribers must move before Lemon Squeezy stops (start the conversation early). |
| 31 Mar 2027 | Lemon Squeezy stops. Afterwards remove the Lemon Squeezy code, settings and the privacy-page mention. |
| 1 Dec 2027 | the Stripe Managed Payments fee rises from 1.5% to 3.5%. |
| open | the Skatteverket question about selling through a merchant of record. |
