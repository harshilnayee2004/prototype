'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ScrollReveal from '../../components/ScrollReveal';
import { apiFetch } from '../../utils/api';

export default function CollectionsPage() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCollections() {
      try {
        const res = await apiFetch('/api/collections');
        if (res.ok) {
          const data = await res.json();
          setCollections(data.collections);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadCollections();
  }, []);

  const aspects = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[2/3]', 'aspect-[3/4]', 'aspect-square'];

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-8 mb-10 md:mb-16">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Curation Showcase
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-[#161412] mt-1 select-none">
              Seasonal <span className="italic font-light">Collections</span>
            </h1>
            <p className="font-sans text-xs text-[#8A8270] max-w-md mt-2">
              Curated styling spreads featuring our handpicked ornaments, arranged as visual poetry for the jewellery connoisseur.
            </p>
          </ScrollReveal>
        </div>

        {/* Pinterest Style Masonry Grid */}
        {loading ? (
          <div className="columns-2 md:columns-3 gap-8 space-y-8">
            {[1, 2, 3].map(n => (
              <div key={n} className="break-inside-avoid bg-[#EDE9DF]/50 aspect-[3/4] animate-pulse border border-[#D8D2C5]/40" />
            ))}
          </div>
        ) : (
          <div className="columns-2 md:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8 [column-fill:_balance] box-border pb-20">
            {collections.map((col, index) => {
              const aspect = aspects[index % aspects.length];
              const image = col.coverImage || `/images/media__1781594496022.jpg`;
              
              return (
                <div key={col._id} className="break-inside-avoid mb-6 md:mb-8 group block text-left">
                  <ScrollReveal delay={index * 50}>
                    
                    {/* Cover Frame */}
                    <div className={`relative overflow-hidden mb-3 border border-[#D8D2C5] ${aspect}`}>
                      <img 
                        src={image} 
                        alt={col.name} 
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/25 transition-colors" />
                    </div>

                    {/* Metadata */}
                    <div>
                      <div className="flex justify-between items-baseline mb-2 border-b border-[#D8D2C5]/30 pb-2">
                        <span className="font-sans text-[9px] uppercase tracking-wider text-[#8A6F3F] truncate max-w-[150px] font-bold">
                          {col.tagline || 'Limited Curation'}
                        </span>
                        <span className="font-serif italic text-xs text-[#8A8270]/70">
                          COL-0{index + 1}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg md:text-2xl text-[#161412] group-hover:text-[#8A6F3F] transition-colors font-bold">
                        {col.name}
                      </h3>
                      <p className="font-sans text-xs text-[#4A4640] mt-2 leading-relaxed line-clamp-3">
                        {col.description}
                      </p>
                      
                      <div className="mt-4">
                        <Link
                          href={`/products?collection=${col.slug}`}
                          className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-widest text-[#161412] font-semibold underline hover:text-[#8A6F3F] transition-colors"
                        >
                          Explore Collection &rarr;
                        </Link>
                      </div>
                    </div>

                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
