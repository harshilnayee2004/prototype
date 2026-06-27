'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, MessageSquare, ChevronDown, ChevronUp, ExternalLink, Calendar, Search } from 'lucide-react';
import Link from 'next/link';
import { MOCK_INQUIRIES } from '../../../data/mockInquiries';

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setInquiries(MOCK_INQUIRIES);
    setLoading(false);
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredInquiries = inquiries.filter(inq => {
    const u = inq.userId || {};
    const matchesSearch = 
      (u.companyName && u.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.name && u.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.mobile && u.mobile.includes(searchTerm)) ||
      inq.products.some(p => p.sku.toLowerCase().includes(searchTerm.toLowerCase()) || p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={28} />
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left font-sans">
      
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
        <div>
          <h1 className="font-serif italic text-3xl text-[#161412] font-semibold">
            Wholesale Inquiry History Logs
          </h1>
          <p className="text-xs text-[#8A8270] mt-1">
            Review orders, total weight sheets, and direct product detail deep links.
          </p>
        </div>

        {/* Search Toolbar */}
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-2.5 text-[#8A8270]" size={16} />
          <input
            type="text"
            placeholder="Search company, dealer, SKU, name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 w-full border border-[#D8D2C5] rounded-sm text-xs focus:outline-none focus:border-[#8A6F3F] bg-white text-[#161412]"
          />
        </div>
      </div>

      {/* Inquiry Logs Table list */}
      <div className="bg-white border border-[#D8D2C5] rounded-sm shadow-sm overflow-hidden">
        <div className="divide-y divide-[#D8D2C5]/30">
          {filteredInquiries.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center justify-center gap-2">
              <MessageSquare size={40} className="text-[#D8D2C5]" />
              <span className="font-serif italic text-lg text-[#8A8270]">No inquiries found.</span>
              <p className="text-xs text-[#8A8270] max-w-xs mt-1">
                We couldn't find any inquiries matching your search parameters.
              </p>
            </div>
          ) : (
            filteredInquiries.map((inq) => {
              const u = inq.userId || {};
              const isExpanded = expandedId === inq._id;
              
              return (
                <div key={inq._id} className="hover:bg-[#F7F5F0]/10 transition-colors">
                  
                  {/* Summary Row */}
                  <div 
                    onClick={() => toggleExpand(inq._id)}
                    className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-serif italic text-lg text-[#161412] font-semibold">
                          {u.companyName || 'Guest Dealer'}
                        </span>
                        <span className="text-[10px] text-[#8A8270] font-sans font-semibold bg-[#EDE9DF] px-2 py-0.5 rounded-sm">
                          ID: {inq._id.substring(inq._id.length - 8).toUpperCase()}
                        </span>
                      </div>
                      <div className="text-xs text-[#4A4640] flex items-center gap-4 flex-wrap">
                        <span className="flex items-center gap-1"><Calendar size={12} className="text-[#8A8270]" /> {new Date(inq.createdAt).toLocaleString()}</span>
                        <span>Dealer: {u.name || 'Anonymous'} ({u.mobile || 'No Phone'})</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-xs text-right">
                      <div>
                        <span className="text-[#8A8270] block text-[9px] uppercase tracking-wider font-bold">Total Weight</span>
                        <span className="font-serif italic font-bold text-[#161412] text-sm">{inq.totalEstimatedWeight} grams</span>
                      </div>
                      <div>
                        <span className="text-[#8A8270] block text-[9px] uppercase tracking-wider font-bold">Items count</span>
                        <span className="font-bold text-[#161412] text-sm">{inq.totalProductsCount} pieces</span>
                      </div>
                      <div className="text-[#8A6F3F]">
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Itemized View */}
                  {isExpanded && (
                    <div className="px-5 pb-6 pt-2 border-t border-[#D8D2C5]/30 bg-[#F7F5F0]/30 text-xs">
                      
                      {/* Connection metadata */}
                      <div className="bg-white border border-[#D8D2C5]/60 p-3 rounded-sm mb-4 flex flex-wrap gap-x-8 gap-y-2 text-[#8A8270]">
                        <div><strong>IP Address:</strong> {inq.tracking?.ip || '127.0.0.1'}</div>
                        <div><strong>Device:</strong> {inq.tracking?.device || 'Desktop'}</div>
                        <div><strong>Browser:</strong> {inq.tracking?.browser || 'Chrome'}</div>
                        <div><strong>User Email:</strong> {u.email || 'guest@yashornaments.com'}</div>
                      </div>

                      <h4 className="font-serif italic text-sm text-[#161412] font-semibold mb-3">
                        Itemized Products Selected
                      </h4>
                      
                      <div className="border border-[#D8D2C5]/60 bg-white rounded-sm overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-[#F7F5F0] border-b border-[#D8D2C5] text-[#8A8270]">
                              <th className="py-2.5 px-4 font-bold uppercase tracking-wider">SKU Code</th>
                              <th className="py-2.5 px-4 font-bold uppercase tracking-wider">Product Name</th>
                              <th className="py-2.5 px-4 font-bold uppercase tracking-wider">Purity</th>
                              <th className="py-2.5 px-4 font-bold uppercase tracking-wider text-right">Weight (grams)</th>
                              <th className="py-2.5 px-4 font-bold uppercase tracking-wider text-center">Links</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#D8D2C5]/30">
                            {inq.products?.map((item) => {
                              // generate exact URL slug mapping
                              const slug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + item.sku.toLowerCase();
                              return (
                                <tr key={item.sku} className="hover:bg-[#F7F5F0]/30">
                                  <td className="py-3 px-4 font-mono font-bold text-[#8A6F3F]">{item.sku}</td>
                                  <td className="py-3 px-4 font-semibold text-[#161412]">{item.name}</td>
                                  <td className="py-3 px-4 text-[#8A8270]">{item.purity}</td>
                                  <td className="py-3 px-4 text-right font-bold font-serif text-[#161412]">{item.weight}g</td>
                                  <td className="py-3 px-4 text-center">
                                    <Link 
                                      href={`/product/${slug}`} 
                                      className="text-[#8A6F3F] hover:underline inline-flex items-center gap-0.5"
                                    >
                                      Open <ExternalLink size={10} />
                                    </Link>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
}
