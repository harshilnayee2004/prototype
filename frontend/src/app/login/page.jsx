'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserRole } from '../../context/UserRoleContext';
import Link from 'next/link';
import { LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { loginUser } = useUserRole();
  
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const res = await loginUser(form.email, form.password);
    setSubmitting(false);

    if (res.success) {
      router.push('/products');
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="bg-[#F7F5F0] min-h-[70vh] px-6 py-12 md:py-24 flex items-center justify-center font-sans">
      <div className="w-full max-w-md bg-white border border-[#D8D2C5] p-6 md:p-8 rounded-sm text-left">
        
        <div className="text-center mb-6">
          <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
            Private Dealer Portal
          </span>
          <h2 className="font-serif italic text-2xl md:text-3xl text-[#161412] mt-1 font-semibold">
            Atelier Sign In
          </h2>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2 rounded-sm">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="e.g. dealer@yashornaments.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full h-11 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Enter password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full h-11 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] pl-3 pr-10 text-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8270] hover:text-[#161412]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 h-11 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs uppercase tracking-widest font-semibold transition-colors duration-300 rounded-sm"
          >
            <LogIn size={14} />
            {submitting ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 border-t border-[#D8D2C5]/50 pt-4 text-center">
          <p className="text-xs text-[#8A8270]">
            <Link href="/register" className="text-[#8A6F3F] hover:underline font-bold">
              New dealer? Register
            </Link>
          </p>
          <div className="mt-4 text-[10px] bg-[#F7F5F0] p-2 text-[#8A8270] leading-relaxed rounded-xs">
            <strong>Prototype Demo Credentials:</strong><br />
            Admin: <code>admin@yashornaments.com</code> (pw: <code>yash123456</code>)<br />
            Dealer: <code>dealer@yashornaments.com</code> (pw: <code>yash123456</code>)
          </div>
        </div>

      </div>
    </div>
  );
}
