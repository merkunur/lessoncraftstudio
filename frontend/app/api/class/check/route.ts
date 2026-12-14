import { NextRequest } from 'next/server';
import { checkForm, checkStep } from '@/lib/class-results/store';
import { prismaClassDb } from '@/lib/class-results/db';
import { handle, bodyOf } from '@/lib/class-results/http';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * (Stage F, T3) The page of a check a child takes on screen (/c/check/<locale>/<id>/<a|b>, lib/class-results/check-page.ts):
 *   POST { token }                              → the form without its answers (store.ts childForm), or { done, back }
 *   POST { token, step: { part, responses, alt? } } → (a placement check) { next: 'go' | 'other' | 'stop' }
 * Only with an open attempt of a live class. Nothing is stored here; the result is the report at the end
 * (/api/class/report). No cookie is read or set.
 */
export async function POST(request: NextRequest) {
  return handle(async () => {
    const body = await bodyOf(request, 8 * 1024);
    return body && typeof body === 'object' && 'step' in (body as object) ? checkStep(prismaClassDb, body) : checkForm(prismaClassDb, body);
  });
}
