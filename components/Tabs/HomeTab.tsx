'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  GraduationCap, 
  Users, 
  BookOpen, 
  Award, 
  Globe, 
  Clock, 
  MapPin, 
  BookMarked,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  CalendarDays,
  Flame,
  Globe2,
  Play
} from 'lucide-react';
import { WebsiteData } from '@/lib/types';
import HeroCarousel from '@/components/Home/HeroCarousel';

interface HomeTabProps {
  data: WebsiteData;
  setActiveTab: (tab: string) => void;
}

export default function HomeTab({ data, setActiveTab }: HomeTabProps) {
  const [isDeanModalOpen, setIsDeanModalOpen] = React.useState(false);

  return (
    <div id="home-tab-container" className="space-y-16 max-w-7xl mx-auto px-4 md:px-6">
      
      {/* 1. Interactive Hero Carousel Component */}
      <HeroCarousel onCtaClick={setActiveTab} />

      {/* 2. Bento Stats & Metrics Dashboard */}
      <section id="numbers-section" className="space-y-4">
        <div className="text-center md:text-left space-y-1">
          <span className="text-[10px] font-black text-brand-secondary uppercase tracking-widest">Office of International Relations</span>
          <h2 className="font-sans text-xl font-black text-brand-primary uppercase tracking-tight">OIR Growth Indicators</h2>
        </div>
        
        <div className="grid grid-cols-5 gap-1.5 sm:gap-4">
          {data.stats.map((stat, idx) => (
            <div 
              key={stat.id} 
              className="bg-[#fcfbf9] border border-slate-200/80 rounded-xl p-2 sm:p-4 shadow-md shadow-slate-300/60 hover:shadow-lg hover:shadow-slate-300/80 transition-all duration-300 flex flex-col justify-between min-h-[70px] sm:min-h-[100px] relative overflow-hidden group"
            >
              <div className="absolute right-[-20px] bottom-[-20px] w-14 h-14 bg-brand-primary/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-300" />
              <span className="text-[7px] sm:text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-tight">{stat.label}</span>
              <div className="text-base sm:text-2xl md:text-3xl font-black tracking-tight text-brand-primary mt-0.5 sm:mt-1">
                {stat.value}<span className="text-brand-secondary font-bold text-xs sm:text-xl">{stat.suffix}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Restructured Two-Column Dashboard (Dean's Portal & Hub Portals) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Dean's Message with Modern Offset Canvas Design */}
        <div className="lg:col-span-5 bg-[#fcfbf9] border border-slate-200/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-md shadow-slate-300/60 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100/40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-1 text-[10px] font-black text-brand-secondary uppercase tracking-widest">
              <Bookmark className="w-3.5 h-3.5" /> Leadership Address
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-100 shadow-sm bg-slate-100 flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={data.deanMessage.photo} 
                  alt={data.deanMessage.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-sans font-extrabold text-sm text-brand-primary uppercase tracking-tight">
                  {data.deanMessage.name}
                </h4>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  {data.deanMessage.designation}
                </p>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed font-light italic border-l-2 border-brand-accent pl-4 py-1">
              &ldquo;{data.deanMessage.welcomeText}&rdquo;
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-50">
            <button 
              onClick={() => setIsDeanModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider shadow-2xs hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              Read Full Vision Statement <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column: IISER Kolkata Video Showcase */}
        <div className="lg:col-span-7 bg-[#fcfbf9] border border-slate-200/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-md shadow-slate-300/60 relative overflow-hidden h-full">
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100/40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4 relative z-10 w-full flex flex-col h-full justify-between">
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[10px] font-black text-brand-secondary uppercase tracking-widest">
                <Play className="w-3.5 h-3.5 text-brand-secondary fill-brand-secondary/20" /> Campus & Academic Insights
              </span>
              <h2 className="font-sans text-xl font-black text-brand-primary uppercase tracking-tight">IISER Kolkata Showcase</h2>
            </div>
            
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 mt-4 flex-1 min-h-[280px]">
              <iframe
                src="https://www.youtube.com/embed/YfS7E0t7nGw"
                title="IISER Kolkata Campus Showcase"
                className="absolute top-0 left-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>

      </section>

      {/* 4. Beautifully Structured Highlights (Latest Announcements & Upcoming Events) */}
      <section id="highlights-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-slate-100 pt-12">
        
        {/* Latest Announcements Dashboard Widget (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-brand-secondary uppercase tracking-widest">Office Broadcasts</span>
            <h3 className="font-sans text-xl font-black text-brand-primary uppercase tracking-tight">Latest Announcements</h3>
          </div>
          
          <div className="space-y-4">
            {data.news.map((item) => (
              <div 
                key={item.id} 
                className="p-5 bg-[#fcfbf9] border border-slate-200/80 rounded-2xl shadow-md shadow-slate-300/60 hover:shadow-lg hover:shadow-slate-300/80 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-brand-primary">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 font-light leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Events Dashboard Widget (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-brand-secondary uppercase tracking-widest">Academic Engagements</span>
            <h3 className="font-sans text-xl font-black text-brand-primary uppercase tracking-tight">Featured Events</h3>
          </div>
          
          <div className="space-y-4">
            {data.events.filter(e => !e.isPast).slice(0, 2).map((evt) => (
              <div 
                key={evt.id} 
                className="p-5 bg-[#fcfbf9] border border-slate-200/80 rounded-2xl shadow-md shadow-slate-300/60 hover:shadow-lg hover:shadow-slate-300/80 transition-all duration-200 flex gap-4"
              >
                {/* Custom calendar display block */}
                <div className="flex-shrink-0 flex flex-col items-center justify-center bg-brand-primary/5 border border-brand-primary/10 rounded-xl p-3 text-center min-w-[70px] h-[80px]">
                  <span className="text-[9px] font-black text-brand-secondary uppercase tracking-widest">
                    {new Date(evt.date).toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                  <span className="text-2xl font-black text-brand-primary">
                    {new Date(evt.date).getDate()}
                  </span>
                </div>
                
                <div className="space-y-2 flex-1 min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded bg-brand-accent/20 text-brand-primary text-[8px] font-black uppercase tracking-wider">
                    {evt.category}
                  </span>
                  <h4 className="font-bold text-xs text-brand-primary leading-snug truncate">
                    {evt.title}
                  </h4>
                  <div className="flex flex-col gap-1 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1 font-medium"><Clock className="w-3.5 h-3.5 text-slate-400" /> {evt.time || 'TBA'}</span>
                    <span className="flex items-center gap-1 font-medium"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {evt.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Dean Message Modal */}
      <AnimatePresence>
        {isDeanModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDeanModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-[#fcfbf9] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto z-10 p-6 md:p-8 border border-slate-200"
            >
              <div className="flex justify-between items-start border-b border-slate-200 pb-4 mb-6">
                <div>
                  <h3 className="font-sans font-black text-lg text-brand-primary uppercase tracking-tight">
                    Dean&apos;s Message & Vision
                  </h3>
                  <p className="text-[10px] text-brand-secondary font-black uppercase tracking-wider">
                    Office of International Relations, IISER Kolkata
                  </p>
                </div>
                <button 
                  onClick={() => setIsDeanModalOpen(false)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-bold">✕</span>
                </button>
              </div>

              <div className="space-y-6 text-slate-600 text-xs md:text-sm leading-relaxed font-light">
                <div className="flex items-center gap-4 p-4 bg-brand-primary/5 rounded-2xl border border-brand-primary/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={data.deanMessage.photo} 
                    alt={data.deanMessage.name} 
                    className="w-16 h-16 rounded-full object-cover border border-brand-primary/20 shadow-xs"
                  />
                  <div>
                    <h4 className="font-sans font-bold text-sm text-brand-primary">{data.deanMessage.name}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{data.deanMessage.designation}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h5 className="font-bold text-brand-primary flex items-center gap-2 text-xs uppercase tracking-widest text-brand-secondary">
                    <BookMarked className="w-4 h-4 text-brand-secondary" /> Welcome Address
                  </h5>
                  <p className="italic bg-white p-4 rounded-xl border-l-4 border-brand-secondary font-medium text-slate-700">
                    &ldquo;{data.deanMessage.welcomeText}&rdquo;
                  </p>
                </div>

                <div className="space-y-3">
                  <h5 className="font-bold text-brand-primary flex items-center gap-2 text-xs uppercase tracking-widest text-brand-secondary">
                    <Globe className="w-4 h-4 text-brand-secondary" /> Vision & Strategic Roadmap
                  </h5>
                  <p>{data.deanMessage.visionText}</p>
                  <p>
                    Through strategic partnerships, we seek to raise the international profile of IISER Kolkata, foster a globally inclusive campus culture, and provide our young research-scholars with unparalleled opportunities to address international challenges in biological, chemical, earth, mathematical, and physical sciences.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setIsDeanModalOpen(false)}
                  className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Close Message
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
