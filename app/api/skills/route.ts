import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const SKILLS_FILE = path.join(process.cwd(), "data", "skills.json");

export async function GET() {
  try {
    const raw = await fs.readFile(SKILLS_FILE, "utf-8");
    return NextResponse.json(JSON.parse(raw));
  } catch {
    return NextResponse.json({ categories: [], techStack: [], languages: [] });
  }
}
