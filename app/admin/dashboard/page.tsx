"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Images, Layers, User, ArrowRight, Clock } from "lucide-react";

interface GalleryItem { id: string; title: string; category: string; createdAt: string; }
interface Project { id: string; title: string; status: string; }

export default function DashboardOverview() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/api/admin/gallery").then(r => r.json()).then(setGallery).catch(() => {});
    fetch("/api/admin/projects").then(r => r.json()).then(setProjects).catch(() => {});
  }, []);

  const stats = [
    { label: "Gallery Items", value: gallery.length, icon: Images, href: "/admin/dashboard/gallery", color: "from-indigo-500 to-purple-600" },
    { label: "Projects", value: projects.length, icon: Layers, href: "/admin/dashboard/projects", color: "from-emerald-500 to-teal-600" },
    { label: "Active Projects", value: projects.filter(p => p.status === "Active").length, icon: User, href: "/admin/dashboard/projects", color: "from-amber-500 to-orange-600" },
  ];

  const recent = [...gallery]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold">Overview</h1>
        <p className="text-white/30 text-sm mt-1">Manage your portfolio content</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="glass border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all group"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
              <s.icon size={18} className="text-white" />
            </div>
            <p className="text-white text-2xl font-bold">{s.value}</p>
            <p className="text-white/40 text-xs mt-1">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Upload to Gallery", href: "/admin/dashboard/gallery", desc: "Add designs, photos, videos" },
          { label: "Edit Projects", href: "/admin/dashboard/projects", desc: "Update project cards" },
          { label: "Update Profile", href: "/admin/dashboard/profile", desc: "Edit your info & bio" },
        ].map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className="glass border border-white/5 rounded-2xl p-5 hover:border-indigo-500/20 transition-all group"
          >
            <p className="text-white text-sm font-medium mb-1">{a.label}</p>
            <p className="text-white/30 text-xs">{a.desc}</p>
            <ArrowRight size={14} className="text-indigo-400 mt-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>

      {/* Recent uploads */}
      {recent.length > 0 && (
        <div className="glass border border-white/5 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={13} className="text-white/30" />
            <p className="text-white/60 text-xs font-mono uppercase tracking-widest">Recent Uploads</p>
          </div>
          <div className="space-y-3">
            {recent.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm">{item.title}</p>
                  <p className="text-white/30 text-xs">{item.category}</p>
                </div>
                <p className="text-white/20 text-xs">
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
