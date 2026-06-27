'use client';

import React from 'react';
import Link from 'next/link';
import ScrollReveal from '../../components/ScrollReveal';
import ThreeViewer from '../../components/ThreeViewer';
import { ArrowLeft, Sparkles, MessageCircle, ShieldCheck, HelpCircle, HardDriveDownload, BadgePercent } from 'lucide-react';
import { CONTACT } from '../../config/contact';

export default function Products3DPage() {
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=Hello%20Yash%20Ornaments%2C%20I%20am%20interested%20in%20ordering%20the%203D%20Crowned%20Heirloom%20Ring%20(SKU%3A%20YASH-3D-001).`;

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Back Link & Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-8 mb-10 md:mb-12">
          <ScrollReveal>
            <Link 
              href="/products" 
              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#8A8270] hover:text-[#8A6F3F] transition-colors mb-4"
            >
              <ArrowLeft size={12} /> Back to Catalog
            </Link>
          </ScrollReveal>
          
          <ScrollReveal delay={50}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
                  Atelier Curation in 3D
                </span>
                <h1 className="font-serif text-4xl md:text-6xl text-[#161412] mt-1 select-none">
                  Our Products in <span className="italic font-light">3D</span>
                </h1>
                <p className="font-sans text-xs text-[#8A8270] max-w-lg mt-2">
                  Rotate, customize, and inspect our signature ornament models in high-fidelity 3D workspace.
                </p>
              </div>
              
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 h-11 bg-[#161412] hover:bg-[#8A6F3F] text-white font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-sm shadow-xs"
              >
                <MessageCircle size={14} /> WhatsApp Inquiry &rarr;
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* 3D Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 pb-20">
          
          {/* Left Block: 3D WebGL Canvas */}
          <div className="lg:col-span-8 flex flex-col space-y-4">
            <ScrollReveal delay={100}>
              <ThreeViewer />
            </ScrollReveal>
            
            <ScrollReveal delay={150}>
              <div className="bg-[#EDE9DF]/50 border border-[#D8D2C5]/50 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
                <div className="flex gap-2.5 items-center">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#8A6F3F]">
                    <HelpCircle size={15} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-[#161412]">Need assistance with 3D controls?</h4>
                    <p className="text-[10px] text-[#8A8270] mt-0.5">Drag to rotate • Scroll to zoom • Right-click to pan model around.</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href="/3d/the_crowned_ring.obj"
                    download="the_crowned_ring.obj"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-white hover:bg-[#EDE9DF] border border-[#D8D2C5] text-[10px] font-bold uppercase tracking-wider text-[#4A4640] transition-colors"
                  >
                    <HardDriveDownload size={12} /> Download OBJ File
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Block: Specifications & Wholesale Policies */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <ScrollReveal delay={200}>
              <div className="bg-white border border-[#D8D2C5] rounded-xl p-6 space-y-5 shadow-xs">
                <div>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-[#8A6F3F] font-bold">
                    Signature Series
                  </span>
                  <h3 className="font-serif italic text-2xl text-[#161412] mt-1 leading-tight">
                    The Crowned Heirloom Ring
                  </h3>
                  <span className="block text-[11px] text-[#8A8270] mt-1">
                    Atelier Handcrafted, Ahmedabad
                  </span>
                </div>

                <hr className="border-[#D8D2C5]/50" />

                {/* Specs list */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#8A8270]">Product SKU</span>
                    <span className="font-semibold text-[#161412] font-mono">YASH-3D-001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8A8270]">Purity Grades</span>
                    <span className="font-semibold text-[#161412]">22 Karat (916 Hallmarked)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8A8270]">Estimated Weight</span>
                    <span className="font-semibold text-[#161412] font-serif italic">11.45 grams</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8A8270]">Stones & Settings</span>
                    <span className="font-semibold text-[#161412]">Solitaire Accent points</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8A8270]">Metal Customization</span>
                    <span className="font-semibold text-[#8A6F3F]">Yellow Gold / Rose Gold / Platinum</span>
                  </div>
                </div>

                <hr className="border-[#D8D2C5]/50" />

                {/* Badges */}
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-[#8A6F3F]/10 flex items-center justify-center text-[#8A6F3F] mt-0.5 flex-shrink-0">
                      <ShieldCheck size={12} />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#161412]">100% Certified</h4>
                      <p className="text-[10px] text-[#8A8270] leading-relaxed mt-0.5">
                        BIS Hallmarked and individually certified for purity under Gov regulations.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-[#8A6F3F]/10 flex items-center justify-center text-[#8A6F3F] mt-0.5 flex-shrink-0">
                      <BadgePercent size={12} />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#161412]">Wholesale Volume Discount</h4>
                      <p className="text-[10px] text-[#8A8270] leading-relaxed mt-0.5">
                        Special wholesale dealer margins are calculated based on monthly bulk volume purchases.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Primary WhatsApp Action */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-4 h-11 border border-[#161412] hover:bg-[#161412] hover:text-white text-[10px] uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 rounded-sm"
                >
                  <MessageCircle size={12} /> Inquiry on WhatsApp
                </a>
              </div>
            </ScrollReveal>

            {/* Note box */}
            <ScrollReveal delay={250}>
              <div className="border border-[#D8D2C5]/80 bg-white/40 rounded-xl p-5 space-y-2">
                <span className="font-sans text-[8px] uppercase tracking-widest text-[#8A8270] font-bold">
                  Wholesale Note
                </span>
                <p className="text-[11px] text-[#4A4640] leading-relaxed">
                  This 3D view is provided to verify filigree tolerances and crown point heights for wholesale catalog orders without requiring physical sample shipping. For special order scaling, please contact our design studio.
                </p>
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </div>
  );
}
