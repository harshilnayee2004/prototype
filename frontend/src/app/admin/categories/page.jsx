'use client';

import React, { useState, useEffect } from 'react';
import { useUserRole } from '../../../context/UserRoleContext';
import { RefreshCw, Lock, Unlock, CheckCircle, XCircle } from 'lucide-react';
import { apiFetch } from '../../../utils/api';

export default function AdminCategories() {
  const { toggleCategoryLock, lockedCategories } = useUserRole();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load categories locks
  async function loadData() {
    try {
      setLoading(true);
      const catRes = await apiFetch('/api/categories');
      if (catRes.ok) {
        const data = await catRes.json();
        setCategories(data.categories);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <RefreshCw className="animate-spin text-[#8A6F3F]" size={28} />
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left font-sans max-w-4xl">
      
      <div>
        <h1 className="font-serif italic text-3xl text-[#161412] font-semibold">
          Category Lock Directory
        </h1>
        <p className="text-xs text-[#8A8270] mt-1">
          Secure specific catalog directories. Locked categories will redact product details and hide images from un-vetted users.
        </p>
      </div>

      <div className="bg-white border border-[#D8D2C5] p-6 rounded-sm shadow-sm space-y-4">
        <h3 className="font-serif italic text-base text-[#161412] font-bold border-b border-[#D8D2C5]/50 pb-2.5">
          Category Lock Toggles
        </h3>
        <div className="divide-y divide-[#D8D2C5]/30">
          {categories.map((cat) => (
            <div key={cat._id} className="py-4 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-[#161412] text-sm block">{cat.name}</span>
                <span className="text-[10px] text-[#8A8270] mt-0.5">Subcategories: {cat.subcategories?.join(', ') || 'None'}</span>
              </div>
              
              <button
                onClick={() => handleLockToggle(cat._id, cat.isLocked)}
                className={`px-4 py-2 rounded-sm border text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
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

    </div>
  );
}
