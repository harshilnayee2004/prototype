import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../config/contact';
import PlaceholderImage from '../components/PlaceholderImage';
import ScrollReveal from '../components/ScrollReveal';
import ProductRow from '../components/ProductRow';
import { PRODUCTS } from '../data/products';

export default function Home() {
  // Get featured products
  const featuredProducts = PRODUCTS.filter(p => p.featured);

  const genericMsg = encodeURIComponent("Hello Yash Ornaments, I would like to know more about your collections.");
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${genericMsg}`;

  return (
    <div className="bg-[#F7F5F0] overflow-hidden">
      
      {/* ── HERO SECTION ── */}
      <section className="relative px-4 md:px-24 pt-12 md:pt-36 pb-12 md:pb-28">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Left Column (col-span-7) */}
          <div className="md:col-span-7 flex flex-col items-start text-left z-10">
            <ScrollReveal delay={100}>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6F3F]">
                EST. 1985 &mdash; AHMEDABAD
              </span>
            </ScrollReveal>
            
            <ScrollReveal delay={200} duration={1000}>
              <h1 className="font-serif font-normal text-5xl md:text-8xl lg:text-[100px] leading-[0.9] tracking-tighter text-[#161412] mt-6 select-none">
                Gold, made<br />
                to be <span className="italic">worn.</span>
              </h1>
            </ScrollReveal>
            
            <ScrollReveal delay={300}>
              <p className="font-sans text-base md:text-lg text-[#4A4640] leading-relaxed max-w-[440px] mt-8">
                Four decades of handcrafted jewellery from Ahmedabad &mdash; 
                rings, necklaces, bangles, and bridal sets made the traditional way.
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <div className="flex flex-wrap items-center gap-6 mt-10">
                {/* Premium WhatsApp Button */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 h-[52px] bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold rounded-full shadow-sm transform hover:scale-[1.02] transition-all duration-300"
                >
                  Start an Inquiry
                </a>
                
                {/* Underlined Editorial Link */}
                <Link
                  to="/collections"
                  className="font-sans text-xs uppercase tracking-[0.2em] text-[#161412] relative py-2 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#161412] hover:after:w-0 after:transition-all after:duration-300"
                >
                  View the Collection &darr;
                </Link>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Right Column (col-span-5) */}
          <div className="md:col-span-5 md:col-start-8 mt-12 md:mt-0">
            <ScrollReveal delay={300} duration={1200}>
              <div className="transform translate-y-0 md:translate-y-16 hover:translate-y-12 transition-transform duration-700">
                <PlaceholderImage 
                  aspect="aspect-[3/4]" 
                  label="Editorial / Vol. IV" 
                  subtitle="Floral Ruby Lotus Ring" 
                  src="/images/media__1781594505197.jpg"
                />
              </div>
            </ScrollReveal>
          </div>
          
        </div>
      </section>

      {/* ── EDITORIAL NUMBER BREAK ── */}
      <ScrollReveal delay={100}>
        <section className="border-t border-b border-[#D8D2C5] py-12 md:py-20 px-4 md:px-24 bg-white/20">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-baseline gap-8">
            
            <div className="flex items-baseline gap-4 text-left">
              <span className="font-serif italic text-5xl md:text-7xl text-[#D8D2C5]/70">01</span>
              <div>
                <span className="block font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F]">Heritage</span>
                <span className="font-serif italic text-lg md:text-xl text-[#161412]">40 Years of Craftsmanship</span>
              </div>
            </div>
            
            <div className="flex items-baseline gap-4 text-left">
              <span className="font-serif italic text-5xl md:text-7xl text-[#D8D2C5]/70">02</span>
              <div>
                <span className="block font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F]">Purity</span>
                <span className="font-serif italic text-lg md:text-xl text-[#161412]">100% Certified Hallmarked Gold</span>
              </div>
            </div>
            
            <div className="flex items-baseline gap-4 text-left">
              <span className="font-serif italic text-5xl md:text-7xl text-[#D8D2C5]/70">03</span>
              <div>
                <span className="block font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F]">Design</span>
                <span className="font-serif italic text-lg md:text-xl text-[#161412]">Asymmetric Editorial curation</span>
              </div>
            </div>
            
          </div>
        </section>
      </ScrollReveal>

      {/* ── NARRATIVE SPREAD (Asymmetric layout to wow client) ── */}
      <section className="px-4 md:px-24 py-16 md:py-36">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          <div className="md:col-span-5 order-2 md:order-1">
            <ScrollReveal delay={200}>
              <PlaceholderImage 
                aspect="aspect-[4/5]" 
                label="Craftsmanship" 
                subtitle="Gold Branch Twig Ring detail" 
                src="/images/media__1781594496022.jpg"
              />
            </ScrollReveal>
          </div>
          
          <div className="md:col-span-6 md:col-start-7 text-left order-1 md:order-2">
            <ScrollReveal delay={100}>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F]">The Philosophy</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#161412] leading-[1.1] tracking-tight mt-4 mb-8">
                Honouring the beauty of <span className="italic">imperfection.</span>
              </h2>
              <p className="font-sans text-[#4A4640] text-base md:text-lg leading-relaxed mb-6">
                Our ornaments aren't stamped out on automated assembly lines. 
                They are forged, hammered, and polished by hand by karigars whose 
                lineage stretches back generations.
              </p>
              <p className="font-sans text-[#4A4640] text-sm md:text-base leading-relaxed mb-8">
                Each piece carries minor unique variations &mdash; visual poetry that tells 
                the story of its making. We design for individuals who view jewellery not 
                as mere investment, but as wearable sculpture.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#161412] hover:text-[#8A6F3F] transition-colors"
              >
                Read Our Story &rarr;
              </Link>
            </ScrollReveal>
          </div>
          
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ROW (Magazine-style list layout) ── */}
      <section className="border-t border-[#D8D2C5] px-4 md:px-24 py-16 md:py-32 bg-white/10">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 md:mb-16">
            <ScrollReveal>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F]">Curated Selection</span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#161412] mt-2">
                Featured <span className="italic">Ornaments</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <Link 
                to="/products" 
                className="font-sans text-xs uppercase tracking-[0.2em] text-[#161412] hover:text-[#8A6F3F] transition-colors mt-4 md:mt-0 block relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#161412] hover:after:w-0 after:transition-all after:duration-300"
              >
                Browse All Products &rarr;
              </Link>
            </ScrollReveal>
          </div>

          <div className="flex flex-col">
            {featuredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 100}>
                <ProductRow product={product} index={index} />
              </ScrollReveal>
            ))}
          </div>
          
        </div>
      </section>

      {/* ── BOTTOM CALL-TO-INQUIRY ── */}
      <section className="border-t border-[#D8D2C5] px-4 md:px-24 py-20 md:py-36 text-center">
        <div className="max-w-[800px] mx-auto">
          <ScrollReveal>
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A6F3F]">Private Commission</span>
            <h2 className="font-serif italic text-4xl md:text-6xl text-[#161412] leading-tight mt-4 mb-8">
              Would you like to design a bespoke piece?
            </h2>
            <p className="font-sans text-[#4A4640] text-base leading-relaxed mb-10 max-w-[500px] mx-auto">
              We offer bespoke consultations to craft custom jewellery suited to your personal aesthetic and milestones.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 h-[52px] bg-[#161412] hover:bg-[#8A6F3F] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
            >
              Consult with a Designer
            </a>
          </ScrollReveal>
        </div>
      </section>
      
    </div>
  );
}
