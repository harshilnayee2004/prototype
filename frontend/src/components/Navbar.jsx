'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUserRole } from '../context/UserRoleContext';
import { useInquiry } from '../context/InquiryContext';
import { Search, ShoppingBag, Menu, X, ChevronDown, User, ShieldAlert, Heart, Sparkles } from 'lucide-react';

const MEGAMENU_STRUCTURE = [
  {
    name: 'Rings',
    slug: 'rings',
    columns: [
      { title: 'Shop By Style', items: ['Diamond Rings', 'Gold Rings', 'Solitaire Rings', 'Engagement Rings'] },
      { title: 'Shop By Metal', items: ['White Gold Rings', 'Rose Gold Rings', 'Platinum Rings'] },
      { title: 'Shop For', items: ['Couple Bands', 'Men\'s Rings', 'Kids Rings', 'Thumb Rings'] }
    ]
  },
  {
    name: 'Earrings',
    slug: 'earrings',
    columns: [
      { title: 'Gold & Antique', items: ['Jhumkas', 'Chandbali', 'Hoops', 'Studs'] },
      { title: 'Diamond & Pearl', items: ['Diamond Earrings', 'Pearl Earrings', 'Gemstone Earrings', 'Navaratna Earrings'] },
      { title: 'Modern Cuts', items: ['Drops', 'Danglers', 'Ear Cuffs', 'Sui Dhaga', 'Front Back Earrings'] }
    ]
  },
  {
    name: 'Pendants',
    slug: 'pendants',
    columns: [
      { title: 'Styles', items: ['Alphabet Pendants', 'Heart Pendants', 'Solitaire Pendants', 'Fashion Pendants'] },
      { title: 'Religious', items: ['Religious Pendants', 'Mangalsutra Pendants'] },
      { title: 'Shop For', items: ['Men\'s Pendants', 'Kids Pendants'] }
    ]
  },
  {
    name: 'Necklaces',
    slug: 'necklaces',
    columns: [
      { title: 'Traditional', items: ['Bridal Necklaces', 'Antique Necklaces', 'Temple Necklaces'] },
      { title: 'Modern Chic', items: ['Choker Necklaces', 'Long Necklaces', 'Diamond Necklaces'] },
      { title: 'Fine Essentials', items: ['Gold Necklaces', 'Pearl Necklaces'] }
    ]
  },
  {
    name: 'Mangalsutra',
    slug: 'mangalsutra',
    columns: [
      { title: 'Collections', items: ['Diamond Mangalsutra', 'Gold Mangalsutra'] },
      { title: 'Chains & Parts', items: ['Mangalsutra Chains', 'Mangalsutra Pendants'] },
      { title: 'Wear Type', items: ['Modern Mangalsutra', 'Daily Wear Mangalsutra'] }
    ]
  },
  {
    name: 'Bangles & Bracelets',
    slug: 'bangles', // points to catalog bangles
    columns: [
      { title: 'Bangles', items: ['Plain Gold Bangles', 'Diamond Bangles', 'Bridal Bangles', 'Antique Bangles'] },
      { title: 'Bracelets', items: ['Women\'s Bracelets', 'Adjustable Bracelets', 'Diamond Bracelets', 'Gold Bracelets'] },
      { title: 'Others', items: ['Kids Bangles', 'Mangalsutra Bracelets'] }
    ]
  },
  {
    name: 'Nose Jewellery',
    slug: 'nose-jewellery',
    columns: [
      { title: 'Styles', items: ['Nose Pins', 'Nose Rings', 'Nose Screws'] }
    ]
  },
  {
    name: 'Men\'s',
    slug: 'mens-jewellery',
    columns: [
      { title: 'Jewellery Type', items: ['Rings', 'Chains', 'Bracelets', 'Kadas', 'Pendants', 'Studs', 'Cufflinks'] }
    ]
  },
  {
    name: 'Kids',
    slug: 'kids-jewellery',
    columns: [
      { title: 'Kids Essentials', items: ['Earrings', 'Pendants', 'Necklaces', 'Bracelets', 'Rings', 'Bangles', 'Nazariya'] }
    ]
  }
];

export default function Navbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, switchRole, logoutUser, lockedCategories } = useUserRole();
  const { cartItems, setCartOpen, wishlistItems } = useInquiry();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile menu on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setHoveredCategory(null);
  }, [searchParams]);

  // Handle Search Submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchVal('');
    }
  };

  return (
    <header className="relative w-full bg-[#F7F5F0] border-b border-[#D8D2C5] z-40 font-sans">
      
      {/* ── TOP UTILITY STRIP ── */}
      <div className="bg-[#161412] text-[#EDE9DF]/80 text-[9px] uppercase tracking-[0.25em] px-6 md:px-24 py-1.5 flex justify-between items-center border-b border-white/5">
        <div>Est. 1985 — Ahmedabad</div>
        <div className="flex items-center gap-3">
          {mounted && user?.role === 'Admin' ? (
            <Link href="/admin" className="hover:text-white transition-colors font-semibold">
              Admin Panel
            </Link>
          ) : (
            <span className="opacity-60 font-semibold">Wholesale Portal</span>
          )}

          <span className="text-white/20">|</span>

          {mounted && user ? (
            <button onClick={logoutUser} className="hover:text-white transition-colors font-semibold uppercase tracking-[0.25em] text-[9px]">
              Logout
            </button>
          ) : (
            <Link href="/login" className="hover:text-white transition-colors font-semibold">
              Login
            </Link>
          )}
        </div>
      </div>

      {/* ── MAIN HEADER ROW ── */}
      <div className="flex justify-between items-center px-6 md:px-24 py-4 md:py-6 gap-4">
        
        {/* Left: Brand Name */}
        <div className="flex flex-col items-center flex-shrink-0 relative group">
          <Link 
            href="/" 
            className="font-serif italic text-xl md:text-2xl font-medium tracking-[0.08em] text-[#161412] pb-1.5 transition-opacity"
          >
            YASH ORNAMENTS
          </Link>
          <div className="w-[60%] h-[1px] bg-[#8A6F3F]/60 absolute bottom-1 left-[20%]" />
        </div>

        {/* Center: Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-grow max-w-lg relative">
          <input
            type="text"
            placeholder="Search products by SKU code or name..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full h-[42px] pl-4 pr-10 bg-white border border-[#D8D2C5] text-xs font-sans text-[#161412] rounded-lg transition-all duration-200 outline-none focus:border-[#8A6F3F] focus:shadow-[0_0_0_3px_rgba(138,111,63,0.08)]"
            id="global-search-input"
          />
          <button 
            type="submit" 
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A6F3F] hover:opacity-85 transition-opacity"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
        </form>

        {/* Right: Actions (Cart) */}
        <div className="flex items-center gap-5 flex-shrink-0">
          {/* Wishlist Link */}
          <Link 
            href="/wishlist" 
            className="hover:text-[#8A6F3F] transition-colors flex items-center gap-2 group"
          >
            <div className="relative p-1">
              <Heart size={18} strokeWidth={1.5} />
              {mounted && wishlistItems && wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#8A6F3F] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-sans text-xs uppercase tracking-widest text-[#4A4640] group-hover:text-[#161412] font-medium">
              Wishlist
            </span>
          </Link>

          {/* Inquiry Cart Icon Button */}
          <button 
            onClick={() => setCartOpen(true)}
            className="hover:text-[#8A6F3F] transition-colors flex items-center gap-2 group"
            id="open-cart-btn"
          >
            <div className="relative p-1">
              <ShoppingBag size={18} strokeWidth={1.5} />
              {mounted && cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#8A6F3F] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scalePulse">
                  {cartItems.length}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-sans text-xs uppercase tracking-widest text-[#4A4640] group-hover:text-[#161412] font-medium">
              Inquiry Bag
            </span>
          </button>

          {/* Mobile Search Button */}
          <Link href="/products" className="md:hidden p-1.5 hover:text-[#8A6F3F]" aria-label="Products">
            <Search size={20} strokeWidth={1.5} />
          </Link>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 hover:text-[#8A6F3F]"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between items-end">
              <span className="w-6 h-[1.5px] bg-[#161412]" />
              <span className="w-4 h-[1.5px] bg-[#161412]" />
            </div>
          </button>
        </div>

      </div>

      {/* ── DESKTOP MEGAMENU NAVIGATION ── */}
      <nav className="hidden md:flex justify-center border-t border-[#D8D2C5]/60 px-24 py-1 relative">
        <ul className="flex items-center gap-8 justify-center">
          {MEGAMENU_STRUCTURE.map((cat) => {
            const activeCategory = searchParams.get('category');
            const isActive = activeCategory === cat.slug;
            return (
              <li 
                key={cat.name}
                onMouseEnter={() => setHoveredCategory(cat.name)}
                onMouseLeave={() => setHoveredCategory(null)}
                className="py-3"
              >
                <Link
                  href={`/products?category=${cat.slug}`}
                  className={`font-sans text-[11px] font-bold uppercase tracking-[0.2em] relative pb-2 transition-colors ${
                    isActive
                      ? 'text-[#1A1710] border-b-2 border-[#8A6F3F] font-semibold'
                      : 'text-[#4A4640] hover:text-[#8A6F3F]'
                  }`}
                >
                  {cat.name}
                </Link>

              {/* MEGAMENU CONTAINER */}
              {hoveredCategory === cat.name && (
                <div className="absolute left-0 w-full top-full bg-[#F7F5F0] border-b border-[#D8D2C5] shadow-xl z-50 px-24 py-10 grid grid-cols-12 gap-8 text-left animate-slideInRight duration-100">
                  <div className="col-span-8 grid grid-cols-3 gap-6 border-r border-[#D8D2C5]/50 pr-8">
                    {cat.columns.map((col, idx) => (
                      <div key={idx} className="space-y-3">
                        <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
                          {col.title}
                        </h4>
                        <ul className="space-y-1.5">
                          {col.items.map((item) => {
                            const url = `/products?category=${cat.slug}&subcategory=${encodeURIComponent(item)}`;
                            return (
                              <li key={item}>
                                <Link 
                                  href={url}
                                  className="font-sans text-[11px] text-[#4A4640] hover:text-[#161412] hover:underline transition-colors block"
                                >
                                  {item}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Right teaser banner in megamenu */}
                  <div className="col-span-4 flex flex-col justify-center pl-4 space-y-3">
                    <span className="font-serif italic text-lg text-[#8A6F3F]">
                      Featured {cat.name} Selection
                    </span>
                    <p className="text-[10px] text-[#8A8270] leading-relaxed">
                      Hand-strung items curated for retail dealers. Click below to view the catalog.
                    </p>
                    <Link
                      href={`/products?category=${cat.slug}&featured=true`}
                      className="font-sans text-[9px] uppercase tracking-wider text-[#161412] font-semibold underline hover:text-[#8A6F3F]"
                    >
                      Browse Bestsellers &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </li>
          );
        })}
        </ul>
      </nav>

      {/* ── MOBILE ACCORDION DRAWER ── */}
      <div 
        className={`fixed inset-0 bg-[#F7F5F0] z-50 md:hidden flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-[#D8D2C5]">
          <Link href="/" className="font-serif italic text-xl text-[#161412]">
            YASH ORNAMENTS
          </Link>
          <button onClick={() => setMobileMenuOpen(false)} className="p-1">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* Mobile Search */}
        <div className="px-6 py-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search SKU..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full h-[40px] pl-4 pr-10 bg-white border border-[#D8D2C5] text-xs font-sans text-[#161412]"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8270]">
              <Search size={16} />
            </button>
          </form>
        </div>

        {/* Categories Accordion */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          <h3 className="font-sans text-[9px] uppercase tracking-widest text-[#8A6F3F] font-bold mb-2">
            Jewellery Categories
          </h3>
          <div className="divide-y divide-[#D8D2C5]/40">
            {MEGAMENU_STRUCTURE.map((cat) => (
              <div key={cat.name} className="py-2.5">
                <Link 
                  href={`/products?category=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-lg text-[#161412] hover:text-[#8A6F3F] flex justify-between items-center"
                >
                  <span>{cat.name}</span>
                  <span className="font-sans text-[10px] text-[#8A8270]">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[#D8D2C5]/60 space-y-2">
            <Link 
              href="/products-3d" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block font-sans text-xs uppercase tracking-wider text-[#8A6F3F] font-bold flex items-center gap-1.5"
            >
              <Sparkles size={12} /> Products in 3D
            </Link>
            <Link href="/collections" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-xs uppercase tracking-wider text-[#4A4640]">
              Seasonal Collections
            </Link>
            <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-xs uppercase tracking-wider text-[#4A4640]">
              Process Gallery
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-xs uppercase tracking-wider text-[#4A4640]">
              About Atelier
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block font-sans text-xs uppercase tracking-wider text-[#4A4640]">
              Atelier Contact
            </Link>
          </div>
        </div>
      </div>

    </header>
  );
}
