/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Sparkles, 
  Info, 
  Check, 
  Maximize, 
  Users, 
  BedDouble, 
  Map, 
  ArrowRight,
  Clock,
  ShieldCheck
} from "lucide-react";
import { PageId, Room } from "../types";
import { ROOMS_DATA } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface RoomsViewProps {
  setCurrentPage: (page: PageId) => void;
  setPreInquiryMessage?: (msg: string) => void;
  setPreInquiryExperience?: (exp: string) => void;
}

export default function RoomsView({ 
  setCurrentPage, 
  setPreInquiryMessage,
  setPreInquiryExperience 
}: RoomsViewProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const handleInquire = (roomName: string) => {
    if (setPreInquiryMessage) {
      setPreInquiryMessage(`I am highly interested in curating a luxury stay package for the "${roomName}". Please let me know current premium availability.`);
    }
    if (setPreInquiryExperience) {
      setPreInquiryExperience("Staycation");
    }
    // Swith page & Scroll up
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-24 min-h-screen bg-bg-primary" id="rooms-view-container">
      
      {/* Editorial Header Banner */}
      <section className="relative py-24 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#c5a46d15,transparent_55%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 space-y-4 relative z-10">
          <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block font-semibold">
            MARRIOTT TRIBUTE ARCHITECTURE
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-warm-white font-light tracking-wide leading-none">
            Heritage Suites & <span className="italic font-normal text-gold">Rooms</span>
          </h1>
          <p className="text-warm-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Every suite represents spatial honesty. Handcrafted local walnut teakwood, double granite dressing vanities, botanical aromatherapy diffusers, and panoramic forest viewpoints.
          </p>
        </div>
      </section>

      {/* Catalog Listing */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
        {ROOMS_DATA.map((room, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={room.id}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 border-b border-white/[0.03] pb-24 last:border-0`}
              id={`room-listing-${room.id}`}
            >
              
              {/* Card visual showcase */}
              <div className={`w-full lg:w-[50%] ${!isEven ? "lg:order-2" : ""}`}>
                <FadeUp>
                  <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/5 shadow-xl">
                    <img
                      src={room.image}
                      alt={room.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* View details quick trigger */}
                    <button
                      onClick={() => {
                        setSelectedRoom(room);
                        setActiveImgIndex(0);
                      }}
                      className="absolute bottom-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-[#f5ebd8] hover:bg-gold hover:text-bg-primary transition-colors cursor-pointer flex items-center gap-1.5 font-sans"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>Examine Sub-Gallery</span>
                    </button>
                  </div>
                </FadeUp>
              </div>

              {/* Card specs columns */}
              <div className={`w-full lg:w-[50%] space-y-6 ${!isEven ? "lg:order-1" : ""}`}>
                <FadeUp delay={0.15}>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="uppercase tracking-[0.2em] text-[9px] text-gold font-sans font-bold">
                        {room.view}
                      </span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-serif text-warm-white font-light font-medium group-hover:text-gold transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-gold tracking-widest text-xs font-sans italic">{room.tagline}</p>
                  </div>
                </FadeUp>

                <FadeUp delay={0.2}>
                  <p className="text-warm-white/70 text-sm leading-relaxed font-sans mt-3">
                    {room.longDescription}
                  </p>
                </FadeUp>

                {/* Micro Bullet Specs */}
                <FadeUp delay={0.25}>
                  <div className="grid grid-cols-2 gap-4 py-6 border-y border-white/5 text-xs text-warm-white/60 font-sans">
                    <div className="flex items-center gap-2.5">
                      <Maximize className="w-4 h-4 text-gold/85" />
                      <span>{room.size} Space / Suite</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-gold/85" />
                      <span>{room.capacity} Allowed</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <BedDouble className="w-4 h-4 text-gold/85" />
                      <span>{room.bed} Setting</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Map className="w-4 h-4 text-gold/85" />
                      <span>Panoramic Elevation</span>
                    </div>
                  </div>
                </FadeUp>

                {/* CTA with pricing triggers */}
                <FadeUp delay={0.3}>
                  <div className="flex flex-wrap items-center justify-between gap-6 pt-3">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-warm-white/30 block font-sans">MARRIOTT BONUS TIER RATE</span>
                      <span className="text-2xl font-serif text-gold leading-none">
                        INR {room.price.toLocaleString("en-IN")}
                        <span className="text-xs text-warm-white/50 font-sans font-light"> / Night + Taxes</span>
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setSelectedRoom(room);
                          setActiveImgIndex(0);
                        }}
                        className="px-6 py-3.5 bg-white/5 border border-white/10 text-warm-white uppercase tracking-[0.2em] text-[10px] hover:bg-white/10 hover:text-white transition-all font-sans cursor-pointer"
                      >
                        Specs & Services
                      </button>
                      <button
                        onClick={() => handleInquire(room.name)}
                        className="px-6 py-3.5 bg-gold text-bg-primary uppercase tracking-[0.2em] text-[10px] font-semibold hover:bg-warm-white transition-colors flex items-center gap-1.5 font-sans cursor-pointer"
                      >
                        <span>Request Reserve</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </FadeUp>

              </div>

            </div>
          );
        })}
      </section>

      {/* DETAILED ROOM DRAWER MODAL OVERLAY */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-xl flex items-center justify-end p-0 md:p-6"
            id="room-modal-overlay"
          >
            <motion.div
              initial={{ x: "100%", opacity: 0.8 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.8 }}
              transition={{ type: "spring", stiffness: 150, damping: 22 }}
              className="bg-bg-secondary w-full max-w-4xl h-full md:h-[90vh] md:rounded-3xl border-l border-white/5 overflow-y-auto relative p-6 md:p-12 space-y-12 shadow-2xl flex flex-col justify-between"
              id="room-modal-drawer"
            >
              
              {/* Header inside drawer */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="uppercase tracking-[0.3em] text-[9px] text-gold font-sans font-semibold inline-flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Selected Luxury Tribute Suite Detail</span>
                  </span>
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="p-2 text-warm-white hover:text-gold transition-colors hover:scale-105 cursor-pointer bg-white/5 rounded-full"
                    aria-label="Close detailed view"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-serif text-warm-white font-light font-medium tracking-wide">
                  {selectedRoom.name}
                </h2>
                <p className="text-gold tracking-widest text-[#c2b095] italic font-sans text-xs">{selectedRoom.tagline}</p>
              </div>

              {/* Sub-gallery with state trackers */}
              <div className="grid md:grid-cols-12 gap-8 items-start">
                
                {/* Images panels */}
                <div className="md:col-span-7 space-y-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/5">
                    <img
                      src={selectedRoom.images[activeImgIndex] || selectedRoom.image}
                      alt={selectedRoom.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-all"
                    />
                    <div className="absolute bottom-4 right-4 py-1 px-3 rounded-full bg-black/60 text-[9px] font-mono text-warm-white border border-white/10">
                      MEDIA INDEX: {activeImgIndex + 1} / {selectedRoom.images.length}
                    </div>
                  </div>

                  {/* Thumbnail micro selectors */}
                  <div className="flex gap-3">
                    {selectedRoom.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImgIndex(idx)}
                        className={`relative aspect-[16/10] w-20 overflow-hidden rounded-lg border cursor-pointer transition-colors ${
                          activeImgIndex === idx ? "border-gold" : "border-white/10 hover:border-white/30"
                        }`}
                      >
                        <img
                          src={img}
                          alt="Suit thumbnail"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Key Bullet Features */}
                <div className="md:col-span-5 space-y-6">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-warm-white/40 border-b border-white/5 pb-2">SUITE INCLUSION STATUTES</h4>
                  <ul className="space-y-2.5">
                    {selectedRoom.amenities.map((amenity, idx) => (
                      <li key={idx} className="flex gap-2 text-xs text-warm-white/85 font-sans items-center">
                        <Check className="w-4 h-4 text-gold flex-shrink-0" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-warm-white/60">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span>Pillow Curation Choice</span>
                    </div>
                    <p className="text-[10px] text-warm-white/50 font-sans leading-relaxed">
                      Complimentary access to the Royal Sateen collection, featuring hypoallergenic down, cold gel bamboo grids, or contoured botanical buckwheat.
                    </p>
                  </div>
                </div>

              </div>

              {/* Long Narrative Description */}
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-warm-white/40 border-b border-white/5 pb-2">THE RESORT EXPERIENCE STORY</h4>
                <p className="text-warm-white/70 text-xs md:text-sm leading-relaxed font-sans">
                  {selectedRoom.longDescription}
                </p>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#beb9b0] block font-sans">NIGHTLY RETREAT COMMENCEMENT RATE</span>
                  <span className="text-3xl text-gold font-serif">
                    INR {selectedRoom.price.toLocaleString("en-IN")}
                    <span className="text-xs text-warm-white/50 font-sans font-light"> / Night + Taxes</span>
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="px-6 py-4 border border-white/10 text-warm-white text-xs uppercase tracking-widest font-sans cursor-pointer hover:bg-white/5"
                  >
                    Return to List
                  </button>
                  <button
                    onClick={() => {
                      const name = selectedRoom.name;
                      setSelectedRoom(null);
                      handleInquire(name);
                    }}
                    className="px-8 py-4 bg-gold text-bg-primary text-xs uppercase tracking-widest font-bold font-sans cursor-pointer flex items-center gap-2"
                  >
                    <span>Request Curation</span>
                    <Clock className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
