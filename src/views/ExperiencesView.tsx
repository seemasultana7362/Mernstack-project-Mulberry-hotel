/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, 
  Clock, 
  MapPin, 
  Bike, 
  Flame, 
  Sparkles, 
  ArrowRight,
  UserCheck,
  ChevronRight
} from "lucide-react";
import { PageId } from "../types";
import { ACTIVITIES_DATA } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface ExperiencesViewProps {
  setCurrentPage: (page: PageId) => void;
  setPreInquiryMessage?: (msg: string) => void;
  setPreInquiryExperience?: (exp: string) => void;
}

export default function ExperiencesView({ 
  setCurrentPage, 
  setPreInquiryMessage,
  setPreInquiryExperience 
}: ExperiencesViewProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "outdoor" | "active" | "calm" | "family">("all");

  const filteredActivities = ACTIVITIES_DATA.filter((act) => {
    if (activeFilter === "all") return true;
    return act.category === activeFilter;
  });

  const handleBookActivity = (actName: string) => {
    if (setPreInquiryMessage) {
      setPreInquiryMessage(`Hello Concierge, I would love to arrange a dedicated slot for the curated activity: "${actName}". Please let me know times and booking steps.`);
    }
    if (setPreInquiryExperience) {
      setPreInquiryExperience("Celebration");
    }
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-24 min-h-screen bg-bg-primary" id="experiences-view-container">
      
      {/* Editorial Header Banner */}
      <section className="relative py-24 text-center border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#c5a46d14,transparent_55%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 space-y-4 relative z-10">
          <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block font-semibold">
            TRIBUTE RESORT JOURNEYS
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-warm-white font-light tracking-wide leading-none">
            Curated Resort <span className="italic font-normal text-gold">Experiences</span>
          </h1>
          <p className="text-warm-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Slow down and participate in Karnataka's raw landscapes. Our Experiences curation team has designed custom forest trail cycles, botanical walks, and lawn stargazing schedules.
          </p>
        </div>
      </section>

      {/* Excursions Catalogue with Interactive Category Filters */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        
        {/* Visual Category Filter Bar */}
        <div className="flex justify-center border-b border-white/5 pb-4 flex-wrap gap-2 md:gap-6" id="filter-bar">
          {[
            { tag: "all", name: "All Curation" },
            { tag: "outdoor", name: "Sandalwood Outdoor" },
            { tag: "active", name: "Active Trekking" },
            { tag: "calm", name: "Calm Serenity" },
            { tag: "family", name: "Family Estate Gatherings" }
          ].map((filt) => {
            const isSelected = activeFilter === filt.tag;
            return (
              <button
                key={filt.tag}
                onClick={() => setActiveFilter(filt.tag as any)}
                className={`text-[10px] md:text-xs uppercase tracking-widest px-4 py-2 cursor-pointer transition-colors font-sans font-medium rounded-full ${
                  isSelected 
                    ? "text-[#111111] bg-gold font-bold" 
                    : "text-warm-white/50 bg-white/[0.02] border border-white/5 hover:text-warm-white hover:bg-white/[0.05]"
                }`}
              >
                {filt.name}
              </button>
            );
          })}
        </div>

        {/* Dynamic Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
          <AnimatePresence mode="popLayout">
            {filteredActivities.map((act, idx) => {
              return (
                <motion.div
                  key={act.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="group rounded-2xl overflow-hidden bg-bg-secondary border border-white/5 hover:border-gold/25 transition-all flex flex-col h-full shadow-lg relative"
                >
                  
                  {/* Activity Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={act.image}
                      alt={act.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-[3s]"
                    />
                    
                    {/* Duration specs float */}
                    <div className="absolute top-4 left-4 py-1 px-3 rounded-full backdrop-blur-md bg-black/60 text-[9px] uppercase tracking-widest text-[#ebd5b2] border border-white/10 font-mono">
                      {act.duration}
                    </div>
                  </div>

                  {/* Activity Content descriptions */}
                  <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-gold tracking-widest uppercase">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{act.timing}</span>
                      </div>
                      <h3 className="text-xl font-serif text-warm-white leading-snug font-medium">{act.name}</h3>
                      <p className="text-warm-white/60 text-xs md:text-sm leading-relaxed font-sans">{act.description}</p>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[9px] tracking-widest text-warm-white/30 uppercase font-sans">
                        Resident Complimentary
                      </span>
                      <button
                        onClick={() => handleBookActivity(act.name)}
                        className="px-4 py-2 border border-gold text-gold text-[10px] uppercase tracking-widest font-semibold font-sans hover:bg-gold hover:text-bg-primary transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <span>Reserve Slot</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </section>

      {/* EXPERIENCES TEAM BANNER STATS */}
      <section className="py-24 bg-bg-secondary relative border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="uppercase tracking-[0.25em] text-[9px] text-gold font-sans block font-bold">
                EXPERIENCES SPECIALISTS
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-warm-white tracking-wide font-light">
                Tailored Private Celebrations & Proposals
              </h2>
              <p className="text-warm-white/70 text-xs md:text-sm leading-relaxed font-sans">
                Our resident experiences counselors work with high precision. Looking to map a surprise sunset forest proposal backdrop or private hilltop canopy dinner with fine vineyard pairings? Let us take complete administrative care of the coordinates.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => handleBookActivity("Surprise Proposal Hillside Celebration")}
                  className="px-6 py-3.5 bg-transparent border border-white/15 text-warm-white text-xs uppercase tracking-widest font-sans hover:border-gold hover:text-gold transition-colors cursor-pointer"
                >
                  Contact Experiences Planner
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-white/5">
              <img
                src="https://pix8.agoda.net/hotelImages/38984216/0/0d4daf16bbc14618ceb0532dc1c82496.jpg?va=1&ce=2&s=1024x"
                alt="Proposal hill setup"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
