"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Lightbulb, Rocket, Palette, Globe } from "lucide-react";

const traits = [
  {
    icon: Code2Icon,
    title: "Engineer",
    desc: "I build clean, scalable systems — from backend APIs to responsive frontends. Code is my primary creative medium.",
  },
  {
    icon: Palette,
    title: "Designer",
    desc: "Design thinking is woven into everything I do. I believe great software must also be visually powerful.",
  },
  {
    icon: Rocket,
    title: "Founder",
    desc: "As CEO of Walkers Agency, I transform ideas into brands and digital presences that connect with people.",
  },
  {
    icon: Lightbulb,
    title: "Innovator",
    desc: "I chase what's next — AI, emerging tech, new creative tools — always building toward the future.",
  },
];

function Code2Icon({ ...props }: React.ComponentProps<typeof Lightbulb>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => { if (d?.photo) setPhoto(d.photo); })
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* BG accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-3 mb-6"
        >
          <Globe size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">About Me</span>
          <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.h2
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6"
            >
              I build things that{" "}
              <span className="gradient-text">matter.</span>
            </motion.h2>

            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              variants={fadeUp}
              className="space-y-4 text-white/60 leading-relaxed"
            >
              <p>
                I&apos;m ARROGA ERNEST EYAMBE — a young creative technologist from Yaoundé, Cameroon,
                born on July 17, 2006. At 19, I&apos;m already building companies, shipping software,
                and crafting digital brands that leave lasting impressions.
              </p>
              <p>
                My mindset sits at the convergence of engineering precision and design intuition.
                I don&apos;t just write code — I create experiences. I don&apos;t just make visuals —
                I communicate ideas. Every project I touch carries a piece of my ambition to push
                what&apos;s possible.
              </p>
              <p>
                Whether it&apos;s developing AI-powered applications, leading a creative agency,
                or architecting backend systems with Java and Spring Boot, I bring the same energy:
                relentless, intentional, visionary.
              </p>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={3}
              variants={fadeUp}
              className="flex flex-wrap gap-2 mt-8"
            >
              {[
                "HND Software Engineering",
                "Yaoundé, Cameroon",
                "Class of 2006",
                "Founder & CEO",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg glass border border-white/5 text-white/50 text-xs font-mono"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Profile photo */}
          {photo && (
            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              variants={fadeUp}
              className="relative w-full max-w-[260px] mx-auto aspect-square rounded-3xl overflow-hidden glass border border-white/10 mb-2"
              style={{ boxShadow: "0 0 60px rgba(99,102,241,0.12)" }}
            >
              <Image
                src={photo}
                alt="Profile photo"
                fill
                sizes="260px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </motion.div>
          )}

          {/* Trait cards */}
          <div className="grid grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <motion.div
                key={t.title}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={i + 2}
                variants={fadeUp}
                className="glass border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <t.icon size={18} className="text-indigo-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{t.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
