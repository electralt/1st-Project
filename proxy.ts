import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Pool } from "pg";

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
};

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return null;
  }

  if (!globalForPg.pgPool) {
    globalForPg.pgPool = new Pool({ connectionString });
  }

  return globalForPg.pgPool;
}

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/maintenance")) {
    return NextResponse.next();
  }

  const pool = getPool();
  if (!pool) {
    return NextResponse.next();
  }

  try {
    const result = await pool.query<{ is_active: boolean }>(
      "SELECT is_active FROM maintenance_flags WHERE id = 1"
    );

    if (result.rows[0]?.is_active === true) {
      return NextResponse.redirect(new URL("/maintenance", request.url), 307);
    }
  } catch (error) {
    console.error("Failed to check maintenance flag:", error);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
