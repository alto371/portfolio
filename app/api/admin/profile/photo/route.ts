import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const PROFILE_FILE = path.join(process.cwd(), "data", "profile.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export async function POST(request: Request) {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });

  const formData = await request.formData();
  const file = formData.get("photo") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const filename = `profile-photo.${ext}`;
  const filepath = path.join(UPLOADS_DIR, filename);

  const bytes = await file.arrayBuffer();
  await fs.writeFile(filepath, Buffer.from(bytes));

  const photoPath = `/uploads/${filename}`;

  const current = JSON.parse(await fs.readFile(PROFILE_FILE, "utf-8"));
  current.photo = photoPath;
  await fs.writeFile(PROFILE_FILE, JSON.stringify(current, null, 2));

  return NextResponse.json({ photo: photoPath });
}
