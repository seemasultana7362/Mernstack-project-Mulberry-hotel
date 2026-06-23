/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function LuxuryLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 80);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2400);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="luxury-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] } }}
          className="fixed inset-0 z-[99999] bg-bg-primary flex flex-col items-center justify-center p-6"
          id="global-luxury-loader"
        >
          <div className="max-w-md w-full text-center space-y-8">
            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.2em" }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1 }}
                className="uppercase tracking-[0.4em] text-[10px] text-warm-white/70"
              >
                A Tribute Portfolio Resort
              </motion.p>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl md:text-5xl font-serif text-warm-white italic font-light font-serif tracking-wide"
              >
                Mulberry Shades
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="text-xs tracking-[0.3em] uppercase text-gold"
              >
                Bengaluru Nandi Hills
              </motion.p>
            </div>

            {/* Premium Progress Bar Grid */}
            <div className="space-y-2 pt-8">
              <div className="w-48 h-[1px] bg-warm-white/10 mx-auto relative overflow-hidden">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-gold"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: "easeInOut" }}
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.4 }}
                className="font-mono text-[9px] tracking-widest text-[#a19a91]"
              >
                CURATING SUITES ... {Math.min(progress, 100)}%
              </motion.p>
            </div>
            
            <div className="pt-24">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-[9px] tracking-[0.3em] uppercase text-warm-white/40"
              >
                Slow Living Escape
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
