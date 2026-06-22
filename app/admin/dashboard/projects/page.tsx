"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, X, Check, Loader2, AlertCircle, Globe2 } from "lucide-react";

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

const COLOR_PRESETS = [
  { label: "Indigo", color: "from-indigo-500 to-purple-600", glow: "rgba(99,102,241,0.15)", accent: "#6366f1" },
  { label: "Emerald", color: "from-emerald-500 to-teal-600", glow: "rgba(16,185,129,0.15)", accent: "#10b981" },
  { label: "Amber", color: "from-amber-500 to-orange-600", glow: "rgba(245,158,11,0.15)", accent: "#f59e0b" },
  { label: "Rose", color: "from-rose-500 to-red-600", glow: "rgba(244,63,94,0.15)", accent: "#f43f5e" },
  { label: "Cyan", color: "from-cyan-500 to-sky-600", glow: "rgba(6,182,212,0.15)", accent: "#06b6d4" },
  { label: "Dark Green", color: "from-emerald-600 to-green-800", glow: "rgba(5,150,105,0.15)", accent: "#10b981" },
];

const STATUS_OPTIONS = ["Active", "In Development", "Completed", "Paused"];

const EMPTY_PROJECT: Omit<Project, "id" | "number"> = {
  title: "",
  role: "",
  desc: "",
  tags: [],
  color: "from-indigo-500 to-purple-600",
  glow: "rgba(99,102,241,0.15)",
  accent: "#6366f1",
  status: "In Development",
  features: [],
  link: "",
};

function ProjectForm({
  initial,
  onSave,
  onClose,
  title: modalTitle,
}: {
  initial: Omit<Project, "id" | "number">;
  onSave: (data: Omit<Project, "id" | "number">) => Promise<void>;
  onClose: () => void;
  title: string;
}) {
  const [form, setForm] = useState({ ...initial });
  const [tagsInput, setTagsInput] = useState(initial.tags.join(", "));
  const [featuresInput, setFeaturesInput] = useState(initial.features.join("\n"));
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    await onSave({
      ...form,
      tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
      features: featuresInput.split("\n").map((f) => f.trim()).filter(Boolean),
    });
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass border border-white/10 rounded-2xl p-6 w-full max-w-lg my-4">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white font-semibold">{modalTitle}</h3>
          <button onClick={onClose} className="text-white/30 hover:text-white/60 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Title *</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Project name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
              />
            </div>
            <div>
              <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Your Role</label>
              <input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Founder & Lead Dev"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
              />
            </div>
            <div>
              <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full bg-[#030712] border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors"
              >
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Description</label>
            <textarea
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              rows={3}
              placeholder="Describe the project…"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20 resize-none"
            />
          </div>

          <div>
            <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Tags (comma-separated)</label>
            <input
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="React, TypeScript, PostgreSQL"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
            />
          </div>

          <div>
            <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Features (one per line)</label>
            <textarea
              value={featuresInput}
              onChange={(e) => setFeaturesInput(e.target.value)}
              rows={4}
              placeholder="User authentication&#10;Dashboard analytics&#10;Real-time notifications"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20 resize-none"
            />
          </div>

          <div>
            <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Link (optional)</label>
            <input
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              placeholder="https://…"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
            />
          </div>

          <div>
            <label className="text-white/40 text-xs font-mono mb-2 block uppercase tracking-widest">Color Theme</label>
            <div className="flex flex-wrap gap-2">
              {COLOR_PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setForm({ ...form, color: p.color, glow: p.glow, accent: p.accent })}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all ${
                    form.color === p.color
                      ? "border-white/30 text-white"
                      : "border-white/10 text-white/40 hover:border-white/20"
                  }`}
                >
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${p.color}`} />
                  {p.label}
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
            disabled={saving || !form.title}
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

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Project | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/projects")
      .then((r) => r.json())
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  async function saveEdit(data: Omit<Project, "id" | "number">) {
    if (!editing) return;
    const res = await fetch(`/api/admin/projects/${editing.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const updated = await res.json();
      setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setEditing(null);
    }
  }

  async function saveNew(data: Omit<Project, "id" | "number">) {
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const newProject = await res.json();
      setProjects((prev) => [...prev, newProject]);
      setAdding(false);
    }
  }

  async function deleteProject(id: string) {
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    setProjects((prev) => prev.filter((p) => p.id !== id));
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
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white text-2xl font-bold">Projects</h1>
          <p className="text-white/30 text-sm mt-1">Add, edit, or remove project cards</p>
        </div>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition-colors"
        >
          <Plus size={15} />
          Add Project
        </button>
      </div>

      <div className="space-y-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="glass border border-white/5 rounded-2xl p-5 flex items-center gap-4 hover:border-white/10 transition-all group"
          >
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shrink-0`}
            >
              <Globe2 size={16} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-white font-medium text-sm">{project.title}</p>
                <span
                  className="text-xs px-2 py-0.5 rounded-full border"
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}40`,
                    background: `${project.accent}10`,
                  }}
                >
                  {project.status}
                </span>
              </div>
              <p className="text-white/30 text-xs truncate">{project.role}</p>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setEditing(project)}
                className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
              >
                <Pencil size={13} />
              </button>
              <button
                onClick={() => setDeleteId(project.id)}
                className="w-8 h-8 rounded-lg glass border border-red-500/20 flex items-center justify-center text-red-400/50 hover:text-red-400 transition-colors"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <ProjectForm
          initial={{ ...editing }}
          onSave={saveEdit}
          onClose={() => setEditing(null)}
          title={`Edit — ${editing.title}`}
        />
      )}

      {adding && (
        <ProjectForm
          initial={EMPTY_PROJECT}
          onSave={saveNew}
          onClose={() => setAdding(false)}
          title="New Project"
        />
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass border border-white/10 rounded-2xl p-6 w-full max-w-xs text-center">
            <AlertCircle size={28} className="text-red-400 mx-auto mb-3" />
            <p className="text-white font-semibold mb-1">Delete this project?</p>
            <p className="text-white/40 text-sm mb-5">This cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl border border-white/10 text-white/50 text-sm hover:border-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteProject(deleteId)}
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
