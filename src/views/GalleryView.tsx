/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Map, 
  Eye, 
  X, 
  Layers, 
  Compass,
  ArrowRight
} from "lucide-react";
import { PageId } from "../types";
import { GALLERY_IMAGES } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface GalleryViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function GalleryView({ setCurrentPage }: GalleryViewProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | "resort" | "rooms" | "dining" | "spa" | "pool" | "outdoors">("all");
  const [selectedImg, setSelectedImg] = useState<{ url: string; title: string; category: string } | null>(null);

  const filteredImages = GALLERY_IMAGES.filter((img) => {
    if (activeCategory === "all") return true;
    return img.category === activeCategory;
  });

  return (
    <div className="pt-24 min-h-screen bg-bg-primary" id="gallery-view-container">
      
      {/* Editorial Header Banner */}
      <section className="relative py-24 text-center border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#c5a46d14,transparent_55%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 space-y-4 relative z-10">
          <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block font-semibold">
            VISUAL SANCTUARY PORTFOLIO
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-warm-white font-light tracking-wide leading-none">
            The Mulberry Shades <span className="italic font-normal text-gold">Gallery</span>
          </h1>
          <p className="text-warm-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            A visual chronicle of the slow design, architecture, wood craftsmanship, farm kitchens, and sunset vistas nestled inside Nandi Hills.
          </p>
        </div>
      </section>

      {/* Masonry Portfolio Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        
        {/* Category triggers */}
        <div className="flex justify-center flex-wrap gap-2 md:gap-4 border-b border-white/5 pb-4" id="category-bar">
          {[
            { id: "all", name: "All Media" },
            { id: "resort", name: "Resort" },
            { id: "rooms", name: "Suites" },
            { id: "dining", name: "Dining" },
            { id: "spa", name: "Spa & Sound" },
            { id: "pool", name: "Infinity Pool" },
            { id: "outdoors", name: "Botanical Trails" }
          ].map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`text-[9px] md:text-xs uppercase tracking-widest px-4 py-2 cursor-pointer transition-colors font-sans font-medium rounded-full ${
                  isSelected 
                    ? "text-[#111111] bg-gold font-bold" 
                    : "text-warm-white/50 bg-white/[0.02] border border-white/5 hover:text-warm-white hover:bg-white/[0.05]"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Masonry / Bento Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.div
                key={img.url}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary aspect-[4/3] shadow-md"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-[4s]"
                />
                
                {/* On-hover Overlay Grid reveal */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <div className="space-y-2">
                    <span className="text-[8px] uppercase tracking-widest text-gold font-sans font-semibold border border-gold/30 px-2 py-0.5 rounded-full bg-black/40 inline-block">
                      {img.category}
                    </span>
                    <h4 className="text-lg font-serif text-warm-white font-light tracking-wide">{img.title}</h4>
                    
                    <button
                      onClick={() => setSelectedImg(img)}
                      className="text-[10px] uppercase font-sans tracking-widest text-[#dac8ac] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Fullscreen View</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </section>

      {/* FULLSCREEN ZOOM PORTAL OVERLAY */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[3000] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedImg(null)}
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 p-2 bg-white/5 border border-white/10 rounded-full text-warm-white hover:text-gold transition-colors z-[101] cursor-pointer"
              aria-label="Close picture frame"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0.7 }}
              transition={{ type: "spring", stiffness: 180, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col gap-4 relative"
            >
              <div className="rounded-2xl overflow-hidden border border-white/5 aspect-[16/10] bg-bg-secondary w-full relative">
                <img
                  src={selectedImg.url}
                  alt={selectedImg.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex justify-between items-center text-warm-white/80 px-2">
                <div className="space-y-1">
                  <span className="text-[8px] uppercase tracking-widest text-gold font-sans font-bold border border-gold/30 px-2 py-0.5 rounded bg-black/30">
                    {selectedImg.category}
                  </span>
                  <h3 className="text-xl font-serif text-warm-white font-light tracking-wide">{selectedImg.title}</h3>
                </div>
                <button
                  onClick={() => {
                    setSelectedImg(null);
                    setCurrentPage("contact");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-6 py-2.5 bg-gold text-bg-primary uppercase tracking-widest text-[9px] font-bold font-sans cursor-pointer flex items-center gap-1.5"
                >
                  <span>Request Booking Context</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
