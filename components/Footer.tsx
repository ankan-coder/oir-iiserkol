'use client';

import * as React from 'react';
import { Globe2, Mail, Phone, MapPin, Milestone, ExternalLink } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#020D1A] text-slate-300 border-t border-slate-800/60 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* Core footer layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & Ministry of Education (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="font-sans font-bold text-sm uppercase tracking-wider text-white">
                  Office of International Relations
                </h3>
                <p className="text-[10px] text-brand-accent font-bold uppercase tracking-widest mt-1">
                  IISER KOLKATA
                </p>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              An autonomous premier institute established in 2006 by the Ministry of Education, Government of India, promoting high-caliber scientific learning and research collaborations universally.
            </p>

            <div className="flex items-center gap-3 pt-2 text-[10px] font-semibold text-slate-500">
              <span className="flex items-center gap-1"><Globe2 className="w-3.5 h-3.5" /> India-Global science hub</span>
              <span>•</span>
              <span className="text-brand-accent hover:underline cursor-pointer" onClick={() => setActiveTab('admin')}>Admin Lock</span>
            </div>
          </div>

          {/* Col 2: Useful Links (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider border-b border-slate-800 pb-2">
              International Portals
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Strategic Overview', tab: 'about' },
                { label: 'International Collaborations', tab: 'collaborations' },
                { label: 'Official OIR Team', tab: 'people' },
                { label: 'Liaison & Enquiries', tab: 'contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => setActiveTab(link.tab)}
                    className="hover:text-brand-accent text-slate-400 font-medium transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Liaison Info (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider border-b border-slate-800 pb-2">
              Official Liaison
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-brand-accent flex-shrink-0 mt-0.5" />
                <span>Mohanpur, West Bengal - 741246, India</span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="w-4.5 h-4.5 text-brand-accent flex-shrink-0 mt-0.5" />
                <a href="mailto:doiro@iiserkol.ac.in" className="hover:text-white transition-colors">
                  doiro@iiserkol.ac.in
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone className="w-4.5 h-4.5 text-brand-accent flex-shrink-0 mt-0.5" />
                <span>+91-33-6136 0000 (Ext-1191)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Sub-footer bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
          <div className="text-center md:text-left">
            &copy; {currentYear} Indian Institute of Science Education and Research Kolkata. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <span>WCAG 2.1 Level AA Compliant</span>
            <span>•</span>
            <span>Security Secured</span>
            <span>•</span>
            <a href="https://iiserkol.ac.in" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
              IISER-K HOME <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
