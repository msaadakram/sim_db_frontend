import { NextRequest, NextResponse } from 'next/server';

/**
 * Search proxy (DL/CNC integration).
 *
 * Forwards validated mobile-number / CNIC queries to the existing backend
 * search engine (`GET {SEARCH_API_BASE_URL}/api/search?q=…`, sim_db_backend
 * `searchService`: instant lookup with mobile→CNIC enrichment, response
 * shapes {success, searchType:'cnic'|'mobile'|'mobile_to_cnic', data[],
 * numberData[]}; 404 = no records).
 *
 * This route intentionally does NOT use the former short-link gate, visitor
 * tracking cookies, MongoDB, or ad scripts. It validates input, forwards
 * the caller's IP for the backend's own rate limiting, and passes the
 * backend status/body through so the UI can show the app fallback block
 * whenever the backend has no data.
 */

export const dynamic = 'force-dynamic';

const BACKEND_TIMEOUT_MS = 20_000;

function getBackendBaseUrl(): string {
  return (process.env.SEARCH_API_BASE_URL || 'https://sim-db-backend.vercel.app').replace(/\/$/, '');
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawQuery = searchParams.get('q') || '';
  const type = (searchParams.get('type') || 'mobile').trim();

  const cleaned = rawQuery.replace(/[^0-9]/g, '');

  if (!cleaned) {
    return NextResponse.json({ success: false, error: 'Enter a mobile number or CNIC to search.' }, { status: 400 });
  }
  if (type === 'cnic') {
    if (cleaned.length !== 13) {
      return NextResponse.json(
        { success: false, error: 'CNIC must be 13 digits (XXXXX-XXXXXXX-X).' },
        { status: 400 }
      );
    }
  } else if (cleaned.length < 10 || cleaned.length > 13) {
    return NextResponse.json(
      { success: false, error: 'Enter a valid Pakistani mobile number (e.g. 03001234567).' },
      { status: 400 }
    );
  }

  const target = `${getBackendBaseUrl()}/api/search?q=${encodeURIComponent(cleaned)}`;

  try {
    const res = await fetch(target, {
      cache: 'no-store',
      headers: {
        'x-from-website': '1',
        'x-forwarded-for': getClientIp(request),
      },
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });

    const text = await res.text();
    let body: unknown = null;
    try {
      body = JSON.parse(text);
    } catch {
      body = { error: 'Search service returned an invalid response.' };
    }

    if (res.status === 404) {
      // Backend has no records for this query — the UI shows the app fallback.
      return NextResponse.json(
        { success: false, error: 'No records found for this number.', result: body },
        { status: 404 }
      );
    }

    if (!res.ok) {
      const message =
        body && typeof body === 'object' && 'error' in body
          ? String((body as Record<string, unknown>).error)
          : 'Search is temporarily unavailable. Please try again.';
      return NextResponse.json({ success: false, error: message, result: body }, { status: res.status });
    }

    return NextResponse.json({ success: true, result: body });
  } catch (err) {
    const timedOut = err instanceof Error && err.name === 'TimeoutError';
    return NextResponse.json(
      {
        success: false,
        error: timedOut
          ? 'Search timed out. Please try again.'
          : 'Could not reach the search service. Please try again.',
      },
      { status: 502 }
    );
  }
}
