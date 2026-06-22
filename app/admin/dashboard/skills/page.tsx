"use client";

import { useEffect, useState } from "react";
import {
  Plus, Trash2, Pencil, Check, X, Loader2,
  ChevronDown, ChevronRight, Save,
} from "lucide-react";

interface Skill { name: string; level: number; }
interface Language { name: string; level: string; flag: string; }
interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
  glow: string;
  skills: Skill[];
}
interface SkillsData {
  categories: Category[];
  techStack: string[];
  languages: Language[];
}

const COLOR_PRESETS = [
  { label: "Indigo", color: "from-indigo-500 to-blue-600", glow: "rgba(99,102,241,0.2)" },
  { label: "Purple", color: "from-purple-500 to-pink-600", glow: "rgba(168,85,247,0.2)" },
  { label: "Emerald", color: "from-emerald-500 to-teal-600", glow: "rgba(16,185,129,0.2)" },
  { label: "Amber", color: "from-amber-500 to-orange-600", glow: "rgba(245,158,11,0.2)" },
  { label: "Rose", color: "from-rose-500 to-pink-600", glow: "rgba(244,63,94,0.2)" },
  { label: "Cyan", color: "from-cyan-500 to-sky-600", glow: "rgba(6,182,212,0.2)" },
];

const ICON_OPTIONS = [
  "Code2", "Paintbrush", "TrendingUp", "Brain", "Music",
  "Video", "Camera", "Globe", "Mic", "Briefcase",
  "Star", "Zap", "Rocket", "BookOpen", "Layers",
];

const LANGUAGE_LEVELS = ["Native", "Fluent", "Advanced", "Intermediate", "Learning"];

export default function SkillsAdmin() {
  const [data, setData] = useState<SkillsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Category form state
  const [addingCat, setAddingCat] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catForm, setCatForm] = useState({ label: "", icon: "Star", color: "from-indigo-500 to-blue-600", glow: "rgba(99,102,241,0.2)" });

  // Skill form state
  const [addingSkillTo, setAddingSkillTo] = useState<string | null>(null);
  const [skillForm, setSkillForm] = useState({ name: "", level: 70 });
  const [editingSkill, setEditingSkill] = useState<{ catId: string; idx: number } | null>(null);

  // Tech stack state
  const [newTag, setNewTag] = useState("");

  // Language state
  const [addingLang, setAddingLang] = useState(false);
  const [langForm, setLangForm] = useState({ name: "", level: "Fluent", flag: "🏳️" });

  useEffect(() => {
    fetch("/api/admin/skills")
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  async function save(d: SkillsData) {
    setSaving(true);
    const res = await fetch("/api/admin/skills", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(d),
    });
    if (res.ok) {
      setData(await res.json());
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
    setSaving(false);
  }

  function addCategory() {
    if (!data || !catForm.label.trim()) return;
    const id = catForm.label.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now();
    const newData = {
      ...data,
      categories: [...data.categories, { id, ...catForm, skills: [] }],
    };
    setData(newData);
    save(newData);
    setCatForm({ label: "", icon: "Star", color: "from-indigo-500 to-blue-600", glow: "rgba(99,102,241,0.2)" });
    setAddingCat(false);
  }

  function saveEditCategory() {
    if (!data || !editingCatId) return;
    const newData = {
      ...data,
      categories: data.categories.map((c) =>
        c.id === editingCatId ? { ...c, ...catForm } : c
      ),
    };
    setData(newData);
    save(newData);
    setEditingCatId(null);
  }

  function deleteCategory(id: string) {
    if (!data) return;
    const newData = { ...data, categories: data.categories.filter((c) => c.id !== id) };
    setData(newData);
    save(newData);
  }

  function addSkill(catId: string) {
    if (!data || !skillForm.name.trim()) return;
    const newData = {
      ...data,
      categories: data.categories.map((c) =>
        c.id === catId
          ? { ...c, skills: [...c.skills, { name: skillForm.name, level: skillForm.level }] }
          : c
      ),
    };
    setData(newData);
    save(newData);
    setSkillForm({ name: "", level: 70 });
    setAddingSkillTo(null);
  }

  function saveEditSkill(catId: string, idx: number) {
    if (!data) return;
    const newData = {
      ...data,
      categories: data.categories.map((c) =>
        c.id === catId
          ? { ...c, skills: c.skills.map((s, i) => (i === idx ? { ...skillForm } : s)) }
          : c
      ),
    };
    setData(newData);
    save(newData);
    setEditingSkill(null);
  }

  function deleteSkill(catId: string, idx: number) {
    if (!data) return;
    const newData = {
      ...data,
      categories: data.categories.map((c) =>
        c.id === catId
          ? { ...c, skills: c.skills.filter((_, i) => i !== idx) }
          : c
      ),
    };
    setData(newData);
    save(newData);
  }

  function addTag() {
    if (!data || !newTag.trim()) return;
    if (data.techStack.includes(newTag.trim())) { setNewTag(""); return; }
    const newData = { ...data, techStack: [...data.techStack, newTag.trim()] };
    setData(newData);
    save(newData);
    setNewTag("");
  }

  function removeTag(tag: string) {
    if (!data) return;
    const newData = { ...data, techStack: data.techStack.filter((t) => t !== tag) };
    setData(newData);
    save(newData);
  }

  function addLanguage() {
    if (!data || !langForm.name.trim()) return;
    const newData = { ...data, languages: [...data.languages, { ...langForm }] };
    setData(newData);
    save(newData);
    setLangForm({ name: "", level: "Fluent", flag: "🏳️" });
    setAddingLang(false);
  }

  function deleteLanguage(idx: number) {
    if (!data) return;
    const newData = { ...data, languages: data.languages.filter((_, i) => i !== idx) };
    setData(newData);
    save(newData);
  }

  if (loading) {
    return <div className="p-8 flex items-center gap-2 text-white/30"><Loader2 size={16} className="animate-spin" /> Loading…</div>;
  }
  if (!data) return null;

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white text-2xl font-bold">Skills</h1>
          <p className="text-white/30 text-sm mt-1">Manage skill categories, tech stack, and languages</p>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="flex items-center gap-1.5 text-emerald-400 text-xs"><Check size={12} />Saved</span>
          )}
          {saving && <Loader2 size={14} className="text-white/30 animate-spin" />}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div className="glass border border-white/5 rounded-2xl overflow-hidden mb-4">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <p className="text-white/60 text-xs font-mono uppercase tracking-widest">Skill Categories</p>
          <button
            onClick={() => { setAddingCat(true); setEditingCatId(null); setCatForm({ label: "", icon: "Star", color: "from-indigo-500 to-blue-600", glow: "rgba(99,102,241,0.2)" }); }}
            className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <Plus size={13} /> Add Category
          </button>
        </div>

        {/* Add category form */}
        {addingCat && (
          <div className="px-5 py-4 border-b border-white/5 bg-white/[0.02]">
            <p className="text-white/40 text-xs font-mono mb-3 uppercase tracking-widest">New Category</p>
            <div className="space-y-3">
              <input
                value={catForm.label}
                onChange={(e) => setCatForm({ ...catForm, label: e.target.value })}
                placeholder="Category name"
                autoFocus
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors"
              />
              <div>
                <p className="text-white/30 text-xs mb-2">Icon</p>
                <div className="flex flex-wrap gap-2">
                  {ICON_OPTIONS.map((ic) => (
                    <button key={ic} onClick={() => setCatForm({ ...catForm, icon: ic })}
                      className={`px-2.5 py-1 rounded-lg text-xs border transition-all ${catForm.icon === ic ? "border-indigo-500/50 bg-indigo-600/20 text-indigo-300" : "border-white/10 text-white/40 hover:border-white/20"}`}
                    >{ic}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-white/30 text-xs mb-2">Color</p>
                <div className="flex flex-wrap gap-2">
                  {COLOR_PRESETS.map((p) => (
                    <button key={p.label} onClick={() => setCatForm({ ...catForm, color: p.color, glow: p.glow })}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-all ${catForm.color === p.color ? "border-white/30 text-white" : "border-white/10 text-white/40"}`}
                    >
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${p.color}`} />{p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setAddingCat(false)} className="px-3 py-2 rounded-xl border border-white/10 text-white/40 text-sm hover:border-white/20 transition-colors">Cancel</button>
                <button onClick={addCategory} disabled={!catForm.label.trim()} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-500 disabled:opacity-40 transition-colors">Add</button>
              </div>
            </div>
          </div>
        )}

        {/* Category list */}
        <div className="divide-y divide-white/5">
          {data.categories.map((cat) => (
            <div key={cat.id}>
              {/* Category header */}
              {editingCatId === cat.id ? (
                <div className="px-5 py-4 bg-white/[0.02]">
                  <div className="space-y-3">
                    <input value={catForm.label} onChange={(e) => setCatForm({ ...catForm, label: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50"
                    />
                    <div className="flex flex-wrap gap-2">
                      {COLOR_PRESETS.map((p) => (
                        <button key={p.label} onClick={() => setCatForm({ ...catForm, color: p.color, glow: p.glow })}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-all ${catForm.color === p.color ? "border-white/30 text-white" : "border-white/10 text-white/40"}`}
                        >
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${p.color}`} />{p.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditingCatId(null)} className="px-3 py-1.5 rounded-xl border border-white/10 text-white/40 text-sm">Cancel</button>
                      <button onClick={saveEditCategory} className="px-4 py-1.5 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-500">Save</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-white/[0.02] transition-colors group"
                >
                  <button onClick={() => setExpanded(expanded === cat.id ? null : cat.id)} className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center shrink-0`}>
                      <span className="text-white text-xs font-bold">{cat.label[0]}</span>
                    </div>
                    <span className="text-white text-sm font-medium">{cat.label}</span>
                    <span className="text-white/20 text-xs">{cat.skills.length} skills</span>
                    {expanded === cat.id ? <ChevronDown size={13} className="text-white/30 ml-auto" /> : <ChevronRight size={13} className="text-white/30 ml-auto" />}
                  </button>
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => { setEditingCatId(cat.id); setCatForm({ label: cat.label, icon: cat.icon, color: cat.color, glow: cat.glow }); setAddingCat(false); }}
                      className="w-7 h-7 rounded-lg glass border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors">
                      <Pencil size={12} />
                    </button>
                    <button onClick={() => deleteCategory(cat.id)}
                      className="w-7 h-7 rounded-lg glass border border-red-500/20 flex items-center justify-center text-red-400/40 hover:text-red-400 transition-colors">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              )}

              {/* Skills list (expanded) */}
              {expanded === cat.id && (
                <div className="px-5 pb-4 bg-white/[0.015] border-t border-white/5">
                  <div className="space-y-2 pt-3">
                    {cat.skills.map((skill, idx) => (
                      <div key={idx}>
                        {editingSkill?.catId === cat.id && editingSkill.idx === idx ? (
                          <div className="flex items-center gap-2 py-1">
                            <input value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs outline-none focus:border-indigo-500/50"
                            />
                            <div className="flex items-center gap-2 w-28">
                              <input type="range" min={0} max={100} value={skillForm.level}
                                onChange={(e) => setSkillForm({ ...skillForm, level: Number(e.target.value) })}
                                className="flex-1 accent-indigo-500"
                              />
                              <span className="text-white/40 text-xs w-8 text-right">{skillForm.level}%</span>
                            </div>
                            <button onClick={() => saveEditSkill(cat.id, idx)} className="w-6 h-6 rounded-md bg-indigo-600/80 flex items-center justify-center">
                              <Check size={11} className="text-white" />
                            </button>
                            <button onClick={() => setEditingSkill(null)} className="w-6 h-6 rounded-md glass border border-white/10 flex items-center justify-center">
                              <X size={11} className="text-white/40" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 group/skill py-1">
                            <span className="text-white/60 text-xs w-32 truncate">{skill.name}</span>
                            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div className={`h-full bg-gradient-to-r ${cat.color} rounded-full`} style={{ width: `${skill.level}%` }} />
                            </div>
                            <span className="text-white/30 text-xs w-8 text-right font-mono">{skill.level}%</span>
                            <div className="flex items-center gap-1 opacity-0 group-hover/skill:opacity-100 transition-opacity">
                              <button onClick={() => { setEditingSkill({ catId: cat.id, idx }); setSkillForm({ name: skill.name, level: skill.level }); }}
                                className="w-5 h-5 rounded flex items-center justify-center text-white/30 hover:text-white transition-colors">
                                <Pencil size={10} />
                              </button>
                              <button onClick={() => deleteSkill(cat.id, idx)}
                                className="w-5 h-5 rounded flex items-center justify-center text-red-400/30 hover:text-red-400 transition-colors">
                                <Trash2 size={10} />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Add skill form */}
                  {addingSkillTo === cat.id ? (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
                      <input value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                        placeholder="Skill name" autoFocus
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs outline-none focus:border-indigo-500/50"
                        onKeyDown={(e) => { if (e.key === "Enter") addSkill(cat.id); }}
                      />
                      <div className="flex items-center gap-1.5 w-32">
                        <input type="range" min={0} max={100} value={skillForm.level}
                          onChange={(e) => setSkillForm({ ...skillForm, level: Number(e.target.value) })}
                          className="flex-1 accent-indigo-500"
                        />
                        <span className="text-white/40 text-xs w-8">{skillForm.level}%</span>
                      </div>
                      <button onClick={() => addSkill(cat.id)} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs hover:bg-indigo-500 transition-colors">Add</button>
                      <button onClick={() => setAddingSkillTo(null)} className="text-white/30 hover:text-white/60 transition-colors"><X size={14} /></button>
                    </div>
                  ) : (
                    <button onClick={() => { setAddingSkillTo(cat.id); setSkillForm({ name: "", level: 70 }); setEditingSkill(null); }}
                      className="flex items-center gap-1.5 text-xs text-indigo-400/60 hover:text-indigo-400 transition-colors mt-3 pt-3 border-t border-white/5 w-full">
                      <Plus size={12} /> Add skill
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── TECH STACK ── */}
      <div className="glass border border-white/5 rounded-2xl p-5 mb-4">
        <p className="text-white/60 text-xs font-mono uppercase tracking-widest mb-4">Tech & Tools Stack</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {data.techStack.map((tag) => (
            <div key={tag} className="flex items-center gap-1.5 px-3 py-1.5 glass border border-white/10 rounded-xl text-xs text-white/60 group">
              {tag}
              <button onClick={() => removeTag(tag)} className="text-white/20 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                <X size={11} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input value={newTag} onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") addTag(); }}
            placeholder="Add a tool or technology…"
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
          />
          <button onClick={addTag} disabled={!newTag.trim()}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-500 disabled:opacity-40 transition-colors flex items-center gap-1.5">
            <Plus size={13} /> Add
          </button>
        </div>
      </div>

      {/* ── LANGUAGES ── */}
      <div className="glass border border-white/5 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-white/60 text-xs font-mono uppercase tracking-widest">Languages</p>
          <button onClick={() => setAddingLang(true)} className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
            <Plus size={13} /> Add
          </button>
        </div>
        <div className="space-y-2 mb-3">
          {data.languages.map((lang, idx) => (
            <div key={idx} className="flex items-center gap-3 glass border border-white/5 rounded-xl px-4 py-2.5 group">
              <span className="text-lg">{lang.flag}</span>
              <span className="text-white text-sm font-medium flex-1">{lang.name}</span>
              <span className="text-xs px-2 py-0.5 rounded-full border border-indigo-500/30 text-indigo-400/80 bg-indigo-600/10">{lang.level}</span>
              <button onClick={() => deleteLanguage(idx)}
                className="text-red-400/20 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
        {addingLang && (
          <div className="border-t border-white/5 pt-4 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <input value={langForm.flag} onChange={(e) => setLangForm({ ...langForm, flag: e.target.value })}
                placeholder="🏳️"
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-center text-lg outline-none focus:border-indigo-500/50"
              />
              <input value={langForm.name} onChange={(e) => setLangForm({ ...langForm, name: e.target.value })}
                placeholder="Language"
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50"
              />
              <select value={langForm.level} onChange={(e) => setLangForm({ ...langForm, level: e.target.value })}
                className="bg-[#030712] border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-indigo-500/50">
                {LANGUAGE_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setAddingLang(false)} className="px-3 py-2 rounded-xl border border-white/10 text-white/40 text-sm">Cancel</button>
              <button onClick={addLanguage} disabled={!langForm.name.trim()} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm disabled:opacity-40">Add Language</button>
            </div>
          </div>
        )}
      </div>

      {/* Save indicator */}
      <div className="mt-6 flex justify-end">
        <div className="flex items-center gap-2 text-white/20 text-xs">
          {saving ? <><Loader2 size={12} className="animate-spin" /> Saving…</> : saved ? <><Check size={12} className="text-emerald-400" /><span className="text-emerald-400">All changes saved</span></> : <><Save size={12} /> Changes save automatically</>}
        </div>
      </div>
    </div>
  );
}
