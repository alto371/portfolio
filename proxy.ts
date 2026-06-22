import { NextRequest, NextResponse } from "next/server";

async function computeToken(secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode("alto-admin"));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isProtectedPage = pathname.startsWith("/admin/dashboard");
  const isProtectedAPI =
    pathname.startsWith("/api/admin/") &&
    !pathname.startsWith("/api/admin/auth");

  if (!isProtectedPage && !isProtectedAPI) {
    return NextResponse.next();
  }

  const token = req.cookies.get("admin_token")?.value;
  const secret = process.env.ADMIN_SECRET ?? "fallback";
  const expected = await computeToken(secret);

  if (token !== expected) {
    if (isProtectedAPI) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard/:path*", "/api/admin/:path*"],
};
