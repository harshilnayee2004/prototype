'use client';

import React from 'react';
import ScrollReveal from '../../components/ScrollReveal';

export default function AboutPage() {
  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans">
      <div className="max-w-[1000px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-8 mb-12">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Since 1985
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-[#161412] mt-1 select-none">
              The Atelier <span className="italic font-light">Story</span>
            </h1>
            <p className="font-sans text-xs text-[#8A8270] max-w-md mt-2">
              Bespoke gold craftsmanship, wedding heirloom structures, and generational jewellery legacy.
            </p>
          </ScrollReveal>
        </div>

        {/* Story details */}
        <div className="space-y-12 text-left text-[#4A4640] text-sm md:text-base leading-relaxed">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4 font-serif italic text-2xl text-[#161412] font-semibold">
                Four Decades of Fine Gold
              </div>
              <div className="md:col-span-8 space-y-4">
                <p>
                  Founded in 1985 in the historic silver and gold markets of Manek Chowk, Ahmedabad, Yash Ornaments began as a private fabrication workshop servicing premier retail showrooms. Over forty years, we have scaled our operation to become a major B2B wholesale house, supplying certified ornaments to leading dealers across Gujarat, Maharashtra, and beyond.
                </p>
                <p>
                  Our workshop houses master karigars (artisans) whose lineage in filigree carving, meenakari coloring, and kundan gem-setting spans generations. We preserve traditional hand-hammered and sheet-work techniques, blending them with modern CAD precision tools.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="relative aspect-[16/9] w-full bg-[#EDE9DF] border border-[#D8D2C5] overflow-hidden">
              <img 
                src="/images/media__1781594505207.jpg" 
                alt="Karigar crafting detail close up" 
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4 font-serif italic text-2xl text-[#161412] font-semibold">
                Purity & Guarantee Standards
              </div>
              <div className="md:col-span-8 space-y-4">
                <p>
                  Every piece forged under our mark undergoes strict quality checks. Yash Ornaments is certified by the Bureau of Indian Standards (BIS) for 100% hallmarked gold (18KT, 22KT, and 24KT). We supply completely documented metal receipts, net weights, stone carat specifications, and purity reports with every dispatch.
                </p>
                <p>
                  Our private B2B portal represents a step forward in making custom orders, designs, and weight-based filtering immediately accessible to registered dealers. By using secure, role-restricted category locks, we protect unique campaign designs and maintain proprietary retail boundaries for our partners.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </div>
  );
}
