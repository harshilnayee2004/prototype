import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Collections from './pages/Collections';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';
import { CONTACT } from './config/contact';
import './App.css';

function App() {
  const genericMsg = encodeURIComponent("Hello Yash Ornaments, I would like to make an inquiry.");
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${genericMsg}`;

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F5F0] text-[#161412] antialiased">
      {/* Premium Navbar */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
        </Routes>
      </main>

      {/* ── EDITORIAL FOOTER ── */}
      <footer className="border-t border-[#D8D2C5] bg-[#F7F5F0] px-6 md:px-24 py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start text-left">
          
          {/* Col 1: Brand Identifier (col-span-4) */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-serif italic text-2xl font-medium tracking-normal text-[#161412]">
              YASH ORNAMENTS
            </h2>
            <p className="font-sans text-xs text-[#4A4640] leading-relaxed max-w-[280px]">
              Crafting bespoke gold heirloom jewelry, wedding ornaments, and fine solids since 1985 in Ahmedabad, India.
            </p>
          </div>
          
          {/* Col 2: The Atelier Contact info (col-span-4) */}
          <div className="md:col-span-4 space-y-3">
            <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] font-semibold">
              The Atelier
            </span>
            <p className="font-sans text-xs text-[#4A4640] leading-relaxed max-w-[260px]">
              {CONTACT.address}
            </p>
            <div className="space-y-1 pt-2">
              <a 
                href={CONTACT.callNumberHref} 
                className="block font-sans text-xs text-[#161412] hover:text-[#8A6F3F] transition-colors"
              >
                T: {CONTACT.displayWhatsapp}
              </a>
              <a 
                href={whatsappUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="block font-sans text-xs text-[#25D366] font-semibold hover:opacity-85 transition-opacity"
              >
                M: WhatsApp Chat &rarr;
              </a>
            </div>
          </div>
          
          {/* Col 3: Navigation Quick Links (col-span-2) */}
          <div className="md:col-span-2 space-y-3">
            <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] font-semibold">
              Navigate
            </span>
            <ul className="space-y-2">
              {['Collections', 'Products', 'Gallery', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={`/${link.toLowerCase()}`}
                    className="font-sans text-xs text-[#4A4640] hover:text-[#161412] transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Col 4: Technical/Legal Details (col-span-2) */}
          <div className="md:col-span-2 space-y-3">
            <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] font-semibold">
              Edition
            </span>
            <span className="block font-sans text-xs text-[#4A4640]">
              Volume 2026.06
            </span>
            <span className="block font-sans text-xs text-[#8A8270] pt-2">
              Built as a pure editorial portfolio mock.
            </span>
          </div>

        </div>

        {/* Bottom copyright rule */}
        <div className="max-w-[1400px] mx-auto border-t border-[#D8D2C5]/40 mt-12 md:mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
          <span className="font-sans text-[10px] tracking-wide text-[#8A8270]">
            &copy; {new Date().getFullYear()} Yash Ornaments. All rights reserved.
          </span>
          <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#8A6F3F]">
            Traditional Craft &mdash; Contemporary Design
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
