import React from 'react';
import PlaceholderImage from '../components/PlaceholderImage';
import ScrollReveal from '../components/ScrollReveal';

export default function Gallery() {
  const images = [
    { id: 'IMG-01', aspect: 'aspect-[3/4]', image: '/images/media__1781594505197.jpg' },
    { id: 'IMG-02', aspect: 'aspect-square', image: '/images/media__1781595410539.jpg' },
    { id: 'IMG-03', aspect: 'aspect-[4/5]', image: '/images/media__1781594496022.jpg' },
    { id: 'IMG-04', aspect: 'aspect-[2/3]', image: '/images/media__1781594505203.jpg' },
    { id: 'IMG-05', aspect: 'aspect-[3/4]', image: '/images/media__1781594505207.jpg' },
    { id: 'IMG-06', aspect: 'aspect-square', image: '/images/media__1781594819798.png' },
    { id: 'IMG-07', aspect: 'aspect-[4/5]', image: '/images/media__1781595261981.jpg' },
    { id: 'IMG-08', aspect: 'aspect-[3/4]', image: '/images/media__1781595315639.jpg' },
    { id: 'IMG-09', aspect: 'aspect-square', image: '/images/media__1781590846238.png' }
  ];

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-4 md:px-24 py-10 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-10 mb-10 md:pb-12 md:mb-16">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Visual Journal
            </span>
            <h1 className="font-serif text-4xl md:text-7xl text-[#161412] mt-4 mb-6 leading-none">
              Campaign & <span className="italic">Process</span>
            </h1>
            <p className="font-sans text-xs md:text-base text-[#4A4640] max-w-[500px] leading-relaxed">
              A gallery of our campaign lookbooks, workshop behind-the-scenes, and close-up craftsmanship captures.
            </p>
          </ScrollReveal>
        </div>

        {/* Pinterest Style Masonry Grid (2 columns on mobile, 3 on tablet, 4 on desktop) */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6 [column-fill:_balance] box-border pb-20">
          {images.map((img, index) => (
            <div key={img.id} className="break-inside-avoid mb-4 md:mb-6 group block">
              <ScrollReveal delay={index * 80}>
                <div className="relative overflow-hidden border border-[#D8D2C5] transition-all duration-300">
                  <PlaceholderImage 
                    aspect={img.aspect} 
                    label={img.id} 
                    subtitle="" 
                    src={img.image}
                  />
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
