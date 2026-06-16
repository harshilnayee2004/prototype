'use client';

import React from 'react';
import { useInquiry } from '../context/InquiryContext';
import { useUserRole } from '../context/UserRoleContext';
import { X, Trash2, MessageSquare, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function InquiryDrawer() {
  const { cartItems, cartOpen, setCartOpen, removeFromCart, clearCart, submitWhatsAppInquiry } = useInquiry();
  const { user } = useUserRole();

  if (!cartOpen) return null;

  const totalWeight = cartItems.reduce((sum, item) => sum + item.weight, 0).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop - only visible on desktop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity hidden md:block"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer Body Container - Full Screen on mobile, side panel on desktop */}
      <div className="fixed inset-0 md:inset-y-0 md:right-0 md:left-auto md:w-[420px] bg-[#F7F5F0] md:border-l border-[#D8D2C5] shadow-2xl flex flex-col z-50">
        <div className="h-full flex flex-col">
            
            {/* Header */}
            <div className="px-6 py-6 border-b border-[#D8D2C5] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="text-[#8A6F3F]" size={20} />
                <h2 className="font-serif italic text-xl text-[#161412] font-semibold">
                  Inquiry Cart ({cartItems.length}/100)
                </h2>
              </div>
              <button 
                onClick={() => setCartOpen(false)}
                className="p-1 hover:text-[#8A6F3F] transition-colors"
                id="close-cart-drawer"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            {/* User Meta Summary */}
            <div className="bg-white/40 px-6 py-3 border-b border-[#D8D2C5]/50 flex justify-between items-center text-xs">
              <span className="text-[#8A8270]">Dealer Profile:</span>
              <span className="font-semibold text-[#161412] truncate max-w-[200px]">
                {user?.companyName || 'Guest Account'} ({user?.role || 'Guest'})
              </span>
            </div>

            {/* Cart List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <ShoppingBag size={48} className="text-[#D8D2C5] mb-4" strokeWidth={1} />
                  <span className="font-serif italic text-lg text-[#8A8270]">
                    Your inquiry cart is empty.
                  </span>
                  <p className="text-xs text-[#8A8270] mt-2 max-w-[250px]">
                    Browse the collections and add ornaments to request bulk pricing.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-6 text-xs uppercase tracking-widest text-[#8A6F3F] font-semibold underline"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div 
                    key={item.sku}
                    className="flex gap-4 p-3 bg-white border border-[#D8D2C5]/60 hover:border-[#8A6F3F]/40 transition-colors duration-300 relative group"
                  >
                    {/* Thumbnail */}
                    <div className="w-16 h-16 bg-[#EDE9DF] border border-[#D8D2C5]/40 overflow-hidden flex-shrink-0">
                      <img 
                        src={item.thumbnail} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Meta */}
                    <div className="flex-1 min-w-0 text-left flex flex-col justify-between">
                      <div>
                        <span className="block font-sans text-[9px] uppercase tracking-wider text-[#8A6F3F] font-bold">
                          {item.sku}
                        </span>
                        <h4 className="font-serif text-sm text-[#161412] font-semibold truncate group-hover:text-[#8A6F3F] transition-colors">
                          <Link href={`/product/${item.slug}`} onClick={() => setCartOpen(false)}>
                            {item.name}
                          </Link>
                        </h4>
                      </div>
                      <div className="flex justify-between items-baseline text-xs text-[#8A8270]">
                        <span>{item.purity} • {item.metalType}</span>
                        <span className="font-serif italic text-[#161412] font-semibold">{item.weight}g</span>
                      </div>
                    </div>

                    {/* Delete Action */}
                    <button
                      onClick={() => removeFromCart(item.sku)}
                      className="absolute top-2 right-2 text-[#8A8270] hover:text-red-500 opacity-60 group-hover:opacity-100 transition-all p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & WhatsApp Submit (Sticky at the bottom) */}
            {cartItems.length > 0 && (
              <div className="sticky bottom-0 border-t border-[#D8D2C5] bg-white px-6 py-5 space-y-4 z-10 shadow-lg">
                <div className="flex justify-between items-baseline border-b border-[#D8D2C5]/30 pb-3">
                  <span className="text-xs uppercase tracking-wider text-[#8A8270]">
                    Total Weight:
                  </span>
                  <span className="font-serif italic text-2xl text-[#161412] font-bold">
                    {totalWeight} <span className="text-sm font-sans uppercase font-normal text-[#8A8270]">grams</span>
                  </span>
                </div>

                <div className="flex gap-3 pt-1">
                  <button
                    onClick={clearCart}
                    className="flex-1 h-12 border border-[#D8D2C5] hover:border-red-500 hover:text-red-500 text-xs uppercase tracking-wider text-[#8A8270] font-semibold transition-colors duration-300 rounded-sm"
                  >
                    Clear All
                  </button>
                  
                  <button
                    onClick={submitWhatsAppInquiry}
                    className="flex-[2] inline-flex items-center justify-center gap-2 h-12 bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs uppercase tracking-wider font-bold shadow-sm transition-colors duration-300 rounded-sm"
                    id="submit-whatsapp-inquiry"
                  >
                    <MessageSquare size={16} />
                    Inquire on WhatsApp
                  </button>
                </div>
                
                <p className="text-[10px] text-center text-[#8A8270] tracking-wide">
                  * This will log the inquiry in the database and prefill WhatsApp.
                </p>
              </div>
            )}

        </div>
      </div>
    </div>
  );
}
