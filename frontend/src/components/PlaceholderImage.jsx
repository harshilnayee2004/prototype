import React from 'react';

export default function PlaceholderImage({ aspect = 'aspect-square', label = 'Image', subtitle = '', src = '' }) {
  return (
    <div className={`relative w-full ${aspect} bg-[#EDE9DF] border border-[#D8D2C5] overflow-hidden group`}>
      {src ? (
        <img 
          src={src} 
          alt={subtitle || label} 
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          onError={(e) => {
            // fallback if image fails to load
            e.target.style.display = 'none';
          }}
        />
      ) : (
        <>
          {/* Editorial layout lines inside the placeholder */}
          <div className="absolute inset-0 border-[4px] border-transparent group-hover:border-[#D8D2C5]/30 transition-all duration-700 pointer-events-none" />
          
          {/* Elegant crossed guidelines representing an artist's canvas / studio setup */}
          <div className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-700">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <line x1="0" y1="0" x2="100%" y2="100%" stroke="#8A8270" strokeWidth="0.5" />
              <line x1="100%" y1="0" x2="0" y2="100%" stroke="#8A8270" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none z-10">
            <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-[#8A8270] transition-colors duration-500 group-hover:text-[#161412]">
              {label}
            </span>
            {subtitle && (
              <span className="font-serif italic text-[12px] text-[#8A8270]/70 mt-1.5 transition-colors duration-500 group-hover:text-[#8A6F3F]">
                {subtitle}
              </span>
            )}
          </div>

          {/* Decorative tiny technical metadata corners for that high-end prototype feel */}
          <div className="absolute bottom-2 left-3 font-sans text-[8px] tracking-widest text-[#8A8270]/50 select-none z-20">
            Y.O. / ATELIER
          </div>
          <div className="absolute top-2 right-3 font-sans text-[8px] tracking-widest text-[#8A8270]/50 select-none z-20">
            {aspect.toUpperCase()}
          </div>
        </>
      )}

      {/* Subtle paper-like grain/overlay */}
      <div className="absolute inset-0 bg-noise pointer-events-none mix-blend-overlay opacity-[0.03] z-20" />
    </div>
  );
}
