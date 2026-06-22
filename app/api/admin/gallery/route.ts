import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const GALLERY_FILE = path.join(process.cwd(), "data", "gallery.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

async function readGallery() {
  try {
    const raw = await fs.readFile(GALLERY_FILE, "utf-8");
    return JSON.parse(raw) as GalleryItem[];
  } catch {
    return [];
  }
}

async function writeGallery(items: GalleryItem[]) {
  await fs.writeFile(GALLERY_FILE, JSON.stringify(items, null, 2));
}

interface GalleryItem {
  id: string;
  src: string;
  type: "image" | "video";
  title: string;
  alt: string;
  category: string;
  client: string;
  rows: number;
  createdAt: string;
}

export async function GET() {
  const items = await readGallery();
  return NextResponse.json(items);
}

export async function POST(request: Request) {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const title = (formData.get("title") as string) || "";
  const category = (formData.get("category") as string) || "Design";
  const client = (formData.get("client") as string) || "";
  const rows = parseInt((formData.get("rows") as string) || "1", 10);

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const isVideo = file.type.startsWith("video/");
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const filepath = path.join(UPLOADS_DIR, filename);

  const bytes = await file.arrayBuffer();
  await fs.writeFile(filepath, Buffer.from(bytes));

  const src = `/uploads/${filename}`;
  const id = Date.now().toString();

  const newItem: GalleryItem = {
    id,
    src,
    type: isVideo ? "video" : "image",
    title: title || file.name.split(".")[0],
    alt: `${title || file.name} — ${client}`,
    category,
    client,
    rows,
    createdAt: new Date().toISOString(),
  };

  const items = await readGallery();
  items.unshift(newItem);
  await writeGallery(items);

  return NextResponse.json(newItem, { status: 201 });
}
