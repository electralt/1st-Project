import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { get } from '@vercel/edge-config';

export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();

  try {
    // Fetch weights instantly from global edge memory
    const config = (await get('ab_test_config')) as {
      variantA: number;
      variantB: number;
    };

    // Generate a random number to bucket the user (0 to 100)
    const randomWeight = Math.random() * 100;

    // Route dynamically based on Edge Config weights with ZERO layout shift
    if (randomWeight < config.variantA) {
      url.pathname = '/variant-a';
    } else {
      url.pathname = '/variant-b';
    }

    return NextResponse.rewrite(url);
  } catch (error) {
    // Fail-open architecture: default to Variant A if config fails
    url.pathname = '/variant-a';
    return NextResponse.rewrite(url);
  }
}

// Only run middleware on the root route to avoid intercepting static assets
export const config = {
  matcher: '/',
};