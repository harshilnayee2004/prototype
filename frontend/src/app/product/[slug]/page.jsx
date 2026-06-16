'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUserRole } from '../../../context/UserRoleContext';
import { useInquiry } from '../../../context/InquiryContext';
import ScrollReveal from '../../../components/ScrollReveal';
import Link from 'next/link';
import { RefreshCw, MessageSquare, Plus, Check } from 'lucide-react';
import { CONTACT } from '../../../config/contact';
import { apiFetch } from '../../../utils/api';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { user } = useUserRole();
  const { addToCart, isItemInCart, setCartOpen } = useInquiry();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Load product details
  useEffect(() => {
    async function loadProduct() {
      if (!slug) return;
      setLoading(true);
      try {
        const res = await apiFetch(`/api/products/${slug}`);
        if (res.ok) {
          const data = await res.json();
          const found = data.product;
          if (found) {
            setProduct(found);
            
            // Log view analytics in DB
            apiFetch('/api/analytics', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ productId: found._id })
            }).catch(e => console.log('Analytics view log skipped'));

            // Load related items in same subcategory / category
            const catRes = await apiFetch(`/api/products?category=${found.category?.slug || found.category}`);
            if (catRes.ok) {
              const catData = await catRes.json();
              const related = catData.products.filter(p => 
                p.sku !== found.sku &&
                !p.isLockedForUser
              ).slice(0, 4);
              setRelatedProducts(related);
            }
          } else {
            setProduct(null);
          }
        }
      } catch (err) {
        console.error('Error loading product:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={28} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#F7F5F0] min-h-screen flex flex-col items-center justify-center text-center p-6 font-sans">
        <span className="font-serif italic text-3xl text-[#8A8270] mb-4">
          Ornament not found.
        </span>
        <Link
          href="/products"
          className="font-sans text-xs uppercase tracking-[0.2em] text-[#161412] underline"
        >
          &larr; Return to Catalogue
        </Link>
      </div>
    );
  }

  const specItems = [
    { label: 'Product SKU', value: product.sku },
    { label: 'Category', value: product.category?.name || 'Gold Ornaments' },
    { label: 'Style Group', value: product.subcategory },
    { label: 'Collection Group', value: product.collectionRef?.name || 'General Collection' },
    { label: 'Metal / Finish', value: product.metalType },
    { label: 'Purity Level', value: `${product.purity} Hallmarked` },
    { label: 'Net Gold Weight', value: `${product.weight} grams` },
    { label: 'Stones details', value: product.stones?.join(', ') || 'Solid plain gold' }
  ];

  // Direct WhatsApp Inquiry link for this single product
  const msg = encodeURIComponent(
    `Hello Yash Ornaments,\n\nI am interested in this product.\n\nProduct SKU: ${product.sku}\nProduct Name: ${product.name}\nWeight: ${product.weight}g\n\nProduct Link:\n${window.location.origin}/product/${product.slug}\n\nPlease share wholesale pricing.`
  );
  const directWhatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${msg}`;

  const inCart = isItemInCart(product.sku);

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans text-left">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#8A8270] hover:text-[#161412] transition-colors"
          >
            &larr; Back to Catalogue
          </Link>
        </div>

        {/* ── ASYMMETRIC PRODUCT INFO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-20 border-b border-[#D8D2C5]/60">
          
          {/* A. LEFT COLUMN: IMAGES FRAME GALLERY */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Desktop main image display */}
            <div className="hidden md:block">
              <ScrollReveal>
                <div className="relative aspect-[3/4] bg-white border border-[#D8D2C5] overflow-hidden">
                  <img 
                    src={product.media?.images?.[activeImageIdx] || '/images/media__1781594505197.jpg'} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>

            {/* Mobile swipeable image gallery with dots */}
            <div className="md:hidden space-y-3">
              <div className="relative aspect-[3/4] bg-white border border-[#D8D2C5] overflow-hidden">
                <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none h-full w-full animate-fadeIn"
                  onScroll={(e) => {
                    const idx = Math.round(e.target.scrollLeft / e.target.offsetWidth);
                    setActiveImageIdx(idx);
                  }}
                >
                  {(product.media?.images?.length > 0 ? product.media.images : ['/images/media__1781594505197.jpg']).map((imgUrl, idx) => (
                    <div key={idx} className="w-full h-full flex-shrink-0 snap-start relative">
                      <img src={imgUrl} alt={`${product.name}-${idx}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Gallery Dots Indicator */}
              {product.media?.images?.length > 1 && (
                <div className="flex justify-center gap-1.5 py-1">
                  {product.media.images.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        activeImageIdx === idx ? 'bg-[#8A6F3F] w-4' : 'bg-[#D8D2C5]'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Sub-image carousel selector */}
            {product.media?.images?.length > 1 && (
              <div className="hidden md:flex gap-2.5 overflow-x-auto scrollbar-none">
                {product.media.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-16 h-16 bg-white border overflow-hidden flex-shrink-0 transition-colors ${
                      activeImageIdx === idx ? 'border-[#8A6F3F] border-2' : 'border-[#D8D2C5]/50'
                    }`}
                  >
                    <img src={imgUrl} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* B. RIGHT COLUMN: DETAILS & ACTIONS */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal delay={100}>
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
                SKU: {product.sku}
              </span>
              <h1 className="font-serif text-3xl md:text-5xl text-[#161412] leading-tight font-medium tracking-tight mt-1">
                {product.name}
              </h1>
              <span className="inline-block mt-2 font-sans text-[10px] uppercase tracking-wider bg-[#8A6F3F]/10 text-[#8A6F3F] px-2.5 py-1 rounded-sm font-semibold">
                {product.category?.name} &bull; {product.subcategory}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <p className="text-sm text-[#4A4640] leading-relaxed border-b border-[#D8D2C5]/40 pb-6">
                {product.description}
              </p>
            </ScrollReveal>

            {/* Specifications Details List */}
            <ScrollReveal delay={200}>
              <div className="border-t border-[#D8D2C5]">
                {specItems.map((spec) => (
                  <div 
                    key={spec.label} 
                    className="grid grid-cols-3 py-3.5 border-b border-[#D8D2C5]/60 items-baseline"
                  >
                    <span className="col-span-1 font-sans text-[10px] uppercase tracking-[0.15em] text-[#8A8270] font-bold">
                      {spec.label}
                    </span>
                    <span className="col-span-2 font-serif text-sm md:text-base text-[#161412] font-semibold">
                      {spec.value || 'N/A'}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Inquiry Trigger Controls */}
            <ScrollReveal delay={250}>
              <div className="flex flex-col sm:flex-row gap-3 pt-6">
                
                <button
                  onClick={() => addToCart(product)}
                  disabled={inCart}
                  className={`flex-1 h-[52px] inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold transition-colors duration-300 rounded-sm border ${
                    inCart
                      ? 'bg-white border-[#D8D2C5] text-[#8A8270] cursor-default'
                      : 'bg-[#161412] border-[#161412] hover:bg-[#8A6F3F] hover:border-[#8A6F3F] text-white'
                  }`}
                >
                  {inCart ? <Check size={16} /> : <Plus size={16} />}
                  {inCart ? 'In Inquiry Bag' : 'Add to Inquiry Bag'}
                </button>

                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-[52px] bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs uppercase tracking-widest font-bold rounded-sm flex items-center justify-center gap-2 shadow-sm transition-colors duration-300"
                >
                  <MessageSquare size={16} />
                  Direct Inquire (WhatsApp)
                </a>

              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* ── RELATED PRODUCTS REC GRID ── */}
        {relatedProducts.length > 0 && (
          <div className="py-16">
            <h3 className="font-serif italic text-2xl text-[#161412] mb-8 text-left">
              You May Also <span className="italic font-light">Like</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => {
                const img = p.media?.images?.[0] || '/images/media__1781594505197.jpg';
                return (
                  <div key={p.sku} className="group bg-white border border-[#D8D2C5]/60 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <Link href={`/product/${p.slug}`} className="relative aspect-square overflow-hidden bg-[#F7F5F0] block">
                      <img 
                        src={img} 
                        alt={p.name} 
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-102"
                      />
                    </Link>
                    <div className="p-4 text-left">
                      <span className="block font-sans text-[8px] uppercase tracking-wider text-[#8A6F3F] font-bold">
                        {p.sku}
                      </span>
                      <h4 className="font-serif text-sm text-[#161412] font-semibold truncate mt-1">
                        <Link href={`/product/${p.slug}`} className="hover:text-[#8A6F3F]">
                          {p.name}
                        </Link>
                      </h4>
                      <div className="flex justify-between items-baseline mt-2 pt-2 border-t border-[#D8D2C5]/30 text-xs">
                        <span className="font-serif italic text-[#161412]">{p.weight}g</span>
                        <span className="text-[#8A8270]">{p.purity}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* Mobile Sticky Bottom Bar (pins SKU + Weight + Action button) */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#D8D2C5] px-4 py-3 flex items-center justify-between gap-3 md:hidden shadow-lg">
        <div className="text-left">
          <span className="text-[9px] uppercase tracking-wider text-[#8A6F3F] font-bold block">{product.sku}</span>
          <span className="text-xs text-[#8A8270] font-semibold">{product.weight}g</span>
        </div>
        <button
          onClick={() => { addToCart(product); setCartOpen(true); }}
          className="h-11 px-6 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs font-bold uppercase tracking-widest rounded-sm transition-colors"
        >
          {inCart ? '✓ Added' : 'Add to Inquiry'}
        </button>
      </div>
    </div>
  );
}
