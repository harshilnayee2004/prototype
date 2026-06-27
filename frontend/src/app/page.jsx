'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUserRole } from '../context/UserRoleContext';
import { useInquiry } from '../context/InquiryContext';
import ScrollReveal from '../components/ScrollReveal';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Heart, Gem, Crown, Sparkle, Circle, Infinity, Link as LinkIcon, Coins } from 'lucide-react';
import { apiFetch } from '../utils/api';
import { CONTACT } from '../config/contact';
import { MOCK_PRODUCTS } from '../data/mockProducts';

const QUICK_CATEGORIES = [
  { name: 'Rings', slug: 'rings', icon: Circle },
  { name: 'Earrings', slug: 'earrings', icon: Gem },
  { name: 'Necklaces', slug: 'necklaces', icon: Crown },
  { name: 'Pendants', slug: 'pendants', icon: Sparkle },
  { name: 'Bangles', slug: 'bangles', icon: Sparkles },
  { name: 'Bracelets', slug: 'bracelets', icon: Infinity },
  { name: 'Chains', slug: 'chains', icon: LinkIcon },
  { name: 'Coins', slug: 'gold-coins', icon: Coins }
];


export default function HomePage() {
  const { user } = useUserRole();
  const { addToCart, setCartOpen } = useInquiry();
  const [bestsellers, setBestsellers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load bestsellers statically
  useEffect(() => {
    setLoading(true);
    const featured = MOCK_PRODUCTS.filter(p => p.isFeatured).slice(0, 4);
    setBestsellers(featured);
    setLoading(false);
  }, []);

  return (
    <div className="bg-[#F7F5F0] overflow-hidden font-sans">
      
      {/* ── 1. HORIZONTAL QUICK CATEGORIES BUBBLES ── */}
      <div className="border-b border-[#D8D2C5]/60 bg-white/50 py-4 overflow-x-auto scrollbar-none">
        <div className="max-w-[1400px] mx-auto px-6 md:px-24 flex items-center gap-6 md:justify-center min-w-max">
          {QUICK_CATEGORIES.map((cat) => (
            <Link 
              key={cat.name}
              href={`/products?category=${cat.slug}`}
              className="flex flex-col items-center gap-1.5 group select-none cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#EDE9DF] border border-[#D8D2C5]/50 flex items-center justify-center group-hover:bg-[#8A6F3F]/10 group-hover:scale-105 transition-all duration-300">
                <cat.icon size={20} strokeWidth={1.5} className="text-[#8A6F3F]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A4640] group-hover:text-[#161412] transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* ── 2. HERO SPREAD SECTION ── */}
      <section className="relative px-6 md:px-24 pt-10 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Left Block */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10 space-y-6">
            <ScrollReveal>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8A6F3F]/10 border border-[#D8D2C5] text-[#8A6F3F] text-[10px] font-bold uppercase tracking-widest">
                <Sparkles size={10} className="text-[#8A6F3F]" /> Traditional Craft — Contemporary Design
              </span>
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <h1 className="font-serif font-normal text-4xl md:text-7xl lg:text-[84px] leading-[0.95] tracking-tighter text-[#161412]">
                Gold, made<br />
                to be <span className="italic font-light">cherished.</span>
              </h1>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <p className="font-sans text-sm md:text-base text-[#4A4640] leading-relaxed max-w-[480px]">
                A private wholesale platform for premium jewellery retailers. 
                Browse our collections, request access to protected categories, 
                and compile bulk inquiry sheets for WhatsApp order routing.
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={300}>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center px-8 h-[50px] bg-[#161412] hover:bg-[#8A6F3F] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm"
                  id="view-catalogue-hero"
                >
                  Browse Catalogue
                </Link>
                
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center px-8 h-[50px] border border-[#161412] text-[#161412] hover:bg-[#161412] hover:text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm"
                  id="request-access-hero"
                >
                  Request Dealer Access
                </Link>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Right Block Image Frame */}
          <div className="lg:col-span-5 relative flex justify-center mt-6 lg:mt-0">
            <ScrollReveal delay={250}>
              <div className="relative w-full max-w-[380px] aspect-[3/4] bg-[#EDE9DF] border border-[#D8D2C5] overflow-hidden group rounded-lg shadow-xl">
                <img 
                  src="/images/media__1781595410539.jpg" 
                  alt="Floral Diamond statement ring" 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 text-left text-white select-none">
                  <span className="text-[9px] uppercase tracking-widest text-[#D8D2C5]">Seasonal Featured</span>
                  <h4 className="font-serif italic text-lg leading-tight">Floral Diamond Statement Ring</h4>
                </div>
              </div>
            </ScrollReveal>
          </div>
          
        </div>
      </section>

      {/* ── 3. WHOLESALE PORTAL METRICS & PRIVACY STRIP ── */}
      <section className="bg-white border-t border-b border-[#D8D2C5]/80 py-12 px-6 md:px-24">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-sm bg-[#EDE9DF] flex items-center justify-center text-[#8A6F3F] flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <h3 className="font-serif italic text-lg text-[#161412]">100% Certified Gold</h3>
              <p className="text-xs text-[#8A8270] mt-1 leading-relaxed">
                Every ornament is individually hallmarked and conforms to strict government purity regulations.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-sm bg-[#EDE9DF] flex items-center justify-center text-[#8A6F3F] flex-shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="font-serif italic text-lg text-[#161412]">Dealer Privacy Access</h3>
              <p className="text-xs text-[#8A8270] mt-1 leading-relaxed">
                Restricted category locks ensure exclusive design directories remain private to approved dealers.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-sm bg-[#EDE9DF] flex items-center justify-center text-[#8A6F3F] flex-shrink-0">
              <ArrowRight size={20} />
            </div>
            <div>
              <h3 className="font-serif italic text-lg text-[#161412]">Direct WhatsApp Routing</h3>
              <p className="text-xs text-[#8A8270] mt-1 leading-relaxed">
                Select up to 100 items into your cart and export them as one consolidated WhatsApp inquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SHOP BY CATEGORY GRID ── */}
      <section className="px-6 md:px-24 py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <ScrollReveal>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
                Luxury Curation
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#161412] mt-2">
                Shop by <span className="italic">Category</span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: 'Rings', image: '/images/media__1781595315639.jpg', slug: 'rings' },
              { name: 'Earrings', image: '/images/media__1781594496022.jpg', slug: 'earrings' },
              { name: 'Necklaces', image: '/images/media__1781595261981.jpg', slug: 'necklaces' },
              { name: 'Pendants', image: '/images/media__1781594819798.png', slug: 'pendants' }
            ].map((cat, idx) => (
              <Link 
                key={cat.name} 
                href={`/products?category=${cat.slug}`}
                className="group relative aspect-[4/5] bg-[#EDE9DF] border border-[#D8D2C5]/60 overflow-hidden block"
              >
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-6 left-6 text-left text-white select-none">
                  <h3 className="font-serif italic text-2xl font-bold">{cat.name}</h3>
                  <span className="text-[9px] uppercase tracking-wider text-[#D8D2C5] inline-block mt-1">
                    Explore &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. BESTSELLERS SECTION ── */}
      <section className="bg-white border-t border-[#D8D2C5]/60 px-6 md:px-24 py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="flex flex-col sm:flex-row justify-between items-baseline mb-12">
            <ScrollReveal>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
                Most Requested
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#161412] mt-2">
                Wholesale <span className="italic">Bestsellers</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <Link 
                href="/products?featured=true" 
                className="font-sans text-xs uppercase tracking-widest text-[#161412] hover:text-[#8A6F3F] font-bold underline transition-colors mt-2 sm:mt-0 block"
              >
                View All Featured &rarr;
              </Link>
            </ScrollReveal>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="aspect-[3/4] bg-[#EDE9DF]/50 animate-pulse border border-[#D8D2C5]/40" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {bestsellers.map((product) => {
                const img = product.media?.images?.[0] || '/images/media__1781595410539.jpg';
                return (
                  <div key={product.sku} className="group relative bg-[#F7F5F0] border border-[#D8D2C5]/60 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    
                    {/* Image block */}
                    <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-white block">
                      <img 
                        src={img} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-102"
                      />
                      {product.isLockedForUser && (
                        <div className="absolute inset-0 bg-[#F7F5F0]/80 backdrop-blur-xs flex flex-col items-center justify-center p-4">
                          <span className="text-2xl mb-1">🔒</span>
                          <span className="text-[10px] uppercase tracking-widest text-[#8A6F3F] font-bold text-center">
                            Locked Category
                          </span>
                        </div>
                      )}
                    </Link>

                    {/* Metadata */}
                    <div className="p-4 flex-grow flex flex-col justify-between items-start text-left">
                      <div className="w-full">
                        <span className="block font-sans text-[9px] uppercase tracking-wider text-[#8A6F3F] font-bold">
                          {product.sku}
                        </span>
                        <h4 className="font-serif text-sm text-[#161412] font-semibold truncate mt-1">
                          <Link href={`/product/${product.slug}`} className="hover:text-[#8A6F3F] transition-colors">
                            {product.name}
                          </Link>
                        </h4>
                        <span className="text-[10px] text-[#8A8270] block mt-0.5">
                          {product.subcategory}
                        </span>
                      </div>
                      
                      <div className="w-full border-t border-[#D8D2C5]/40 mt-3 pt-3 flex justify-between items-baseline">
                        <span className="text-[11px] font-serif italic font-semibold text-[#161412]">
                          {product.weight}g
                        </span>
                        <span className="text-[10px] text-[#8A8270]">
                          {product.purity} Gold
                        </span>
                      </div>
                      
                      {!product.isLockedForUser && (
                        <button
                          onClick={() => {
                            addToCart(product);
                            setCartOpen(true);
                          }}
                          className="w-full mt-4 h-9 border border-[#161412] hover:bg-[#161412] hover:text-white text-[10px] uppercase tracking-widest font-semibold transition-colors duration-300 rounded-sm"
                        >
                          Add to Inquiry
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* ── 6. NARRATIVE PHILOSOPHY SPREAD ── */}
      <section className="px-6 md:px-24 py-16 md:py-32">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          <div className="md:col-span-5 order-2 md:order-1">
            <ScrollReveal>
              <div className="relative aspect-[4/5] bg-[#EDE9DF] border border-[#D8D2C5] overflow-hidden group">
                <img 
                  src="/images/media__1781594505207.jpg" 
                  alt="Heirloom polishing setup" 
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
          
          <div className="md:col-span-6 md:col-start-7 text-left order-1 md:order-2 space-y-6">
            <ScrollReveal delay={100}>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
                The Heritage
              </span>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#161412] leading-[1.1] mt-2">
                Four decades of gold <span className="italic font-light">refinement.</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="font-sans text-[#4A4640] text-sm md:text-base leading-relaxed">
                Yash Ornaments was established in 1985 in the historic core of Ahmedabad. 
                Our ornaments represent traditional Indian motifs adapted for contemporary elegance, 
                forged by multi-generational karigars who understand gold not just as metal, 
                but as wearable sculpture.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={250}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#161412] hover:text-[#8A6F3F] transition-colors"
              >
                Read Our Story &rarr;
              </Link>
            </ScrollReveal>
          </div>
          
        </div>
      </section>

      {/* ── 7. PRIVATE CONSULTATION ACTION ── */}
      <section className="border-t border-[#D8D2C5] px-6 md:px-24 py-20 md:py-32 text-center bg-white/20">
        <div className="max-w-[800px] mx-auto space-y-8">
          <ScrollReveal>
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
              Private Commission
            </span>
            <h2 className="font-serif italic text-3xl md:text-5xl text-[#161412] leading-tight mt-4">
              Would you like to design a bespoke wholesale series?
            </h2>
            <p className="font-sans text-[#4A4640] text-sm md:text-base leading-relaxed max-w-[500px] mx-auto mt-4">
              We offer bespoke consultations to construct custom ornament models suited to your local state demographics and store sizes.
            </p>
            <a
              href={`https://wa.me/${CONTACT.whatsappNumber}?text=Hello%20Yash%20Ornaments%2C%20I%20am%20interested%20in%20custom%20wholesale%20designs.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 h-[50px] bg-[#161412] hover:bg-[#8A6F3F] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm mt-6"
            >
              Consult with a Designer
            </a>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
