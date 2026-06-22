"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { Clock, Star, Rocket, Zap, Code2, Briefcase } from "lucide-react";

const events = [
  {
    year: "2006",
    icon: Star,
    title: "The Beginning",
    desc: "Born on July 17 in Cameroon. The journey of a creative technologist begins.",
    accent: "#6366f1",
    tag: "Origin",
  },
  {
    year: "2018",
    icon: Code2,
    title: "First Lines of Code",
    desc: "Discovered programming at a young age. The fascination with building things digitally sparked a lifelong passion.",
    accent: "#06b6d4",
    tag: "Dev",
  },
  {
    year: "2020",
    icon: Zap,
    title: "Design Awakening",
    desc: "Started exploring graphic design and visual communication. Realized the power of combining code with aesthetics.",
    accent: "#a855f7",
    tag: "Creative",
  },
  {
    year: "2022",
    icon: Briefcase,
    title: "First Real Projects",
    desc: "Delivered first client branding and digital work. Stepped into the real world of creative technology.",
    accent: "#10b981",
    tag: "Work",
  },
  {
    year: "2023",
    icon: Rocket,
    title: "Founded Walkers Agency",
    desc: "Launched Walkers Agency — a full creative and marketing agency. Started building a team and serving real clients across Cameroon.",
    accent: "#f59e0b",
    tag: "Entrepreneurship",
    highlight: true,
  },
  {
    year: "2024",
    icon: Code2,
    title: "HND Software Engineering",
    desc: "Pursuing Higher National Diploma in Software Engineering. Deepening technical foundation while running the agency in parallel.",
    accent: "#6366f1",
    tag: "Education",
  },
  {
    year: "2025",
    icon: Briefcase,
    title: "Cabral Libii Election Campaign",
    desc: "Served as a communication team member for Honorable Cabral Libii during the 2025 Cameroonian presidential election campaign. Gained real-world experience in political communication and mass outreach strategy.",
    accent: "#06b6d4",
    tag: "Politics",
  },
  {
    year: "2025",
    icon: Zap,
    title: "Internship — Ecolab High Tech",
    desc: "Currently completing an internship at Ecolab High Tech, a young innovative startup. Applying technical and creative skills in a real entrepreneurial environment.",
    accent: "#10b981",
    tag: "Experience",
  },
  {
    year: "2025",
    icon: Rocket,
    title: "Building the Future",
    desc: "Simultaneously developing Terralink, Church Management App, and AI Photo Processing App while growing Walkers Agency. Multiple ambitious projects in full motion.",
    accent: "#ec4899",
    tag: "Now",
    highlight: true,
  },
];

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="journey" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          variants={fadeLeft}
          className="flex items-center gap-3 mb-6"
        >
          <Clock size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">Experience & Journey</span>
          <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
        </motion.div>

        <motion.h2
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={1}
          variants={fadeLeft}
          className="text-4xl sm:text-5xl font-bold text-white mb-16"
        >
          My <span className="gradient-text">Journey.</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/20 to-transparent" />

          <div className="space-y-10">
            {events.map((event, i) => (
              <motion.div
                key={event.year + event.title}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={i + 2}
                variants={fadeLeft}
                className="relative flex gap-8 group"
              >
                {/* Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                      event.highlight ? "border border-opacity-30" : "glass border border-white/5"
                    }`}
                    style={
                      event.highlight
                        ? {
                            background: `${event.accent}20`,
                            borderColor: `${event.accent}40`,
                            boxShadow: `0 0 30px ${event.accent}30`,
                          }
                        : {}
                    }
                  >
                    <event.icon
                      size={20}
                      style={{ color: event.accent }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 pb-2 ${event.highlight ? "" : ""}`}>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span
                      className="text-xs font-mono font-bold"
                      style={{ color: event.accent }}
                    >
                      {event.year}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full border"
                      style={{
                        color: `${event.accent}cc`,
                        borderColor: `${event.accent}30`,
                        background: `${event.accent}10`,
                      }}
                    >
                      {event.tag}
                    </span>
                    {event.highlight && (
                      <span className="text-xs text-amber-400 font-medium">★ Milestone</span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{event.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
