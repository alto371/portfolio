"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-white/5 overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-96 h-32 bg-indigo-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                AE
              </div>
              <span className="font-bold text-white text-sm tracking-wide">ARROGA ERNEST EYAMBE</span>
            </div>
            <p className="text-white/30 text-xs">
              Creative Technologist · Software Engineer · Entrepreneur
            </p>
            <p className="text-white/20 text-xs mt-1 font-mono">Yaoundé, Cameroon</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 text-white/30 text-xs hover:text-white/70 transition-colors rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-indigo-500/30 transition-all"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-xs font-mono">
            © {new Date().getFullYear()} ARROGA ERNEST EYAMBE. All rights reserved.
          </p>
          <p className="text-white/15 text-xs font-mono">
            Built with Next.js · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
