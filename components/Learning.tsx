"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { BookOpen, TrendingUp } from "lucide-react";

const learningItems = [
  {
    area: "Advanced Web Architecture",
    desc: "Deep-diving into scalable frontend patterns, micro-frontends, and performance optimization for production-grade applications.",
    progress: 65,
    color: "from-indigo-500 to-blue-600",
    accent: "#6366f1",
    tags: ["Next.js", "React", "Performance"],
  },
  {
    area: "AI Engineering & LLMs",
    desc: "Exploring large language model integration, prompt engineering, and building AI-native applications with modern APIs.",
    progress: 72,
    color: "from-purple-500 to-pink-600",
    accent: "#a855f7",
    tags: ["OpenAI", "LangChain", "Python"],
  },
  {
    area: "UI/UX Design Systems",
    desc: "Mastering design system architecture, component libraries, and the bridge between code and pixel-perfect design.",
    progress: 58,
    color: "from-emerald-500 to-teal-600",
    accent: "#10b981",
    tags: ["Figma", "Design Tokens", "Accessibility"],
  },
  {
    area: "Backend Scalability",
    desc: "Learning distributed systems concepts, microservices with Spring Boot, Docker orchestration, and cloud deployment patterns.",
    progress: 55,
    color: "from-amber-500 to-orange-600",
    accent: "#f59e0b",
    tags: ["Spring Boot", "Docker", "PostgreSQL"],
  },
  {
    area: "Creative Coding & Motion",
    desc: "Experimenting with generative art, WebGL shaders, Three.js, and the intersection of code and visual expression.",
    progress: 45,
    color: "from-rose-500 to-red-600",
    accent: "#f43f5e",
    tags: ["Three.js", "WebGL", "GSAP"],
  },
  {
    area: "Digital Marketing Analytics",
    desc: "Building data-driven marketing strategies, mastering analytics tools, and understanding growth mechanics at scale.",
    progress: 70,
    color: "from-cyan-500 to-sky-600",
    accent: "#06b6d4",
    tags: ["Analytics", "SEO", "Growth"],
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function Learning() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="learning" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute left-0 bottom-0 w-72 h-72 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-3 mb-6"
        >
          <BookOpen size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">
            What I&apos;m Learning
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-16">
          <motion.h2
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={1}
            variants={fadeUp}
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            Always <span className="gradient-text">Growing.</span>
          </motion.h2>
          <motion.p
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={2}
            variants={fadeUp}
            className="text-white/40 max-w-sm text-sm"
          >
            Growth is a lifestyle. Every day I expand my understanding of technology, design, and the world.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {learningItems.map((item, i) => (
            <motion.div
              key={item.area}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={i + 3}
              variants={fadeUp}
              className="glass border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all duration-300 group"
            >
              {/* Progress ring area */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-sm mb-1">{item.area}</h3>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp size={11} style={{ color: item.accent }} />
                    <span className="text-xs font-mono" style={{ color: item.accent }}>
                      {item.progress}% progress
                    </span>
                  </div>
                </div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: `${item.accent}20`, color: item.accent }}
                >
                  {item.progress}
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-white/5 rounded-full overflow-hidden mb-4">
                <motion.div
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${item.progress}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                />
              </div>

              <p className="text-white/40 text-xs leading-relaxed mb-4">{item.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-xs border"
                    style={{
                      color: `${item.accent}99`,
                      borderColor: `${item.accent}20`,
                      background: `${item.accent}08`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
