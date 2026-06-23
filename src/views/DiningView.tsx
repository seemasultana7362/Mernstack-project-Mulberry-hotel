/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Clock, 
  MapPin, 
  Award, 
  Check, 
  ArrowRight,
  Flame,
  BookOpen
} from "lucide-react";
import { PageId } from "../types";
import { RESTAURANTS_DATA } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface DiningViewProps {
  setCurrentPage: (page: PageId) => void;
  setPreInquiryMessage?: (msg: string) => void;
  setPreInquiryExperience?: (exp: string) => void;
}

// Menu items representing haute cuisine of our 3 locations
const menusData = {
  terra: [
    { name: "Oak-Fired Nandi Mushroom Risotto", desc: "Foothill wild morels, aged carnaroli, and fresh spring truffle reduction.", price: "INR 1,250", organic: true },
    { name: "Sandalwood Smoked Country Chicken", desc: "Spit-grilled highland chicken marinated in cold-pressed local mustard & sandalwood wood oils.", price: "INR 1,450", organic: true },
    { name: "Ancient Grains Charcoal Sourdough Flatbread", desc: "Wood-embers charred emmer wheat, homemade Nandi goat mozzarella & wild flower basil.", price: "INR 950", organic: true },
    { name: "Foothill Volcanic Lentil Cassoulet", desc: "Slow-baked local black grams with heritage pumpkin pulp and high gold-shred butter.", price: "INR 850", organic: true }
  ],
  asri: [
    { name: "Clay-Baked Smoked Paneer Grill", desc: "Local curd blocks encrusted with roasted mountain wild herbs and glazed with forest honey.", price: "INR 1,100", organic: true },
    { name: "Smoked River Trout with Spiced Tamarind", desc: "Hills-stream caught fresh trout slow sluffed over hot tamarind timber briquettes.", price: "INR 1,600", organic: false },
    { name: "Nandi Ridge botanical cocktail", desc: "Country gin slow draft distilled with organic mulberries, wild gooseberry & carbon water.", price: "INR 850", organic: true },
    { name: "Charred Garlic Stem Skewers", desc: "Tender mountain mountain garlic roots grilled over hot volcanic iron plates.", price: "INR 750", organic: true }
  ],
  kokoon: [
    { name: "Mulberry Infused Pistachio Mille-Feuille", desc: "Puff layers rolled with pistachio praline and organic crushed crimson mulberry syrup.", price: "INR 750", organic: true },
    { name: "Estate Single-Origin Cold Brew Coffee", desc: "Chikmagalur organic Arabica micro-lot slow-brewed through filtered ice sheets over 24 hours.", price: "INR 450", organic: true },
    { name: "Warm Slow-yeast Mulberry Leaf Pastry", desc: "High-butter croissant roll glazed with regional honey and crushed leaf powder.", price: "INR 500", organic: true },
    { name: "Saffron Spiced Almond Milk Draft", desc: "Locally hand-ground stone almond paste mixed with Kashmiri saffron strands.", price: "INR 550", organic: true }
  ]
};

export default function DiningView({ 
  setCurrentPage, 
  setPreInquiryMessage,
  setPreInquiryExperience 
}: DiningViewProps) {
  const [activeMenuIndex, setActiveMenuIndex] = useState<"terra" | "asri" | "kokoon">("terra");

  const handleInquire = (establishment: string) => {
    if (setPreInquiryMessage) {
      setPreInquiryMessage(`Hi Concierge, I would like to request a dinner table booking at "${establishment}". Please align seasonal menus.`);
    }
    if (setPreInquiryExperience) {
      setPreInquiryExperience("Dining");
    }
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-24 min-h-screen bg-bg-primary" id="dining-view-container">
      
      {/* Editorial Header Banner */}
      <section className="relative py-24 text-center border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#c5a46d12,transparent_55%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 space-y-4 relative z-10">
          <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block font-semibold">
            EARTH TO TABLE ETHOS
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-warm-white font-light tracking-wide leading-none">
            Epicurean Curation at <span className="italic font-normal text-gold">Nandi Foothills</span>
          </h1>
          <p className="text-warm-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            At Mulberry Shades, culinary practice emphasizes honesty. Our micro-kitchens source organic greens from volcanic soil gardens, serving custom hand-turned bakes and clean wood-ember grills.
          </p>
        </div>
      </section>

      {/* Main Outlet Showcase Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8 space-y-32" id="outlets">
        {RESTAURANTS_DATA.map((restaurant, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div 
              key={restaurant.id}
              className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 last:border-b-0 pb-12"
              id={`dining-outlet-${restaurant.id}`}
            >
              
              {/* Image Block */}
              <div className={`w-full lg:w-[50%] ${!isEven ? "lg:order-2" : ""}`}>
                <FadeUp>
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-white/5 relative group">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[4s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    
                    {/* Floating Outlet specs */}
                    <div className="absolute bottom-6 left-6 flex flex-wrap gap-3">
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-widest text-[#ebd5b2] border border-white/10 rounded-full font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gold" />
                        <span>{restaurant.hours}</span>
                      </span>
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-widest text-[#ebd5b2] border border-white/10 rounded-full font-sans flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gold" />
                        <span>{restaurant.name === "Terra" ? "Terrace Lawn" : restaurant.name === "Asri" ? "Poolside" : "Library Canopy"}</span>
                      </span>
                    </div>
                  </div>
                </FadeUp>
              </div>

              {/* Content Block */}
              <div className={`w-full lg:w-[50%] space-y-6 ${!isEven ? "lg:order-1" : ""}`}>
                <FadeUp delay={0.15}>
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold text-gold tracking-[0.25em] font-sans block">{restaurant.cuisine}</span>
                    <h3 className="text-3xl md:text-4xl font-serif text-warm-white font-light tracking-wide">{restaurant.name}</h3>
                    <p className="text-gold tracking-widest text-xs italic font-sans">{restaurant.tagline}</p>
                  </div>
                </FadeUp>

                <p className="text-warm-white/70 text-sm md:text-base leading-relaxed font-sans">
                  {restaurant.description}
                </p>

                {/* Micro Showcase Cards */}
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                  <div className="flex gap-2 items-center text-xs text-[#eedab6] font-sans">
                    <Flame className="w-4 h-4 text-gold flex-shrink-0 animate-pulse" />
                    <span className="uppercase tracking-wider text-[10px] font-bold">Signature Dish of the House</span>
                  </div>
                  <p className="text-xs text-warm-white/90 font-serif italic pl-6">{restaurant.signatureDish}</p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => {
                      setActiveMenuIndex(restaurant.id as "terra" | "asri" | "kokoon");
                      const menuSection = document.getElementById("interactive-menus");
                      if (menuSection) {
                        menuSection.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="px-6 py-3 border border-white/10 text-warm-white text-xs uppercase tracking-widest font-sans hover:border-gold hover:text-gold transition-colors cursor-pointer"
                  >
                    Examine Menus
                  </button>
                  <button
                    onClick={() => handleInquire(restaurant.name)}
                    className="px-6 py-3 bg-gold text-bg-primary text-xs uppercase tracking-widest font-bold font-sans cursor-pointer hover:bg-warm-white transition-colors"
                  >
                    Reserve Table
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </section>

      {/* INTERACTIVE DIGITALLY-STYLISH MENUS */}
      <section className="py-24 bg-bg-secondary relative border-y border-white/5" id="interactive-menus">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <BookOpen className="w-8 h-8 text-gold mx-auto animate-pulse" />
            <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block">
              SENSORY TASTE DECKS
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-warm-white">
              The Digital Tasting <span className="italic text-gold font-normal">Menu Cards</span>
            </h2>
            <p className="text-warm-white/50 text-xs md:text-sm font-sans">
              Toggle beneath our three micro-kitchens below to review sample organic seasonal plates designed by our culinary curators.
            </p>
          </div>

          {/* Tab Toggles */}
          <div className="flex justify-center border-b border-white/10 mb-12 gap-3 md:gap-8 flex-wrap">
            {RESTAURANTS_DATA.map((rest) => {
              const isSelected = activeMenuIndex === rest.id;
              return (
                <button
                  key={rest.id}
                  onClick={() => setActiveMenuIndex(rest.id as "terra" | "asri" | "kokoon")}
                  className={`text-xs md:text-sm uppercase tracking-widest pb-4 cursor-pointer relative font-sans ${
                    isSelected ? "text-gold font-semibold" : "text-warm-white/50 hover:text-warm-white"
                  }`}
                >
                  {rest.name}
                  {isSelected && (
                    <motion.span
                      layoutId="dining-menu-dec"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Menus display board */}
          <div className="glass rounded-3xl border border-white/5 p-8 md:p-14 relative overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-[#0f1110]/55 z-[1]" />
            
            <div className="relative z-10 space-y-12">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <p className="text-xs font-mono text-[#a8a195] tracking-widest uppercase">
                  ✓ 100% REGIONAL CRAFTSMANSHIP MENU
                </p>
                <div className="flex items-center gap-2 text-[10px] text-gold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  <span>Marriott Portfolio Standards</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                {menusData[activeMenuIndex].map((dish, index) => (
                  <motion.div
                    key={dish.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    className="space-y-2 border-b border-white/[0.02] pb-6 last:border-0 md:last:border-b"
                  >
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="text-sm font-serif text-[#f2e9dc] tracking-wider font-semibold hover:text-gold transition-colors">{dish.name}</h4>
                      <span className="text-xs text-gold font-mono">{dish.price}</span>
                    </div>
                    <p className="text-warm-white/60 text-xs leading-relaxed font-sans">{dish.desc}</p>
                    {dish.organic && (
                      <span className="inline-block text-[8px] font-mono tracking-widest text-[#7caf8e] uppercase border border-[#7caf8e]/20 px-2 py-0.5 rounded">
                        Foothills Organic Garden
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Booking CTA trigger inside menu */}
              <div className="pt-8 text-center">
                <button
                  onClick={() => handleInquire(activeMenuIndex.toUpperCase())}
                  className="px-8 py-4 bg-gold text-bg-primary text-xs uppercase tracking-[0.25em] font-semibold hover:bg-warm-white transition-colors cursor-pointer inline-flex items-center gap-2 font-sans"
                >
                  <span>Crate Table Reservation Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
