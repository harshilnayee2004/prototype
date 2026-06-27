'use client';

import React from 'react';
import Link from 'next/link';
import { useInquiry } from '../../context/InquiryContext';
import ScrollReveal from '../../components/ScrollReveal';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';

export default function WishlistPage() {
  const { wishlistItems, toggleWishlist, addToCart, isItemInCart } = useInquiry();

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans text-left">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-8 mb-10 md:mb-16">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Private Curation
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-[#161412] mt-1 select-none">
              Saved <span className="italic font-light">Ornaments</span>
            </h1>
            <p className="font-sans text-xs text-[#8A8270] max-w-md mt-2">
              Review and aggregate your saved designs. Add them to your active Inquiry Bag to request WhatsApp bulk pricing quotes.
            </p>
          </ScrollReveal>
        </div>

        {/* Wishlist Items Grid */}
        {!wishlistItems || wishlistItems.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-20 border border-[#D8D2C5]/60 bg-white p-8 rounded-sm shadow-sm space-y-4">
            <div className="w-16 h-16 bg-[#F7F5F0] rounded-full flex items-center justify-center mx-auto text-[#8A8270]">
              <Heart size={32} strokeWidth={1} />
            </div>
            <h2 className="font-serif italic text-xl text-[#161412] font-semibold">
              Your wishlist is empty
            </h2>
            <p className="text-xs text-[#8A8270] leading-relaxed">
              Browse the catalogue and tap the heart icon to save items.
            </p>
            <div className="pt-2">
              <Link 
                href="/products" 
                className="inline-flex items-center justify-center px-6 h-11 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs uppercase tracking-widest font-semibold rounded-sm transition-all"
              >
                Browse Catalogue
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wishlistItems.map((item) => {
              const inCart = isItemInCart(item.sku);
              return (
                <div 
                  key={item.sku}
                  className="group bg-white border border-[#D8D2C5]/60 hover:shadow-md hover:border-[#8A6F3F]/30 transition-all duration-300 flex flex-col justify-between relative"
                >
                  {/* Thumbnail Frame */}
                  <div className="relative aspect-[3/4] bg-[#F7F5F0] overflow-hidden">
                    <img 
                      src={item.thumbnail} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-102"
                    />
                    
                    {/* Remove Action Overlay */}
                    <button
                      onClick={() => toggleWishlist(item)}
                      className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full text-[#8A8270] hover:text-red-600 transition-colors shadow-sm"
                      title="Remove from wishlist"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Details Block */}
                  <div className="p-4 flex-grow flex flex-col justify-between items-start text-left">
                    <div className="w-full">
                      <span className="block font-sans text-[9px] uppercase tracking-wider text-[#8A6F3F] font-bold">
                        {item.sku}
                      </span>
                      <h4 className="font-serif text-[13px] md:text-sm text-[#161412] font-semibold mt-0.5 line-clamp-2 leading-tight">
                        <Link href={`/product/${item.slug}`} className="hover:text-[#8A6F3F]">
                          {item.name}
                        </Link>
                      </h4>
                      <span className="text-[10px] text-[#8A8270] block mt-1">
                        {item.weight}g
                      </span>
                    </div>

                    {/* Cart Button */}
                    <button
                      onClick={() => addToCart(item)}
                      className={`w-full mt-4 h-11 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 rounded-sm border flex items-center justify-center gap-1.5 ${
                        inCart
                          ? 'bg-[#8A6F3F] border-[#8A6F3F] text-white'
                          : 'bg-[#161412] border-[#161412] hover:bg-[#8A6F3F] hover:border-[#8A6F3F] text-white'
                      }`}
                    >
                      <ShoppingBag size={12} />
                      {inCart ? '✓ Added' : 'Add to Inquiry'}
                    </button>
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
