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

        {/* Grid Showcase - 1 column on mobile, 3 columns on desktop */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-[#EDE9DF]/50 aspect-[3/4] animate-pulse border border-[#D8D2C5]/40 rounded-sm" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
            {collections.map((col, index) => {
              const image = col.coverImage || `/images/media__1781594496022.jpg`;
              
              return (
                <div key={col._id} className="group block text-left bg-white border border-[#D8D2C5]/60 p-4 rounded-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    {/* Cover Frame */}
                    <div className="relative overflow-hidden mb-4 border border-[#D8D2C5] aspect-[3/4]">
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
                      <h3 className="font-serif text-lg md:text-xl text-[#161412] group-hover:text-[#8A6F3F] transition-colors font-bold mt-1">
                        {col.name}
                      </h3>
                      <p className="font-sans text-xs text-[#4A4640] mt-2 leading-relaxed line-clamp-3">
                        {col.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Link
                      href={`/products?collection=${col.slug}`}
                      className="w-full inline-flex items-center justify-center h-10 border border-[#161412] text-[#161412] hover:bg-[#161412] hover:text-white text-xs uppercase tracking-widest font-semibold transition-all rounded-sm"
                    >
                      Browse Collection
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
