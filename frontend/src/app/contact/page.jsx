'use client';

import React, { useState } from 'react';
import { CONTACT } from '../../config/contact';
import ScrollReveal from '../../components/ScrollReveal';
import { MessageSquare, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, send details to backend
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', company: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-10 md:py-16 font-sans">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-8 mb-12">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Private Dealer Portal
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-[#161412] mt-1 select-none">
              Atelier <span className="italic font-light">Contact</span>
            </h1>
            <p className="font-sans text-xs text-[#8A8270] max-w-md mt-2">
              Reach out to our B2B wholesale desks for catalog pricing or onboarding approvals.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* A. LEFT SIDE: DETAILS */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal>
              <div className="space-y-6">
                <h3 className="font-serif italic text-2xl text-[#161412] font-semibold">
                  Get in touch
                </h3>
                <p className="text-sm text-[#4A4640] leading-relaxed">
                  Registered jewellers, gold merchants, and distributors are welcome to request custom gold ornament ranges. Use details below to contact our Ahmedabad head desk.
                </p>
              </div>

              <div className="space-y-6 pt-6 border-t border-[#D8D2C5]/60">
                <div className="flex gap-4 items-start">
                  <MapPin className="text-[#8A6F3F] mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-[#161412] font-bold">Main Atelier</h4>
                    <p className="text-xs text-[#4A4640] mt-1 leading-relaxed">
                      {CONTACT.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Phone className="text-[#8A6F3F] mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-[#161412] font-bold">Call / WhatsApp</h4>
                    <p className="text-xs text-[#4A4640] mt-1">
                      {CONTACT.displayWhatsapp}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <MessageSquare className="text-[#8A6F3F] mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-[#161412] font-bold">Order Queries</h4>
                    <a 
                      href={`https://wa.me/${CONTACT.whatsappNumber}?text=Hello%20Yash%20Ornaments`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#25D366] font-semibold hover:underline block mt-1"
                    >
                      Start B2B Chat &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* B. RIGHT SIDE: FORM */}
          <div className="lg:col-span-7 bg-white border border-[#D8D2C5] p-6 md:p-8 rounded-sm">
            <ScrollReveal delay={100}>
              <h3 className="font-serif italic text-xl text-[#161412] font-semibold mb-6">
                Send a Message
              </h3>

              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center justify-center gap-3">
                  <CheckCircle className="text-green-500" size={48} />
                  <span className="font-serif italic text-lg text-[#161412]">Message Sent!</span>
                  <p className="text-xs text-[#8A8270] max-w-sm">
                    We will review your inquiry details and get back to your dealer account within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Your Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Company Name</label>
                      <input
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full h-10 border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] px-3 text-xs"
                      />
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
                    <label className="text-[10px] uppercase tracking-wider text-[#8A8270] font-bold">Message / Inquiry Details</label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-[#D8D2C5] focus:outline-none focus:border-[#8A6F3F] p-3 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 h-11 bg-[#161412] hover:bg-[#8A6F3F] text-white text-xs uppercase tracking-widest font-semibold transition-colors duration-300 rounded-sm"
                  >
                    <Send size={14} />
                    Send Inquiry
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>

        </div>

      </div>
    </div>
  );
}
