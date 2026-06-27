import './globals.css';
import { UserRoleProvider } from '../context/UserRoleContext';
import { InquiryProvider } from '../context/InquiryContext';
import Navbar from '../components/Navbar';
import InquiryDrawer from '../components/InquiryDrawer';
import { CONTACT } from '../config/contact';
import Link from 'next/link';
import { Suspense } from 'react';
import Preloader from '../components/Preloader';

export const metadata = {
  title: 'Yash Ornaments | Premium B2B Wholesale Jewellery Portal',
  description: 'Crafting bespoke gold heirloom jewelry, wedding ornaments, and fine solids since 1985 in Ahmedabad, India. Private dealer portal with access control and bulk inquiry.',
};

export default function RootLayout({ children }) {
  // WhatsApp generic message
  const genericMsg = encodeURIComponent("Hello Yash Ornaments, I would like to make an inquiry.");
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${genericMsg}`;
  
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Google+Sans+Flex:opsz,wght@6..144,100..900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Preloader />
        <UserRoleProvider>
          <InquiryProvider>
            <div className="flex flex-col min-h-screen bg-[#F7F5F0] text-[#161412] antialiased">
              {/* Premium Megamenu Navbar */}
              <Suspense fallback={<div className="h-24 bg-[#F7F5F0] border-b border-[#D8D2C5]" />}>
                <Navbar />
              </Suspense>

              {/* Inquiry Drawer Panel */}
              <InquiryDrawer />

              {/* Main App Page */}
              <main className="flex-grow">
                {children}
              </main>

              {/* Editorial Footer */}
              <footer className="border-t border-[#D8D2C5] bg-[#F7F5F0] px-6 md:px-24 py-16 md:py-20">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start text-left">
                  
                  {/* Col 1: Brand Info */}
                  <div className="md:col-span-4 space-y-4">
                    <h2 className="font-serif italic text-2xl font-medium tracking-normal text-[#161412]">
                      YASH ORNAMENTS
                    </h2>
                    <p className="font-sans text-xs text-[#4A4640] leading-relaxed max-w-[280px]">
                      Crafting bespoke gold heirloom jewelry, wedding ornaments, and fine solids since 1985 in Ahmedabad, India.
                    </p>
                  </div>
                  
                  {/* Col 2: Contact Info */}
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
                  
                  {/* Col 3: Quick Links */}
                  <div className="md:col-span-2 space-y-3">
                    <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] font-semibold">
                      Navigate
                    </span>
                    <ul className="space-y-2">
                      {['Collections', 'Products'].map((link) => (
                        <li key={link}>
                          <Link 
                            href={`/${link.toLowerCase()}`}
                            className="font-sans text-xs text-[#4A4640] hover:text-[#161412] transition-colors"
                          >
                            {link}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link 
                          href="/products-3d"
                          className="font-sans text-xs text-[#8A6F3F] font-semibold hover:text-[#161412] transition-colors"
                        >
                          Products in 3D
                        </Link>
                      </li>
                      {['Gallery', 'About', 'Contact'].map((link) => (
                        <li key={link}>
                          <Link 
                            href={`/${link.toLowerCase()}`}
                            className="font-sans text-xs text-[#4A4640] hover:text-[#161412] transition-colors"
                          >
                            {link}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Col 4: Legal / Platform metadata */}
                  <div className="md:col-span-2 space-y-3">
                    <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] font-semibold">
                      B2B Portal
                    </span>
                    <span className="block font-sans text-xs text-[#4A4640]">
                      Volume 2026.06
                    </span>
                    <span className="block font-sans text-xs text-[#8A8270] pt-2">
                      Private wholesale platform for registered dealers.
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
          </InquiryProvider>
        </UserRoleProvider>
      </body>
    </html>
  );
}
