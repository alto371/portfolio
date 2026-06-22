import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const PROJECTS_FILE = path.join(process.cwd(), "data", "projects.json");

interface Project {
  id: string;
  number: string;
  title: string;
  role: string;
  desc: string;
  tags: string[];
  color: string;
  glow: string;
  accent: string;
  status: string;
  features: string[];
  link: string;
}

async function readProjects(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(PROJECTS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeProjects(items: Project[]) {
  await fs.writeFile(PROJECTS_FILE, JSON.stringify(items, null, 2));
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const projects = await readProjects();
  const idx = projects.findIndex((p) => p.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  projects[idx] = { ...projects[idx], ...body, id };
  await writeProjects(projects);
  return NextResponse.json(projects[idx]);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const projects = await readProjects();
  const updated = projects.filter((p) => p.id !== id);

  if (updated.length === projects.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await writeProjects(updated);
  return NextResponse.json({ ok: true });
}
