'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, LayoutDashboard, Layers, Users, MessageSquare, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '../../data/mockProducts';
import { MOCK_DEALERS } from '../../data/mockDealers';
import { MOCK_INQUIRIES } from '../../data/mockInquiries';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);

  // Stats calculation
  const totalProducts = MOCK_PRODUCTS.length;
  const totalCategories = MOCK_CATEGORIES.length;
  const totalUsers = MOCK_DEALERS.length;
  const totalInquiries = MOCK_INQUIRIES.length;

  const recentUsers = [...MOCK_DEALERS]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Mock trending products from catalog items
  const trending = [
    { _id: 't_1', productId: MOCK_PRODUCTS[0], viewsCount: 342, inquiryCount: 42, lastViewedAt: new Date(Date.now() - 2 * 3600000).toISOString() },
    { _id: 't_2', productId: MOCK_PRODUCTS[3] || MOCK_PRODUCTS[0], viewsCount: 298, inquiryCount: 35, lastViewedAt: new Date(Date.now() - 4 * 3600000).toISOString() },
    { _id: 't_3', productId: MOCK_PRODUCTS[8] || MOCK_PRODUCTS[0], viewsCount: 256, inquiryCount: 28, lastViewedAt: new Date(Date.now() - 6 * 3600000).toISOString() },
    { _id: 't_4', productId: MOCK_PRODUCTS[12] || MOCK_PRODUCTS[0], viewsCount: 212, inquiryCount: 19, lastViewedAt: new Date(Date.now() - 12 * 3600000).toISOString() },
    { _id: 't_5', productId: MOCK_PRODUCTS[18] || MOCK_PRODUCTS[0], viewsCount: 184, inquiryCount: 14, lastViewedAt: new Date(Date.now() - 24 * 3600000).toISOString() }
  ];

  // Hot categories matching our dataset
  const hotCats = [
    { _id: 'hc_1', categoryName: 'Kada', subcategory: 'Antique Kada', count: 28, weightRange: '20g - 45g' },
    { _id: 'hc_2', categoryName: 'Chain', subcategory: 'Calcutta Chain', count: 24, weightRange: '10g - 25g' },
    { _id: 'hc_3', categoryName: 'Pendant', subcategory: 'Mangalsutra Pendant', count: 19, weightRange: '5g - 15g' },
    { _id: 'hc_4', categoryName: 'Jhumka', subcategory: 'Bridal Jhumkas', count: 16, weightRange: '15g - 35g' }
  ];

  // Generate 30 days array for chart
  const getChartData = () => {
    const data = [];
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const dateStr = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      const count = MOCK_INQUIRIES.filter(inq => {
        const inqDate = new Date(inq.createdAt);
        return inqDate.getDate() === d.getDate() &&
               inqDate.getMonth() === d.getMonth() &&
               inqDate.getFullYear() === d.getFullYear();
      }).length;
      data.push({ date: dateStr, Inquiries: count });
    }
    return data;
  };

  const chartData = getChartData();

  useEffect(() => {
    setMounted(true);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={28} />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Products', val: totalProducts, icon: <Layers size={20} className="text-[#8A6F3F]" /> },
    { label: 'Total Categories', val: totalCategories, icon: <Layers size={20} className="text-[#8A8270]" /> },
    { label: 'Registered Users', val: totalUsers, icon: <Users size={20} className="text-blue-500" /> },
    { label: 'Inquiries Received', val: totalInquiries, icon: <MessageSquare size={20} className="text-green-500" /> }
  ];

  return (
    <div className="space-y-8 text-left font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif italic text-3xl text-[#161412] font-semibold">
            Overview Dashboard
          </h1>
          <p className="text-xs text-[#8A8270] mt-1">
            Real-time wholesale platform indicators and partner dealer actions.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/inquiries" className="inline-flex items-center justify-center px-4 h-9 bg-[#161412] hover:bg-[#8A6F3F] text-white text-[10px] uppercase tracking-wider font-bold transition-all">
            Review Inquiries
          </Link>
          <Link href="/admin/access-requests" className="inline-flex items-center justify-center px-4 h-9 border border-[#161412] hover:bg-[#F7F5F0] text-[#161412] text-[10px] uppercase tracking-wider font-bold transition-all">
            Access Requests
          </Link>
        </div>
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

      {/* Recharts 30-Day Inquiry Volume */}
      <div className="bg-white border border-[#D8D2C5] p-6 rounded-sm shadow-sm">
        <div className="mb-6 border-b border-[#D8D2C5]/50 pb-4 flex justify-between items-center">
          <div>
            <h3 className="font-serif italic text-base text-[#161412] font-bold">
              Inquiry Volume Timeline
            </h3>
            <p className="text-[10px] text-[#8A8270] mt-0.5">
              Daily counts of dealer inquire baskets over the past 30 days
            </p>
          </div>
          <span className="text-[10px] bg-green-50 border border-green-200 text-green-700 px-2 py-0.5 uppercase tracking-wider font-bold rounded-full">
            Active Tracker
          </span>
        </div>

        <div className="w-full h-[320px]">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="inquiryColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8A6F3F" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8A6F3F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBE7DE" />
                <XAxis 
                  dataKey="date" 
                  tickLine={false} 
                  axisLine={{ stroke: '#D8D2C5' }}
                  tick={{ fill: '#8A8270', fontSize: 10 }}
                />
                <YAxis 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#8A8270', fontSize: 10 }}
                  allowDecimals={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #D8D2C5', 
                    borderRadius: '2px', 
                    fontSize: '11px',
                    fontFamily: 'sans-serif'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="Inquiries" 
                  stroke="#8A6F3F" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#inquiryColor)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full bg-[#F7F5F0] flex items-center justify-center text-xs text-[#8A8270] italic">
              Loading timeline metrics...
            </div>
          )}
        </div>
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
            <span className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">
              Overall Hits
            </span>
          </div>
          
          <div className="divide-y divide-[#D8D2C5]/30">
            {hotCats.length === 0 ? (
              <p className="text-xs text-[#8A8270] py-6 text-center font-serif italic">No inquiry statistics loaded.</p>
            ) : (
              hotCats.map((hc) => (
                <div key={hc._id} className="py-3 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-[#161412] block">
                      {hc.categoryName} &mdash; {hc.subcategory}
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
                      <td className="py-3 text-[#8A8270]">{prod.category?.name || 'Gold'}</td>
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
