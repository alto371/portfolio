"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Loader2, Save, Upload, UserCircle } from "lucide-react";

interface Profile {
  name: string;
  nickname: string;
  location: string;
  email: string;
  bio: string;
  roles: string[];
  education: string;
  photo?: string;
  socials: {
    whatsapp: string;
    instagram: string;
    linkedin: string;
    tiktok: string;
  };
}

export default function ProfileAdmin() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [rolesInput, setRolesInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const photoRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/admin/profile")
      .then((r) => r.json())
      .then((data: Profile) => {
        setProfile(data);
        setRolesInput(data.roles?.join(", ") ?? "");
      });
  }, []);

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    const fd = new FormData();
    fd.append("photo", file);
    const res = await fetch("/api/admin/profile/photo", { method: "POST", body: fd });
    if (res.ok) {
      const { photo } = await res.json();
      setProfile((p) => p ? { ...p, photo } : p);
    }
    setUploadingPhoto(false);
    if (photoRef.current) photoRef.current.value = "";
  }

  async function save() {
    if (!profile) return;
    setSaving(true);
    const updated = {
      ...profile,
      roles: rolesInput.split(",").map((r) => r.trim()).filter(Boolean),
    };
    const res = await fetch("/api/admin/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    if (res.ok) {
      setProfile(await res.json());
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  }

  if (!profile) {
    return (
      <div className="p-8 flex items-center gap-2 text-white/30">
        <Loader2 size={16} className="animate-spin" /> Loading…
      </div>
    );
  }

  function field(label: string, key: keyof Profile, type = "text", rows?: number) {
    const value = profile![key];
    const strVal = typeof value === "string" ? value : "";

    return (
      <div>
        <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">{label}</label>
        {rows ? (
          <textarea
            value={strVal}
            onChange={(e) => setProfile({ ...profile!, [key]: e.target.value })}
            rows={rows}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors resize-none"
          />
        ) : (
          <input
            type={type}
            value={strVal}
            onChange={(e) => setProfile({ ...profile!, [key]: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors"
          />
        )}
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white text-2xl font-bold">Profile</h1>
          <p className="text-white/30 text-sm mt-1">Update your personal information</p>
        </div>
        <button
          onClick={save}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 disabled:opacity-50 transition-colors"
        >
          {saving ? <Loader2 size={14} className="animate-spin" /> : saved ? <Check size={14} /> : <Save size={14} />}
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      {/* Profile Photo */}
      <div className="glass border border-white/5 rounded-2xl p-6 mb-4">
        <p className="text-white/60 text-xs font-mono uppercase tracking-widest mb-5">Profile Photo</p>
        <div className="flex items-center gap-6">
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt="Profile photo"
                fill
                sizes="80px"
                className="object-cover"
              />
            ) : (
              <UserCircle size={36} className="text-white/20" />
            )}
            {uploadingPhoto && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <Loader2 size={18} className="text-white animate-spin" />
              </div>
            )}
          </div>

          <div>
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-white/60 text-sm hover:border-indigo-500/40 hover:text-white/80 transition-all cursor-pointer">
              <Upload size={13} />
              {uploadingPhoto ? "Uploading…" : profile.photo ? "Change Photo" : "Upload Photo"}
              <input
                ref={photoRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={handlePhotoUpload}
                disabled={uploadingPhoto}
              />
            </label>
            <p className="text-white/20 text-xs mt-2">JPG, PNG, WebP — max 10MB</p>
            {profile.photo && (
              <p className="text-indigo-400/60 text-xs mt-1">✓ Photo saved</p>
            )}
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="glass border border-white/5 rounded-2xl p-6 mb-4">
        <p className="text-white/60 text-xs font-mono uppercase tracking-widest mb-5">Personal Info</p>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {field("Full Name", "name")}
            {field("Nickname", "nickname")}
            {field("Location", "location")}
            {field("Email", "email", "email")}
          </div>
          {field("Education", "education")}
          <div>
            <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">Roles (comma-separated)</label>
            <input
              value={rolesInput}
              onChange={(e) => setRolesInput(e.target.value)}
              placeholder="Creative Technologist, Software Engineer, …"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors"
            />
            <p className="text-white/20 text-xs mt-1.5">These cycle in the hero section</p>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="glass border border-white/5 rounded-2xl p-6 mb-4">
        <p className="text-white/60 text-xs font-mono uppercase tracking-widest mb-5">Bio</p>
        {field("About Text", "bio", "text", 5)}
      </div>

      {/* Socials */}
      <div className="glass border border-white/5 rounded-2xl p-6">
        <p className="text-white/60 text-xs font-mono uppercase tracking-widest mb-5">Social Links</p>
        <div className="space-y-3">
          {(["whatsapp", "instagram", "linkedin", "tiktok"] as const).map((key) => (
            <div key={key}>
              <label className="text-white/40 text-xs font-mono mb-1.5 block uppercase tracking-widest">{key}</label>
              <input
                value={profile.socials?.[key] ?? ""}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    socials: { ...profile.socials, [key]: e.target.value },
                  })
                }
                placeholder={`https://${key}.com/…`}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-white/20"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={save}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 disabled:opacity-50 transition-colors"
        >
          {saving ? <Loader2 size={14} className="animate-spin" /> : saved ? <Check size={14} /> : <Save size={14} />}
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
