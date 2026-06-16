'use client';

import React from 'react';
import ScrollReveal from '../../components/ScrollReveal';

const GALLERY_IMAGES = [
  { id: 'IMG-01', aspect: 'aspect-[3/4]', image: '/images/media__1781594505197.jpg', desc: 'Symmetrical lotus setting close-up.' },
  { id: 'IMG-02', aspect: 'aspect-square', image: '/images/media__1781595410539.jpg', desc: 'Brilliant marquise diamonds array.' },
  { id: 'IMG-03', aspect: 'aspect-[4/5]', image: '/images/media__1781594496022.jpg', desc: 'Gold twig branch detailed hammerings.' },
  { id: 'IMG-04', aspect: 'aspect-[2/3]', image: '/images/media__1781594505203.jpg', desc: 'Fine solid gold chains rope mesh.' },
  { id: 'IMG-05', aspect: 'aspect-[3/4]', image: '/images/media__1781594505207.jpg', desc: 'Atelier workshop annealing detail.' },
  { id: 'IMG-06', aspect: 'aspect-square', image: '/images/media__1781594819798.png', desc: 'Bridal chokers emerald beads strands.' },
  { id: 'IMG-07', aspect: 'aspect-[4/5]', image: '/images/media__1781595261981.jpg', desc: 'Square emerald pave diamond halo.' },
  { id: 'IMG-08', aspect: 'aspect-[3/4]', image: '/images/media__1781595315639.jpg', desc: 'Polki meenakari bangles arrangement.' },
  { id: 'IMG-09', aspect: 'aspect-square', image: '/images/media__1781590846238.png', desc: 'Traditional filigree Jhumkas hanging.' }
];

export default function GalleryPage() {
  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-8 mb-10 md:mb-16">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Visual Journal
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-[#161412] mt-1 select-none">
              Campaign & <span className="italic font-light">Process</span>
            </h1>
            <p className="font-sans text-xs text-[#8A8270] max-w-md mt-2">
              A gallery of our campaign lookbooks, workshop behind-the-scenes, and close-up craftsmanship captures.
            </p>
          </ScrollReveal>
        </div>

        {/* Pinterest style Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6 [column-fill:_balance] box-border pb-20">
          {GALLERY_IMAGES.map((img, index) => (
            <div key={img.id} className="break-inside-avoid mb-4 md:mb-6 group block text-left">
              <ScrollReveal delay={index * 40}>
                <div className="relative overflow-hidden border border-[#D8D2C5] shadow-sm">
                  <img 
                    src={img.image} 
                    alt={img.desc} 
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-300" />
                  <div className="absolute bottom-3 left-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="text-[8px] uppercase tracking-widest text-[#D8D2C5]">{img.id}</span>
                    <h4 className="font-serif italic text-xs leading-tight mt-0.5">{img.desc}</h4>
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
