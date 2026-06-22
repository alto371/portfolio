"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import {
  Cpu, Palette, Globe, Camera, Zap, Rocket,
  TrendingUp, Eye, Heart
} from "lucide-react";

const interests = [
  { icon: Cpu, label: "Technology", desc: "Passionate about how tech shapes civilization", color: "#6366f1" },
  { icon: Zap, label: "Artificial Intelligence", desc: "AI is the defining frontier of our generation", color: "#a855f7" },
  { icon: Palette, label: "Creative Design", desc: "Beauty and function are not opposites", color: "#ec4899" },
  { icon: Globe, label: "Modern Web", desc: "The web is the most powerful creative medium", color: "#06b6d4" },
  { icon: Rocket, label: "Entrepreneurship", desc: "Building companies that create real impact", color: "#f59e0b" },
  { icon: Camera, label: "Photography", desc: "Visual storytelling through a lens", color: "#10b981" },
  { icon: TrendingUp, label: "Innovation", desc: "Challenging the status quo every single day", color: "#f43f5e" },
  { icon: Eye, label: "Visual Aesthetics", desc: "Design that makes people feel something", color: "#8b5cf6" },
];

const vision = [
  "Build technology products that solve real African problems at scale.",
  "Create a creative agency that competes globally with the world's best.",
  "Develop AI-powered tools that democratize creativity for everyone.",
  "Inspire a new generation of young African technologists and entrepreneurs.",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.07, ease: "easeOut" },
  }),
};

export default function Interests() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="interests" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-3 mb-6"
        >
          <Heart size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">Interests & Vision</span>
          <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Interests */}
          <div>
            <motion.h2
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold text-white mb-12"
            >
              What drives <span className="gradient-text">me.</span>
            </motion.h2>

            <div className="grid grid-cols-2 gap-3">
              {interests.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  custom={i + 2}
                  variants={fadeUp}
                  className="glass border border-white/5 rounded-2xl p-4 hover:border-white/10 transition-all duration-300 group"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `${item.color}15` }}
                  >
                    <item.icon size={16} style={{ color: item.color }} />
                  </div>
                  <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                  <p className="text-white/30 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Vision */}
          <div>
            <motion.h2
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold text-white mb-6"
            >
              My <span className="gradient-text-2">Vision.</span>
            </motion.h2>
            <motion.p
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              variants={fadeUp}
              className="text-white/40 text-sm leading-relaxed mb-10"
            >
              I believe in a future where young Africans lead global technology and creative industries.
              That future starts with each product I build, each brand I design, and each innovation I pursue.
            </motion.p>

            <div className="space-y-5">
              {vision.map((v, i) => (
                <motion.div
                  key={v}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  custom={i + 3}
                  variants={fadeUp}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center mt-0.5 group-hover:from-indigo-500/30 group-hover:to-purple-600/30 transition-all">
                    <span className="text-indigo-400 text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed pt-1">{v}</p>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={8}
              variants={fadeUp}
              className="mt-12 glass border border-indigo-500/20 rounded-2xl p-6"
            >
              <p className="text-white/70 text-sm italic leading-relaxed">
                &ldquo;The best way to predict the future is to build it. And I intend to build something
                extraordinary.&rdquo;
              </p>
              <p className="text-indigo-400 text-xs font-mono mt-3">— ARROGA ERNEST EYAMBE</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
