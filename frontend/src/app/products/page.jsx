'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useUserRole } from '../../context/UserRoleContext';
import { useInquiry } from '../../context/InquiryContext';
import ScrollReveal from '../../components/ScrollReveal';
import { Search, Filter, Lock, Unlock, Download, ChevronRight, RefreshCw, X, Heart } from 'lucide-react';
import { apiFetch } from '../../utils/api';
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_COLLECTIONS } from '../../data/mockProducts';
import { MOCK_ACCESS_REQUESTS } from '../../data/mockAccessRequests';

// Static filter options
const METAL_OPTIONS = ['Gold', 'Rose Gold', 'White Gold', 'Platinum'];
const PURITY_OPTIONS = ['18KT', '22KT', '24KT'];
const STONE_OPTIONS = ['Diamond', 'CZ', 'Pearl', 'Gemstone', 'Ruby', 'Emerald', 'Sapphire', 'Navaratna', 'Solitaire'];
const WEIGHT_OPTIONS = [
  { label: '0 - 5 grams', value: '0-5g' },
  { label: '5 - 10 grams', value: '5-10g' },
  { label: '10 - 20 grams', value: '10-20g' },
  { label: '20 - 50 grams', value: '20-50g' },
  { label: '50+ grams', value: '50g+' }
];
const GENDER_OPTIONS = ['Men', 'Women', 'Kids', 'Unisex'];

function CatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, lockedCategories, requestCategoryAccess, pendingRequests } = useUserRole();
  const { addToCart, isItemInCart, toggleWishlist, isInWishlist } = useInquiry();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter state trackers
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedSubcat, setSelectedSubcat] = useState(searchParams.get('subcategory') || 'all');
  const [selectedCol, setSelectedCol] = useState(searchParams.get('collection') || 'all');
  const [selectedMetal, setSelectedMetal] = useState(searchParams.get('metal') || 'all');
  const [selectedPurity, setSelectedPurity] = useState(searchParams.get('purity') || 'all');
  const [selectedStone, setSelectedStone] = useState(searchParams.get('stone') || 'all');
  const [selectedWeight, setSelectedWeight] = useState(searchParams.get('weight') || 'all');
  const [selectedGender, setSelectedGender] = useState(searchParams.get('gender') || 'all');
  const [selectedSort, setSelectedSort] = useState(searchParams.get('sort') || 'newest');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  // Bulk SKU search panel
  const [bulkSkuOpen, setBulkSkuOpen] = useState(false);
  const [bulkSkuInput, setBulkSkuInput] = useState('');

  // Mobile filters overlay toggles
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Set categories & collections statically
  useEffect(() => {
    setCategories(MOCK_CATEGORIES);
    setCollections(MOCK_COLLECTIONS);
  }, []);

  // Sync state with url params
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSelectedSubcat(searchParams.get('subcategory') || 'all');
    setSelectedCol(searchParams.get('collection') || 'all');
    setSelectedMetal(searchParams.get('metal') || 'all');
    setSelectedPurity(searchParams.get('purity') || 'all');
    setSelectedStone(searchParams.get('stone') || 'all');
    setSelectedWeight(searchParams.get('weight') || 'all');
    setSelectedGender(searchParams.get('gender') || 'all');
    setSelectedSort(searchParams.get('sort') || 'newest');
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // Load products based on active filters statically client-side
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let filtered = [...MOCK_PRODUCTS];

      // 1. Text Search / Product Code Search
      if (searchQuery) {
        const query = searchQuery.trim().toLowerCase();
        filtered = filtered.filter(p => 
          p.sku.toLowerCase().includes(query) ||
          p.name.toLowerCase().includes(query) ||
          p.subcategory.toLowerCase().includes(query)
        );
      }

      // 2. Category / Subcategory
      if (selectedCategory && selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category.slug === selectedCategory);
      }
      if (selectedSubcat && selectedSubcat !== 'all') {
        filtered = filtered.filter(p => p.subcategory.toLowerCase() === selectedSubcat.toLowerCase());
      }

      // 3. Collection
      if (selectedCol && selectedCol !== 'all') {
        filtered = filtered.filter(p => p.collectionRef.slug === selectedCol);
      }

      // 4. Metal Type
      if (selectedMetal && selectedMetal !== 'all') {
        filtered = filtered.filter(p => p.metalType.toLowerCase() === selectedMetal.toLowerCase());
      }

      // 5. Purity
      if (selectedPurity && selectedPurity !== 'all') {
        filtered = filtered.filter(p => p.purity.toLowerCase() === selectedPurity.toLowerCase());
      }

      // 6. Stone
      if (selectedStone && selectedStone !== 'all') {
        filtered = filtered.filter(p => p.stones.some(s => s.toLowerCase() === selectedStone.toLowerCase()));
      }

      // 7. Weight
      if (selectedWeight && selectedWeight !== 'all') {
        if (selectedWeight === '0-5g') {
          filtered = filtered.filter(p => p.weight >= 0 && p.weight <= 5);
        } else if (selectedWeight === '5-10g') {
          filtered = filtered.filter(p => p.weight > 5 && p.weight <= 10);
        } else if (selectedWeight === '10-20g') {
          filtered = filtered.filter(p => p.weight > 10 && p.weight <= 20);
        } else if (selectedWeight === '20-50g') {
          filtered = filtered.filter(p => p.weight > 20 && p.weight <= 50);
        } else if (selectedWeight === '50g+') {
          filtered = filtered.filter(p => p.weight > 50);
        }
      }

      // 8. Gender
      if (selectedGender && selectedGender !== 'all') {
        if (selectedGender === 'Men') {
          filtered = filtered.filter(p => p.name.includes("Men") || p.subcategory.includes("Men"));
        } else if (selectedGender === 'Kids') {
          filtered = filtered.filter(p => p.name.includes("Kids") || p.subcategory.includes("Kids") || p.subcategory.includes("Nazariya"));
        } else if (selectedGender === 'Women') {
          filtered = filtered.filter(p => !p.name.includes("Men") && !p.subcategory.includes("Men") && !p.subcategory.includes("Kids") && !p.subcategory.includes("Nazariya"));
        } else if (selectedGender === 'Unisex') {
          filtered = filtered.filter(p => p.name.includes("Unisex") || p.subcategory.includes("Unisex"));
        }
      }

      // 9. Sorting
      if (selectedSort === 'weight-asc') {
        filtered.sort((a, b) => a.weight - b.weight);
      } else if (selectedSort === 'weight-desc') {
        filtered.sort((a, b) => b.weight - a.weight);
      } else if (selectedSort === 'featured') {
        filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
      } else {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      // 10. Process Locked Categories permissions dynamically
      const processed = filtered.map(prod => {
        const isCatLocked = prod.category?.isLocked;
        const cleanProd = { ...prod };

        if (isCatLocked && user?.role !== 'Admin') {
          const hasAccess = MOCK_ACCESS_REQUESTS.some(r => 
            r.userId?._id === user?._id && 
            r.categoryId?._id === prod.category?._id && 
            r.approved
          );
          const isPending = pendingRequests.includes(prod.category?._id);
          
          if (!hasAccess) {
            cleanProd.isLockedForUser = true;
            if (isPending) {
              cleanProd.isPendingAccess = true;
            }
            cleanProd.description = 'This product is in a locked category. Request access to unlock.';
            cleanProd.media = { images: ['/favicon.svg'], videos: [], pdfs: [] }; // Redact media
          }
        }
        return cleanProd;
      });

      setProducts(processed);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [selectedCategory, selectedSubcat, selectedCol, selectedMetal, selectedPurity, selectedStone, selectedWeight, selectedGender, selectedSort, searchQuery, user, pendingRequests]);

  // Update URL params
  const updateUrlParam = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all' || !value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/products?${params.toString()}`);
  };

  // Reset all filters
  const resetFilters = () => {
    router.push('/products');
  };

  // Handle Bulk SKU Search
  const handleBulkSkuSubmit = (e) => {
    e.preventDefault();
    if (!bulkSkuInput.trim()) return;

    setLoading(true);
    const skus = bulkSkuInput.split(/[\n,]+/).map(s => s.trim().toLowerCase()).filter(s => s.length > 0);
    const matched = MOCK_PRODUCTS.filter(p => skus.includes(p.sku.toLowerCase()));
    setProducts(matched);
    setBulkSkuInput('');
    setBulkSkuOpen(false);
    setLoading(false);
  };

  // Trigger simulated catalog download (restricted to Admin)
  const triggerCatalogDownload = (type) => {
    if (user?.role !== 'Admin') {
      alert('🔒 Access Denied. Pre-rendered PDF/ZIP Catalog downloads are restricted to Yash Ornaments Administrators. Dealers can inquire about specific designs directly via WhatsApp.');
      return;
    }
    alert(`📥 Downloading pre-rendered catalog ${type === 'pdf' ? 'PDF' : 'ZIP pack'} containing current filter items...`);
  };

  // Check if any filter is active
  const activeFilterCount = [
    selectedCategory !== 'all',
    selectedSubcat !== 'all',
    selectedCol !== 'all',
    selectedMetal !== 'all',
    selectedPurity !== 'all',
    selectedStone !== 'all',
    selectedWeight !== 'all',
    selectedGender !== 'all'
  ].filter(Boolean).length;

  const hasActiveFilters = activeFilterCount > 0;

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ── HEADER & STATISTICS PANEL ── */}
        <div className="border-b border-[#D8D2C5] pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
          <div>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Yash Ornaments Catalogue
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-[#161412] mt-1 select-none">
              Explore <span className="italic font-light">Fine Solids</span>
            </h1>
            <p className="font-sans text-xs text-[#8A8270] mt-2 max-w-md">
              Showing {products.length} matching ornaments. Select filters to browse categories or perform bulk SKU search.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Bulk SKU Button */}
            <button
              onClick={() => setBulkSkuOpen(!bulkSkuOpen)}
              className="px-4 h-[40px] bg-white border border-[#D8D2C5] hover:border-[#8A6F3F] text-xs font-bold uppercase tracking-wider text-[#161412] transition-colors rounded-sm flex items-center gap-2"
              id="bulk-sku-btn"
            >
              <Search size={14} />
              Bulk SKU Lookup
            </button>

            {/* Catalog Download Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => triggerCatalogDownload('pdf')}
                className={`px-4 h-[40px] border text-xs font-bold uppercase tracking-wider transition-all rounded-sm flex items-center gap-2 ${
                  user?.role === 'Admin' 
                    ? 'bg-white border-[#D8D2C5] hover:border-[#8A6F3F] text-[#161412]' 
                    : 'bg-[#EDE9DF]/60 border-[#D8D2C5]/50 text-[#8A8270] cursor-not-allowed'
                }`}
                title={user?.role !== 'Admin' ? 'Admin only' : 'Download Catalog'}
              >
                <Download size={14} />
                PDF Catalog {user?.role !== 'Admin' && '🔒'}
              </button>
              <button
                onClick={() => triggerCatalogDownload('zip')}
                className={`px-4 h-[40px] border text-xs font-bold uppercase tracking-wider transition-all rounded-sm flex items-center gap-2 ${
                  user?.role === 'Admin' 
                    ? 'bg-white border-[#D8D2C5] hover:border-[#8A6F3F] text-[#161412]' 
                    : 'bg-[#EDE9DF]/60 border-[#D8D2C5]/50 text-[#8A8270] cursor-not-allowed'
                }`}
              >
                ZIP Pack {user?.role !== 'Admin' && '🔒'}
              </button>
            </div>
          </div>
        </div>

        {/* ── BULK SKU SEARCH MODAL PANEL ── */}
        {bulkSkuOpen && (
          <div className="mb-6 p-5 bg-white border border-[#D8D2C5] text-left animate-slideInRight duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif italic text-lg font-bold text-[#161412]">
                Bulk Code Design Lookup
              </h3>
              <button onClick={() => setBulkSkuOpen(false)} className="text-[#8A8270] hover:text-[#161412]">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleBulkSkuSubmit}>
              <p className="text-[11px] text-[#8A8270] mb-2 leading-relaxed">
                Paste multiple SKU codes separated by commas or newlines (e.g. <code className="bg-[#F7F5F0] px-1 py-0.5 rounded text-[#8A6F3F]">RG-1001, NK-4002, ER-2004</code>):
              </p>
              <textarea
                rows={3}
                placeholder="Paste design codes here..."
                value={bulkSkuInput}
                onChange={(e) => setBulkSkuInput(e.target.value)}
                className="w-full border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] p-3 text-xs font-mono text-[#161412] mb-3"
                id="bulk-sku-textarea"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setBulkSkuOpen(false)}
                  className="px-4 h-9 border border-[#D8D2C5] text-xs font-semibold uppercase tracking-wider text-[#8A8270] hover:bg-[#F7F5F0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 h-9 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs font-semibold uppercase tracking-wider"
                  id="bulk-sku-submit"
                >
                  Retrieve Ornaments
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── ACTIVE FILTER CHIPS ROW ── */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">
              Active Filters:
            </span>
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Category: {selectedCategory}
                <button onClick={() => updateUrlParam('category', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {selectedSubcat !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Style: {selectedSubcat}
                <button onClick={() => updateUrlParam('subcategory', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {selectedCol !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Collection: {selectedCol}
                <button onClick={() => updateUrlParam('collection', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {selectedMetal !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Metal: {selectedMetal}
                <button onClick={() => updateUrlParam('metal', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {selectedPurity !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Purity: {selectedPurity}
                <button onClick={() => updateUrlParam('purity', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {selectedStone !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Stone: {selectedStone}
                <button onClick={() => updateUrlParam('stone', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {selectedWeight !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Weight: {selectedWeight}
                <button onClick={() => updateUrlParam('weight', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {selectedGender !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Gender: {selectedGender}
                <button onClick={() => updateUrlParam('gender', 'all')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            {searchQuery !== '' && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#D8D2C5] px-2.5 py-1 rounded text-[10px] text-[#161412] font-semibold">
                Query: "{searchQuery}"
                <button onClick={() => updateUrlParam('search', '')} className="hover:text-red-500"><X size={10} /></button>
              </span>
            )}
            <button 
              onClick={resetFilters} 
              className="text-[10px] font-bold uppercase tracking-wider text-red-500 hover:underline pl-2"
              id="clear-all-filters-btn"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* ── MOBILE FILTER OVERHAUL ── */}
        
        {/* 1. Sticky Search Bar (Mobile only) */}
        <div className="sticky top-0 z-30 bg-[#F7F5F0] border-b border-[#D8D2C5] px-4 py-3 md:hidden -mx-6">
          <input
            type="text"
            placeholder="Search products by SKU code or name..."
            value={searchQuery}
            onChange={(e) => updateUrlParam('search', e.target.value)}
            className="w-full h-11 px-4 bg-white border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] text-xs rounded-sm"
          />
        </div>

        {/* 2. Category Pills Row (Mobile only) */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none px-4 py-3 border-b border-[#D8D2C5] md:hidden -mx-6 bg-[#F7F5F0]">
          <button
            onClick={() => {
              updateUrlParam('category', 'all');
              updateUrlParam('subcategory', 'all');
            }}
            className={`flex-shrink-0 px-4 h-8 rounded-full text-xs font-semibold border transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#161412] text-white border-[#161412]'
                : 'bg-white text-[#4A4640] border-[#D8D2C5]'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => {
                updateUrlParam('category', cat.slug);
                updateUrlParam('subcategory', 'all');
              }}
              className={`flex-shrink-0 px-4 h-8 rounded-full text-xs font-semibold border transition-all ${
                selectedCategory === cat.slug
                  ? 'bg-[#161412] text-white border-[#161412]'
                  : 'bg-white text-[#4A4640] border-[#D8D2C5]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* 3. Sticky Filter/Sort Trigger Bar (Mobile only) */}
        <div className="sticky top-[57px] z-20 flex items-center justify-between px-4 py-2.5 bg-[#F7F5F0] border-b border-[#D8D2C5] md:hidden -mx-6">
          <span className="text-xs text-[#8A8270]">{products.length} results</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-1.5 px-3 h-8 border border-[#D8D2C5] bg-white text-xs font-semibold rounded-sm"
            >
              <Filter size={13} /> Filter
              {activeFilterCount > 0 && (
                <span className="bg-[#8A6F3F] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <select
              value={selectedSort}
              onChange={(e) => updateUrlParam('sort', e.target.value)}
              className="h-8 border border-[#D8D2C5] bg-white text-xs px-2 rounded-sm"
            >
              <option value="newest">Newest</option>
              <option value="weight-asc">Weight ↑</option>
              <option value="weight-desc">Weight ↓</option>
              <option value="featured">Featured</option>
            </select>
          </div>
        </div>

        {/* 4. Bottom Sheet Filter Panel (Mobile only) */}
        <div className={`fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-2xl transition-transform duration-300 md:hidden ${
          mobileFiltersOpen ? 'translate-y-0' : 'translate-y-full'
        }`}>
          {/* Handle bar */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-10 h-1 bg-[#D8D2C5] rounded-full" />
          </div>
          
          {/* Filter header */}
          <div className="flex justify-between items-center px-5 pb-4 border-b border-[#D8D2C5]">
            <h3 className="font-serif italic text-lg font-bold">Filter Products</h3>
            <button onClick={() => setMobileFiltersOpen(false)} className="p-1">
              <X size={20} />
            </button>
          </div>
          
          {/* Scrollable filter content */}
          <div className="overflow-y-auto max-h-[60vh] px-5 py-4 space-y-6 text-left">
            {/* Purity */}
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Gold Purity</h4>
              <div className="flex flex-wrap gap-2">
                {PURITY_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    onClick={() => updateUrlParam('purity', opt)}
                    className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                      selectedPurity === opt 
                        ? 'bg-[#161412] text-white border-[#161412]' 
                        : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                <button
                  onClick={() => updateUrlParam('purity', 'all')}
                  className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                    selectedPurity === 'all' 
                      ? 'bg-[#161412] text-white border-[#161412]' 
                      : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                  }`}
                >
                  All Purities
                </button>
              </div>
            </div>

            {/* Metal */}
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Metal Type</h4>
              <div className="flex flex-wrap gap-2">
                {METAL_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    onClick={() => updateUrlParam('metal', opt)}
                    className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                      selectedMetal === opt 
                        ? 'bg-[#161412] text-white border-[#161412]' 
                        : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                <button
                  onClick={() => updateUrlParam('metal', 'all')}
                  className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                    selectedMetal === 'all' 
                      ? 'bg-[#161412] text-white border-[#161412]' 
                      : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                  }`}
                >
                  All Metals
                </button>
              </div>
            </div>

            {/* Weight */}
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Weight Range</h4>
              <div className="flex flex-wrap gap-2">
                {WEIGHT_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => updateUrlParam('weight', opt.value)}
                    className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                      selectedWeight === opt.value 
                        ? 'bg-[#161412] text-white border-[#161412]' 
                        : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
                <button
                  onClick={() => updateUrlParam('weight', 'all')}
                  className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                    selectedWeight === 'all' 
                      ? 'bg-[#161412] text-white border-[#161412]' 
                      : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                  }`}
                >
                  All Weights
                </button>
              </div>
            </div>

            {/* Stone */}
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Stone Type</h4>
              <div className="flex flex-wrap gap-2">
                {STONE_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    onClick={() => updateUrlParam('stone', opt)}
                    className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                      selectedStone === opt 
                        ? 'bg-[#161412] text-white border-[#161412]' 
                        : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                <button
                  onClick={() => updateUrlParam('stone', 'all')}
                  className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                    selectedStone === 'all' 
                      ? 'bg-[#161412] text-white border-[#161412]' 
                      : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                  }`}
                >
                  All Stones
                </button>
              </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Gender Demographic</h4>
              <div className="flex flex-wrap gap-2">
                {GENDER_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    onClick={() => updateUrlParam('gender', opt)}
                    className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                      selectedGender === opt 
                        ? 'bg-[#161412] text-white border-[#161412]' 
                        : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                <button
                  onClick={() => updateUrlParam('gender', 'all')}
                  className={`px-3 py-1.5 border text-xs font-semibold rounded-full transition-all ${
                    selectedGender === 'all' 
                      ? 'bg-[#161412] text-white border-[#161412]' 
                      : 'bg-[#F7F5F0] text-[#4A4640] border-[#D8D2C5]'
                  }`}
                >
                  All Demographics
                </button>
              </div>
            </div>
          </div>
          
          {/* Apply button pinned to bottom */}
          <div className="px-5 py-4 border-t border-[#D8D2C5] bg-white">
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full h-12 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
            >
              Show {products.length} Results
            </button>
          </div>
        </div>

        {/* Backdrop */}
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setMobileFiltersOpen(false)}
          />
        )}

        {/* ── CORE WORKSPACE GRID ── */}
        <div className="grid grid-cols-12 gap-8 items-start">
          
          {/* A. LEFT SIDEBAR FILTERS (DESKTOP) */}
          <aside className="hidden md:block col-span-3 text-left space-y-6">
            
            {/* 1. Category Tree */}
            <div className="border border-[#D8D2C5] bg-white rounded-sm p-4">
              <h3 className="font-serif italic text-base border-b border-[#D8D2C5]/50 pb-2 mb-3 text-[#161412] font-bold">
                Category Selection
              </h3>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button
                    onClick={() => {
                      updateUrlParam('category', 'all');
                      updateUrlParam('subcategory', 'all');
                    }}
                    className={`w-full text-left font-semibold ${selectedCategory === 'all' ? 'text-[#8A6F3F]' : 'text-[#4A4640] hover:text-[#161412]'}`}
                  >
                    All Categories ({products.length + 10})
                  </button>
                </li>
                {categories.map((cat) => {
                  const isLocked = lockedCategories.includes(cat._id);
                  const isPending = pendingRequests.includes(cat._id);
                  return (
                    <li key={cat._id} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => {
                            updateUrlParam('category', cat.slug);
                            updateUrlParam('subcategory', 'all');
                          }}
                          className={`flex items-center gap-1.5 text-left font-semibold ${selectedCategory === cat.slug ? 'text-[#8A6F3F]' : 'text-[#4A4640] hover:text-[#161412]'}`}
                        >
                          {cat.name}
                          {isLocked && <Lock size={10} className="text-[#8A6F3F]" />}
                        </button>

                        {/* Request Access Button if Locked and Guest/Dealer */}
                        {isLocked && user?.role !== 'Admin' && (
                          <button
                            onClick={() => requestCategoryAccess(cat._id)}
                            disabled={isPending}
                            className={`text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm border ${
                              isPending 
                                ? 'border-[#8A8270]/40 text-[#8A8270] bg-[#EDE9DF]' 
                                : 'border-[#8A6F3F] text-[#8A6F3F] hover:bg-[#8A6F3F]/10'
                            }`}
                          >
                            {isPending ? 'Pending' : 'Request'}
                          </button>
                        )}
                      </div>

                      {/* Render Subcategories list if active */}
                      {selectedCategory === cat.slug && cat.subcategories?.length > 0 && (
                        <ul className="pl-4 space-y-1 mt-1 text-[11px] border-l border-[#D8D2C5]/60">
                          {cat.subcategories.map(sub => (
                            <li key={sub}>
                              <button
                                onClick={() => updateUrlParam('subcategory', sub)}
                                className={`text-left ${selectedSubcat === sub ? 'text-[#8A6F3F] font-bold' : 'text-[#8A8270] hover:text-[#161412]'}`}
                              >
                                {sub}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 2. Collection Filters */}
            <div className="border border-[#D8D2C5] bg-white rounded-sm p-4">
              <h3 className="font-serif italic text-base border-b border-[#D8D2C5]/50 pb-2 mb-3 text-[#161412] font-bold">
                Collections
              </h3>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button 
                    onClick={() => updateUrlParam('collection', 'all')}
                    className={`w-full text-left font-semibold ${selectedCol === 'all' ? 'text-[#8A6F3F]' : 'text-[#4A4640] hover:text-[#161412]'}`}
                  >
                    All Collections
                  </button>
                </li>
                {collections.map(col => (
                  <li key={col._id}>
                    <button
                      onClick={() => updateUrlParam('collection', col.slug)}
                      className={`w-full text-left ${selectedCol === col.slug ? 'text-[#8A6F3F] font-bold' : 'text-[#4A4640] hover:text-[#161412]'}`}
                    >
                      {col.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Metal Filters */}
            <div className="border border-[#D8D2C5] bg-white rounded-sm p-4">
              <h3 className="font-serif italic text-base border-b border-[#D8D2C5]/50 pb-2 mb-3 text-[#161412] font-bold">
                Metal Options
              </h3>
              <div className="space-y-1.5">
                {METAL_OPTIONS.map((metal) => (
                  <label key={metal} className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer">
                    <input
                      type="radio"
                      name="metal"
                      checked={selectedMetal === metal}
                      onChange={() => updateUrlParam('metal', metal)}
                      className="accent-[#8A6F3F]"
                    />
                    <span>{metal}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer pt-1 border-t border-[#D8D2C5]/30">
                  <input
                    type="radio"
                    name="metal"
                    checked={selectedMetal === 'all'}
                    onChange={() => updateUrlParam('metal', 'all')}
                    className="accent-[#8A6F3F]"
                  />
                  <span>All Metals</span>
                </label>
              </div>
            </div>

            {/* 4. Purity Options */}
            <div className="border border-[#D8D2C5] bg-white rounded-sm p-4">
              <h3 className="font-serif italic text-base border-b border-[#D8D2C5]/50 pb-2 mb-3 text-[#161412] font-bold">
                Gold Purity
              </h3>
              <div className="space-y-1.5">
                {PURITY_OPTIONS.map((purity) => (
                  <label key={purity} className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer">
                    <input
                      type="radio"
                      name="purity"
                      checked={selectedPurity === purity}
                      onChange={() => updateUrlParam('purity', purity)}
                      className="accent-[#8A6F3F]"
                    />
                    <span>{purity} Hallmarked</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer pt-1 border-t border-[#D8D2C5]/30">
                  <input
                    type="radio"
                    name="purity"
                    checked={selectedPurity === 'all'}
                    onChange={() => updateUrlParam('purity', 'all')}
                    className="accent-[#8A6F3F]"
                  />
                  <span>All Purities</span>
                </label>
              </div>
            </div>

            {/* 5. Stone Filters */}
            <div className="border border-[#D8D2C5] bg-white rounded-sm p-4">
              <h3 className="font-serif italic text-base border-b border-[#D8D2C5]/50 pb-2 mb-3 text-[#161412] font-bold">
                Stone Type
              </h3>
              <div className="space-y-1.5">
                {STONE_OPTIONS.map((stone) => (
                  <label key={stone} className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer">
                    <input
                      type="radio"
                      name="stone"
                      checked={selectedStone === stone}
                      onChange={() => updateUrlParam('stone', stone)}
                      className="accent-[#8A6F3F]"
                    />
                    <span>{stone}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer pt-1 border-t border-[#D8D2C5]/30">
                  <input
                    type="radio"
                    name="stone"
                    checked={selectedStone === 'all'}
                    onChange={() => updateUrlParam('stone', 'all')}
                    className="accent-[#8A6F3F]"
                  />
                  <span>All Ornaments</span>
                </label>
              </div>
            </div>

            {/* 6. Weight Filters */}
            <div className="border border-[#D8D2C5] bg-white rounded-sm p-4">
              <h3 className="font-serif italic text-base border-b border-[#D8D2C5]/50 pb-2 mb-3 text-[#161412] font-bold">
                Weight Ranges
              </h3>
              <div className="space-y-1.5">
                {WEIGHT_OPTIONS.map((opt) => (
                  <label key={opt.value} className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer">
                    <input
                      type="radio"
                      name="weight"
                      checked={selectedWeight === opt.value}
                      onChange={() => updateUrlParam('weight', opt.value)}
                      className="accent-[#8A6F3F]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer pt-1 border-t border-[#D8D2C5]/30">
                  <input
                    type="radio"
                    name="weight"
                    checked={selectedWeight === 'all'}
                    onChange={() => updateUrlParam('weight', 'all')}
                    className="accent-[#8A6F3F]"
                  />
                  <span>All Weights</span>
                </label>
              </div>
            </div>

            {/* 7. Gender Options */}
            <div className="border border-[#D8D2C5] bg-white rounded-sm p-4">
              <h3 className="font-serif italic text-base border-b border-[#D8D2C5]/50 pb-2 mb-3 text-[#161412] font-bold">
                Gender Demographic
              </h3>
              <div className="space-y-1.5">
                {GENDER_OPTIONS.map((g) => (
                  <label key={g} className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      checked={selectedGender === g}
                      onChange={() => updateUrlParam('gender', g)}
                      className="accent-[#8A6F3F]"
                    />
                    <span>{g}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 text-xs text-[#4A4640] hover:text-[#161412] cursor-pointer pt-1 border-t border-[#D8D2C5]/30">
                  <input
                    type="radio"
                    name="gender"
                    checked={selectedGender === 'all'}
                    onChange={() => updateUrlParam('gender', 'all')}
                    className="accent-[#8A6F3F]"
                  />
                  <span>All Demographics</span>
                </label>
              </div>
            </div>

          </aside>

          {/* B. RIGHT ORNAMENTS GRID LIST */}
          <div className="col-span-12 md:col-span-9 space-y-6">
            
            {/* Top Toolbar */}
            <div className="bg-white border border-[#D8D2C5] px-6 py-4 flex justify-between items-center rounded-sm">
              <div className="text-xs text-[#8A8270] font-semibold">
                Catalogue &mdash; {products.length} Items Listed
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#8A8270]">Sort By:</span>
                <select
                  value={selectedSort}
                  onChange={(e) => updateUrlParam('sort', e.target.value)}
                  className="bg-[#F7F5F0] border border-[#D8D2C5] px-3 py-1.5 text-xs font-semibold focus:outline-none rounded-sm text-[#161412]"
                  id="sort-select-input"
                >
                  <option value="newest">New Arrivals First</option>
                  <option value="weight-asc">Weight: Low to High</option>
                  <option value="weight-desc">Weight: High to Low</option>
                  <option value="featured">Featured Archive</option>
                </select>
              </div>
            </div>

            {/* Catalog Grid */}
            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 py-12 text-center items-center justify-center">
                <div className="col-span-full py-20 flex flex-col items-center justify-center gap-2">
                  <RefreshCw className="animate-spin text-[#8A6F3F] mb-2" size={32} />
                  <span className="font-serif italic text-lg text-[#8A8270]">Loading our fine solids...</span>
                </div>
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white border border-[#D8D2C5] py-24 text-center flex flex-col items-center justify-center">
                <span className="font-serif italic text-2xl text-[#8A8270]">
                  No ornaments match your parameters.
                </span>
                <button
                  onClick={resetFilters}
                  className="mt-6 inline-flex items-center justify-center px-6 h-10 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs uppercase tracking-widest font-semibold transition-colors duration-300"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {products.map((product) => {
                  const img = product.media?.images?.[0] || '/images/media__1781595410539.jpg';
                  const inCart = isItemInCart(product.sku);
                  
                  return (
                    <div 
                      key={product.sku}
                      className="group bg-white border border-[#D8D2C5]/60 hover:shadow-md hover:border-[#8A6F3F]/30 transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Thumbnail Cover - aspect-[3/4] taller for B2B layouts */}
                      <div className="relative aspect-[3/4] bg-[#F7F5F0] overflow-hidden">
                        {product.isLockedForUser ? (
                          <img 
                            src={img} 
                            alt={product.name} 
                            className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-102"
                          />
                        ) : (
                          <Link href={`/product/${product.slug}`} className="block w-full h-full">
                            <img 
                              src={img} 
                              alt={product.name} 
                              className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-102 cursor-pointer"
                            />
                          </Link>
                        )}
                        
                        {/* Lock overlay if locked category and guest */}
                        {product.isLockedForUser && (() => {
                          const catId = product.category?._id || product.category;
                          const isPending = pendingRequests.includes(catId);
                          return (
                            <div className="absolute inset-0 bg-white/60 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
                              <Lock className="text-[#8A6F3F] mb-1.5" size={20} />
                              <span className="text-[10px] uppercase tracking-wider font-bold text-[#8A6F3F] text-center px-4 leading-tight">
                                {isPending ? 'Pending Approval' : 'Request Access'}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (!isPending) {
                                    requestCategoryAccess(catId);
                                  }
                                }}
                                disabled={isPending}
                                className={`mt-3 px-3 py-1 border text-[9px] uppercase tracking-wider font-bold transition-colors ${
                                  isPending 
                                    ? 'border-[#8A8270] text-[#8A8270] bg-[#F7F5F0]/90 cursor-not-allowed'
                                    : 'border-[#8A6F3F] text-[#8A6F3F] bg-white/95 hover:bg-[#8A6F3F] hover:text-white'
                                }`}
                              >
                                {isPending ? 'Pending Approval' : 'Request Access'}
                              </button>
                            </div>
                          );
                        })()}
                        
                        {/* Wishlist Heart Icon */}
                        {!product.isLockedForUser && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              toggleWishlist(product);
                            }}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-[#8A6F3F] hover:text-[#161412] transition-colors shadow-xs z-10"
                          >
                            <Heart 
                              size={16} 
                              className={isInWishlist(product.sku) ? 'fill-[#8A6F3F]' : ''} 
                            />
                          </button>
                        )}
                        
                        {/* New Arrival / Featured Badge */}
                        {!product.isLockedForUser && (
                          <div className="absolute top-2 left-2 flex flex-col gap-1">
                            {product.isNewArrival && (
                              <span className="bg-[#8A6F3F] text-white text-[8px] uppercase tracking-widest px-2 py-0.5 font-bold">
                                New
                              </span>
                            )}
                            {product.isFeatured && (
                              <span className="bg-[#161412] text-white text-[8px] uppercase tracking-widest px-2 py-0.5 font-bold">
                                Hero
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Card Info Footer */}
                      <div className="p-3 md:p-4 flex-grow flex flex-col justify-between items-start text-left">
                        <div className="w-full">
                          <span className="block font-sans text-[9px] uppercase tracking-wider text-[#8A6F3F] font-bold">
                            {product.sku}
                          </span>
                          <h4 className="font-serif text-[13px] md:text-sm text-[#161412] font-semibold mt-0.5 line-clamp-2 leading-tight">
                            {product.isLockedForUser ? (
                              <span>{product.name}</span>
                            ) : (
                              <Link href={`/product/${product.slug}`} className="hover:text-[#8A6F3F] transition-colors">{product.name}</Link>
                            )}
                          </h4>
                          <span className="text-[10px] text-[#8A8270] block mt-1">
                            {product.weight}g
                          </span>
                        </div>

                        {/* Action button: min 44px tap target height (h-11) on mobile */}
                        {!product.isLockedForUser && (
                          <button
                            onClick={() => addToCart(product)}
                            className={`w-full mt-3 h-11 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 rounded-sm border ${
                              inCart
                                ? 'bg-[#8A6F3F] border-[#8A6F3F] text-white'
                                : 'bg-[#161412] border-[#161412] hover:bg-[#8A6F3F] hover:border-[#8A6F3F] text-white'
                            }`}
                          >
                            {inCart ? '✓ Added' : 'Add to Inquiry'}
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={24} />
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}
