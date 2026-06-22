import { NextResponse } from "next/server";
import { createHmac } from "crypto";

function getToken(): string {
  return createHmac("sha256", process.env.ADMIN_SECRET ?? "fallback")
    .update("alto-admin")
    .digest("hex");
}

export async function POST(request: Request) {
  const body = await request.json();

  if (body.password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = getToken();
  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("admin_token");
  return res;
}
