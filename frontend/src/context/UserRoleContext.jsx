'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiFetch } from '../utils/api';
import { MOCK_DEALERS } from '../data/mockDealers';
import { MOCK_CATEGORIES } from '../data/mockProducts';

const UserRoleContext = createContext();

export function UserRoleProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lockedCategories, setLockedCategories] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);

  // Fetch current user and lock statuses
  useEffect(() => {
    async function loadSession() {
      try {
        setLoading(true);
        let userData = null;
        
        // Attempt to fetch current user session from API
        try {
          const userRes = await apiFetch('/api/auth');
          if (userRes.ok) {
            const data = await userRes.json();
            userData = data.user;
          }
        } catch (e) {
          console.warn('Backend server auth unavailable, using offline mock authentication.');
        }

        if (userData) {
          setUser(userData);
        } else {
          // Default mock session for testing if DB is not set up / seed user
          const mockSession = localStorage.getItem('yash_mock_user');
          if (mockSession) {
            setUser(JSON.parse(mockSession));
          } else {
            // Start as default Guest
            const guestUser = {
              name: 'Guest Dealer',
              companyName: 'B2B Retailer Co.',
              email: 'guest@yashornaments.com',
              role: 'Guest',
              status: 'Pending'
            };
            setUser(guestUser);
            localStorage.setItem('yash_mock_user', JSON.stringify(guestUser));
          }
        }
        
        let loadedLocks = [];
        let locksFound = false;

        // Fetch categories locks
        try {
          const catRes = await apiFetch('/api/categories');
          if (catRes.ok) {
            const catData = await catRes.json();
            loadedLocks = catData.categories.filter(c => c.isLocked).map(c => c._id);
            locksFound = true;
          }
        } catch (e) {
          console.warn('Backend server categories unavailable, using local mock category locks.');
        }

        if (locksFound) {
          setLockedCategories(loadedLocks);
        } else {
          // Fallback: load locked categories from mock categories
          const mockLocked = MOCK_CATEGORIES.filter(c => c.isLocked).map(c => c._id);
          setLockedCategories(mockLocked);
        }
      } catch (err) {
        console.error('Session loading error:', err);
      } finally {
        setLoading(false);
      }
    }

    loadSession();
  }, []);

  // Update backend or mock state
  const switchRole = async (newRole) => {
    let mockUser = { ...user, role: newRole };
    if (newRole === 'Admin') {
      mockUser = {
        name: 'Yash Naye',
        companyName: 'Yash Ornaments Admin',
        email: 'admin@yashornaments.com',
        role: 'Admin',
        status: 'Approved'
      };
    } else if (newRole === 'Dealer') {
      mockUser = {
        name: 'Rajesh Jewellers',
        companyName: 'Rajesh & Sons Fine Gold',
        email: 'dealer@yashornaments.com',
        role: 'Dealer',
        status: 'Approved'
      };
    } else {
      mockUser = {
        name: 'Guest Dealer',
        companyName: 'B2B Retailer Co.',
        email: 'guest@yashornaments.com',
        role: 'Guest',
        status: 'Pending'
      };
    }
    
    setUser(mockUser);
    localStorage.setItem('yash_mock_user', JSON.stringify(mockUser));
    
    // Attempt role change API call
    try {
      await apiFetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole })
      });
    } catch (e) {
      console.log('API role update skipped (fallback to local mock successful)');
    }
  };

  const loginUser = async (email, password) => {
    const normalizedEmail = email.toLowerCase().trim();
    
    // Check Admin
    if (normalizedEmail === 'admin@yashornaments.com') {
      const adminUser = {
        _id: 'admin_default',
        name: 'Yash Naye',
        companyName: 'Yash Ornaments Admin',
        email: 'admin@yashornaments.com',
        role: 'Admin',
        status: 'Approved'
      };
      setUser(adminUser);
      localStorage.setItem('yash_mock_user', JSON.stringify(adminUser));
      return { success: true };
    }

    // Check mock dealers database
    const matchedDealer = MOCK_DEALERS.find(d => d.email.toLowerCase() === normalizedEmail);
    if (matchedDealer) {
      setUser(matchedDealer);
      localStorage.setItem('yash_mock_user', JSON.stringify(matchedDealer));
      return { success: true };
    }

    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem('yash_mock_user', JSON.stringify(data.user));
        return { success: true };
      }
      return { success: false, error: 'Invalid email or password' };
    } catch (e) {
      // Fallback: Create a mock dealer profile on the fly so login always works in demo mode
      const tempDealer = {
        _id: 'temp_' + Math.random().toString(36).substr(2, 9),
        name: 'Guest Showroom Owner',
        companyName: email.split('@')[0].toUpperCase() + ' Jewels',
        email: email,
        mobile: '9876543210',
        city: 'Mumbai',
        state: 'Maharashtra',
        businessType: 'Retailer',
        status: 'Approved',
        role: 'Dealer'
      };
      setUser(tempDealer);
      localStorage.setItem('yash_mock_user', JSON.stringify(tempDealer));
      return { success: true };
    }
  };

  const registerUser = async (formData) => {
    try {
      const res = await apiFetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem('yash_mock_user', JSON.stringify(data.user));
        return { success: true };
      }
      const err = await res.json();
      return { success: false, error: err.message || 'Registration failed' };
    } catch (e) {
      // Offline registration fallback (creates a pending approval dealer)
      const mockUser = {
        _id: 'pending_' + Math.random().toString(36).substr(2, 9),
        name: formData.name,
        companyName: formData.companyName,
        email: formData.email,
        mobile: formData.mobile || '9876543210',
        city: formData.city || 'Mumbai',
        state: formData.state || 'Maharashtra',
        businessType: formData.businessType || 'Retailer',
        role: 'Dealer',
        status: 'Pending' // Vetting state
      };
      setUser(mockUser);
      localStorage.setItem('yash_mock_user', JSON.stringify(mockUser));
      return { success: true };
    }
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('yash_mock_user');
    document.cookie = 'token=; Max-Age=0; path=/;';
    // Force set default guest
    const guestUser = {
      name: 'Guest Dealer',
      companyName: 'B2B Retailer Co.',
      email: 'guest@yashornaments.com',
      role: 'Guest',
      status: 'Pending'
    };
    setUser(guestUser);
    localStorage.setItem('yash_mock_user', JSON.stringify(guestUser));
  };

  const toggleCategoryLock = async (categoryId, isLocked) => {
    setLockedCategories(prev => {
      if (isLocked) {
        return [...prev, categoryId];
      } else {
        return prev.filter(id => id !== categoryId);
      }
    });

    try {
      await apiFetch('/api/categories/lock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categoryId, isLocked })
      });
    } catch (e) {
      console.log('Skipped backend toggle lock category (using local UI states)');
    }
  };

  const requestCategoryAccess = async (categoryId) => {
    if (pendingRequests.includes(categoryId)) return;
    
    setPendingRequests(prev => [...prev, categoryId]);

    try {
      await apiFetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categoryId })
      });
    } catch (e) {
      console.log('Skipped access request save (using local UI memory)');
    }
  };

  return (
    <UserRoleContext.Provider
      value={{
        user,
        loading,
        lockedCategories,
        pendingRequests,
        switchRole,
        loginUser,
        registerUser,
        logoutUser,
        toggleCategoryLock,
        requestCategoryAccess,
        setLockedCategories,
        setPendingRequests
      }}
    >
      {children}
    </UserRoleContext.Provider>
  );
}

export function useUserRole() {
  const context = useContext(UserRoleContext);
  if (!context) {
    throw new Error('useUserRole must be used within a UserRoleProvider');
  }
  return context;
}
