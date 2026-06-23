/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Sparkles, 
  Clock, 
  Sun, 
  Heart, 
  Award, 
  Check, 
  ArrowRight,
  ShieldAlert,
  Compass
} from "lucide-react";
import { PageId } from "../types";
import { WELLNESS_DATA } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface WellnessViewProps {
  setCurrentPage: (page: PageId) => void;
  setPreInquiryMessage?: (msg: string) => void;
  setPreInquiryExperience?: (exp: string) => void;
}

export default function WellnessView({ 
  setCurrentPage, 
  setPreInquiryMessage,
  setPreInquiryExperience 
}: WellnessViewProps) {
  const [activeTab, setActiveTab] = useState<"massage" | "ritual" | "yoga">("massage");

  const filteredTreatments = WELLNESS_DATA.filter((tr) => {
    if (activeTab === "yoga") return tr.category === "yoga";
    if (activeTab === "ritual") return tr.category === "ritual" || tr.category === "facial";
    return tr.category === "massage";
  });

  const handleBookWellness = (treatmentName: string) => {
    if (setPreInquiryMessage) {
      setPreInquiryMessage(`Hello Concierge, I would love to reserve the beautiful wellness session "${treatmentName}". Please check therapist availability.`);
    }
    if (setPreInquiryExperience) {
      setPreInquiryExperience("Wellness");
    }
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-24 min-h-screen bg-bg-primary" id="wellness-view-container">
      
      {/* Editorial Header Banner */}
      <section className="relative py-24 text-center border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#c5a46d14,transparent_55%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 space-y-4 relative z-10">
          <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block font-semibold">
            BOTANICAL GROUNDING SANCTUARY
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-warm-white font-light tracking-wide leading-none">
            Kokoona Spa & <span className="italic font-normal text-gold">Wellness Rituals</span>
          </h1>
          <p className="text-warm-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Restore neurological delta-wave balance amidst Nandi Hills' quiet woodlands. Our natural therapy sessions utilize cold-pressed oils, warm river basalt stones, and acoustic singing bowls.
          </p>
        </div>
      </section>

      {/* Epic Spa Experience Section */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center mb-24">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="uppercase tracking-[0.25em] text-[9px] text-gold font-sans block font-bold">
              KINETIC CELLULAR RECOVERY
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-warm-white tracking-wide font-light">
              Grounded Thermal Basalt & Sandalwood <span className="italic text-gold font-light">Aromatherapy</span>
            </h2>
            <p className="text-warm-white/70 text-sm leading-relaxed font-sans">
              Our signature therapies address cognitive fatigue. Therapists position high-temperature volcanic basalt rocks Collected from heritage ridge beds over key skeletal meridian points to dial down stress levels.
            </p>
            
            <div className="space-y-3.5 pt-2">
              <div className="flex gap-2.5 items-center text-xs text-warm-white/80 font-sans">
                <Check className="w-4 h-4 text-gold flex-shrink-0" />
                <span>24/7 in-suite wellness ritual curation schedules</span>
              </div>
              <div className="flex gap-2.5 items-center text-xs text-warm-white/80 font-sans">
                <Check className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Certified Ayurvedic & Himalayan resonance somatic practitioners</span>
              </div>
              <div className="flex gap-2.5 items-center text-xs text-warm-white/80 font-sans">
                <Check className="w-4 h-4 text-gold flex-shrink-0" />
                <span>100% botanical oils distilled in organic glass vials</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FadeUp>
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-white/5 relative group">
                <img
                  src="https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/879234618.jpg?k=bff019994e4d4f9b8e2db10011127f6c5609382069a23ac6933b174872f2470f&o=&s=1024x"
                  alt="Spa volcanic stone therapy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[3s]"
                />
                <div className="absolute inset-0 bg-black/35" />
                <div className="absolute bottom-6 left-6 flex items-center gap-2.5 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[9px] uppercase tracking-widest text-[#ead8bb] font-sans">
                  <Sun className="w-3.5 h-3.5 text-gold animate-spin-slow" />
                  <span>Nandi Peak Volcanic Therapy Station</span>
                </div>
              </div>
            </FadeUp>
          </div>

        </div>

        {/* Dynamic Treatment Register */}
        <div className="space-y-12" id="treatments">
          
          <div className="text-center space-y-2">
            <span className="uppercase tracking-[0.3em] text-[10px] text-gold font-sans block font-semibold">
              KOKOONA TREATMENT DIRECTORY
            </span>
            <h2 className="text-3xl font-serif text-warm-white tracking-wide">
              Bespoke Therapeutic <span className="italic text-gold font-normal">Services</span>
            </h2>
          </div>

          {/* Tab Toggles */}
          <div className="flex justify-center gap-4 border-b border-white/5 pb-4 flex-wrap">
            <button
              onClick={() => setActiveTab("massage")}
              className={`px-4 py-2 text-xs uppercase tracking-widest transition-colors font-sans cursor-pointer ${
                activeTab === "massage" ? "text-gold border-b-2 border-gold font-semibold" : "text-warm-white/50 hover:text-warm-white"
              }`}
            >
              Signature Somatic Massages
            </button>
            <button
              onClick={() => setActiveTab("ritual")}
              className={`px-4 py-2 text-xs uppercase tracking-widest transition-colors font-sans cursor-pointer ${
                activeTab === "ritual" ? "text-gold border-b-2 border-gold font-semibold" : "text-warm-white/50 hover:text-warm-white"
              }`}
            >
              Thermal Stone Rituals & Polishing
            </button>
            <button
              onClick={() => setActiveTab("yoga")}
              className={`px-4 py-2 text-xs uppercase tracking-widest transition-colors font-sans cursor-pointer ${
                activeTab === "yoga" ? "text-gold border-b-2 border-gold font-semibold" : "text-warm-white/50 hover:text-warm-white"
              }`}
            >
              Sound Resonance & Yoga
            </button>
          </div>

          {/* Treatment Catalog List */}
          <div className="grid md:grid-cols-2 gap-8 pt-4">
            {filteredTreatments.map((tr, index) => (
              <motion.div
                key={tr.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="glass rounded-2xl border border-white/5 p-8 flex flex-col justify-between space-y-6 hover:border-gold/25 transition-colors relative"
              >
                
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="text-xl font-serif text-warm-white font-medium">{tr.name}</h3>
                    <div className="text-right">
                      <span className="text-xs text-gold font-mono block">INR {tr.price.toLocaleString("en-IN")}</span>
                      <span className="text-[9px] text-warm-white/30 tracking-widest font-mono uppercase block">{tr.duration}</span>
                    </div>
                  </div>

                  <p className="text-warm-white/70 text-xs md:text-sm leading-relaxed font-sans mt-3">
                    {tr.description}
                  </p>
                  
                  <div className="pt-2">
                    <p className="text-[10px] text-gold/80 font-sans tracking-wide">
                      <span className="uppercase tracking-wider font-bold text-[8px] mr-1.5 border border-gold/20 px-1 py-0.5 rounded">Therapeutic Benefits:</span>
                      {tr.benefits}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[9px] text-warm-white/30 tracking-widest font-sans uppercase">
                    Marriott Bonvoy Premium Service
                  </span>
                  <button
                    onClick={() => handleBookWellness(tr.name)}
                    className="text-xs uppercase tracking-widest text-gold font-bold hover:text-warm-white flex items-center gap-1.5 cursor-pointer font-sans"
                  >
                    <span>Request Booking</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* YOGA PAVILION SCHEDULE CHRONICLE */}
      <section className="py-24 bg-bg-secondary relative border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Compass className="w-8 h-8 text-gold mx-auto animate-pulse" />
            <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block">
              POSTURE & MINDFUL ASSEMBLY
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-warm-white">
              Sunrise Pavilions <span className="italic text-gold font-normal">Yoga Schedules</span>
            </h2>
            <p className="text-warm-white/50 text-xs md:text-sm font-sans">
              Complimentary assemblies for in-house residents led on our panoramic teakwood sunrise yoga terraces.
            </p>
          </div>

          <div className="glass rounded-3xl border border-white/5 p-6 md:p-12 space-y-8 shadow-xl">
            
            <div className="grid sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/5">
              <div className="space-y-2 pt-4 sm:pt-0">
                <span className="text-[9px] uppercase tracking-widest text-warm-white/30 block font-mono">06:15 AM - 07:15 AM</span>
                <h4 className="text-sm font-serif font-bold text-[#ead9bb]">Misty Sunrise Hatha Flow</h4>
                <p className="text-[10px] text-warm-white/50 px-4 font-sans leading-relaxed">Early breathing alignment inside fresh mountain breezes.</p>
              </div>
              <div className="space-y-2 pt-4 sm:pt-0">
                <span className="text-[9px] uppercase tracking-widest text-warm-white/30 block font-mono">08:30 AM - 09:30 AM</span>
                <h4 className="text-sm font-serif font-bold text-[#ead9bb]">Neurological bowl sound-bathing</h4>
                <p className="text-[10px] text-warm-white/50 px-4 font-sans leading-relaxed">Relax neural channels using authentic metal bell sound baths.</p>
              </div>
              <div className="space-y-2 pt-4 sm:pt-0">
                <span className="text-[9px] uppercase tracking-widest text-warm-white/30 block font-mono">05:30 PM - 06:30 PM</span>
                <h4 className="text-sm font-serif font-bold text-[#ead9bb]">Vinyasa Sunset Decompression</h4>
                <p className="text-[10px] text-warm-white/50 px-4 font-sans leading-relaxed">A physical flow to wind down and offset physical lactic deposits.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
