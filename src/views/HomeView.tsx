/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { 
  ArrowRight, 
  MapPin, 
  Plane, 
  CloudSun, 
  Sparkles, 
  Compass, 
  Flame, 
  Star, 
  Calendar,
  Layers, 
  HeartHandshake, 
  CheckCircle,
  HelpCircle,
  Clock
} from "lucide-react";
import { PageId } from "../types";
import { ROOMS_DATA, RESTAURANTS_DATA, REVIEWS_DATA } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
}

const experienceStrips = [
  { title: "Bespoke Spa", subtitle: "Kokoona Rituals", key: "wellness" as PageId, desc: "Thermal basalt stone therapies." },
  { title: "Infinity Ozone Pool", subtitle: "Heated Serenity", key: "experiences" as PageId, desc: "Fitted forest mirrors." },
  { title: "Pet Playgrounds", subtitle: "Luxury Dog Journeys", key: "staycation" as PageId, desc: "Gourmet canine menu." },
  { title: "Epicurean Terra", subtitle: "Organic Kitchen", key: "dining" as PageId, desc: "Claywood Indian fusion." },
  { title: "Heritage Residence", subtitle: "Bungalow Curation", key: "rooms" as PageId, desc: "95 sqm private forest trail." },
  { title: "Sunset Mountain trails", subtitle: "Slow Excursions", key: "experiences" as PageId, desc: "Guided botanist paths." }
];

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  const [activePromoRoom, setActivePromoRoom] = useState(0);

  const handleBookNow = () => {
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-0" id="home-view-container">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" id="home-hero">
        
        {/* Background Visual Scale-Zoom */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0.85 }}
          animate={{ scale: 1.0, opacity: 1.0 }}
          transition={{ duration: 12, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="https://pix8.agoda.net/hotelImages/38506250/0/5af3a5cd2d9681b058dffe823e977d02.jpeg?va=1&ce=3&s=1024x"
            alt="Mulberry Shades Serene View"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none pointer-events-none"
          />
        </motion.div>

        {/* Ambient Darkened Gradient Grids */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1110] via-black/35 to-black/60 z-[2]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0f1110] to-transparent z-[2]" />

        {/* Hero Interactive Widgets */}
        <div className="absolute top-28 left-6 md:left-12 z-[10] hidden sm:flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-md bg-black/40 border border-white/5 text-[10px] tracking-widest text-[#d8d2c9]">
          <MapPin className="w-3.5 h-3.5 text-gold animate-bounce" />
          <span>Nandi Hills foothills, Bengaluru</span>
        </div>

        <div className="absolute top-28 right-6 md:right-12 z-[10] hidden md:flex items-center gap-6 px-4 py-2 rounded-full backdrop-blur-md bg-black/40 border border-white/5 text-[10px] tracking-widest text-[#d8d2c9]">
          <div className="flex items-center gap-2">
            <Plane className="w-3.5 h-3.5 text-gold" />
            <span>22 km from BLR International Airport</span>
          </div>
          <div className="w-[1px] h-3 bg-white/10" />
          <div className="flex items-center gap-2">
            <CloudSun className="w-3.5 h-3.5 text-gold" />
            <span>Mist Fog • Perfect 23°C</span>
          </div>
        </div>

        {/* Hero Central Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full h-full flex flex-col justify-end pb-24 md:pb-32">
          <div className="max-w-4xl space-y-6">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="flex items-center gap-2"
            >
              <div className="h-[1px] w-8 bg-gold" />
              <span className="uppercase tracking-[0.45em] text-[10px] md:text-xs text-gold font-sans font-semibold">
                An Immersive Slow Living Sanctuary
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-warm-white leading-[0.95] tracking-tight"
            >
              Where Hillside Serenity<br />
              <span className="italic font-normal text-gold">Meets Refined Luxury</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1.2 }}
              className="text-warm-white/70 text-sm md:text-lg max-w-2xl leading-relaxed font-sans"
            >
              Escape urban tempo. Nestle beneath the tranquil, mist-shrouded peak of Bengaluru's historical Nandi Hills inside a luxury design resort dedicated to natural slowness, artisanal dining, and pet-friendly staycation curation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1.2 }}
              className="flex flex-wrap items-center gap-5 pt-4"
            >
              <button
                onClick={() => setCurrentPage("rooms")}
                className="px-8 py-4 bg-gold text-bg-primary uppercase tracking-[0.2em] text-[11px] font-semibold hover:bg-warm-white hover:text-bg-primary transition-all duration-500 ease-out cursor-pointer font-sans"
              >
                Explore Suites
              </button>
              <button
                onClick={handleBookNow}
                className="px-8 py-4 border border-white/20 text-warm-white uppercase tracking-[0.2em] text-[11px] hover:bg-white hover:text-bg-primary transition-all duration-500 cursor-pointer font-sans"
              >
                Book Your Escape
              </button>
            </motion.div>

          </div>
        </div>

        {/* Bottom indicator mouse visual */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[8px] uppercase tracking-[0.4em] text-white font-mono">SCROLL TO DISCOVER</span>
          <div className="w-[1.5px] h-8 bg-gradient-to-b from-gold to-transparent animate-pulse" />
        </div>

      </section>

      {/* 2. QUICK EXPERIENCE STRIP */}
      <section className="bg-bg-primary py-8 overflow-x-auto select-none border-y border-white/5 scrollbar-none" id="quick-experience">
        <div className="max-w-[1600px] mx-auto px-6 flex items-center gap-12 min-w-max">
          <div className="flex items-center gap-2 text-gold">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span className="uppercase tracking-[0.3em] text-[10px] font-sans font-bold">Quick Curations:</span>
          </div>
          <div className="flex gap-16">
            {experienceStrips.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentPage(item.key);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group flex flex-col items-start gap-1 cursor-pointer text-left"
              >
                <span className="text-xs uppercase tracking-widest text-warm-white group-hover:text-gold transition-colors font-sans font-medium">
                  {item.title}
                </span>
                <span className="text-[10px] text-[#8e8d87] font-sans tracking-wide">
                  {item.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STORY-DRIVEN ABOUT SECTION */}
      <section className="py-24 md:py-32 bg-bg-primary relative" id="home-about">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left: Interactive Multi-layered Image Stack */}
            <div className="lg:col-span-6 relative">
              <FadeUp>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto border border-white/5 shadow-2xl">
                  <img
                    src="https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/470729285.jpg?k=43649c77bce5e1ca65379d73d761048d8558dbaf635dfd4cb437572f36bf6761&o=&s=1024x"
                    alt="Lush forest road nandi hills"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[4s]"
                  />
                  {/* Glass Float Stats Overlay */}
                  <div className="absolute bottom-6 right-6 p-6 rounded-2xl backdrop-blur-xl bg-black/40 border border-white/15 max-w-[200px] space-y-2">
                    <p className="text-3xl font-serif text-gold leading-none">4.9★</p>
                    <p className="text-[10px] uppercase tracking-wider text-warm-white/70 font-sans font-medium">Guest Satisfaction Marriott Rating</p>
                    <div className="w-10 h-[1px] bg-gold" />
                    <p className="text-[9px] font-mono text-[#a19e97]">80+ curated timber acres</p>
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Right: Copy & Narrative Curation */}
            <div className="lg:col-span-6 space-y-8">
              <FadeUp delay={0.2}>
                <div className="space-y-4">
                  <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans font-bold block">
                    Architectural Honesty & Serenity
                  </span>
                  <h2 className="text-4xl md:text-5xl font-serif text-warm-white leading-[1.1] tracking-wide font-light">
                    An Editorial Escape Nestled in <span className="italic text-gold font-normal">Karnataka's Heritage</span>
                  </h2>
                </div>
              </FadeUp>

              <FadeUp delay={0.3}>
                <p className="text-warm-white/70 text-sm md:text-base leading-relaxed font-sans">
                  Designed as a low-density sanctuary that values landscape sovereignty, Mulberry Shades Bengaluru is a luxury tribute resort centered perfectly inside the volcanic nature ridges of Nandi Hills.
                </p>
                <p className="text-warm-white/50 text-xs md:text-sm leading-relaxed mt-4 font-sans">
                  We invite business trailblazers, Bangalore staycationers, and canine parents to celebrate a lifestyle centered on physical restoration. Every stone matches the hillside contours, housing fine local dining kitchens, sound bowl yoga decks, and wood fired culinary stoves.
                </p>
              </FadeUp>

              {/* Unique Selling Grid (3 Items) */}
              <FadeUp delay={0.4}>
                <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-white/5">
                  <div className="space-y-2">
                    <Compass className="w-5 h-5 text-gold" />
                    <h4 className="text-xs uppercase tracking-widest text-warm-white font-sans font-semibold">Nature Walks</h4>
                    <p className="text-[10px] text-warm-white/50 leading-relaxed font-sans">Discover ancient sandalwood forests guided by botanists.</p>
                  </div>
                  <div className="space-y-2">
                    <Flame className="w-5 h-5 text-gold" />
                    <h4 className="text-xs uppercase tracking-widest text-[#f5ebd5] font-sans font-semibold">Terra Kitchen</h4>
                    <p className="text-[10px] text-warm-white/50 leading-relaxed font-sans">100% organic locally-gardened farm cuisine.</p>
                  </div>
                  <div className="space-y-2">
                    <Sparkles className="w-5 h-5 text-gold" />
                    <h4 className="text-xs uppercase tracking-widest text-warm-white font-sans font-semibold">Sound Spas</h4>
                    <p className="text-[10px] text-warm-white/50 leading-relaxed font-sans">Restore mental delta frequencies via metal sound-bowls.</p>
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={0.5}>
                <button
                  onClick={handleBookNow}
                  className="group inline-flex items-center gap-3 text-gold text-xs uppercase tracking-widest font-sans font-semibold hover:text-warm-white transition-colors cursor-pointer"
                >
                  <span>Our Concierge Services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </FadeUp>

            </div>

          </div>
        </div>
      </section>

      {/* 4. FEATURED SUITES SHOWCASE GRID */}
      <section className="py-24 bg-bg-secondary" id="home-rooms">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block">
                Sanctuary Quarters
              </span>
              <h2 className="text-4xl font-serif text-warm-white leading-none tracking-wide">
                Bespoke Bungalows & <span className="italic font-normal text-gold">Suites</span>
              </h2>
            </div>
            <button
              onClick={() => setCurrentPage("rooms")}
              className="text-xs uppercase tracking-[0.25em] text-gold/80 hover:text-gold hover:underline transition-all font-sans cursor-pointer"
            >
              Examine All Suites →
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ROOMS_DATA.slice(0, 3).map((room, index) => (
              <div key={room.id}>
                <FadeUp delay={index * 0.1}>
                  <div className="group rounded-2xl overflow-hidden bg-bg-primary border border-white/5 hover:border-gold/30 transition-all duration-500 flex flex-col h-full shadow-lg">
                    
                    {/* Room Card Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 py-1 px-3 rounded-full backdrop-blur-md bg-black/60 text-[9px] uppercase tracking-widest text-[#ebd8bb] border border-white/15">
                        {room.size}
                      </div>
                    </div>

                    {/* Room Card Description */}
                    <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                      <div className="space-y-2">
                        <p className="text-[10px] uppercase font-sans tracking-widest text-gold">{room.view}</p>
                        <h3 className="text-xl font-serif text-warm-white font-normal">{room.name}</h3>
                        <p className="text-warm-white/50 text-xs leading-relaxed line-clamp-2 font-sans">{room.description}</p>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-warm-white/30 block font-sans">Starting at</span>
                          <span className="text-base text-gold font-sans font-semibold">INR {room.price.toLocaleString("en-IN")}<span className="text-[10px] text-warm-white/50 font-normal">/Night</span></span>
                        </div>
                        <button
                          onClick={() => {
                            setCurrentPage("rooms");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-bg-primary text-warm-white transition-colors cursor-pointer"
                          aria-label={`View details of ${room.name}`}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                </FadeUp>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. WELLNESS EXPERIENCE SEGMENT */}
      <section className="py-24 bg-bg-primary relative overflow-hidden" id="home-wellness">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#c5a46d0a,transparent_45%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8 order-2 lg:order-1">
              <div className="space-y-3">
                <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block">
                  Kokoona Wellness
                </span>
                <h2 className="text-4xl md:text-5xl font-serif font-light text-warm-white leading-tight">
                  Restore Your Biological<br />
                  <span className="italic font-normal text-gold">Resonance</span>
                </h2>
                <p className="text-warm-white/60 text-sm md:text-base leading-relaxed font-sans">
                  Our botanical spa utilizes organic oils blended alongside eucalyptus and sandalwood, gathered from regional forests. Relax beneath therapeutic volcanic mineral rocks, sound resonance baths, and early morning misty Hatha sequences.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-gold/5 border border-gold/15 text-gold">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-[#f5edd9] font-sans font-semibold">Sunrise Yoga Assembly</h4>
                    <p className="text-[11px] text-warm-white/50 font-sans leading-relaxed">Daily at 06:15 AM atop our custom teakwood hilltop platform.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-gold/5 border border-gold/15 text-gold">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-warm-white font-sans font-semibold">Volcanic Stones Ritual</h4>
                    <p className="text-[11px] text-warm-white/50 font-sans leading-relaxed">Thermal deep sensory stress drain using high-energy volcanic basalt blocks.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentPage("wellness")}
                  className="px-8 py-3.5 bg-transparent border border-gold text-gold uppercase tracking-[0.2em] text-[10px] hover:bg-gold hover:text-bg-primary transition-colors duration-500 font-sans cursor-pointer"
                >
                  Explore Wellness Curation
                </button>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <FadeUp>
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/5">
                  <img
                    src="https://pix8.agoda.net/hotelImages/38506250/0/e76aad0bc80f34b816b7c93e103e7543.jpeg?va=1&ce=3&s=1024x"
                    alt="Therapeutic wellness spa"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 flex items-center gap-3">
                    <span className="p-2 rounded-full bg-gold/10 text-gold border border-gold/20 backdrop-blur-md">
                      <Sparkles className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[10px] uppercase font-sans tracking-widest font-semibold text-[#f7eada]">Thermal Basalt Spa Sanctuary</span>
                  </div>
                </div>
              </FadeUp>
            </div>

          </div>
        </div>
      </section>

      {/* 6. IMMERSIVE POOL & SUNSETS SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" id="home-pool-parallax">
        
        {/* Parallax Mirror Swimming Pool */}
        <div className="absolute inset-0">
          <img
            src="https://pix8.agoda.net/hotelImages/38506250/0/4ab92f32d40bb2304674217a78359496.jpeg?va=1&ce=3&s=1024x"
            alt="Heated mirror infinity pool"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-[0.6] select-none pointer-events-none scale-105"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-black/10 to-transparent z-[2]" />

        <div className="relative z-10 text-center max-w-4xl px-6 space-y-4">
          <FadeUp>
            <span className="uppercase tracking-[0.35em] text-[90%] text-gold font-sans block text-sm font-semibold">
              The heated mirror
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-warm-white italic font-light tracking-wide leading-none">
              Restorative Pool of Nandi Hills
            </h2>
            <p className="text-warm-white/70 text-xs md:text-sm max-w-lg mx-auto font-sans">
              Ozone-purified and warm to the skeletal frame. Floating amidst ancient eucalyptus trees, reflecting the shifting color gradients of the evening sky.
            </p>
          </FadeUp>
        </div>

      </section>

      {/* 7. DINING CHRONICLES PREVIEW */}
      <section className="py-24 bg-bg-secondary" id="home-dining">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block">
              Culinary Curation
            </span>
            <h2 className="text-4xl font-serif text-warm-white">
              Organic Fine Dining <span className="italic text-gold font-normal">Establishments</span>
            </h2>
            <p className="text-warm-white/50 text-xs md:text-sm font-sans">
              From fresh wood-embers to botanical garden drinks, explore our three dedicated micro-restaurants reflecting earth-honesty.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {RESTAURANTS_DATA.map((restaurant, idx) => (
              <div key={restaurant.id}>
                <FadeUp delay={idx * 0.1}>
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/5">
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-widest text-gold font-sans">{restaurant.cuisine}</span>
                      <h3 className="text-xl font-serif text-warm-white font-normal">{restaurant.name}</h3>
                      <p className="text-warm-white/60 text-xs leading-relaxed font-sans line-clamp-3">{restaurant.description}</p>
                    </div>
                  </div>
                </FadeUp>
              </div>
            ))}
          </div>

          <div className="text-center pt-12">
            <button
              onClick={() => setCurrentPage("dining")}
              className="px-8 py-3.5 bg-transparent border border-white/10 text-warm-white uppercase tracking-[0.2em] text-[10px] hover:border-gold hover:text-gold transition-all duration-300 font-sans cursor-pointer"
            >
              Examine Our Restaurants and Menus
            </button>
          </div>

        </div>
      </section>

      {/* 8. MARRIOTT VISITOR TESTIMONIALS */}
      <section className="py-24 bg-bg-primary relative overflow-hidden" id="home-testimonials">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#c5a46d08,transparent_50%)] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-2">
            <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block">
              Visitor Diaries
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-warm-white">
              Approved by <span className="italic text-gold font-normal">Grounded Travelers</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS_DATA.map((review, index) => (
              <div key={review.id}>
                <FadeUp delay={index * 0.1}>
                  <div className="glass p-8 rounded-3xl border border-white/5 space-y-6 flex flex-col justify-between h-full relative shadow-md">
                    
                    <div className="space-y-4">
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                        ))}
                      </div>
                      <p className="text-warm-white/80 text-xs italic leading-relaxed font-sans">
                        "{review.excerpt}"
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/5 space-y-1">
                      <p className="text-xs font-serif text-[#ebd8bb] font-medium">{review.author}</p>
                      <div className="flex justify-between items-center text-[10px] text-warm-white/40">
                        <span>{review.location}</span>
                        <span className="text-gold/60">{review.category}</span>
                      </div>
                    </div>

                    <div className="absolute top-6 right-8 text-6xl font-serif text-white/5 select-none pointer-events-none">
                      ”
                    </div>

                  </div>
                </FadeUp>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. FINAL GRAND CONCIERGE CTA */}
      <section className="relative py-32 md:py-40 overflow-hidden text-center bg-bg-secondary" id="home-booking-cta">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,164,109,0.06),transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(31,42,36,0.12),transparent_40%)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-8">
          
          <FadeUp>
            <span className="px-4 py-1.5 rounded-full backdrop-blur-md bg-gold/5 border border-gold/20 text-[10px] uppercase tracking-widest text-[#d8c7ad] font-sans inline-flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>An Authentic Marriott Experience</span>
            </span>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h2 className="text-5xl md:text-7xl font-serif font-light text-warm-white leading-none tracking-wide">
              Your Luxury Escape<br />
              <span className="italic font-normal text-gold">Begins Here</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.3}>
            <p className="text-warm-white/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed font-sans">
              Connect with our dedicated 24/7 Concierge Support line today. Let us curate your romantic anniversary weekend, wellness retreat schedule, or special pet-friendly menu choices.
            </p>
          </FadeUp>

          <FadeUp delay={0.4}>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <button
                onClick={handleBookNow}
                className="px-10 py-5 bg-gold text-bg-primary uppercase tracking-[0.25em] text-xs font-semibold hover:bg-warm-white hover:text-bg-primary transition-all duration-300 font-sans cursor-pointer"
              >
                Inquire With Concierge
              </button>
              <button
                onClick={() => setCurrentPage("staycation")}
                className="px-10 py-5 border border-white/15 text-warm-white uppercase tracking-[0.25em] text-xs hover:bg-white/5 transition-all duration-300 font-sans cursor-pointer"
              >
                Browse Special Offers
              </button>
            </div>
          </FadeUp>

        </div>
      </section>

    </div>
  );
}
