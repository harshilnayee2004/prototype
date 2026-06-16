'use client';

import React, { useState, useEffect } from 'react';
import { useUserRole } from '../../../context/UserRoleContext';
import { RefreshCw, Lock, Unlock, CheckCircle, XCircle } from 'lucide-react';
import { apiFetch } from '../../../utils/api';

export default function AdminCategories() {
  const { toggleCategoryLock, lockedCategories } = useUserRole();
  const [categories, setCategories] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load categories and access requests
  async function loadData() {
    try {
      setLoading(true);
      const catRes = await apiFetch('/api/categories');
      if (catRes.ok) {
        const data = await catRes.json();
        setCategories(data.categories);
      }
      const reqRes = await apiFetch('/api/requests');
      if (reqRes.ok) {
        const data = await reqRes.json();
        setRequests(data.requests || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleLockToggle = async (catId, currentLockState) => {
    const nextState = !currentLockState;
    // Update local Categories list
    setCategories(prev => prev.map(c => c._id === catId ? { ...c, isLocked: nextState } : c));
    await toggleCategoryLock(catId, nextState);
  };

  const handleRequestApproval = async (userId, categoryId, approved) => {
    try {
      const res = await apiFetch('/api/requests', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, categoryId, approved })
      });
      if (res.ok) {
        alert(`Access request ${approved ? 'approved' : 'rejected'} successfully.`);
        loadData(); // Reload list
      }
    } catch (err) {
      console.error(err);
    }
  };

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
          Categories Locks & Vetting Permissions
        </h1>
        <p className="text-xs text-[#8A8270] mt-1">
          Lock design directories and approve specific dealer access requests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Category Locks List (Col 5) */}
        <div className="lg:col-span-5 bg-white border border-[#D8D2C5] p-5 rounded-sm shadow-sm space-y-4">
          <h3 className="font-serif italic text-base text-[#161412] font-bold border-b border-[#D8D2C5]/50 pb-2.5">
            Category Locks Directory
          </h3>
          <div className="divide-y divide-[#D8D2C5]/30">
            {categories.map((cat) => (
              <div key={cat._id} className="py-3.5 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-[#161412] block">{cat.name}</span>
                  <span className="text-[10px] text-[#8A8270]">Subcategories: {cat.subcategories?.length}</span>
                </div>
                
                <button
                  onClick={() => handleLockToggle(cat._id, cat.isLocked)}
                  className={`px-3 py-1.5 rounded-sm border text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                    cat.isLocked 
                      ? 'bg-red-50 border-red-200 text-red-700 hover:bg-white' 
                      : 'bg-green-50 border-green-200 text-green-700 hover:bg-white'
                  }`}
                >
                  {cat.isLocked ? <Lock size={12} /> : <Unlock size={12} />}
                  {cat.isLocked ? 'Locked' : 'Unlocked'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Access Requests Approvals (Col 7) */}
        <div className="lg:col-span-7 bg-white border border-[#D8D2C5] p-5 rounded-sm shadow-sm space-y-4">
          <h3 className="font-serif italic text-base text-[#161412] font-bold border-b border-[#D8D2C5]/50 pb-2.5">
            Pending Dealer Category Access Requests
          </h3>

          <div className="divide-y divide-[#D8D2C5]/30">
            {requests.length === 0 ? (
              <p className="text-xs text-[#8A8270] py-10 text-center font-serif italic">
                No active category permission requests.
              </p>
            ) : (
              requests.map((req) => {
                const u = req.userId;
                const c = req.categoryId;
                if (!u || !c) return null;
                return (
                  <div key={req._id} className="py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#161412] text-sm">{u.companyName}</span>
                        <span className="text-[9px] uppercase tracking-wider bg-[#EDE9DF] text-[#8A8270] px-1.5 py-0.5 font-bold">
                          {u.role}
                        </span>
                      </div>
                      <p className="text-[#8A8270] mt-1">
                        Requested Category: <strong className="text-[#161412]">{c.name}</strong>
                      </p>
                      <p className="text-[10px] text-[#8A8270] mt-0.5">
                        Contact: {u.name} ({u.mobile}) &bull; Submitted {new Date(req.requestedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {req.approved ? (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-sm flex items-center gap-1">
                          <CheckCircle size={12} /> Approved
                        </span>
                      ) : (
                        <>
                          <button
                            onClick={() => handleRequestApproval(u._id, c._id, true)}
                            className="h-9 px-4 bg-[#161412] hover:bg-[#8A6F3F] text-white text-[10px] uppercase tracking-wider font-bold rounded-sm flex items-center gap-1"
                          >
                            <CheckCircle size={12} /> Approve
                          </button>
                          <button
                            onClick={() => handleRequestApproval(u._id, c._id, false)}
                            className="h-9 px-4 border border-[#D8D2C5] hover:border-red-500 hover:text-red-500 text-[10px] uppercase tracking-wider font-bold rounded-sm flex items-center gap-1 text-[#8A8270]"
                          >
                            <XCircle size={12} /> Deny
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
