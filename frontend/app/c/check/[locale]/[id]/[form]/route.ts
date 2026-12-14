import { NextRequest, NextResponse } from 'next/server';
import { classResultsEnabled } from '@/lib/class-results/http';
import { CHILD_PAGE_HEADERS } from '@/lib/class-results/child-page';
import { checkPageHtml } from '@/lib/class-results/check-page';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * (Stage F, T3) GET /c/check/<locale>/<check id>/<a|b>#lcs=<token> — a check a child takes on screen through a class link.
 *
 * The same static document for every check (lib/class-results/check-page.ts): it reads its token from its own address
 * and asks /api/class/check for the form (the cards without their answers). Under /c/ like the class page: noindex,
 * no-store, no referrer, no analytics, logged without the address (Part 9, legal E3/E4).
 *
 * With the switch off (CLASS_RESULTS_ENABLED ≠ 1), or for an address that is not a check form, a plain 404.
 */
const NOT_FOUND = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Not found</title></head><body></body></html>';

export async function GET(_request: NextRequest, { params }: { params: { locale: string; id: string; form: string } }) {
  if (!classResultsEnabled() || !/^[a-z]{2}$/.test(params.locale) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(params.id) || !/^[ab]$/.test(params.form)) {
    return new NextResponse(NOT_FOUND, { status: 404, headers: CHILD_PAGE_HEADERS });
  }
  return new NextResponse(checkPageHtml(params.locale), { status: 200, headers: CHILD_PAGE_HEADERS });
}
