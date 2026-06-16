import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { CONTACT } from '../config/contact';
import PlaceholderImage from '../components/PlaceholderImage';
import ScrollReveal from '../components/ScrollReveal';

export default function ProductDetail() {
  const { slug } = useParams();
  
  // Find product by slug
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="bg-[#F7F5F0] min-h-screen flex flex-col items-center justify-center text-center p-6">
        <span className="font-serif italic text-3xl text-[#8A8270] mb-4">
          Ornament not found.
        </span>
        <Link
          to="/products"
          className="font-sans text-xs uppercase tracking-[0.2em] text-[#161412] underline"
        >
          &larr; Return to Catalogue
        </Link>
      </div>
    );
  }

  // Generate WhatsApp link specific to this product
  const msg = encodeURIComponent(
    `Hello Yash Ornaments,\n\nI am interested in this product.\n\nProduct ID: ${product.id}\nProduct Name: ${product.name}\n\nProduct Link:\n${window.location.origin}/product/${product.slug}\n\nPlease share:\n• Price\n• Weight\n• Availability`
  );
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${msg}`;

  const specItems = [
    { label: 'Product ID', value: product.id },
    { label: 'Category', value: product.category },
    { label: 'Metal / Purity', value: product.purity },
    { label: 'Gross Weight', value: product.weight },
    { label: 'Gemstone Details', value: product.stone },
    { label: 'Dimensions', value: product.dimensions },
    { label: 'Delivery / Availability', value: product.delivery },
  ];

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Back navigation link */}
        <div className="text-left mb-10 md:mb-14">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] text-[#4A4640] hover:text-[#161412] transition-colors"
          >
            &larr; Back to Catalogue
          </Link>
        </div>

        {/* Asymmetric Product Details Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start pb-20">
          
          {/* Left Column: Product Image (col-span-5) */}
          <div className="md:col-span-5">
            <ScrollReveal duration={1000}>
              <PlaceholderImage 
                aspect="aspect-[3/4]" 
                label={product.id} 
                subtitle={product.name} 
                src={product.image}
              />
            </ScrollReveal>
          </div>

          {/* Right Column: Information & specs (col-span-7) */}
          <div className="md:col-span-7 text-left space-y-8">
            
            {/* Title Block */}
            <ScrollReveal delay={100}>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6F3F] block mb-2">
                {product.category}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#161412] leading-tight font-medium tracking-tight">
                {product.name}
              </h1>
              {product.featured && (
                <span className="inline-block mt-3 font-sans text-[10px] uppercase tracking-wider bg-[#8A6F3F]/10 text-[#8A6F3F] px-2.5 py-1 rounded">
                  Featured Archive
                </span>
              )}
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal delay={150}>
              <p className="font-sans text-base text-[#4A4640] leading-relaxed border-b border-[#D8D2C5]/40 pb-6">
                {product.description}
              </p>
            </ScrollReveal>

            {/* Specifications Table (Hairline separations, no cards) */}
            <ScrollReveal delay={200}>
              <div className="border-t border-[#D8D2C5]">
                {specItems.map((spec) => (
                  <div 
                    key={spec.label} 
                    className="grid grid-cols-3 py-4 border-b border-[#D8D2C5]/60 items-baseline"
                  >
                    <span className="col-span-1 font-sans text-[11px] uppercase tracking-[0.15em] text-[#8A8270]">
                      {spec.label}
                    </span>
                    <span className="col-span-2 font-serif text-sm md:text-base text-[#161412]">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Inquire Action Button */}
            <ScrollReveal delay={250}>
              <div className="pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto px-10 h-[52px] bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs uppercase tracking-[0.25em] font-bold rounded-full shadow-sm transition-all duration-300 transform hover:scale-[1.02] text-center"
                >
                  Inquire Price & Specs &rarr;
                </a>
                <p className="font-sans text-[10px] text-[#8A8270] mt-3 tracking-wide">
                  * Opens WhatsApp chat pre-filled with ID, name and links.
                </p>
              </div>
            </ScrollReveal>

          </div>

        </div>

      </div>
    </div>
  );
}
