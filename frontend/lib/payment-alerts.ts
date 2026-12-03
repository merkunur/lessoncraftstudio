/**
 * Alerts about the payment system to the operator (2026-12, after the move to Stripe Managed Payments).
 *
 * One e-mail per alert, sent AT ONCE to EMAIL_REPLY_TO (support@ → the operator's Gmail): never through the
 * in-memory e-mail queue, which every deploy restart empties. Every alert also writes one `[PAYMENT-ALERT]` line to
 * the log, so the payment monitor and the pm2 logs show it even when e-mail is down. The text is plain language: the
 * operator is not technical, so each alert says what happened and what to do.
 *
 * `quiet` writes the log line only. The deploy canary marks its own sandbox events (metadata lcs_canary=1) so the
 * cases it tests on purpose do not e-mail the operator on every deploy; quiet never changes what the webhook DOES.
 *
 * Never throws.
 */
import { sendEmail } from '@/lib/email';

export interface OperatorAlertOptions {
  /** The buyer's address, so a reply goes to them. */
  replyTo?: string;
  /** Log only, no e-mail (deploy canary). */
  quiet?: boolean;
  /** Sandbox (test-mode) events: the subject starts with [TEST]. */
  test?: boolean;
}

export function operatorAlertAddress(): string {
  return process.env.EMAIL_REPLY_TO || 'support@lessoncraftstudio.com';
}

export async function alertOperator(subject: string, lines: string[], opts: OperatorAlertOptions = {}): Promise<boolean> {
  const fullSubject = `${opts.test ? '[TEST] ' : ''}[LCS payments] ${subject}`;
  console.error(`[PAYMENT-ALERT]${opts.quiet ? '[quiet]' : ''} ${fullSubject} :: ${lines.join(' | ')}`);
  if (opts.quiet) return true;
  try {
    const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const linkify = (v: string) => esc(v).replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>');
    const html =
      `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#222;line-height:1.5">` +
      `<h2 style="color:#B3261E;margin:0 0 12px">${esc(subject)}</h2>` +
      lines.map((l) => `<p style="margin:0 0 10px">${linkify(l)}</p>`).join('') +
      `<p style="color:#666;font-size:13px;margin-top:18px">Sent by the website's payment protection. ` +
      `What each alert means and what to do: docs/ops/payments-runbook.md (Claude can do every step for you).</p>` +
      `</body></html>`;
    await sendEmail(
      {
        to: operatorAlertAddress(),
        subject: fullSubject,
        html,
        text: `${subject}\n\n${lines.join('\n\n')}\n`,
        replyTo: opts.replyTo,
        metadata: { source: 'payment_alert' },
      },
      { immediate: true },
    );
    return true;
  } catch (e: any) {
    console.error(`[PAYMENT-ALERT] could not e-mail the alert "${subject}": ${e?.message || e}`);
    return false;
  }
}
