"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ExternalLink, Layers, ArrowUpRight, Globe2 } from "lucide-react";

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

const INITIAL_PROJECTS: Project[] = [
  {
    id: "walkers",
    number: "01",
    title: "Walkers Agency",
    role: "Founder & CEO",
    desc: "A premium marketing and creative agency delivering high-impact branding, visual identity, digital presence strategies, and communication solutions for businesses across Cameroon.",
    tags: ["Branding", "Marketing", "Creative Direction", "Digital Strategy", "Visual Design"],
    color: "from-indigo-500 to-purple-600",
    glow: "rgba(99,102,241,0.15)",
    accent: "#6366f1",
    status: "Active",
    features: ["Brand identity systems", "Social media strategy", "Visual content creation", "Digital marketing"],
    link: "",
  },
  {
    id: "terralink",
    number: "02",
    title: "Terralink",
    role: "Founder & Lead Developer",
    desc: "Africa's trusted real estate infrastructure — a PropTech platform solving property fraud, double sales, and transaction opacity in Cameroon. Every listing is legally verified, geolocated, and historically traced before publication. No listing without verification. No payment without guarantee.",
    tags: ["PropTech", "Spring Boot", "React", "Flutter", "PostgreSQL", "Mobile Money"],
    color: "from-emerald-600 to-green-800",
    glow: "rgba(5,150,105,0.15)",
    accent: "#10b981",
    status: "In Development",
    features: ["Legal verification system", "Certified geolocation", "Trust label tiers", "Secure escrow payments"],
    link: "",
  },
  {
    id: "church",
    number: "03",
    title: "Church Management App",
    role: "Lead Developer",
    desc: "A comprehensive digital management system for churches and religious organizations. Simplifies administration, member management, event scheduling, and financial tracking in one unified platform.",
    tags: ["Spring Boot", "Java", "React", "PostgreSQL", "REST API"],
    color: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.15)",
    accent: "#10b981",
    status: "In Development",
    features: ["Member management", "Event scheduling", "Financial tracking", "Communication tools"],
    link: "",
  },
  {
    id: "aiphoto",
    number: "04",
    title: "AI Photo Processing App",
    role: "Developer & Designer",
    desc: "An AI-powered image enhancement application that transforms ordinary photos into extraordinary visuals. Uses cutting-edge machine learning models to deliver professional-quality processing.",
    tags: ["Python", "AI", "Machine Learning", "Image Processing", "React"],
    color: "from-amber-500 to-orange-600",
    glow: "rgba(245,158,11,0.15)",
    accent: "#f59e0b",
    status: "In Development",
    features: ["AI enhancement", "Background removal", "Style transfer", "Batch processing"],
    link: "",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data: Project[]) => { if (data?.length) setProjects(data); })
      .catch(() => {});
  }, []);

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-96 h-96 bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-3 mb-6"
        >
          <Layers size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">Featured Projects</span>
          <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
        </motion.div>

        <motion.h2
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={1}
          variants={fadeUp}
          className="text-4xl sm:text-5xl font-bold text-white mb-4"
        >
          Things I&apos;ve <span className="gradient-text">Built.</span>
        </motion.h2>

        <motion.p
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={2}
          variants={fadeUp}
          className="text-white/40 max-w-xl mb-16"
        >
          A collection of active projects across tech, creative, and entrepreneurship.
        </motion.p>

        {/* Project grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={i + 3}
              variants={fadeUp}
              className="group relative glass border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 transition-all duration-500"
              style={{ boxShadow: `0 0 60px ${p.glow}` }}
            >
              {/* Top accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${p.color} opacity-50 group-hover:opacity-100 transition-opacity`} />

              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="text-xs font-mono opacity-40"
                        style={{ color: p.accent }}
                      >
                        {p.number}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full border"
                        style={{
                          color: p.accent,
                          borderColor: `${p.accent}40`,
                          background: `${p.accent}10`,
                        }}
                      >
                        {p.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{p.title}</h3>
                    <p className="text-white/30 text-sm mt-0.5">{p.role}</p>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300`}
                  >
                    <Globe2 size={18} className="text-white" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed mb-6">{p.desc}</p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs text-white/30">
                      <div className="w-1 h-1 rounded-full" style={{ background: p.accent }} />
                      {f}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                      style={{
                        color: `${p.accent}cc`,
                        borderColor: `${p.accent}20`,
                        background: `${p.accent}08`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover CTA */}
                <div className="flex items-center gap-2 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs text-white/30">Explore project</span>
                  <ArrowUpRight size={14} className="text-white/30" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={8}
          variants={fadeUp}
          className="text-center mt-12"
        >
          <p className="text-white/30 text-sm">
            <ExternalLink size={12} className="inline mr-1.5 mb-0.5" />
            More projects are always in the pipeline.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
