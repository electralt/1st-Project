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

  
//   const url = req.nextUrl;

//   try {
//     // Fetch weights instantly from global edge memory
//     const config = await get('ab_test_config') as { variantA: number, variantB: number };

//     // Generate a random number to bucket the user (0 to 100)
//     const randomWeight = Math.random() * 100;

//     // Route dynamically based on Edge Config weights with ZERO layout shift
//     if (randomWeight < config.variantA) {
//       url.pathname = '/variant-a';
//     } else {
//       url.pathname = '/variant-b';
//     }

//     return NextResponse.rewrite(url);

//   } catch (error) {
//     // Senior fail-open architecture: default to Variant A if config fails
//     url.pathname = '/variant-a';
//     return NextResponse.rewrite(url);
//   }
  
// }

// Only run middleware on the root route to avoid intercepting static assets
export const config = {
  matcher: '/',
};