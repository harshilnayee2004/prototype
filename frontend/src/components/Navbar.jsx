'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUserRole } from '../context/UserRoleContext';
import { useInquiry } from '../context/InquiryContext';
import { Search, ShoppingBag, Menu, X, ChevronDown, User, ShieldAlert } from 'lucide-react';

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
  const { cartItems, setCartOpen } = useInquiry();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [roleWidgetOpen, setRoleWidgetOpen] = useState(false);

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
      <div className="bg-[#161412] text-[#EDE9DF] text-[10px] uppercase tracking-[0.2em] px-6 md:px-24 py-2 flex justify-between items-center">
        <div>Est. 1985 — Ahmedabad</div>
        <div className="flex items-center gap-6">
          
          {/* USER SWITCHER WIDGET */}
          <div className="relative">
            <button 
              onClick={() => setRoleWidgetOpen(!roleWidgetOpen)}
              className="flex items-center gap-1 hover:text-[#8A6F3F] transition-colors font-bold uppercase tracking-wider"
              id="role-switcher-btn"
            >
              Role: <span className="text-[#8A6F3F]">{user?.role || 'Guest'}</span>
              <ChevronDown size={10} />
            </button>
            {roleWidgetOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setRoleWidgetOpen(false)} />
                <div className="absolute right-0 mt-2 w-48 bg-[#F7F5F0] border border-[#D8D2C5] shadow-xl z-20 text-[#161412] rounded-sm py-2">
                  <div className="px-4 py-2 border-b border-[#D8D2C5]/50 font-bold text-[9px] uppercase tracking-wider text-[#8A8270]">
                    Select Test Role
                  </div>
                  {['Guest', 'Dealer', 'Admin'].map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        switchRole(r);
                        setRoleWidgetOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-white hover:text-[#8A6F3F] transition-colors block ${
                        user?.role === r ? 'text-[#8A6F3F] bg-white' : ''
                      }`}
                    >
                      {r} {r === 'Guest' ? '(Pending Status)' : r === 'Dealer' ? '(Approved)' : '(Manager)'}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {user?.role === 'Admin' ? (
            <Link href="/admin" className="hover:text-[#8A6F3F] transition-colors font-bold">
              Admin Panel
            </Link>
          ) : (
            <span className="opacity-70">Wholesale Portal</span>
          )}

          {user ? (
            <button onClick={logoutUser} className="hover:text-[#8A6F3F] transition-colors font-bold">
              Logout
            </button>
          ) : (
            <Link href="/login" className="hover:text-[#8A6F3F] transition-colors font-bold">
              Login
            </Link>
          )}
        </div>
      </div>

      {/* ── MAIN HEADER ROW ── */}
      <div className="flex justify-between items-center px-6 md:px-24 py-4 md:py-6 gap-4">
        
        {/* Left: Brand Name */}
        <Link 
          href="/" 
          className="font-serif italic text-xl md:text-2xl font-medium tracking-normal text-[#161412] hover:opacity-80 transition-opacity flex-shrink-0"
        >
          YASH ORNAMENTS
        </Link>

        {/* Center: Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-grow max-w-lg relative">
          <input
            type="text"
            placeholder="Search products by SKU code or name..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full h-[42px] pl-4 pr-10 bg-white border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] text-xs font-sans text-[#161412] rounded-sm transition-colors"
            id="global-search-input"
          />
          <button 
            type="submit" 
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8270] hover:text-[#8A6F3F]"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
        </form>

        {/* Right: Actions (Cart) */}
        <div className="flex items-center gap-6 flex-shrink-0">
          {/* Inquiry Cart Icon Button */}
          <button 
            onClick={() => setCartOpen(true)}
            className="relative p-1.5 hover:text-[#8A6F3F] transition-colors flex items-center gap-2 group"
            id="open-cart-btn"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="hidden sm:inline font-sans text-xs uppercase tracking-widest text-[#4A4640] group-hover:text-[#161412]">
              Inquiry Bag
            </span>
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1.5 w-4.5 h-4.5 bg-[#8A6F3F] text-[#F7F5F0] text-[9px] font-bold rounded-full flex items-center justify-center animate-scalePulse">
                {cartItems.length}
              </span>
            )}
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
          {MEGAMENU_STRUCTURE.map((cat) => (
            <li 
              key={cat.name}
              onMouseEnter={() => setHoveredCategory(cat.name)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="py-3"
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#4A4640] hover:text-[#161412] relative pb-3 transition-colors"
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
          ))}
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
