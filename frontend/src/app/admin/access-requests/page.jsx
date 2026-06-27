'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle, XCircle, Search, ShieldAlert } from 'lucide-react';
import { MOCK_ACCESS_REQUESTS } from '../../../data/mockAccessRequests';

export default function AdminAccessRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All'); // All, Pending, Approved
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('yash_mock_access_requests');
    if (saved) {
      try {
        setRequests(JSON.parse(saved));
      } catch (e) {
        setRequests(MOCK_ACCESS_REQUESTS);
      }
    } else {
      setRequests(MOCK_ACCESS_REQUESTS);
    }
    setLoading(false);
  }, []);

  const handleStatusChange = (requestId, approvedState) => {
    const updated = requests.map(r => 
      r._id === requestId 
        ? { ...r, approved: approvedState, status: approvedState ? 'Approved' : 'Pending' } 
        : r
    );
    setRequests(updated);
    localStorage.setItem('yash_mock_access_requests', JSON.stringify(updated));
  };

  const filteredRequests = requests.filter(r => {
    const matchesFilter = 
      filter === 'All'
        ? true
        : filter === 'Approved'
          ? r.approved
          : !r.approved;

    const u = r.userId || {};
    const cat = r.categoryId || {};
    const matchesSearch = 
      (u.companyName && u.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.name && u.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (cat.name && cat.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.city && u.city.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.state && u.state.toLowerCase().includes(searchTerm.toLowerCase()));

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
            Category Access Requests
          </h1>
          <p className="text-xs text-[#8A8270] mt-1">
            Review and grant permission for wholesale dealers to view locked premium categories.
          </p>
        </div>

        {/* Controls Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative flex-grow sm:w-64">
            <Search className="absolute left-3 top-2.5 text-[#8A8270]" size={16} />
            <input
              type="text"
              placeholder="Search dealer, contact, category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 w-full border border-[#D8D2C5] rounded-sm text-xs focus:outline-none focus:border-[#8A6F3F] bg-white text-[#161412]"
            />
          </div>

          {/* Filter Toolbar */}
          <div className="flex gap-1 bg-white border border-[#D8D2C5] p-1 rounded-sm overflow-x-auto">
            {['All', 'Pending', 'Approved'].map((opt) => (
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

      {/* Requests List Card */}
      <div className="bg-white border border-[#D8D2C5] rounded-sm shadow-sm overflow-hidden">
        <div className="divide-y divide-[#D8D2C5]/30">
          {filteredRequests.length === 0 ? (
            <div className="text-center py-20 font-serif italic text-[#8A8270] flex flex-col items-center justify-center space-y-3">
              <ShieldAlert className="text-[#8A8270]/60 animate-pulse" size={40} />
              <span className="text-lg">No category access requests found</span>
              <p className="text-xs text-[#8A8270] max-w-xs font-sans not-italic leading-relaxed">
                There are currently no access requests matching the selected filters.
              </p>
            </div>
          ) : (
            filteredRequests.map((req) => {
              const u = req.userId || {};
              const cat = req.categoryId || {};
              return (
                <div 
                  key={req._id} 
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
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-1.5 text-xs text-[#4A4640]">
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
                        onClick={() => handleStatusChange(req._id, true)}
                        className="flex-1 sm:flex-none h-9 px-4 bg-[#161412] hover:bg-green-600 text-white text-[10px] uppercase tracking-wider font-bold rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <CheckCircle size={14} /> Approve Access
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStatusChange(req._id, false)}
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
