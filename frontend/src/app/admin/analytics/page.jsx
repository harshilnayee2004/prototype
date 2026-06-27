'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, BarChart3, TrendingUp, Compass, Award } from 'lucide-react';
import { MOCK_PRODUCTS } from '../../../data/mockProducts';
import { MOCK_DEALERS } from '../../../data/mockDealers';

export default function AdminAnalytics() {
  const [loading, setLoading] = useState(true);

  // Setup static mock state values
  const recentUsers = MOCK_DEALERS.map((u, i) => ({
    ...u,
    tracking: {
      browser: ['Chrome', 'Safari', 'Firefox', 'Edge'][i % 4],
      device: ['Mobile', 'Mobile', 'Desktop', 'Tablet'][i % 4],
      ip: `${103 + (i % 5)}.${12 + (i % 10)}.${24 + (i % 8)}.${90 + i}`
    }
  })).slice(0, 10);

  const trendingProducts = [
    { _id: 't_1', productId: MOCK_PRODUCTS[0], viewsCount: 342, inquiryCount: 42 },
    { _id: 't_2', productId: MOCK_PRODUCTS[3] || MOCK_PRODUCTS[0], viewsCount: 298, inquiryCount: 35 },
    { _id: 't_3', productId: MOCK_PRODUCTS[8] || MOCK_PRODUCTS[0], viewsCount: 256, inquiryCount: 28 },
    { _id: 't_4', productId: MOCK_PRODUCTS[12] || MOCK_PRODUCTS[0], viewsCount: 212, inquiryCount: 19 },
    { _id: 't_5', productId: MOCK_PRODUCTS[18] || MOCK_PRODUCTS[0], viewsCount: 184, inquiryCount: 14 }
  ];

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={28} />
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left font-sans">
      
      <div>
        <h1 className="font-serif italic text-3xl text-[#161412] font-semibold">
          Analytics & Trend Reports
        </h1>
        <p className="text-xs text-[#8A8270] mt-1">
          Detailed metrics showing popular gold weights, hot categories, and active dealer location insights.
        </p>
      </div>

      {/* Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* A. Gold Weight Range Progress Bars (Col 5) */}
        <div className="lg:col-span-5 bg-white border border-[#D8D2C5] p-5 rounded-sm shadow-sm space-y-4">
          <h3 className="font-serif italic text-base text-[#161412] font-bold border-b border-[#D8D2C5]/50 pb-2.5 flex items-center gap-2">
            <TrendingUp size={18} className="text-[#8A6F3F]" />
            Inquiries by Gold Weight Ranges
          </h3>
          <div className="space-y-4 pt-2">
            {[
              { label: '0-5g (Lightweight / Pins / Charms)', val: 32 },
              { label: '5-10g (Rings / Small Studs / Chains)', val: 54 },
              { label: '10-20g (Kadas / Bracelets / Jhumkas)', val: 41 },
              { label: '20-50g (Long Chains / Light Necklaces)', val: 18 },
              { label: '50g+ (Bridal Necklaces / Heavy Sets)', val: 23 }
            ].map((item) => {
              // Calculate percentage for progress bars
              const max = 60;
              const pct = Math.min((item.val / max) * 100, 100);
              return (
                <div key={item.label} className="space-y-1 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span className="text-[#4A4640]">{item.label}</span>
                    <span className="text-[#161412]">{item.val} inquiries</span>
                  </div>
                  <div className="w-full bg-[#F7F5F0] h-2 border border-[#D8D2C5]/40 rounded-xs overflow-hidden">
                    <div 
                      className="bg-[#8A6F3F] h-full transition-all duration-1000"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* B. Dealer Location Insights (Col 7) */}
        <div className="lg:col-span-7 bg-white border border-[#D8D2C5] p-5 rounded-sm shadow-sm space-y-4">
          <h3 className="font-serif italic text-base text-[#161412] font-bold border-b border-[#D8D2C5]/50 pb-2.5 flex items-center gap-2">
            <Compass size={18} className="text-[#8A6F3F]" />
            Active Partner Geolocation Log
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#D8D2C5] text-[#8A8270]">
                  <th className="py-2 font-bold uppercase tracking-wider">Company</th>
                  <th className="py-2 font-bold uppercase tracking-wider">Location</th>
                  <th className="py-2 font-bold uppercase tracking-wider">Browser / OS</th>
                  <th className="py-2 font-bold uppercase tracking-wider">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D2C5]/30">
                {recentUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-[#F7F5F0]/10">
                    <td className="py-3 font-semibold text-[#161412]">{u.companyName}</td>
                    <td className="py-3 text-[#4A4640]">{u.city}, {u.state}</td>
                    <td className="py-3 text-[#8A8270]">{u.tracking?.browser} ({u.tracking?.device})</td>
                    <td className="py-3 font-mono text-[11px] text-[#8A8270]">{u.tracking?.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Hero Products table */}
      <div className="bg-white border border-[#D8D2C5] p-6 rounded-sm shadow-sm">
        <h3 className="font-serif italic text-base text-[#161412] font-bold border-b border-[#D8D2C5]/50 pb-2.5 flex items-center gap-2 mb-4">
          <Award size={18} className="text-[#8A6F3F]" />
          Popularity Leaderboard (Views & Inquiry Scores)
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingProducts.slice(0, 3).map((item, idx) => {
            const prod = item.productId;
            if (!prod) return null;
            return (
              <div 
                key={item._id}
                className="border border-[#D8D2C5]/60 p-4 bg-[#F7F5F0]/20 rounded-sm text-xs space-y-3 relative overflow-hidden"
              >
                {/* Ranking tag */}
                <div className="absolute top-0 right-0 bg-[#8A6F3F] text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-bl-sm">
                  Rank #{idx + 1}
                </div>
                
                <div>
                  <span className="font-mono text-[#8A6F3F] font-bold block">{prod.sku}</span>
                  <h4 className="font-serif text-sm text-[#161412] font-semibold mt-0.5 truncate">{prod.name}</h4>
                  <span className="text-[10px] text-[#8A8270]">{prod.category?.name || 'Gold'}</span>
                </div>
                
                <div className="border-t border-[#D8D2C5]/30 pt-2 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#8A8270] block">Views</span>
                    <span className="font-bold text-[#161412] text-sm">{item.viewsCount}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#8A8270] block">Inquiries</span>
                    <span className="font-bold text-green-600 text-sm">{item.inquiryCount}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
