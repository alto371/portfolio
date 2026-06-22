import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const GALLERY_FILE = path.join(process.cwd(), "data", "gallery.json");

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

async function readGallery(): Promise<GalleryItem[]> {
  try {
    const raw = await fs.readFile(GALLERY_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeGallery(items: GalleryItem[]) {
  await fs.writeFile(GALLERY_FILE, JSON.stringify(items, null, 2));
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const items = await readGallery();
  const idx = items.findIndex((i) => i.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  items[idx] = { ...items[idx], ...body, id };
  await writeGallery(items);
  return NextResponse.json(items[idx]);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const items = await readGallery();
  const item = items.find((i) => i.id === id);

  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (item.src.startsWith("/uploads/")) {
    const filepath = path.join(process.cwd(), "public", item.src);
    await fs.unlink(filepath).catch(() => {});
  }

  const updated = items.filter((i) => i.id !== id);
  await writeGallery(updated);
  return NextResponse.json({ ok: true });
}
