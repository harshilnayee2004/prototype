import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navItems = [
    { name: 'Collections', path: '/collections' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="relative w-full bg-[#F7F5F0] border-b border-[#D8D2C5] z-50">
      <div className="flex justify-between items-center px-6 md:px-24 py-6 md:py-8">
        
        {/* Left: Brand Name */}
        <Link 
          to="/" 
          className="font-serif italic text-xl md:text-2xl font-medium tracking-normal text-[#161412] hover:opacity-80 transition-opacity"
        >
          YASH ORNAMENTS
        </Link>

        {/* Center: Editorial Established Text (desktop only) */}
        <div className="hidden md:block text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#4A4640]">
          Est. 1985 — AHMEDABAD
        </div>

        {/* Right: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `font-sans text-14px tracking-wide transition-all duration-300 relative py-1 ${
                  isActive 
                    ? 'text-[#161412] font-semibold' 
                    : 'text-[#4A4640] hover:text-[#161412]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.name}</span>
                  {/* Subtle underline indicator for active page */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#8A6F3F] animate-slideInRight" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Mobile: Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-1 text-[#161412] focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <X size={24} strokeWidth={1.5} />
          ) : (
            // A simple premium 2-line hamburger menu icon
            <div className="w-6 h-5 flex flex-col justify-between items-end">
              <span className="w-6 h-[1px] bg-[#161412]" />
              <span className="w-4 h-[1px] bg-[#161412]" />
            </div>
          )}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 bg-[#F7F5F0] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-40 md:hidden flex flex-col justify-between ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
        style={{ top: '0' }}
      >
        {/* Top Header Row inside Mobile Menu for branding & close */}
        <div className="flex justify-between items-center px-6 py-6 border-b border-[#D8D2C5]">
          <Link to="/" className="font-serif italic text-xl font-medium text-[#161412]">
            YASH ORNAMENTS
          </Link>
          <button onClick={() => setIsOpen(false)} className="p-1">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* Big Stacked Editorial Menu Links */}
        <div className="flex-grow flex flex-col justify-center items-start px-8 py-12 space-y-4">
          {navItems.map((item, index) => (
            <Link
              key={item.name}
              to={item.path}
              className="group w-full py-4 border-b border-[#D8D2C5]/40 flex justify-between items-center"
              style={{
                transitionDelay: `${index * 50}ms`
              }}
            >
              <span className="font-serif text-3xl text-[#161412] group-hover:italic group-hover:translate-x-2 transition-all duration-300">
                {item.name}
              </span>
              <span className="font-sans text-[11px] uppercase tracking-widest text-[#8A6F3F] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Inquire &rarr;
              </span>
            </Link>
          ))}
        </div>

        {/* Footer Details in Mobile Menu */}
        <div className="px-8 py-8 border-t border-[#D8D2C5]/60 text-left">
          <p className="font-sans text-[10px] uppercase tracking-widest text-[#4A4640] mb-2">
            AHMEDABAD, GUJARAT, INDIA
          </p>
          <p className="font-sans text-xs text-[#8A8270]">
            &copy; {new Date().getFullYear()} Yash Ornaments. All rights reserved.
          </p>
        </div>
      </div>
    </header>
  );
}
