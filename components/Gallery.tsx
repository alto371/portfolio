"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Image as ImageIcon, X, ZoomIn } from "lucide-react";

interface GalleryItem {
  id: string;
  src: string;
  type: "image" | "video";
  title: string;
  alt: string;
  category: string;
  client: string;
  rows: number;
}

const INITIAL_ITEMS: GalleryItem[] = [
  {
    id: "1",
    src: "/gallery/fete-des-meres.jpg",
    type: "image",
    title: "Fête des Mères",
    alt: "Fête des Mères — Maranatha Beauty Fashion promotional flyer",
    category: "Flyer Design",
    client: "Maranatha Beauty Fashion",
    rows: 2,
  },
  {
    id: "2",
    src: "/gallery/pluie-de-connexion.jpg",
    type: "image",
    title: "Pluie de Connexion",
    alt: "Pluie de Connexion — WiFi Zone promotional poster",
    category: "Poster Design",
    client: "Ecolab Hightech",
    rows: 1,
  },
  {
    id: "3",
    src: "/gallery/culte-dimanche.jpg",
    type: "image",
    title: "Culte de Dimanche",
    alt: "Culte de Dimanche — MEVIPAC Heaven Life City church flyer",
    category: "Event Flyer",
    client: "MEVIPAC Heaven Life City",
    rows: 1,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(INITIAL_ITEMS);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((items: GalleryItem[]) => { if (items?.length) setGalleryItems(items); })
      .catch(() => {});
  }, []);

  return (
    <section id="gallery" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-96 h-64 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-3 mb-6"
        >
          <ImageIcon size={14} className="text-indigo-400" />
          <span className="text-indigo-400 text-xs font-mono uppercase tracking-widest">Creative Gallery</span>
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
            Creative <span className="gradient-text">Work.</span>
          </motion.h2>
          <motion.p
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={2}
            variants={fadeUp}
            className="text-white/40 max-w-xs text-sm"
          >
            A selection of graphic design, branding, and visual communication work.
          </motion.p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Real images */}
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={i + 3}
              variants={fadeUp}
              onClick={() => setLightbox(item)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl glass border border-white/5 hover:border-white/10 transition-all duration-500 ${
                item.rows === 2 ? "sm:row-span-2" : ""
              }`}
              style={{ minHeight: item.rows === 2 ? "500px" : "240px" }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-indigo-400 text-xs font-mono mb-1">{item.category}</p>
                  <p className="text-white font-semibold text-sm">{item.client}</p>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 rounded-full glass flex items-center justify-center">
                    <ZoomIn size={14} className="text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
          <div
            className="relative rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              width={0}
              height={0}
              sizes="(max-width: 768px) 95vw, 80vw"
              className="block w-auto h-auto max-w-[90vw] max-h-[88vh] object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-indigo-400 text-xs font-mono">{lightbox.category}</p>
              <p className="text-white font-semibold text-sm">{lightbox.title || lightbox.client}</p>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
