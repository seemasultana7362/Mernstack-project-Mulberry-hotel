/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  HelpCircle, 
  Clock, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  User, 
  Navigation,
  ArrowRight
} from "lucide-react";
import { PageId } from "../types";
import { FAQS_DATA } from "../data";
import FadeUp from "../components/animations/FadeUp";

interface ContactViewProps {
  setCurrentPage: (page: PageId) => void;
  preInquiryMessage?: string;
  preInquiryExperience?: string;
  setPreInquiryMessage?: (msg: string) => void;
}

const conciergeCards = [
  {
    title: "Stay Reservations",
    service: "Suite Curation",
    description: "Connect for customized cottage stays, long-stay bungalows, and exclusive staycation package details.",
    contact: "+91 80 4523 3000",
    email: "shades.nandihills@marriott.com",
    icon: Sparkles
  },
  {
    title: "Dining Concierge",
    service: "Table Reservation",
    description: "Secure reservations or curate hillside picnic blankets at Terra, Asri, or our panoramic Sunset overlook.",
    contact: "+91 80 4523 3008",
    email: "dining@mulberryluxury.com",
    icon: Navigation
  },
  {
    title: "Wellness Concierge",
    service: "Spa Calendars",
    description: "Secure dedicated therapist slots for our hot volcanic basalt stone therapies and Himalayan sound bow baths.",
    contact: "+91 80 4523 3012",
    email: "wellness@mulberryluxury.com",
    icon: Clock
  }
];

export default function ContactView({ 
  setCurrentPage, 
  preInquiryMessage, 
  preInquiryExperience,
  setPreInquiryMessage 
}: ContactViewProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    guests: "",
    checkin: "",
    checkout: "",
    message: "",
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Pre-populate if redirections are loaded
  useEffect(() => {
    if (preInquiryMessage || preInquiryExperience) {
      setForm((prev) => ({
        ...prev,
        message: preInquiryMessage || prev.message,
        experience: preInquiryExperience || prev.experience,
      }));
    }
  }, [preInquiryMessage, preInquiryExperience]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate luxury API storage connection
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      if (setPreInquiryMessage) {
        setPreInquiryMessage(""); // clear once processed
      }
      setForm({
        name: "",
        email: "",
        phone: "",
        experience: "",
        guests: "",
        checkin: "",
        checkout: "",
        message: "",
      });
    }, 2000);
  };

  return (
    <div className="pt-24 min-h-screen bg-bg-primary" id="contact-view-container">
      
      {/* 1. CONTACT HERO SECTION */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden" id="contact-hero">
        <div className="absolute inset-0">
          <img
            src="https://pix8.agoda.net/hotelImages/38506250/0/d0cfcb77e26fff23d13c75e33afa2b72.jpeg?va=1&ce=3&s=1024x"
            alt="Minimalist reception table"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-[0.45] select-none pointer-events-none scale-102"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-black/10 to-transparent z-[2]" />
        
        <div className="relative z-10 text-center max-w-4xl px-6 space-y-4">
          <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block font-semibold">
            TRIBUTE CONCIERGE DESK
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-warm-white font-light tracking-wide leading-none">
            Begin Your Luxury Escape With A<br />
            <span className="italic font-normal text-gold">Curated Reservation</span>
          </h1>
          <p className="text-warm-white/70 text-xs md:text-sm max-w-lg mx-auto font-sans leading-relaxed">
            Connect directly with Nandi hills' experiences advisors. Curating bespoke weekend escape dates, dining reservations, and wellness therapy calendars.
          </p>
        </div>
      </section>

      {/* 2. SUMMARY SECTIONS & COUNTERS */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8 text-center" id="intro">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] uppercase text-gold font-mono tracking-widest block font-bold">✓ PERSONAL REASSURANCE CERTIFICATE</span>
          <h2 className="text-3xl md:text-4xl font-serif text-warm-white tracking-wide">Every Reservation Designed Around Comfort, Hospitality & Experience</h2>
          <p className="text-warm-white/50 text-xs md:text-sm font-sans leading-relaxed">
            Whether planning a quick staycation, birthday anniversary dinner, or complete offline digital detox, our reservation consultants ensure absolute precision.
          </p>
        </div>
      </section>

      {/* 3. CONCIERGE CARDS */}
      <section className="py-8 max-w-7xl mx-auto px-6 lg:px-8" id="concierge-cards">
        <div className="grid md:grid-cols-3 gap-8">
          {conciergeCards.map((card) => {
            const Icon = card.icon;
            return (
              <div 
                key={card.title} 
                className="glass rounded-3xl p-8 border border-white/5 hover:border-gold/30 transition-all duration-300 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] uppercase tracking-widest text-gold font-mono">{card.service}</span>
                    <Icon className="w-5 h-5 text-gold animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-serif text-warm-white font-medium">{card.title}</h3>
                  <p className="text-warm-white/60 text-xs leading-relaxed font-sans">{card.description}</p>
                </div>

                <div className="pt-4 border-t border-white/5 space-y-1.5 text-xs font-sans text-warm-white">
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-gold" />
                    <span>{card.contact}</span>
                  </p>
                  <p className="flex items-center gap-2 text-gold/80 hover:text-gold transition-colors">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="break-all text-[11px]">{card.email}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. LUXURY RESERVATION REGISTRY FORM */}
      <section className="py-20 max-w-5xl mx-auto px-6 lg:px-8" id="form-section">
        <div className="glass rounded-3xl border border-white/5 p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[#0f1110]/25 z-[1]" />
          
          <div className="relative z-10 space-y-10">
            
            <div className="space-y-2 border-b border-white/5 pb-6">
              <span className="text-[9px] uppercase tracking-widest text-gold font-mono font-bold block">✓ THE DIGITAL CONCIERGE ENTRANCE</span>
              <h2 className="text-3xl md:text-4xl font-serif text-warm-white font-light tracking-wide leading-none">Curate Your Luxury Stay Experience</h2>
              <p className="text-warm-white/50 text-xs md:text-sm font-sans leading-relaxed">
                Provide staycation particulars. Our team will review individual suite allotments and communicate custom options.
              </p>
            </div>

            {/* Simulated success popup overlay */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="p-6 rounded-2xl bg-gold/10 border border-gold/45 text-center space-y-3"
                  id="form-success-banner"
                >
                  <div className="p-2 bg-gold/20 rounded-full w-max mx-auto text-gold">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-serif text-gold font-semibold">Inquiry Dispatched Successfully</h4>
                  <p className="text-xs text-warm-white/80 max-w-md mx-auto font-sans leading-relaxed">
                    Our experiences counselor has received your parameters. A refined custom itinerary and room quote will be dispatched to your email coordinates within 2 hours.
                  </p>
                  <button 
                    onClick={() => setSuccess(false)}
                    className="text-[10px] text-gold uppercase tracking-widest font-bold underline cursor-pointer hover:text-white"
                  >
                    Register another inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 md:gap-8 font-sans text-xs">
              
              {/* Full Name */}
              <div className="space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Full Name <span className="text-gold">*</span>
                </label>
                <div className="relative flex items-center">
                  <User className="absolute left-4 w-4 h-4 text-warm-white/30" />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your first & last name..."
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-12 py-4 rounded-xl text-warm-white tracking-wide transition-colors"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Email Address <span className="text-gold">*</span>
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-4 w-4 h-4 text-warm-white/30" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g., traveler@private.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-12 py-4 rounded-xl text-warm-white tracking-wide transition-colors"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Phone Number
                </label>
                <div className="relative flex items-center">
                  <Phone className="absolute left-4 w-4 h-4 text-warm-white/30" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="e.g., +91 98000 00000"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-12 py-4 rounded-xl text-warm-white tracking-wide transition-colors"
                  />
                </div>
              </div>

              {/* Experience Type Selection */}
              <div className="space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Experience Curation Type
                </label>
                <select
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-5 py-4 rounded-xl text-warm-white tracking-wide transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-bg-secondary text-warm-white/40">Select Experience Focus</option>
                  <option value="Staycation" className="bg-bg-secondary text-warm-white">Luxury Staycation & Suites</option>
                  <option value="Wellness" className="bg-bg-secondary text-warm-white">Wellness & Spa retreats</option>
                  <option value="Dining" className="bg-bg-secondary text-warm-white">Epicurean organic dining table</option>
                  <option value="Celebration" className="bg-bg-secondary text-warm-white">Proposal, wedding or anniversary</option>
                </select>
              </div>

              {/* Guest Counts */}
              <div className="space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Guests Count
                </label>
                <input
                  type="number"
                  name="guests"
                  placeholder="Count of adults & children..."
                  value={form.guests}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-5 py-4 rounded-xl text-warm-white tracking-wide transition-colors"
                />
              </div>

              {/* Checkin Date */}
              <div className="space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Check-In Date
                </label>
                <input
                  type="date"
                  name="checkin"
                  value={form.checkin}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-5 py-4 rounded-xl text-warm-white tracking-wide transition-colors"
                />
              </div>

              {/* Checkout Date */}
              <div className="space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Check-Out Date
                </label>
                <input
                  type="date"
                  name="checkout"
                  value={form.checkout}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-5 py-4 rounded-xl text-warm-white tracking-wide transition-colors"
                />
              </div>

              {/* Divider spacer for row align */}
              <div className="hidden md:block" />

              {/* Preferences textarea */}
              <div className="md:col-span-2 space-y-2.5">
                <label className="block text-warm-white/60 uppercase tracking-widest font-mono text-[9px] font-semibold">
                  Custom Preferences or Special Suite Requests (e.g. Pet Bed, Honeymoon Canopy, Allergies)
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Outline any special organic instructions or coordinate plans..."
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-gold outline-none px-5 py-4 rounded-xl text-warm-white tracking-wide transition-colors resize-none"
                />
              </div>

              {/* Action dispatch button */}
              <div className="md:col-span-2 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-gold text-bg-primary text-xs uppercase tracking-[0.25em] font-bold hover:bg-warm-white hover:text-bg-primary transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-bg-primary border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting coordinates...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Reservation Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>

          </div>
        </div>
      </section>

      {/* 5. PHYSICAL COORDINATES MAP EXPERIENCE */}
      <section className="py-24 bg-bg-secondary border-t border-white/5" id="map-experience">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Embedded grayscale Maps frame */}
            <div className="lg:col-span-6">
              <FadeUp>
                <div className="rounded-3xl overflow-hidden aspect-[4/3] border border-white/5 h-[400px] md:h-[500px] shadow-xl relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3700.070456482441!2d77.67954087486125!3d13.347717387003344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb1e58d5b8d15bb%3A0x60618c1b8d03d66e!2sMulberry%20Shades%20Bengaluru%20Nandi%20Hills%2C%20A%20Tribute%20Portfolio%20Resort!5e1!3m2!1sen!2sin!4v1781715315646!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    loading="lazy"
                    title="Map of Mulberry Shades Bengaluru"
                    className="border-0 filter grayscale contrast-[1.1] brightness-[0.75]"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  
                  {/* Floating directions card */}
                  <div className="absolute bottom-6 left-6 p-4 rounded-xl bg-black/75 border border-white/10 backdrop-blur-md max-w-sm">
                    <p className="text-[10px] text-gold uppercase tracking-widest font-bold">Resort coordinates</p>
                    <p className="text-[11px] text-warm-white/80 font-sans mt-1">Nandi Hills Road, Kundana Hobli, Devanahalli Taluk</p>
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Explanatory directions columns */}
            <div className="lg:col-span-6 space-y-6">
              <span className="uppercase tracking-[0.25em] text-[9px] text-gold font-sans block font-bold">
                TRANSIT COORDINATES
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-warm-white tracking-wide font-light">
                A Luxury Escape Near the Peak of Nandi Hills
              </h2>
              <p className="text-warm-white/70 text-sm leading-relaxed font-sans">
                Nestled just 35 minutes away from Bengaluru International Airport via smoothly paved highways, making it an exceptionally painless escape route for international dignitaries and staycationing corporate boards.
              </p>
              
              <div className="grid gap-4 pt-3 text-xs font-sans">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                  <h4 className="text-[10px] uppercase font-bold text-gold tracking-widest">Kempegowda International Airport (BLR)</h4>
                  <p className="text-warm-white/60">22 km / 35 minutes transit duration. Dynamic airport pickup arrangements are available.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                  <h4 className="text-[10px] uppercase font-bold text-gold tracking-widest">Central Bangalore MG Road</h4>
                  <p className="text-warm-white/60">48 km / 1.5 hours transit duration. Secure limousine escort service can be booked.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CONCIERGE ASSISTANCE FAQS */}
      <section className="py-24 bg-bg-primary" id="faqs">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center space-y-2 mb-16">
            <span className="uppercase tracking-[0.3em] text-[10px] text-gold font-sans block font-semibold">
              ACQUIRED POLICIES DIRECTORY
            </span>
            <h2 className="text-3xl font-serif text-warm-white tracking-wide">
              Frequently Asked <span className="italic text-gold font-normal">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={faq.id}
                  className="rounded-2xl border border-white/5 bg-bg-secondary overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center text-left p-6 md:p-8 cursor-pointer focus:outline-none"
                  >
                    <span className="text-sm md:text-base font-serif font-semibold text-[#eedab7] tracking-wider pr-6">{faq.question}</span>
                    <span className="text-xl text-gold font-mono">{isOpen ? "−" : "+"}</span>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 md:px-8 pb-6 md:pb-8 text-xs md:text-sm text-warm-white/60 leading-relaxed font-sans border-t border-white/[0.02] pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
