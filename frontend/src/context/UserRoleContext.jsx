'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCookie, setCookie, deleteCookie } from 'cookies-next';
import { apiFetch } from '../utils/api';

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
        // Attempt to fetch current user session from API
        const userRes = await apiFetch('/api/auth');
        if (userRes.ok) {
          const userData = await userRes.json();
          setUser(userData.user);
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
        
        // Fetch categories locks
        const catRes = await apiFetch('/api/categories');
        if (catRes.ok) {
          const catData = await catRes.json();
          setLockedCategories(catData.categories.filter(c => c.isLocked).map(c => c._id));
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
      // Offline fallback
      if (email === 'admin@yashornaments.com') {
        switchRole('Admin');
        return { success: true };
      } else if (email === 'dealer@yashornaments.com') {
        switchRole('Dealer');
        return { success: true };
      }
      return { success: false, error: 'Database offline. Use admin@yashornaments.com or dealer@yashornaments.com to login.' };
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
      // Offline registration fallback
      const mockUser = {
        name: formData.name,
        companyName: formData.companyName,
        email: formData.email,
        role: 'Dealer',
        status: 'Approved' // auto-approved for frontend test flow
      };
      setUser(mockUser);
      localStorage.setItem('yash_mock_user', JSON.stringify(mockUser));
      return { success: true };
    }
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('yash_mock_user');
    deleteCookie('token');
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
