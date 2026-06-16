import React from 'react';
import PlaceholderImage from '../components/PlaceholderImage';
import ScrollReveal from '../components/ScrollReveal';

export default function About() {
  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Page Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-12 mb-16">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6F3F]">
              The History
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-[#161412] mt-4 mb-6 leading-none">
              Our <span className="italic">Chronology</span>
            </h1>
          </ScrollReveal>
        </div>

        {/* Narrative Grid 1 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center mb-24">
          <div className="md:col-span-6 text-left">
            <ScrollReveal>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F]">Chapter I</span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#161412] mt-2 mb-6">
                Ahmedabad, <span className="italic">1985</span>
              </h2>
              <p className="font-sans text-sm md:text-base text-[#4A4640] leading-relaxed mb-6">
                Yash Ornaments was founded in a modest workshop in the historic heart of Ahmedabad. 
                What began as a single bench dedicated to Kundan goldsmithing grew over decades into 
                a sanctuary for traditional Indian jewellery design.
              </p>
              <p className="font-sans text-sm md:text-base text-[#4A4640] leading-relaxed">
                Our workshop has remained dedicated to preservation. While modern machinery 
                standardised jewellery design, we chose the slower route: maintaining handcrafting 
                guilds and cultivating ancient techniques.
              </p>
            </ScrollReveal>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <ScrollReveal delay={200}>
              <PlaceholderImage 
                aspect="aspect-[3/4]" 
                label="Historical Studio" 
                subtitle="First Workshop, Ahmedabad, 1985" 
              />
            </ScrollReveal>
          </div>
        </div>

        {/* Big Editorial Quote Section */}
        <section className="border-t border-b border-[#D8D2C5] py-20 md:py-28 my-20 text-center bg-white/10">
          <div className="max-w-[900px] mx-auto px-4">
            <ScrollReveal>
              <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#8A6F3F] block mb-6">
                The Creed
              </span>
              <p className="font-serif italic text-3xl md:text-5xl text-[#161412] leading-snug">
                "Jewellery should not be a cold show of wealth. It is a warm, personal sculpture that molds to the body, holding the memories of the wearer."
              </p>
              <span className="font-sans text-xs uppercase tracking-widest text-[#4A4640] mt-8 block">
                &mdash; Founder, Yash Ornaments
              </span>
            </ScrollReveal>
          </div>
        </section>

        {/* Narrative Grid 2 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center pb-20">
          <div className="md:col-span-5 order-2 md:order-1">
            <ScrollReveal delay={200}>
              <PlaceholderImage 
                aspect="aspect-square" 
                label="Karigar Handcraft" 
                subtitle="Setting of Kundan Gemstones" 
              />
            </ScrollReveal>
          </div>
          <div className="md:col-span-6 md:col-start-7 text-left order-1 md:order-2">
            <ScrollReveal>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F]">Chapter II</span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#161412] mt-2 mb-6">
                The Hands that <span className="italic">Forge</span>
              </h2>
              <p className="font-sans text-sm md:text-base text-[#4A4640] leading-relaxed mb-6">
                Today, Yash Ornaments is powered by a community of third-generation artisans. 
                Our meenakari workers, stone-setters, and metal-smiths work under one roof, 
                blending classical aesthetics with contemporary weight and comfort standards.
              </p>
              <p className="font-sans text-sm md:text-base text-[#4A4640] leading-relaxed">
                By investing directly in artisan livelihoods and training programs, we ensure 
                that the craft of handmade gold ornaments remains a living, thriving art for 
                generations to come.
              </p>
            </ScrollReveal>
          </div>
        </div>

      </div>
    </div>
  );
}
