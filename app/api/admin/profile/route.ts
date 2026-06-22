import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const PROFILE_FILE = path.join(process.cwd(), "data", "profile.json");

async function readProfile() {
  try {
    const raw = await fs.readFile(PROFILE_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export async function GET() {
  return NextResponse.json(await readProfile());
}

export async function PUT(request: Request) {
  const body = await request.json();
  const current = await readProfile();
  const updated = { ...current, ...body };
  await fs.writeFile(PROFILE_FILE, JSON.stringify(updated, null, 2));
  return NextResponse.json(updated);
}
