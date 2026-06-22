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

export async function GET() {
  return NextResponse.json(await readProjects());
}

export async function POST(request: Request) {
  const body = await request.json();
  const projects = await readProjects();

  const newProject: Project = {
    id: body.title.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now(),
    number: String(projects.length + 1).padStart(2, "0"),
    title: body.title,
    role: body.role ?? "",
    desc: body.desc ?? "",
    tags: body.tags ?? [],
    color: body.color ?? "from-indigo-500 to-purple-600",
    glow: body.glow ?? "rgba(99,102,241,0.15)",
    accent: body.accent ?? "#6366f1",
    status: body.status ?? "In Development",
    features: body.features ?? [],
    link: body.link ?? "",
  };

  projects.push(newProject);
  await writeProjects(projects);
  return NextResponse.json(newProject, { status: 201 });
}
