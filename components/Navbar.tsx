'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Search, 
  Globe2, 
  Lock, 
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';


interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSearchClick: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onSearchClick }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us & Roles' },
    { id: 'collaborations', label: 'Collaborations' },
    { id: 'people', label: 'People' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Top Academic bar */}
      <div className="bg-brand-primary text-white text-[10px] md:text-xs py-1.5 px-4 md:px-8 font-bold border-b border-white/5 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          {/* Mock Emblem Symbol */}
          <Globe2 className="w-3.5 h-3.5 text-brand-accent animate-spin-slow shrink-0" />
          <div className="flex flex-col leading-normal">
            <span className="tracking-wide">INDIAN INSTITUTE OF SCIENCE EDUCATION AND RESEARCH KOLKATA</span>
            <span className="text-[9px] md:text-[10px] text-slate-300 font-medium mt-0.5">भारतीय विज्ञान शिक्षा एवं अनुसंधान संस्थान, कोलकाता</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://iiserkol.ac.in" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">
            Main Website
          </a>
          <span>|</span>
          <button 
            onClick={() => handleNavClick('admin')}
            className={`hover:text-brand-accent transition-colors flex items-center gap-1 cursor-pointer font-extrabold ${activeTab === 'admin' ? 'text-brand-accent' : ''}`}
          >
            <Lock className="w-3 h-3" /> Admin Portal
          </button>
        </div>
      </div>

      {/* Main Navigation Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Branding Logo & Title */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div>
                <h1 className="font-sans font-bold text-sm md:text-base text-brand-primary leading-none tracking-tight uppercase group-hover:text-brand-secondary transition-colors">
                  Office of International Relations
                </h1>
                <p className="text-[10px] text-brand-secondary font-semibold tracking-widest uppercase mt-1">
                  IISER KOLKATA
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all duration-200 cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-brand-primary/5 text-brand-primary shadow-2xs font-extrabold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-brand-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              {/* Admin Console Shortcut */}
              <button
                onClick={() => handleNavClick('admin')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1 border border-brand-primary/10 ${
                  activeTab === 'admin'
                    ? 'bg-brand-primary text-white font-extrabold'
                    : 'bg-brand-primary/5 text-brand-primary hover:bg-brand-primary/10'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> CMS
              </button>

              {/* Search Toggle button */}
              <button 
                onClick={onSearchClick}
                className="p-2 text-slate-500 hover:text-brand-primary hover:bg-slate-100 rounded-lg transition-all cursor-pointer ml-1"
                title="Global Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </nav>

            {/* Mobile Navigation controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button 
                onClick={onSearchClick}
                className="p-2 text-slate-500 hover:text-brand-primary rounded-lg cursor-pointer"
                title="Global Search"
              >
                <Search className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-slate-600 hover:text-brand-primary rounded-lg cursor-pointer"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-slate-100 bg-white overflow-hidden shadow-inner"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
                      activeTab === item.id
                        ? 'bg-brand-primary/5 text-brand-primary font-extrabold shadow-3xs'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                
                <button
                  onClick={() => handleNavClick('admin')}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border border-slate-100 mt-2 ${
                    activeTab === 'admin'
                      ? 'bg-brand-primary text-white font-extrabold'
                      : 'bg-brand-primary/5 text-brand-primary'
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4" /> Administrative CMS Dashboard
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
