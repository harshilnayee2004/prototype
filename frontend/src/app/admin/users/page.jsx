'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, UserCheck, UserX, Search, Shield } from 'lucide-react';
import { MOCK_DEALERS } from '../../../data/mockDealers';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All'); // All, Approved, Pending, Rejected
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Load from MOCK_DEALERS or from localStorage if modified locally
    const saved = localStorage.getItem('yash_mock_dealers');
    if (saved) {
      try {
        setUsers(JSON.parse(saved));
      } catch (e) {
        setUsers(MOCK_DEALERS);
      }
    } else {
      setUsers(MOCK_DEALERS);
    }
    setLoading(false);
  }, []);

  const handleStatusChange = (userId, newStatus) => {
    const updated = users.map(u => u._id === userId ? { ...u, status: newStatus } : u);
    setUsers(updated);
    localStorage.setItem('yash_mock_dealers', JSON.stringify(updated));
  };

  const filteredUsers = users.filter(u => {
    const matchesFilter = filter === 'All' ? true : u.status === filter;
    const matchesSearch = 
      u.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.email && u.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.mobile && u.mobile.includes(searchTerm));
    return matchesFilter && matchesSearch;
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
            Dealer Vetting & Onboardings
          </h1>
          <p className="text-xs text-[#8A8270] mt-1">
            Approve or reject wholesale retail showroom user accounts.
          </p>
        </div>

        {/* Controls Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative flex-grow sm:w-64">
            <Search className="absolute left-3 top-2.5 text-[#8A8270]" size={16} />
            <input
              type="text"
              placeholder="Search dealer, contact, city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 w-full border border-[#D8D2C5] rounded-sm text-xs focus:outline-none focus:border-[#8A6F3F] bg-white text-[#161412]"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-1 bg-white border border-[#D8D2C5] p-1 rounded-sm overflow-x-auto">
            {['All', 'Pending', 'Approved', 'Rejected'].map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold rounded-sm transition-all whitespace-nowrap ${
                  filter === opt 
                    ? 'bg-[#161412] text-white' 
                    : 'text-[#4A4640] hover:text-[#161412]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Users List Grid */}
      <div className="bg-white border border-[#D8D2C5] rounded-sm shadow-sm overflow-hidden">
        <div className="divide-y divide-[#D8D2C5]/30">
          {filteredUsers.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
              <span className="font-serif italic text-xl text-[#8A8270]">
                No dealers found matching criteria.
              </span>
              <p className="text-xs text-[#8A8270] max-w-xs">
                Try loosening your filters or search terms to locate dealers.
              </p>
            </div>
          ) : (
            filteredUsers.map((u) => (
              <div 
                key={u._id} 
                className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-[#F7F5F0]/30 transition-colors"
              >
                
                {/* Dealer info */}
                <div className="space-y-2 text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-serif italic text-lg text-[#161412] font-semibold">
                      {u.companyName}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border ${
                      u.status === 'Approved' 
                        ? 'bg-green-50 border-green-200 text-green-700' 
                        : (u.status === 'Pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-red-50 border-red-200 text-red-700')
                    }`}>
                      {u.status}
                    </span>
                    {u.role === 'Admin' && (
                      <span className="bg-purple-50 text-purple-700 border border-purple-200 text-[8px] uppercase tracking-widest px-2 py-0.5 font-bold flex items-center gap-0.5">
                        <Shield size={10} /> Admin
                      </span>
                    )}
                  </div>
                  
                  {/* Dealer meta fields */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-1.5 text-xs text-[#4A4640]">
                    <div><span className="text-[#8A8270]">Contact:</span> {u.name}</div>
                    <div><span className="text-[#8A8270]">Mobile:</span> {u.mobile}</div>
                    <div><span className="text-[#8A8270]">City:</span> {u.city}, {u.state}</div>
                    <div><span className="text-[#8A8270]">GSTIN:</span> {u.gstNumber || 'N/A'}</div>
                    <div><span className="text-[#8A8270]">Type:</span> {u.businessType || 'Retailer'}</div>
                    <div><span className="text-[#8A8270]">Email:</span> {u.email}</div>
                    <div><span className="text-[#8A8270]">Signed Up:</span> {new Date(u.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>

                {/* Actions */}
                {u.role !== 'Admin' && (
                  <div className="flex gap-2 w-full md:w-auto">
                    {u.status !== 'Approved' && (
                      <button
                        onClick={() => handleStatusChange(u._id, 'Approved')}
                        className="flex-1 sm:flex-none h-9 px-4 bg-[#161412] hover:bg-green-600 text-white text-[10px] uppercase tracking-wider font-bold rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <UserCheck size={14} /> Approve Dealer
                      </button>
                    )}
                    {u.status !== 'Rejected' && (
                      <button
                        onClick={() => handleStatusChange(u._id, 'Rejected')}
                        className="flex-1 sm:flex-none h-9 px-4 border border-[#D8D2C5] hover:border-red-500 hover:text-red-500 text-[10px] uppercase tracking-wider font-bold rounded-sm flex items-center justify-center gap-1.5 text-[#8A8270] transition-colors"
                      >
                        <UserX size={14} /> Reject Account
                      </button>
                    )}
                  </div>
                )}

              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
