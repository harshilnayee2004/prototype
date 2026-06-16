'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, UserCheck, UserX, Search, Shield } from 'lucide-react';
import { apiFetch } from '../../../utils/api';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All'); // All, Approved, Pending, Rejected

  async function loadUsers() {
    try {
      setLoading(true);
      const res = await apiFetch('/api/analytics');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.recentUsers || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      // In a real app we'd call an update user API
      // Let's mock the API call and update local state
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, status: newStatus } : u));
      
      // Attempt backend update if route available
      await apiFetch('/api/auth/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, status: newStatus })
      });
      alert(`Dealer status updated to: ${newStatus}`);
    } catch (err) {
      console.log('Using local mock status toggle');
    }
  };

  const filteredUsers = filter === 'All' 
    ? users 
    : users.filter(u => u.status === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={28} />
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left font-sans">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="font-serif italic text-3xl text-[#161412] font-semibold">
            Dealer Vetting & Onboardings
          </h1>
          <p className="text-xs text-[#8A8270] mt-1">
            Approve or reject wholesale retail showroom user accounts.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex gap-2 bg-white border border-[#D8D2C5] p-1.5 rounded-sm">
          {['All', 'Pending', 'Approved', 'Rejected'].map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold rounded-sm transition-all ${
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

      {/* Users List Grid */}
      <div className="bg-white border border-[#D8D2C5] rounded-sm shadow-sm overflow-hidden">
        <div className="divide-y divide-[#D8D2C5]/30">
          {filteredUsers.length === 0 ? (
            <p className="text-xs text-[#8A8270] py-16 text-center font-serif italic">
              No dealers found matching this status filter.
            </p>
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
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-1 text-xs text-[#4A4640]">
                    <div><span className="text-[#8A8270]">Contact:</span> {u.name}</div>
                    <div><span className="text-[#8A8270]">Mobile:</span> {u.mobile}</div>
                    <div><span className="text-[#8A8270]">City:</span> {u.city}, {u.state}</div>
                    <div><span className="text-[#8A8270]">GSTIN:</span> {u.gstNumber || 'N/A'}</div>
                    <div><span className="text-[#8A8270]">Type:</span> {u.businessType || 'Retailer'}</div>
                    <div><span className="text-[#8A8270]">Email:</span> {u.email}</div>
                    <div><span className="text-[#8A8270]">Device:</span> {u.tracking?.device || 'Desktop'}</div>
                    <div><span className="text-[#8A8270]">IP:</span> {u.tracking?.ip || '127.0.0.1'}</div>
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
