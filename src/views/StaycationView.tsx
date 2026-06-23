/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Sparkles, 
  MapPin, 
  Heart, 
  Smile, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  Award,
  ShieldCheck,
  Percent
} from "lucide-react";
import { PageId } from "../types";
import { STAYCATIONS_DATA } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface StaycationViewProps {
  setCurrentPage: (page: PageId) => void;
  setPreInquiryMessage?: (msg: string) => void;
  setPreInquiryExperience?: (exp: string) => void;
}

export default function StaycationView({ 
  setCurrentPage, 
  setPreInquiryMessage,
  setPreInquiryExperience 
}: StaycationViewProps) {

  const handleBookPackage = (pkgTitle: string) => {
    if (setPreInquiryMessage) {
      setPreInquiryMessage(`I would love to curate a personalized staycation booking based on outer package: "${pkgTitle}". Please let me know dates and slot planning.`);
    }
    if (setPreInquiryExperience) {
      setPreInquiryExperience("Staycation");
    }
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-24 min-h-screen bg-bg-primary" id="staycation-view-container">
      
      {/* Editorial Header Banner */}
      <section className="relative py-24 text-center border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#c5a46d14,transparent_55%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 space-y-4 relative z-10">
          <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block font-semibold">
            BESPOKE ESCAPE CURATION
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-warm-white font-light tracking-wide leading-none">
            Bespoke Stays & <span className="italic font-normal text-gold">Staycation Packages</span>
          </h1>
          <p className="text-warm-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Designed for weekend retreats, anniversary couples, or premium canine parenting. Explore package plans custom bundled to slow your pace.
          </p>
        </div>
      </section>

      {/* Package listings catalog */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8 space-y-24" id="offers-list">
        {STAYCATIONS_DATA.map((pkg, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div 
              key={pkg.id}
              className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center border-b border-white/[0.02] pb-24 last:border-b-0"
              id={`staycation-pkg-${pkg.id}`}
            >
              
              {/* Cover Visual with floating badges */}
              <div className={`w-full lg:w-[45%] ${!isEven ? "lg:order-2" : ""}`}>
                <FadeUp>
                  <div className="rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto relative group border border-white/5 shadow-2xl">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[3s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Float tags */}
                    <div className="absolute bottom-6 left-6 space-y-2">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md bg-gold/10 text-[9px] uppercase tracking-widest text-[#ebd5b2] border border-gold/30">
                        <Sparkles className="w-3 h-3 text-gold" />
                        <span>{pkg.targetAudience}</span>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              </div>

              {/* Package detailed descriptions */}
              <div className={`w-full lg:w-[55%] space-y-6 ${!isEven ? "lg:order-1" : ""}`}>
                
                <FadeUp delay={0.1}>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-gold tracking-[0.25em] font-sans block">HOTEL RETREAT PACK</span>
                    <h3 className="text-3xl md:text-4xl font-serif text-warm-white font-light tracking-wide">{pkg.title}</h3>
                    <p className="text-[#ebd8bb] tracking-widest font-sans italic text-sm">{pkg.subtitle}</p>
                  </div>
                </FadeUp>

                <FadeUp delay={0.15}>
                  <p className="text-warm-white/70 text-xs md:text-sm leading-relaxed font-sans mt-3">
                    {pkg.description}
                  </p>
                </FadeUp>

                {/* Bullets lists */}
                <FadeUp delay={0.2}>
                  <div className="space-y-3.5 pt-4">
                    <h4 className="text-[9px] uppercase font-mono tracking-widest text-warm-white/40 border-b border-white/5 pb-1">INCLUDED BESPOKE PRIVILEGES</h4>
                    <ul className="space-y-2.5">
                      {pkg.includes.map((incl, index) => (
                        <li key={index} className="flex gap-2.5 text-xs text-warm-white/80 font-sans items-start">
                          <CheckCircle className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                          <span>{incl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>

                {/* Sourcing action and price ranges */}
                <FadeUp delay={0.25}>
                  <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-warm-white/30 block font-sans">VALUED PACKAGE PLAN RATINGS</span>
                      <span className="text-lg md:text-xl font-serif text-gold font-semibold">{pkg.priceRange}</span>
                    </div>
                    <button
                      onClick={() => handleBookPackage(pkg.title)}
                      className="px-6 py-3.5 bg-gold text-bg-primary text-xs uppercase tracking-widest font-bold font-sans cursor-pointer hover:bg-warm-white transition-all flex items-center gap-1.5"
                    >
                      <span>Inquire Special Curation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </FadeUp>

              </div>

            </div>
          );
        })}
      </section>

      {/* MARRIOTT BONVOY PRESETS CARD */}
      <section className="py-24 bg-bg-secondary relative border-y border-white/5">
        <div className="absolute inset-0 bg-gold/[0.01] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
          <Percent className="w-8 h-8 text-gold mx-auto animate-pulse" />
          <h2 className="text-3xl font-serif text-warm-white">Marriott Bonvoy Points & <span className="italic text-gold font-normal">Stay Credits</span></h2>
          <p className="text-warm-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Every special staycation package listed above qualifies honestly to accumulate standard Marriott Bonvoy Elite stay credits and point bonuses. Provide your membership number to our concierge during inquiry.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-[9px] uppercase tracking-widest text-warm-white/60 font-mono border border-white/5">
              <Award className="w-4 h-4 text-gold" />
              <span>Double Elite points credits</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
