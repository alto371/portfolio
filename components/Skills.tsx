"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  Code2, Paintbrush, TrendingUp, Brain, Cpu,
  Music, Video, Camera, Globe, Mic, Briefcase,
  Star, Zap, Rocket, BookOpen, Layers,
} from "lucide-react";

type IconName = string;
const ICON_MAP: Record<IconName, React.ComponentType<{ size?: number; className?: string }>> = {
  Code2, Paintbrush, TrendingUp, Brain, Music, Video, Camera, Globe,
  Mic, Briefcase, Star, Zap, Rocket, BookOpen, Layers,
};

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

const LANGUAGE_COLORS: Record<string, string> = {
  Native: "text-indigo-300 border-indigo-500/30 bg-indigo-600/10",
  Fluent: "text-emerald-300 border-emerald-500/30 bg-emerald-600/10",
  Advanced: "text-cyan-300 border-cyan-500/30 bg-cyan-600/10",
  Intermediate: "text-amber-300 border-amber-500/30 bg-amber-600/10",
  Learning: "text-purple-300 border-purple-500/30 bg-purple-600/10",
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

function SkillBar({ name, level, color, i }: { name: string; level: number; color: string; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-white/70 font-medium">{name}</span>
        <span className="text-white/30 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

const FALLBACK: SkillsData = {
  categories: [
    { id: "development", label: "Development", icon: "Code2", color: "from-indigo-500 to-blue-600", glow: "rgba(99,102,241,0.2)", skills: [{ name: "Java", level: 80 }, { name: "Spring Boot", level: 75 }, { name: "React JS", level: 82 }, { name: "Python", level: 70 }, { name: "TypeScript", level: 72 }] },
    { id: "creative-design", label: "Creative & Design", icon: "Paintbrush", color: "from-purple-500 to-pink-600", glow: "rgba(168,85,247,0.2)", skills: [{ name: "Graphic Design", level: 88 }, { name: "Branding", level: 85 }, { name: "UI/UX", level: 75 }, { name: "Photography", level: 72 }] },
    { id: "marketing", label: "Marketing & Communication", icon: "TrendingUp", color: "from-emerald-500 to-teal-600", glow: "rgba(16,185,129,0.2)", skills: [{ name: "Digital Marketing", level: 78 }, { name: "Community Management", level: 82 }, { name: "Social Media", level: 85 }] },
    { id: "ai-innovation", label: "AI & Innovation", icon: "Brain", color: "from-amber-500 to-orange-600", glow: "rgba(245,158,11,0.2)", skills: [{ name: "AI Tools Mastery", level: 88 }, { name: "Prompt Engineering", level: 82 }, { name: "AI Workflows", level: 84 }] },
  ],
  techStack: ["Java", "Spring Boot", "React", "Python", "TypeScript", "Next.js", "Tailwind", "PostgreSQL", "OBS Studio", "VMix"],
  languages: [
    { name: "French", level: "Native", flag: "🇫🇷" },
    { name: "English", level: "Fluent", flag: "🇬🇧" },
    { name: "Spanish", level: "Learning", flag: "🇪🇸" },
  ],
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [skillsData, setSkillsData] = useState<SkillsData>(FALLBACK);

  useEffect(() => {
    fetch("/api/skills")
      .then((r) => r.json())
      .then((d: SkillsData) => { if (d?.categories?.length) setSkillsData(d); })
      .catch(() => {});
  }, []);

  const { categories, techStack, languages } = skillsData;

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} custom={0} variants={fadeUp} className="flex items-center gap-3 mb-6">
          <Cpu size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">Skills & Expertise</span>
          <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
        </motion.div>

        <motion.h2 initial="hidden" animate={inView ? "visible" : "hidden"} custom={1} variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-4">
          My <span className="gradient-text">Arsenal.</span>
        </motion.h2>

        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} custom={2} variants={fadeUp} className="text-white/40 max-w-xl mb-16">
          A multidisciplinary skill set spanning engineering, design, marketing, AI, and the arts.
        </motion.p>

        {/* Category cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {categories.map((cat, i) => {
            const Icon = ICON_MAP[cat.icon] ?? Star;
            return (
              <motion.div
                key={cat.id}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={i + 3}
                variants={fadeUp}
                className="glass border border-white/5 rounded-3xl p-7 hover:border-white/10 transition-all duration-500 group relative overflow-hidden"
                style={{ boxShadow: `0 0 60px ${cat.glow}` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center opacity-90`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-white">{cat.label}</h3>
                </div>
                <div className="space-y-4">
                  {cat.skills.map((skill, si) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} color={cat.color} i={si} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Languages */}
        {languages.length > 0 && (
          <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} custom={7} variants={fadeUp} className="mb-12">
            <h3 className="text-white/30 text-xs font-mono uppercase tracking-widest mb-5">Languages</h3>
            <div className="flex flex-wrap gap-3">
              {languages.map((lang) => (
                <div key={lang.name} className={`flex items-center gap-2.5 px-4 py-2.5 glass border rounded-xl ${LANGUAGE_COLORS[lang.level] ?? "text-white/60 border-white/10"}`}>
                  <span className="text-xl">{lang.flag}</span>
                  <div>
                    <p className="text-sm font-medium">{lang.name}</p>
                    <p className="text-xs opacity-60">{lang.level}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tech tags */}
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} custom={8} variants={fadeUp}>
          <h3 className="text-white/30 text-xs font-mono uppercase tracking-widest mb-5">Tech & Tools I Use</h3>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.5 + i * 0.04, duration: 0.4 }}
                className="px-4 py-2 glass border border-white/5 rounded-xl text-white/60 text-sm font-medium hover:border-indigo-500/30 hover:text-indigo-300 transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
