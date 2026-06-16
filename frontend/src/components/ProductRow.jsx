import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../config/contact';
import PlaceholderImage from './PlaceholderImage';
import { MessageSquare } from 'lucide-react';

export default function ProductRow({ product, index }) {
  // Format index as 2 digits (e.g. 01, 02)
  const formattedIndex = String(index + 1).padStart(2, '0');

  // WhatsApp link generator
  const handleInquireClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const msg = encodeURIComponent(
      `Hello Yash Ornaments,\n\nI am interested in this product.\n\nProduct ID: ${product.id}\nProduct Name: ${product.name}\n\nProduct Link:\n${window.location.origin}/product/${product.slug}\n\nPlease share:\n• Price\n• Weight\n• Availability`
    );
    const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${msg}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Link to={`/product/${product.slug}`} className="group block">
      <div className="grid grid-cols-12 gap-4 md:gap-6 items-center py-8 md:py-10 border-b border-[#D8D2C5] hover:bg-white/40 transition-colors duration-300">
        
        {/* Col 1: Index Number (hidden on mobile) */}
        <div className="hidden md:block col-span-1 font-serif italic text-2xl text-[#D8D2C5] select-none">
          {formattedIndex}
        </div>
        
        {/* Col 2: Product Image Thumbnail */}
        <div className="col-span-3 md:col-span-2 max-w-[120px]">
          <PlaceholderImage 
            aspect="aspect-square" 
            label="YO" 
            subtitle={product.id}
            src={product.image}
          />
        </div>
        
        {/* Col 3: Product Category & Name */}
        <div className="col-span-6 md:col-span-5 flex flex-col items-start text-left">
          <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-[#8A6F3F] font-semibold mb-1">
            {product.category}
          </span>
          <h3 className="font-serif text-lg md:text-2xl lg:text-3xl text-[#161412] leading-tight group-hover:italic transition-all duration-300">
            {product.name}
            {product.featured && (
              <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-wider text-[#8A6F3F] ml-3 italic font-normal inline-block select-none">
                &mdash; Featured
              </span>
            )}
          </h3>
          <span className="font-sans text-[11px] text-[#8A8270] mt-1">
            ID: {product.id}
          </span>
        </div>
        
        {/* Col 4: Description (hidden on mobile) */}
        <div className="hidden md:block col-span-3 text-left">
          <p className="font-sans text-xs lg:text-sm text-[#4A4640] line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
        
        {/* Col 5: Inquiry Action */}
        <div className="col-span-3 md:col-span-1 flex justify-end">
          <button
            onClick={handleInquireClick}
            className="flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.15em] text-[#161412] hover:text-[#25D366] transition-colors duration-300 py-2"
          >
            <span className="hidden sm:inline transform group-hover:translate-x-1.5 transition-transform duration-300">
              Inquire
            </span>
            <span className="inline sm:hidden">
              <MessageSquare size={16} className="text-[#25D366]" />
            </span>
            <span className="hidden sm:inline font-sans text-xs transform group-hover:translate-x-1.5 transition-transform duration-300">&rarr;</span>
          </button>
        </div>
        
      </div>
    </Link>
  );
}
