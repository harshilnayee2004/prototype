'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserRole } from '../../context/UserRoleContext';
import Link from 'next/link';
import { UserPlus, AlertCircle } from 'lucide-react';

const STATE_LIST = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];
const BIZ_TYPES = ['Retailer', 'Distributor', 'Wholesaler', 'Other'];

export default function RegisterPage() {
  const router = useRouter();
  const { registerUser } = useUserRole();

  const [form, setForm] = useState({
    name: '',
    companyName: '',
    email: '',
    password: '',
    mobile: '',
    city: '',
    state: 'Gujarat',
    gstNumber: '',
    businessType: 'Retail Showroom Owner'
  });
  const [registeredSuccess, setRegisteredSuccess] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const res = await registerUser(form);
    setSubmitting(false);

    if (res.success) {
      setRegisteredSuccess(true);
    } else {
      setError(res.error);
    }
  };

  if (registeredSuccess) {
    return (
      <div className="bg-[#F7F5F0] min-h-[80vh] px-6 py-12 md:py-16 flex items-center justify-center font-sans">
        <div className="w-full max-w-md bg-white border border-[#D8D2C5] p-8 rounded-sm text-center space-y-6 shadow-sm">
          <div className="w-16 h-16 bg-[#8A6F3F]/10 text-[#8A6F3F] rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" className="text-[#8A6F3F]" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <div className="space-y-2">
            <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
              Application Submitted
            </span>
            <h2 className="font-serif italic text-2xl text-[#161412] font-semibold">
              Account Pending Approval
            </h2>
            <p className="text-xs text-[#8A8270] leading-relaxed pt-2">
              Your dealer registration request has been successfully recorded. 
              To maintain B2B integrity, our administrators manually verify all business applications.
            </p>
          </div>

          <div className="p-4 bg-[#F7F5F0] border border-[#D8D2C5]/50 text-left text-xs space-y-2 rounded-xs">
            <div className="flex justify-between">
              <span className="text-[#8A8270]">Company:</span>
              <span className="font-bold text-[#161412]">{form.companyName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8A8270]">Representative:</span>
              <span className="font-bold text-[#161412]">{form.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8A8270]">Status:</span>
              <span className="font-bold text-[#8A6F3F]">Pending Vetting Approval</span>
            </div>
          </div>

          <p className="text-[10px] text-[#8A8270]">
            You will receive a mobile confirmation once your profile is vetted. 
            For expedited access, please contact Yash Ornaments support.
          </p>

          <div className="pt-2">
            <Link
              href="/login"
              className="w-full inline-flex items-center justify-center h-11 border border-[#161412] text-[#161412] hover:bg-[#161412] hover:text-white text-xs uppercase tracking-widest font-semibold transition-colors duration-300 rounded-sm"
            >
              Return to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5F0] min-h-[80vh] px-6 py-12 md:py-16 flex items-center justify-center font-sans">
      <div className="w-full max-w-lg bg-white border border-[#D8D2C5] p-6 md:p-8 rounded-sm text-left">
        
        <div className="text-center mb-6">
          <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#8A6F3F] font-bold">
            Onboard Partner Account
          </span>
          <h2 className="font-serif italic text-2xl md:text-3xl text-[#161412] mt-1 font-semibold">
            Dealer Onboarding
          </h2>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2 rounded-sm">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Dealer Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Company / Showroom Name</label>
              <input
                type="text"
                required
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Mobile Number</label>
              <input
                type="tel"
                required
                placeholder="10-digit number"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Business Type</label>
              <select
                value={form.businessType}
                onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-2 text-xs"
              >
                {BIZ_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">City</label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">State</label>
              <select
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-2 text-xs"
              >
                {STATE_LIST.map(st => <option key={st} value={st}>{st}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">GSTIN Number (Optional)</label>
            <input
              type="text"
              placeholder="15-digit GST registration"
              value={form.gstNumber}
              onChange={(e) => setForm({ ...form, gstNumber: e.target.value })}
              className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 h-11 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs uppercase tracking-widest font-semibold transition-colors duration-300 rounded-sm pt-1"
          >
            <UserPlus size={14} />
            {submitting ? 'Registering...' : 'Register Dealer Account'}
          </button>
        </form>

        <div className="mt-6 border-t border-[#D8D2C5]/50 pt-4 text-center">
          <p className="text-xs text-[#8A8270]">
            Already have an onboarded account?{' '}
            <Link href="/login" className="text-[#8A6F3F] hover:underline font-bold">
              Sign In Here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
