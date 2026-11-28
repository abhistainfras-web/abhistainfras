import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, ArrowRight, MessageSquare, Instagram, Facebook, Linkedin } from 'lucide-react';
import { COMPANY_INFO, PROPERTIES } from '../data/properties';

export default function BrandFooter({ onOpenVisitModal }) {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inquiryPhone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setInquiryName('');
      setInquiryPhone('');
    }, 4000);
  };

  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quick Inquiry Callout Bar */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[#FDB813] text-xs font-bold uppercase tracking-widest">
              Direct Developer Desk
            </span>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Request a Master Layout CAD & Verified Cost Sheet
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Get authentic survey sketches, legal link documents, and price breakdown delivered to your WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="p-4 rounded-xl bg-slate-800 border border-[#FDB813]/40 text-slate-100 text-sm font-semibold flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FDB813]" />
                Thank you! Our Madhapur desk advisor will call you within 15 minutes.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#FDB813] flex-1"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number (+91)"
                  value={inquiryPhone}
                  onChange={(e) => setInquiryPhone(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#FDB813] flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#FDB813] hover:bg-amber-400 text-slate-950 font-bold text-xs tracking-wider uppercase transition-colors whitespace-nowrap shadow-sm"
                >
                  Request Kit
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4 Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info & Address (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl p-3.5 sm:p-4 inline-block shadow-lg">
              <img
                src="/assets/abhista/abhista-logo.png"
                alt="abhista infras"
                className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
              />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Excellence in gated layouts, luxury villas, and organic farm lands across Hyderabad and Bengaluru. Clear titles, Vedic Vaastu compliance, and complete backward integration.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FDB813] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.address}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#FDB813] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-[#FDB813] transition-colors font-semibold">
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#FDB813] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Mon – Sat: 9:30 AM – 7:00 PM (Sunday Site Visits Open)</span>
              </div>
            </div>

            {/* Official Social Media Channels */}
            <div className="pt-3 border-t border-slate-800">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#FDB813] block mb-2.5">
                Official Social Channels
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={COMPANY_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#FDB813] hover:text-slate-950 text-slate-300 flex items-center justify-center transition-colors border border-slate-700 shadow-sm"
                  title="Follow Abhista Infras on Instagram"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#FDB813] hover:text-slate-950 text-slate-300 flex items-center justify-center transition-colors border border-slate-700 shadow-sm"
                  title="Follow Abhista Infras on Facebook"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#FDB813] hover:text-slate-950 text-slate-300 flex items-center justify-center transition-colors border border-slate-700 shadow-sm"
                  title="Connect with Abhista Infras on LinkedIn"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Projects Portfolio (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FDB813]">
              Projects Portfolio
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/ongoing-projects?city=hyderabad" className="hover:text-white transition-colors flex items-center justify-between">
                  <span className="font-semibold text-slate-200">Ongoing Projects</span>
                  <span className="text-[10px] text-[#FDB813]">Arrjava &amp; Oak Tree</span>
                </Link>
              </li>
              <li>
                <Link to="/completed-projects?city=hyderabad" className="hover:text-white transition-colors flex items-center justify-between">
                  <span className="font-semibold text-slate-200">Completed Benchmarks</span>
                  <span className="text-[10px] text-emerald-400">Orchid, Aurum &amp; Florance</span>
                </Link>
              </li>
              <li>
                <Link to="/upcoming-projects?city=bengaluru" className="hover:text-white transition-colors flex items-center justify-between">
                  <span className="font-semibold text-slate-200">Upcoming Projects</span>
                  <span className="text-[10px] text-blue-400">Polam &amp; Serene Villas</span>
                </Link>
              </li>
              <li>
                <Link to="/completed-projects?city=bengaluru" className="hover:text-white transition-colors flex items-center justify-between">
                  <span className="font-semibold text-slate-200">Bengaluru Delivered</span>
                  <span className="text-[10px] text-slate-500">7 Landmarks</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Pages & Corridors (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FDB813]">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/interactive-studio" className="hover:text-[#FDB813] transition-colors">
                  Interactive Studio
                </Link>
              </li>
              
              <li>
                <Link to="/about" className="hover:text-white transition-colors">Our Legacy (Since 2016)</Link>
              </li>
              <li>
                <Link to="/corridors" className="hover:text-white transition-colors">Growth Corridors</Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-white transition-colors">ROI Calculator</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Contact Madhapur HQ</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Action & WhatsApp (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Direct Contact
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Plan your weekend layout inspection with direct developer assistance from our Madhapur HQ.
            </p>

            <button
              onClick={() => onOpenVisitModal(null)}
              className="w-full py-3 rounded-xl bg-[#FDB813] hover:bg-[#e6a50e] text-slate-950 font-bold text-xs tracking-wider uppercase transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>Book Free Site Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="https://wa.me/917075528334?text=Hello%20Abhista%20Infra,%20I%20am%20interested%20in%20your%20ventures."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl border border-emerald-700/60 hover:bg-emerald-950 text-emerald-400 font-semibold text-xs tracking-wide flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Abhista Infras. All rights reserved.
          </p>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <a href={COMPANY_INFO.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#FDB813] transition-colors flex items-center gap-1.5" title="Instagram">
              <Instagram className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <span>•</span>
            <a href={COMPANY_INFO.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#FDB813] transition-colors flex items-center gap-1.5" title="Facebook">
              <Facebook className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Facebook</span>
            </a>
            <span>•</span>
            <a href={COMPANY_INFO.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FDB813] transition-colors flex items-center gap-1.5" title="LinkedIn">
              <Linkedin className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
          <div className="flex items-center gap-6 text-[11px]">
            <span>HMDA & DTCP Approved</span>
            <span>•</span>
            <span>RERA Registered</span>
            <span>•</span>
            <span>100% Legal Clearances</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
