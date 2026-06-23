/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { ArrowRight, Mail, Instagram, Facebook, Compass, Award, ExternalLink, Sliders } from "lucide-react";
import { PageId } from "../../types";

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleLinkClick = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-bg-secondary text-warm-white/90 border-t border-white/5 pt-24 pb-12 relative overflow-hidden" id="luxury-footer">
      {/* Editorial aesthetic lines */}
      <div className="absolute inset-0 editorial-grid opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Top Segment: Brand Banner and Newsletter */}
        <div className="grid lg:grid-cols-12 gap-12 pb-20 border-b border-white/5">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="uppercase tracking-[0.35em] text-[10px] text-gold font-sans block">
              Escape into slow living
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-none tracking-wide text-warm-white">
              Mulberry Shades
            </h2>
            <p className="text-warm-white/60 text-sm max-w-md leading-relaxed font-sans">
              Nestled near the quiet foothills of Nandi Hills, Bengaluru, Mulberry Shades stands as an architectural tribute to the wellness of natural elements, bespoke slow luxury, and the joy of complete restoration.
            </p>
            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-[10px] tracking-widest uppercase text-warm-white/60 font-sans border border-white/5">
                <Award className="w-3.5 h-3.5 text-gold" />
                <span>Tribute Portfolio</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-[10px] tracking-widest uppercase text-warm-white/60 font-sans border border-white/5">
                <Sliders className="w-3.5 h-3.5 text-gold" />
                <span>Marriott Luxury</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pl-12">
            <div className="space-y-2">
              <h4 className="text-sm uppercase tracking-widest font-sans text-gold">
                The Gazette Subscription
              </h4>
              <p className="text-xs text-warm-white/50 leading-relaxed max-w-sm font-sans">
                Join our bespoke register to obtain quarterly dispatches regarding wellness retreats, organic Chef-pairings, and secret seasonal packages.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="relative max-w-md group">
              <div className="flex items-center border-b border-warm-white/20 focu-within:border-gold py-2.5 transition-colors duration-300">
                <Mail className="w-4 h-4 text-warm-white/40 mr-3" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email collection address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent outline-none border-none text-sm text-warm-white placeholder-warm-white/35 font-sans"
                />
                <button
                  type="submit"
                  className="p-1 hover:text-gold text-warm-white/70 transition-colors cursor-pointer"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {subscribed && (
                <div className="absolute left-0 top-full mt-2 text-gold text-xs font-sans tracking-wider animate-fadeIn">
                  ✓ Your email has been registered dynamically. Welcome to slow living.
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Middle Segment: Grid of Columns */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 py-16 text-sm">
          
          {/* Col 2: Navigation Map */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-mono text-[10px] tracking-[0.25em] uppercase text-warm-white/40">
              Resort Exploration
            </h5>
            <ul className="space-y-3">
              <li>
                <button onClick={() => handleLinkClick("home")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  The Sanctuary (Home)
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("rooms")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  Heritage Suites & Rooms
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("dining")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  Terra & Asri Dining
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("wellness")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  Kokoon Sound & Spa
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-mono text-[10px] tracking-[0.25em] uppercase text-warm-white/40">
              Curated Escapes
            </h5>
            <ul className="space-y-3">
              <li>
                <button onClick={() => handleLinkClick("experiences")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  Outdoors & Activities
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("staycation")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  Special Staycation Packs
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("gallery")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  Resort Media Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("contact")} className="text-warm-white/70 hover:text-gold transition-colors text-xs uppercase tracking-wider font-sans">
                  Concierge & Booking Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Coordinates and details */}
          <div className="lg:col-span-4 space-y-4">
            <h5 className="font-mono text-[10px] tracking-[0.25em] uppercase text-warm-white/40">
              Physical Coordinates
            </h5>
            <p className="text-xs text-warm-white/60 leading-relaxed font-sans">
              Mulberry Shades Bengaluru Nandi Hills,<br />
              Nandi Hills Road, Karahalli Post, Kundana Hobli,<br />
              Devanahalli Taluk, Bengaluru Rural, Karnataka, 562110
            </p>
            <div className="space-y-1.5 pt-2">
              <p className="text-xs text-warm-white/80 font-sans">
                <span className="text-gold">Reservations:</span> +91 80 4523 3000
              </p>
              <p className="text-xs text-warm-white/80 font-sans break-all">
                <span className="text-gold">Email Desk:</span> shades.nandihills@marriott.com
              </p>
            </div>
          </div>

          {/* Col 4: Marriott Bonvoy Promo Card */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-mono text-[10px] tracking-[0.25em] uppercase text-warm-white/40">
              Loyalty Integrations
            </h5>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-3">
              <p className="text-[10px] tracking-wide text-warm-white/60 leading-relaxed font-sans">
                Earn Marriott Bonvoy™ Points on every organic meal, suite stay, or wellness session.
              </p>
              <a
                href="https://www.marriott.com/loyalty.mi"
                target="_blank"
                rel="noreferrer"
                className="text-[10px] tracking-widest uppercase text-gold hover:text-warm-white transition-colors duration-200 flex items-center gap-1 font-sans"
              >
                <span>Join Bonvoy</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Segment: Trust and Terms */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-warm-white/40 space-y-4 md:space-y-0 font-sans">
          
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div>
              <span>© {new Date().getFullYear()} Mulberry Shades Bengaluru, Nandi Hills.</span>
              <span className="hidden md:inline mx-2">•</span>
              <span>A Tribute Portfolio Resort concept. All Rights Reserved.</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded bg-gold/5 border border-gold/20 font-mono text-[9px] text-gold/80 select-none tracking-[0.15em] shrink-0 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/70 animate-pulse"></span>
              <span>Licensed to Siddiq • MS-SDQ-2026-X8</span>
            </div>
          </div>

          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-gold transition-colors">Privacy Charter</a>
            <a href="#terms" className="hover:text-gold transition-colors">Stay Terms</a>
            <a href="#accessibility" className="hover:text-gold transition-colors">Accessibility Protocol</a>
          </div>

        </div>

      </div>
    </footer>
  );
}
