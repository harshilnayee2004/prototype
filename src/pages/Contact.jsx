import React from 'react';
import { CONTACT } from '../config/contact';
import ScrollReveal from '../components/ScrollReveal';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  const genericMsg = encodeURIComponent("Hello Yash Ornaments, I would like to make an inquiry.");
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${genericMsg}`;

  return (
    <div className="bg-[#F7F5F0] min-h-screen px-6 md:px-24 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-left border-b border-[#D8D2C5] pb-12 mb-16">
          <ScrollReveal>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6F3F]">
              Get In Touch
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-[#161412] mt-4 mb-6 leading-none">
              Bespoke <span className="italic">Inquiries</span>
            </h1>
            <p className="font-sans text-sm md:text-base text-[#4A4640] max-w-[500px] leading-relaxed">
              We welcome private viewings, collection commissions, and purchase inquiries. Connect with our studio using the details below.
            </p>
          </ScrollReveal>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start pb-20">
          
          {/* Left Block: Contact Details */}
          <div className="md:col-span-5 text-left space-y-10">
            <ScrollReveal delay={100}>
              <div className="border-b border-[#D8D2C5]/50 pb-6">
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] flex items-center gap-2 mb-3">
                  <MapPin size={12} /> The Atelier Location
                </span>
                <p className="font-serif text-xl md:text-2xl text-[#161412] leading-relaxed">
                  {CONTACT.address}
                </p>
              </div>

              <div className="border-b border-[#D8D2C5]/50 pb-6">
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] flex items-center gap-2 mb-3">
                  <Phone size={12} /> Telephone
                </span>
                <a
                  href={CONTACT.callNumberHref}
                  className="font-serif text-2xl md:text-3xl text-[#161412] hover:text-[#8A6F3F] transition-colors"
                >
                  {CONTACT.displayWhatsapp}
                </a>
                <span className="block font-sans text-xs text-[#8A8270] mt-1">
                  Available for calls Mon-Sat, 11 AM - 8 PM
                </span>
              </div>

              <div>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6F3F] flex items-center gap-2 mb-3">
                  <MessageCircle size={12} /> Instant Messenger
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 h-12 bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-transform duration-300 hover:scale-[1.02]"
                >
                  Message on WhatsApp
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Block: Minimal Call/Visit Curation Details */}
          <div className="md:col-span-6 md:col-start-7 text-left bg-white/20 border border-[#D8D2C5] p-8 md:p-12">
            <ScrollReveal delay={200}>
              <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#8A6F3F] block mb-4">
                Schedule a Visit
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-[#161412] mb-6">
                Experience the collection in <span className="italic">person.</span>
              </h3>
              <p className="font-sans text-sm text-[#4A4640] leading-relaxed mb-6">
                To maintain an exclusive and personal experience, visits to our Ahmedabad gallery are scheduled by appointment only. 
              </p>
              <p className="font-sans text-sm text-[#4A4640] leading-relaxed mb-8">
                During your private session, a dedicated consultant will guide you through our archival items, helping customize weight, stones, or design preferences to your absolute specifications.
              </p>
              
              <div className="border-t border-[#D8D2C5]/60 pt-6 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <span className="block font-sans text-[9px] uppercase tracking-wider text-[#8A8270]">
                    Email Inquiries
                  </span>
                  <a href="mailto:info@yashornaments.com" className="font-sans text-xs font-semibold text-[#161412] hover:text-[#8A6F3F] transition-colors">
                    info@yashornaments.com
                  </a>
                </div>
                <div>
                  <span className="block font-sans text-[9px] uppercase tracking-wider text-[#8A8270]">
                    Social
                  </span>
                  <span className="font-sans text-xs font-semibold text-[#161412]">
                    @yashornaments.ahmedabad
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </div>
  );
}
