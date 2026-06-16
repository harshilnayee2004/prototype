'use client';

import React from 'react';
import Link from 'next/link';
import { useUserRole } from '../../context/UserRoleContext';
import { LayoutDashboard, Layers, Users, MessageSquare, BarChart3, AlertTriangle, ShieldCheck } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }) {
  const { user } = useUserRole();
  const pathname = usePathname();

  // Route protection
  if (user?.role !== 'Admin') {
    return (
      <div className="bg-[#F7F5F0] min-h-screen px-6 py-20 flex items-center justify-center font-sans">
        <div className="max-w-md w-full bg-white border border-[#D8D2C5] p-8 text-center rounded-sm space-y-4">
          <AlertTriangle className="text-red-500 mx-auto" size={48} />
          <h2 className="font-serif italic text-2xl font-semibold text-[#161412]">
            Access Restricted
          </h2>
          <p className="text-sm text-[#8A8270] leading-relaxed">
            You do not have the credentials required to enter this management console. 
            Please sign in as an administrator to continue.
          </p>
          <div className="pt-4">
            <Link 
              href="/login" 
              className="inline-flex items-center justify-center px-6 h-10 bg-[#161412] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#8A6F3F]"
            >
              Sign In as Admin
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard Overview', path: '/admin', icon: <LayoutDashboard size={16} /> },
    { name: 'Categories & Locks', path: '/admin/categories', icon: <Layers size={16} /> },
    { name: 'Access Requests', path: '/admin/access-requests', icon: <MessageSquare size={16} /> },
    { name: 'Dealer Approvals', path: '/admin/users', icon: <Users size={16} /> },
    { name: 'Inquiry History', path: '/admin/inquiries', icon: <MessageSquare size={16} /> },
    { name: 'Analytics Reports', path: '/admin/analytics', icon: <BarChart3 size={16} /> }
  ];

  return (
    <div className="bg-[#F7F5F0] min-h-screen font-sans flex text-left">
      
      {/* Admin Sidebar */}
      <aside className="w-64 border-r border-[#D8D2C5] bg-white hidden md:flex flex-col flex-shrink-0">
        <div className="px-6 py-6 border-b border-[#D8D2C5] flex items-center gap-2">
          <ShieldCheck className="text-[#8A6F3F]" size={20} />
          <span className="font-serif italic text-lg text-[#161412] font-semibold">Atelier Admin</span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-wider font-semibold transition-all rounded-sm ${
                  isActive 
                    ? 'bg-[#161412] text-white' 
                    : 'text-[#4A4640] hover:bg-[#F7F5F0] hover:text-[#161412]'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-[#D8D2C5] text-[10px] text-[#8A8270]">
          Active Admin: <span className="font-bold text-[#161412]">{user?.name}</span>
        </div>
      </aside>

      {/* Main Admin Content Container */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Mobile Header indicator */}
        <div className="md:hidden border-b border-[#D8D2C5] bg-white px-6 py-4 flex justify-between items-center">
          <span className="font-serif italic text-lg font-semibold text-[#161412]">Atelier Admin</span>
          <div className="flex gap-2">
            {menuItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`p-1.5 border rounded-sm ${pathname === item.path ? 'bg-[#161412] text-white border-[#161412]' : 'border-[#D8D2C5] text-[#8A8270]'}`}
                title={item.name}
              >
                {item.icon}
              </Link>
            ))}
          </div>
        </div>

        <main className="flex-1 px-6 md:px-10 py-8 md:py-12 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
