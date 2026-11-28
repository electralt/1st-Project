import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { get } from '@vercel/edge-config';

/**
 * Edge Latency Benchmarking Formula
 * ---------------------------------
 * Terminal Command:
* curl -o /dev/null -s -w "%{time_starttransfer} %{time_pretransfer}\n" https://1st-project-orpin.vercel.app/ | awk '{printf "TTFB: %.0f ms\n", ($1 - $2) * 1000}' */

export async function middleware(req: NextRequest) {
  // ---------------------------------------------------------
  // PHASE 1 & 2: PASS-THROUGH
  // Let the Next.js server or client browser handle the routing
  // ---------------------------------------------------------
  NextResponse.next()

  // ---------------------------------------------------------
  // PHASE 3: EDGE MIDDLEWARE A/B TESTING WITH EDGE CONFIG
  // ---------------------------------------------------------

  
//   
  
}

// Only run middleware on the root route to avoid intercepting static assets
export const config = {
  matcher: '/',
};