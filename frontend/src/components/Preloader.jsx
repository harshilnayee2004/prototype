'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing Atelier Link...');
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Prevent scrolling while preloading is active
    document.body.style.overflow = 'hidden';

    // Config duration: 3.5 seconds total loading sequence
    const duration = 3500;
    const intervalTime = 35;
    const steps = duration / intervalTime;
    let step = 0;

    const statements = [
      { threshold: 12, text: 'Initializing secure atelier link...' },
      { threshold: 35, text: 'Restoring historical digital archives...' },
      { threshold: 60, text: 'Authenticating dealer access clearance...' },
      { threshold: 82, text: 'Securing wholesale design locks...' },
      { threshold: 95, text: 'Readying seasonal catalog collections...' }
    ];

    const timer = setInterval(() => {
      step++;
      const nextProgress = Math.min(Math.round((step / steps) * 100), 100);
      setProgress(nextProgress);

      const matched = statements.find(s => nextProgress <= s.threshold);
      if (matched) {
        setLoadingText(matched.text);
      } else {
        setLoadingText('Atelier experience is ready...');
      }

      if (step >= steps) {
        clearInterval(timer);
        setFade(true);
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = '';
        }, 700); // Wait for fade-out CSS opacity transition to complete
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = '';
    };
  }, []);

  if (!visible) return null;

  return (
    <div 
      className={`fixed inset-0 bg-[#161412] text-[#EDE9DF] z-[9999] flex flex-col justify-between py-16 md:py-20 px-6 transition-opacity duration-700 ease-out select-none ${
        fade ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top Header info */}
      <div className="text-center tracking-[0.25em] text-[9px] uppercase text-[#EDE9DF]/40 mt-6 animate-pulse">
        Atelier Yash Ornaments &mdash; Ahmedabad
      </div>

      {/* Main centerpiece brand label */}
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#8A6F3F]/10 flex items-center justify-center border border-[#8A6F3F]/20 relative">
          <div className="absolute inset-0 rounded-full border border-[#8A6F3F]/40 animate-ping opacity-25" />
          <Sparkles size={18} className="text-[#8A6F3F]" />
        </div>
        
        <div className="space-y-1 text-center">
          <h1 className="font-serif italic text-3xl md:text-5xl font-medium tracking-[0.1em] text-white">
            YASH ORNAMENTS
          </h1>
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#8A6F3F] font-bold">
            Wholesale Dealer Portal
          </p>
        </div>
      </div>

      {/* Loading Progress bar & statistics */}
      <div className="w-full max-w-[320px] mx-auto flex flex-col items-center space-y-4 mb-8">
        <span className="text-[10px] uppercase tracking-wider text-[#EDE9DF]/50 font-medium transition-all duration-300">
          {loadingText}
        </span>
        
        {/* Progress bar line */}
        <div className="w-full h-[1px] bg-white/10 relative rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#8A6F3F] transition-all duration-[80ms] ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Counter */}
        <div className="flex justify-between w-full text-[9px] uppercase tracking-widest text-[#8A8270] font-bold">
          <span>BIS 916 certified</span>
          <span className="text-[#8A6F3F] font-serif italic text-xs">{progress}%</span>
          <span>EST. 1985</span>
        </div>
      </div>
    </div>
  );
}
