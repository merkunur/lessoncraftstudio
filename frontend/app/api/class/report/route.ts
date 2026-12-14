import { NextRequest } from 'next/server';
import { report } from '@/lib/class-results/store';
import { prismaClassDb, newAttemptToken } from '@/lib/class-results/db';
import { handle, bodyOf } from '@/lib/class-results/http';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * POST { token, right?, total?, items?, finished? } → { next } (the next page of a Level Set) or { done, back }.
 * (T3) A check sends { token, responses, alts? } instead: what the child wrote and tapped, graded here; 16 KB holds
 * the longest form (a year check of 40 cards with four boxes each is under 6 KB).
 * Sent by the page a child plays (worksheet-generators/js/lcs-class.js) and only when the page was opened through a
 * class link. The first report of a token is the result; later ones count the presses. No cookie is read or set.
 */
export async function POST(request: NextRequest) {
  return handle(async () => report(prismaClassDb, await bodyOf(request, 16 * 1024), newAttemptToken, new Date()));
}
