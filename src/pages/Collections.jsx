import React from 'react';
import { Link } from 'react-router-dom';
import PlaceholderImage from '../components/PlaceholderImage';
import ScrollReveal from '../components/ScrollReveal';

export default function Collections() {
  const collections = [
    {
      id: 'COL-01',
      title: 'The Kundan Heritage',
      tagline: 'Bridal & Festive',
      aspect: 'aspect-[3/4]',
      image: '/images/media__1781594819798.png',
      desc: 'Four decades of handcrafted Indian bridal necklaces and traditional ornament structures, built by master artisans in Ahmedabad.'
    },
    {
      id: 'COL-02',
      title: 'Modern Solitaires',
      tagline: 'Minimalist Luxe',
      aspect: 'aspect-square',
      image: '/images/media__1781595315639.jpg',
      desc: 'Elegant, modern rings and minimal necklaces featuring handpicked brilliant diamonds set in 18kt recycled gold.'
    },
    {
      id: 'COL-03',
      title: 'Filigree Gold',
      tagline: 'Geometric Tradition',
      aspect: 'aspect-[4/5]',
      image: '/images/media__1781595261981.jpg',
      desc: 'Complex Jhumkas and traditional lightweight earrings made with ultra-fine, wire filigree techniques.'
    },
    {
      id: 'COL-04',
      title: 'The Royal Curation',
      tagline: 'Bespoke Sets',
      aspect: 'aspect-[2/3]',
      desc: 'Grand heirloom-quality necklaces, tikka sets, and bangles meant for generational legacy and milestone wear.'
    },
    {
      id: 'COL-05',
      title: 'Polki Gold Craft',
      tagline: 'Uncut Brilliance',
      aspect: 'aspect-[3/4]',
      image: '/images/media__1781594496022.jpg',
      desc: 'Uncut Polki diamond bangles, earrings and matching elements set inside custom meenakari artwork gold bases.'
    },
    {
      id: 'COL-06',
      title: 'Daily Minimalism',
      tagline: 'Fine Essentials',
      aspect: 'aspect-square',
      desc: 'Classy Figaro chains, small pendants, and simple studs built for sophisticated daily elegance.'
    }
  ];

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-4 md:px-24 py-10 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="text-left border-b border-[#D8D2C5] pb-10 mb-10 md:pb-12 md:mb-16">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Curation Showcase
            </span>
            <h1 className="font-serif text-4xl md:text-7xl text-[#161412] mt-4 mb-6 leading-none">
              Seasonal <span className="italic">Collections</span>
            </h1>
            <p className="font-sans text-xs md:text-base text-[#4A4640] max-w-[500px] leading-relaxed">
              Curated styling spreads featuring our handpicked ornaments, arranged as visual poetry for the jewellery connoisseur.
            </p>
          </ScrollReveal>
        </div>

        {/* Pinterest Style Masonry Grid (2 columns on mobile, 3 on desktop) */}
        <div className="columns-2 md:columns-3 gap-4 md:gap-8 space-y-4 md:space-y-8 [column-fill:_balance] box-border">
          {collections.map((col, index) => (
            <div key={col.id} className="break-inside-avoid mb-4 md:mb-8 group block">
              <ScrollReveal delay={index * 100}>
                {/* Image Placeholder */}
                <div className="relative overflow-hidden mb-3 md:mb-4 border border-[#D8D2C5]">
                  <PlaceholderImage 
                    aspect={col.aspect} 
                    label={col.id} 
                    subtitle={col.title}
                    src={col.image}
                  />
                </div>

                {/* Collection Meta */}
                <div className="text-left py-1 md:py-2">
                  <div className="flex justify-between items-baseline mb-2 border-b border-[#D8D2C5]/30 pb-1.5 md:pb-2">
                    <span className="font-sans text-[9px] md:text-[10px] uppercase tracking-widest text-[#8A6F3F] truncate">
                      {col.tagline}
                    </span>
                    <span className="font-serif italic text-xs md:text-sm text-[#8A8270]/70">
                      {col.id}
                    </span>
                  </div>
                  <h3 className="font-serif text-base md:text-2xl text-[#161412] group-hover:italic transition-all duration-300">
                    {col.title}
                  </h3>
                  <p className="font-sans text-[11px] md:text-xs text-[#4A4640] mt-2 md:mt-3 leading-relaxed line-clamp-2 md:line-clamp-none">
                    {col.desc}
                  </p>
                  
                  <div className="mt-3 md:mt-4">
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-1 font-sans text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-[#161412] group-hover:text-[#8A6F3F] transition-colors"
                    >
                      Explore &rarr;
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
