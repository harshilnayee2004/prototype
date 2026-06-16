import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductRow from '../components/ProductRow';
import ScrollReveal from '../components/ScrollReveal';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-12 mb-12">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6F3F]">
              The Catalogue
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-[#161412] mt-4 mb-6 leading-none">
              All <span className="italic">Ornaments</span>
            </h1>
            <p className="font-sans text-sm md:text-base text-[#4A4640] max-w-[500px] leading-relaxed">
              Explore our full collection of hand-forged jewellery. Select a category below to filter by type of ornament.
            </p>
          </ScrollReveal>
        </div>

        {/* Categories Bar */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-16 border-b border-[#D8D2C5]/40 pb-6">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`font-sans text-xs uppercase tracking-[0.15em] transition-all relative py-2 ${
                selectedCategory === 'all'
                  ? 'text-[#161412] font-semibold'
                  : 'text-[#8A8270] hover:text-[#161412]'
              }`}
            >
              All Pieces ({PRODUCTS.length})
              {selectedCategory === 'all' && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#8A6F3F]" />
              )}
            </button>

            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter(p => p.category.toLowerCase() === cat.slug).length;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`font-sans text-xs uppercase tracking-[0.15em] transition-all relative py-2 ${
                    selectedCategory === cat.slug
                      ? 'text-[#161412] font-semibold'
                      : 'text-[#8A8270] hover:text-[#161412]'
                  }`}
                >
                  {cat.name}
                  {selectedCategory === cat.slug && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#8A6F3F]" />
                  )}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Products List (Editorial row list) */}
        <div className="flex flex-col min-h-[400px]">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 50}>
                <ProductRow product={product} index={index} />
              </ScrollReveal>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="font-serif italic text-2xl text-[#8A8270]">
                No ornaments available in this selection.
              </span>
              <button
                onClick={() => setSelectedCategory('all')}
                className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-[#8A6F3F] underline"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
