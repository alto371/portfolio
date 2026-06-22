"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  Upload, Trash2, Pencil, X, Check, ImageIcon, Film, Plus,
  Loader2, AlertCircle,
} from "lucide-react";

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

const CATEGORIES = [
  "Flyer Design", "Poster Design", "Event Flyer", "Brand Identity",
  "Social Media", "Digital Campaign", "Visual Design", "Photography",
  "Video", "Other",
];

function EditModal({
  item,
  onSave,
  onClose,
}: {
  item: GalleryItem;
  onSave: (updated: GalleryItem) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState({ ...item });
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    const res = await fetch(`/api/admin/gallery/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      const updated = await res.json();
      onSave(updated);
    }
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass border border-white/10 rounded-2xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white font-semibold">Edit Item</h3>
          <button onClick={onClose} className="text-white/30 hover:text-white/60 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          {[
            { label: "Title", key: "title" as const },
            { label: "Client", key: "client" as const },
            { label: "Alt text", key: "alt" as const },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">{label}</label>
              <input
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>
          ))}

          <div>
            <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors"
            >
              {CATEGORIES.map((c) => <option key={c} value={c} className="bg-[#030712]">{c}</option>)}
            </select>
          </div>

          <div>
            <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Layout Size</label>
            <div className="flex gap-2">
              {[1, 2].map((r) => (
                <button
                  key={r}
                  onClick={() => setForm({ ...form, rows: r })}
                  className={`flex-1 py-2 rounded-xl text-sm border transition-all ${
                    form.rows === r
                      ? "border-indigo-500/50 bg-indigo-600/20 text-indigo-300"
                      : "border-white/10 text-white/40 hover:border-white/20"
                  }`}
                >
                  {r === 1 ? "Normal" : "Tall (2×)"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-white/10 text-white/50 text-sm hover:border-white/20 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GalleryAdmin() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [uploadForm, setUploadForm] = useState({
    title: "", category: "Design", client: "", rows: 1,
  });
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/admin/gallery")
      .then((r) => r.json())
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  const upload = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      setUploading(true);

      for (const file of Array.from(files)) {
        setUploadProgress(`Uploading ${file.name}…`);
        const fd = new FormData();
        fd.append("file", file);
        fd.append("title", uploadForm.title || file.name.split(".")[0]);
        fd.append("category", uploadForm.category);
        fd.append("client", uploadForm.client);
        fd.append("rows", String(uploadForm.rows));

        const res = await fetch("/api/admin/gallery", { method: "POST", body: fd });
        if (res.ok) {
          const newItem = await res.json();
          setItems((prev) => [newItem, ...prev]);
        }
      }

      setUploadProgress("");
      setUploading(false);
      setUploadForm({ title: "", category: "Design", client: "", rows: 1 });
      if (fileRef.current) fileRef.current.value = "";
    },
    [uploadForm]
  );

  async function deleteItem(id: string) {
    await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
    setDeleteId(null);
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center gap-2 text-white/30">
        <Loader2 size={16} className="animate-spin" /> Loading…
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold">Gallery</h1>
        <p className="text-white/30 text-sm mt-1">Upload and manage your creative work</p>
      </div>

      {/* Upload section */}
      <div className="glass border border-white/5 rounded-2xl p-6 mb-8">
        <p className="text-white/60 text-xs font-mono uppercase tracking-widest mb-4">New Upload</p>

        {/* Metadata inputs */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-white/40 text-xs mb-1.5 block">Title (optional)</label>
            <input
              value={uploadForm.title}
              onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
              placeholder="e.g. Brand Identity 2025"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
            />
          </div>
          <div>
            <label className="text-white/40 text-xs mb-1.5 block">Client</label>
            <input
              value={uploadForm.client}
              onChange={(e) => setUploadForm({ ...uploadForm, client: e.target.value })}
              placeholder="e.g. Walkers Agency"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
            />
          </div>
          <div>
            <label className="text-white/40 text-xs mb-1.5 block">Category</label>
            <select
              value={uploadForm.category}
              onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors"
            >
              {CATEGORIES.map((c) => <option key={c} value={c} className="bg-[#030712]">{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-white/40 text-xs mb-1.5 block">Size</label>
            <div className="flex gap-2">
              {[1, 2].map((r) => (
                <button
                  key={r}
                  onClick={() => setUploadForm({ ...uploadForm, rows: r })}
                  className={`flex-1 py-2 rounded-xl text-xs border transition-all ${
                    uploadForm.rows === r
                      ? "border-indigo-500/50 bg-indigo-600/20 text-indigo-300"
                      : "border-white/10 text-white/40 hover:border-white/20"
                  }`}
                >
                  {r === 1 ? "Normal" : "Tall"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); upload(e.dataTransfer.files); }}
          onClick={() => !uploading && fileRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
            dragOver
              ? "border-indigo-500/60 bg-indigo-600/10"
              : "border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
          } ${uploading ? "opacity-60 pointer-events-none" : "cursor-pointer"}`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 size={28} className="text-indigo-400 animate-spin" />
              <p className="text-white/50 text-sm">{uploadProgress}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center">
                <Upload size={20} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-white/60 text-sm font-medium">Drop files here or click to browse</p>
                <p className="text-white/25 text-xs mt-1">JPG, PNG, GIF, WebP, MP4, WebM — multiple files supported</p>
              </div>
              <div className="flex items-center gap-2">
                <Plus size={12} className="text-indigo-400" />
                <span className="text-indigo-400 text-xs font-mono">SELECT FILES</span>
              </div>
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => upload(e.target.files)}
          />
        </div>
      </div>

      {/* Items grid */}
      {items.length === 0 ? (
        <div className="text-center py-20 text-white/20">
          <ImageIcon size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No items yet. Upload your first work above.</p>
        </div>
      ) : (
        <>
          <p className="text-white/30 text-xs font-mono mb-4 uppercase tracking-widest">{items.length} item{items.length !== 1 ? "s" : ""}</p>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="group relative glass border border-white/5 rounded-2xl overflow-hidden"
              >
                {/* Thumbnail */}
                <div className="relative bg-white/5" style={{ paddingBottom: "75%" }}>
                  {item.type === "video" ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Film size={28} className="text-white/20" />
                    </div>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                  )}
                  {/* Hover actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => setEditing(item)}
                      className="w-9 h-9 rounded-xl glass border border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteId(item.id)}
                      className="w-9 h-9 rounded-xl glass border border-red-500/30 flex items-center justify-center text-red-400/70 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Meta */}
                <div className="p-3">
                  <p className="text-white text-xs font-medium truncate">{item.title}</p>
                  <p className="text-indigo-400/70 text-xs mt-0.5">{item.category}</p>
                  {item.client && <p className="text-white/25 text-xs truncate">{item.client}</p>}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Edit modal */}
      {editing && (
        <EditModal
          item={editing}
          onSave={(updated) => {
            setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
            setEditing(null);
          }}
          onClose={() => setEditing(null)}
        />
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass border border-white/10 rounded-2xl p-6 w-full max-w-xs text-center">
            <AlertCircle size={28} className="text-red-400 mx-auto mb-3" />
            <p className="text-white font-semibold mb-1">Delete this item?</p>
            <p className="text-white/40 text-sm mb-5">This cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl border border-white/10 text-white/50 text-sm hover:border-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteItem(deleteId)}
                className="flex-1 py-2.5 rounded-xl bg-red-600/80 text-white text-sm font-medium hover:bg-red-500/80 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
