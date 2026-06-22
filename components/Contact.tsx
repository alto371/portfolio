"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Mail, MessageCircle, Send, CheckCircle,
  Link, AtSign, ExternalLink
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [profileEmail, setProfileEmail] = useState("aeealto@gmail.com");
  const [profileSocials, setProfileSocials] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d?.email) setProfileEmail(d.email);
        if (d?.socials) setProfileSocials(d.socials);
      })
      .catch(() => {});
  }, []);

  const socials = [
    {
      icon: Mail,
      label: "Email",
      value: profileEmail,
      href: `mailto:${profileEmail}`,
      color: "#6366f1",
      glow: "rgba(99,102,241,0.2)",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: profileSocials.whatsapp || "+237 ··· ··· ···",
      href: profileSocials.whatsapp ? `https://wa.me/${profileSocials.whatsapp.replace(/\D/g, "")}` : "https://wa.me/237",
      color: "#25D366",
      glow: "rgba(37,211,102,0.2)",
    },
    {
      icon: ExternalLink,
      label: "Instagram",
      value: profileSocials.instagram || "@arrogaernest",
      href: profileSocials.instagram || "https://instagram.com/arrogaernest",
      color: "#E1306C",
      glow: "rgba(225,48,108,0.2)",
    },
    {
      icon: AtSign,
      label: "TikTok",
      value: profileSocials.tiktok || "@arrogaernest",
      href: profileSocials.tiktok || "https://tiktok.com/@arrogaernest",
      color: "#888",
      glow: "rgba(255,255,255,0.1)",
    },
    {
      icon: Link,
      label: "LinkedIn",
      value: profileSocials.linkedin || "ARROGA ERNEST EYAMBE",
      href: profileSocials.linkedin || "https://linkedin.com/in/arroga-ernest-eyambe",
      color: "#0A66C2",
      glow: "rgba(10,102,194,0.2)",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${profileEmail}?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-3 mb-6"
        >
          <Mail size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">Get In Touch</span>
          <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.h2
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold text-white mb-6"
            >
              Let&apos;s build something{" "}
              <span className="gradient-text">incredible.</span>
            </motion.h2>

            <motion.p
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              variants={fadeUp}
              className="text-white/50 leading-relaxed mb-12"
            >
              Have a project in mind? Want to collaborate on something bold? Looking for a creative
              technologist to join your team? I&apos;m open to conversations that could lead to
              extraordinary things.
            </motion.p>

            {/* Socials */}
            <div className="space-y-3">
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  custom={i + 3}
                  variants={fadeUp}
                  className="flex items-center gap-4 glass border border-white/5 rounded-2xl px-5 py-4 hover:border-white/10 transition-all duration-300 group"
                  style={{ boxShadow: `0 0 30px ${s.glow}` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `${s.color}15` }}
                  >
                    <s.icon size={18} style={{ color: s.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/40 text-xs font-mono">{s.label}</p>
                    <p className="text-white/80 text-sm font-medium truncate">{s.value}</p>
                  </div>
                  <Send size={14} className="text-white/20 group-hover:text-white/60 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={3}
            variants={fadeUp}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-strong border border-white/5 rounded-3xl p-8 space-y-5"
            >
              <div>
                <label className="text-white/40 text-xs font-mono uppercase tracking-wider block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full glass border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none focus:border-indigo-500/40 transition-colors bg-transparent"
                />
              </div>
              <div>
                <label className="text-white/40 text-xs font-mono uppercase tracking-wider block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full glass border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none focus:border-indigo-500/40 transition-colors bg-transparent"
                />
              </div>
              <div>
                <label className="text-white/40 text-xs font-mono uppercase tracking-wider block mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or idea..."
                  className="w-full glass border border-white/5 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none focus:border-indigo-500/40 transition-colors bg-transparent resize-none"
                />
              </div>
              <button
                type="submit"
                className={`w-full py-4 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  sent
                    ? "bg-emerald-500/20 border border-emerald-500/30 text-emerald-400"
                    : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 glow-indigo"
                }`}
              >
                {sent ? (
                  <>
                    <CheckCircle size={16} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
