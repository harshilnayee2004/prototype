'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle, XCircle, Search, ShieldAlert } from 'lucide-react';
import { apiFetch } from '../../../utils/api';

export default function AdminAccessRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All'); // All, Approved, Pending

  async function loadRequests() {
    try {
      setLoading(true);
      const res = await apiFetch('/api/requests');
      if (res.ok) {
        const data = await res.json();
        setRequests(data.requests || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, []);

  const handleStatusChange = async (userId, categoryId, approvedState) => {
    try {
      // Optimistic local update
      setRequests(prev => 
        prev.map(r => 
          (r.userId?._id === userId && r.categoryId?._id === categoryId) 
            ? { ...r, approved: approvedState } 
            : r
        )
      );

      const res = await apiFetch('/api/requests', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, categoryId, approved: approvedState })
      });

      if (res.ok) {
        alert(`Access request ${approvedState ? 'approved' : 'denied'}`);
      } else {
        const err = await res.json();
        alert(`Failed to update status: ${err.message}`);
        loadRequests(); // rollback
      }
    } catch (err) {
      console.error(err);
      alert('Error updating request status. Reloading...');
      loadRequests();
    }
  };

  const filteredRequests = filter === 'All'
    ? requests
    : filter === 'Approved'
      ? requests.filter(r => r.approved)
      : requests.filter(r => !r.approved);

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
            Category Access Requests
          </h1>
          <p className="text-xs text-[#8A8270] mt-1">
            Review and grant permission for wholesale dealers to view locked premium categories.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex gap-2 bg-white border border-[#D8D2C5] p-1.5 rounded-sm">
          {['All', 'Pending', 'Approved'].map((opt) => (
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

      {/* Requests List Card */}
      <div className="bg-white border border-[#D8D2C5] rounded-sm shadow-sm overflow-hidden">
        <div className="divide-y divide-[#D8D2C5]/30">
          {filteredRequests.length === 0 ? (
            <div className="text-center py-16 font-serif italic text-[#8A8270] space-y-2">
              <ShieldAlert className="mx-auto text-[#8A8270]/60" size={36} />
              <p className="text-xs">No category access requests found.</p>
            </div>
          ) : (
            filteredRequests.map((req) => {
              const u = req.userId || {};
              const cat = req.categoryId || {};
              return (
                <div 
                  key={`${u._id || Math.random()}-${cat._id || Math.random()}`} 
                  className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-[#F7F5F0]/30 transition-colors"
                >
                  {/* Info Column */}
                  <div className="space-y-2 text-left flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif italic text-lg text-[#161412] font-semibold">
                        {u.companyName || 'Guest User'}
                      </span>
                      <span className="text-xs text-[#8A8270]">requested access to</span>
                      <span className="px-2 py-0.5 rounded-sm bg-[#F7F5F0] border border-[#D8D2C5] text-[10px] font-bold text-[#8A6F3F]">
                        {cat.name || 'Unknown Category'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border ${
                        req.approved 
                          ? 'bg-green-50 border-green-200 text-green-700' 
                          : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                      }`}>
                        {req.approved ? 'Approved' : 'Pending'}
                      </span>
                    </div>
                    
                    {/* User Meta Fields */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-1 text-xs text-[#4A4640]">
                      <div><span className="text-[#8A8270]">Dealer:</span> {u.name || 'N/A'}</div>
                      <div><span className="text-[#8A8270]">Mobile:</span> {u.mobile || 'N/A'}</div>
                      <div><span className="text-[#8A8270]">Location:</span> {u.city ? `${u.city}, ${u.state}` : 'N/A'}</div>
                      <div><span className="text-[#8A8270]">Email:</span> {u.email || 'N/A'}</div>
                      <div><span className="text-[#8A8270]">Requested:</span> {req.requestedAt ? new Date(req.requestedAt).toLocaleDateString() : 'N/A'}</div>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex gap-2 w-full md:w-auto self-end md:self-center">
                    {!req.approved ? (
                      <button
                        onClick={() => handleStatusChange(u._id, cat._id, true)}
                        className="flex-1 sm:flex-none h-9 px-4 bg-[#161412] hover:bg-green-600 text-white text-[10px] uppercase tracking-wider font-bold rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <CheckCircle size={14} /> Approve Access
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStatusChange(u._id, cat._id, false)}
                        className="flex-1 sm:flex-none h-9 px-4 border border-[#D8D2C5] hover:border-red-500 hover:text-red-500 text-[10px] uppercase tracking-wider font-bold rounded-sm flex items-center justify-center gap-1.5 text-[#8A8270] transition-colors"
                      >
                        <XCircle size={14} /> Revoke Access
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
