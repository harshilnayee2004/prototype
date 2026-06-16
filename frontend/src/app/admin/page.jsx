'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, LayoutDashboard, Layers, Users, MessageSquare, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { apiFetch } from '../../utils/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [trending, setTrending] = useState([]);
  const [hotCats, setHotCats] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        const res = await apiFetch('/api/analytics');
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
          setTrending(data.trendingProducts || []);
          setHotCats(data.hotCategories || []);
          setRecentUsers(data.recentUsers || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={28} />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Products', val: stats?.totalProducts || 0, icon: <Layers size={20} className="text-[#8A6F3F]" /> },
    { label: 'Total Categories', val: stats?.totalCategories || 0, icon: <Layers size={20} className="text-[#8A8270]" /> },
    { label: 'Registered Users', val: stats?.totalUsers || 0, icon: <Users size={20} className="text-blue-500" /> },
    { label: 'Inquiries Received', val: stats?.totalInquiries || 0, icon: <MessageSquare size={20} className="text-green-500" /> }
  ];

  return (
    <div className="space-y-8 text-left font-sans">
      
      {/* Top Banner */}
      <div>
        <h1 className="font-serif italic text-3xl text-[#161412] font-semibold">
          Overview Dashboard
        </h1>
        <p className="text-xs text-[#8A8270] mt-1">
          Real-time wholesale platform indicators and partner dealer actions.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white border border-[#D8D2C5] p-5 rounded-sm flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold block">
                {card.label}
              </span>
              <span className="text-2xl font-bold font-serif text-[#161412]">
                {card.val}
              </span>
            </div>
            <div className="w-10 h-10 bg-[#F7F5F0] flex items-center justify-center rounded-sm">
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Grid columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Col Left: Recent Registered Dealers */}
        <div className="lg:col-span-6 bg-white border border-[#D8D2C5] p-6 rounded-sm shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-[#D8D2C5]/50 pb-3">
            <h3 className="font-serif italic text-base text-[#161412] font-bold">
              Recent Partner Onboardings
            </h3>
            <Link href="/admin/users" className="text-[10px] uppercase tracking-wider text-[#8A6F3F] font-bold hover:underline">
              View All
            </Link>
          </div>
          
          <div className="divide-y divide-[#D8D2C5]/30">
            {recentUsers.length === 0 ? (
              <p className="text-xs text-[#8A8270] py-6 text-center">No dealers registered yet.</p>
            ) : (
              recentUsers.map((u) => (
                <div key={u._id} className="py-3 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-[#161412] block">{u.companyName}</span>
                    <span className="text-[#8A8270]">{u.name} &bull; {u.city}, {u.state}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border ${
                    u.status === 'Approved' 
                      ? 'bg-green-50 border-green-200 text-green-700' 
                      : (u.status === 'Pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-red-50 border-red-200 text-red-700')
                  }`}>
                    {u.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Col Right: Popular Categories Inquired */}
        <div className="lg:col-span-6 bg-white border border-[#D8D2C5] p-6 rounded-sm shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-[#D8D2C5]/50 pb-3">
            <h3 className="font-serif italic text-base text-[#161412] font-bold">
              Hot Categories Inquired
            </h3>
            <Link href="/admin/analytics" className="text-[10px] uppercase tracking-wider text-[#8A6F3F] font-bold hover:underline">
              Reports
            </Link>
          </div>
          
          <div className="divide-y divide-[#D8D2C5]/30">
            {hotCats.length === 0 ? (
              <p className="text-xs text-[#8A8270] py-6 text-center font-serif italic">No inquiry statistics loaded.</p>
            ) : (
              hotCats.map((hc) => (
                <div key={hc._id} className="py-3 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-[#161412] block">
                      {hc.categoryId?.name || 'Gold'} &mdash; {hc.subcategory}
                    </span>
                    <span className="text-[#8A8270]">Weight Range: {hc.weightRange}</span>
                  </div>
                  <span className="font-serif italic font-bold text-[#161412] bg-[#F7F5F0] px-2 py-0.5 border border-[#D8D2C5]/50">
                    {hc.count} hits
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Wide Row: Trending Product Views */}
      <div className="bg-white border border-[#D8D2C5] p-6 rounded-sm shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-[#D8D2C5]/50 pb-3">
          <h3 className="font-serif italic text-base text-[#161412] font-bold">
            Trending Products (Views & Inquiries)
          </h3>
          <span className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">
            Updated Real-time
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#D8D2C5] text-[#8A8270]">
                <th className="py-2 font-bold uppercase tracking-wider">SKU</th>
                <th className="py-2 font-bold uppercase tracking-wider">Product Name</th>
                <th className="py-2 font-bold uppercase tracking-wider">Category</th>
                <th className="py-2 font-bold uppercase tracking-wider text-center">Views</th>
                <th className="py-2 font-bold uppercase tracking-wider text-center">WhatsApp Inquiries</th>
                <th className="py-2 font-bold uppercase tracking-wider">Last Viewed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8D2C5]/30">
              {trending.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-[#8A8270]">No analytics data recorded yet.</td>
                </tr>
              ) : (
                trending.map((t) => {
                  const prod = t.productId;
                  if (!prod) return null;
                  return (
                    <tr key={t._id} className="hover:bg-[#F7F5F0]/30 transition-colors">
                      <td className="py-3 font-mono text-[#8A6F3F] font-bold">{prod.sku}</td>
                      <td className="py-3 font-semibold text-[#161412]">{prod.name}</td>
                      <td className="py-3 text-[#8A8270]">{prod.subcategory}</td>
                      <td className="py-3 text-center font-bold text-[#161412]">{t.viewsCount}</td>
                      <td className="py-3 text-center font-bold text-green-600">{t.inquiryCount}</td>
                      <td className="py-3 text-xs text-[#8A8270]">
                        {new Date(t.lastViewedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
