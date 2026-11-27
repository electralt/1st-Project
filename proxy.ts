import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Pool } from "pg";
import { kv } from "@vercel/kv";
import { get } from "@vercel/edge-config";

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
};

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  
  if (!globalForPg.pgPool) {
    globalForPg.pgPool = new Pool({ connectionString });
  }
  return globalForPg.pgPool;
}

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/maintenance")) {
    return NextResponse.next();
  }

  try {
    // ==========================================
    // 1. POSTGRES BASELINE (Active)
    // ==========================================
    // const pool = getPool();
    // if (pool) {
    //   const result = await pool.query<{ is_active: boolean }>(
    //     "SELECT is_active FROM maintenance_flags WHERE id = 1"
    //   );
    //   if (result.rows[0]?.is_active) {
    //     return NextResponse.redirect(new URL("/maintenance", request.url), 307);
    //   }
    // }

    // ==========================================
    // 2. VERCEL KV UPGRADE (Commented out)
    // ==========================================
    // const isKvActive = await kv.get<boolean>("is_active");
    // if (isKvActive) {
    //   return NextResponse.redirect(new URL("/maintenance", request.url), 307);
    // }

    // ==========================================
    // 3. EDGE CONFIG UPGRADE (Commented out)
    // ==========================================
    const isEdgeConfigActive = await get<boolean>("is_active");
    if (isEdgeConfigActive) {
      return NextResponse.redirect(new URL("/maintenance", request.url), 307);
    }

  } catch (error) {
    console.error("Maintenance check failed:", error);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};