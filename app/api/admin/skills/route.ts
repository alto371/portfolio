import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const SKILLS_FILE = path.join(process.cwd(), "data", "skills.json");

async function read() {
  try {
    const raw = await fs.readFile(SKILLS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { categories: [], techStack: [], languages: [] };
  }
}

export async function GET() {
  return NextResponse.json(await read());
}

export async function PUT(request: Request) {
  const body = await request.json();
  await fs.writeFile(SKILLS_FILE, JSON.stringify(body, null, 2));
  return NextResponse.json(body);
}
