/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, Compass, ShieldCheck } from "lucide-react";
import { PageId } from "../../types";

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
}

const navLinks = [
  { name: "Home", id: "home" as PageId },
  { name: "Rooms & Suites", id: "rooms" as PageId },
  { name: "Epicurean Dining", id: "dining" as PageId },
  { name: "Botanical Spa", id: "wellness" as PageId },
  { name: "Experiences", id: "experiences" as PageId },
  { name: "Gallery Portfolio", id: "gallery" as PageId },
  { name: "Staycations", id: "staycation" as PageId },
  { name: "Concierge Contact", id: "contact" as PageId },
];

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: PageId) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -120 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled
            ? "py-4 backdrop-blur-2xl bg-black/55 border-b border-white/5"
            : "py-6 bg-gradient-to-b from-black/60 to-transparent"
        }`}
        id="luxury-navbar"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo & Presentation Callout */}
          <button 
            onClick={() => handleLinkClick("home")}
            className="flex flex-col items-start text-left group"
          >
            <span className="text-xl md:text-2xl font-serif text-warm-white tracking-[0.1em] font-light leading-none group-hover:text-gold transition-colors duration-300">
              Mulberry Shades
            </span>
            <span className="uppercase tracking-[0.3em] text-[8px] text-[#a59f95] mt-1.5 font-sans">
              Bengaluru Nandi Hills • Tribute Portfolio
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative uppercase tracking-[0.2em] text-[10px] md:text-xs py-2 transition-all duration-300 font-sans cursor-pointer ${
                    isActive
                      ? "text-gold font-medium"
                      : "text-warm-white/70 hover:text-warm-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Call to Action Button Group */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleLinkClick("contact")}
              className="px-6 py-3 border border-gold/40 text-gold uppercase tracking-[0.2em] text-[10px] hover:bg-gold hover:text-bg-primary transition-all duration-500 ease-out flex items-center gap-1.5 cursor-pointer font-sans"
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-warm-white hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </motion.header>

      {/* Cinematic Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[90] bg-[#0c0d0c] pt-28 px-6 flex flex-col justify-between pb-12 overflow-y-auto"
            id="mobile-overlay-menu"
          >
            {/* Subtle decorative grid background for mobile */}
            <div className="absolute inset-0 editorial-grid opacity-10 pointer-events-none" />

            {/* Links Stack */}
            <div className="relative z-10 flex flex-col gap-6 mt-4">
              <span className="uppercase tracking-[0.2em] text-[10px] text-gold/60 font-sans mb-1">
                Explore the Sanctuary
              </span>
              {navLinks.map((link, index) => {
                const isActive = currentPage === link.id;
                return (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
                  >
                    <button
                      onClick={() => handleLinkClick(link.id)}
                      className={`text-3xl md:text-4xl font-serif text-left block w-full transition-colors cursor-pointer ${
                        isActive ? "text-gold italic" : "text-warm-white hover:text-gold"
                      }`}
                    >
                      {link.name}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Footer Overlay */}
            <div className="relative z-10 border-t border-white/5 pt-8 mt-12 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-warm-white/40 block">
                    Reservations Line
                  </span>
                  <a href="tel:+918045233000" className="text-xs text-warm-white/80 hover:text-gold font-sans">
                    +91 80 4523 3000
                  </a>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-warm-white/40 block">
                    General Inquiry
                  </span>
                  <a href="mailto:shades.nandihills@tributeportfolio.com" className="text-xs text-warm-white/80 hover:text-gold font-sans break-all">
                    shades.nandihills@marriott.com
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleLinkClick("contact")}
                className="w-full py-4 bg-gold text-bg-primary uppercase tracking-[0.25em] text-xs font-semibold text-center transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 font-sans"
              >
                <span>Curate Your Staycation</span>
                <Compass className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[9px] text-[#8e8d87] tracking-widest uppercase font-sans">
                <ShieldCheck className="w-3 h-3 text-gold" />
                <span>Marriott Bonvoy Connected</span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
