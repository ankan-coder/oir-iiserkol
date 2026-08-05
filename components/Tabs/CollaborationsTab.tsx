'use client';

import * as React from 'react';
import { 
  Calendar, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Building2, 
  Globe2, 
  Milestone
} from 'lucide-react';
import { WebsiteData, MoUItem } from '@/lib/types';

interface CollaborationsTabProps {
  data: WebsiteData;
}

const getInitials = (name: string): string => {
  const parts = name.split(/\s+/).filter(p => !['of', 'and', 'the', 'École', 'for', 'de', 'society'].includes(p.toLowerCase()));
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const supplementaryMous: MoUItem[] = [
  { id: "mou-6", university: "Osaka University", country: "Japan", focusArea: "Quantum Computing & Photonics Exchange", dateSigned: "2024-11-15", durationYears: 5 },
  { id: "mou-7", university: "Nanyang Technological University", country: "Singapore", focusArea: "Advanced Materials and Energy Systems", dateSigned: "2025-02-10", durationYears: 5 },
  { id: "mou-8", university: "ETH Zurich", country: "Switzerland", focusArea: "Computational Modeling & Chemical Physics", dateSigned: "2023-10-05", durationYears: 5 },
  { id: "mou-9", university: "University of Cambridge", country: "United Kingdom", focusArea: "Astrophysics, Cosmology & Academic Seminars", dateSigned: "2025-03-20", durationYears: 5 },
  { id: "mou-10", university: "National University of Singapore", country: "Singapore", focusArea: "Molecular Biology & Structural Sciences", dateSigned: "2024-07-14", durationYears: 5 },
];

export default function CollaborationsTab({ data }: CollaborationsTabProps) {
  const allMous = React.useMemo(() => {
    const baseMous = data.mous || [];
    return [...baseMous, ...supplementaryMous];
  }, [data.mous]);

  const [startIndex, setStartIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);
  const [visibleCards, setVisibleCards] = React.useState(5);

  // Responsive column detection
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(3);
      } else {
        setVisibleCards(5);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNext = React.useCallback(() => {
    if (allMous.length === 0) return;
    setStartIndex((prev) => (prev + 1) % allMous.length);
  }, [allMous.length]);

  const handlePrev = React.useCallback(() => {
    if (allMous.length === 0) return;
    setStartIndex((prev) => (prev - 1 + allMous.length) % allMous.length);
  }, [allMous.length]);

  // Autoplay function
  React.useEffect(() => {
    if (isHovered || allMous.length <= visibleCards) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, allMous.length, visibleCards, handleNext]);

  // Infinite display window items list
  const infiniteMous = React.useMemo(() => {
    return [...allMous, ...allMous, ...allMous];
  }, [allMous]);

  return (
    <div id="collaborations-tab-container" className="space-y-12 max-w-7xl mx-auto px-4">
      {/* 2. Interactive MoUs Carousel (In the middle) */}
      <section className="space-y-6 pt-4">
        <div className="text-center space-y-2">
          <span className="text-[10px] bg-brand-accent text-brand-primary font-black uppercase tracking-widest px-2.5 py-1 rounded">
            Memorandums of Understanding (MoUs)
          </span>
          <h2 className="font-sans text-2xl font-black text-brand-primary uppercase tracking-tight">
            International Collaborations
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Browse through active high-impact science and research exchanges. Showing 5 agreements at a time.
          </p>
        </div>

        {allMous.length > 0 ? (
          <div 
            className="relative px-8 sm:px-12"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Left navigation arrow - positioned before the 1st container */}
            <button
              onClick={handlePrev}
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center hover:scale-105 active:scale-95"
              aria-label="Previous MoU"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Carousel Viewport Container */}
            <div className="overflow-hidden py-4 px-1">
              <div 
                className="flex transition-transform duration-500 ease-in-out gap-4"
                style={{
                  transform: `translateX(calc(-${startIndex} * (100% + 16px) / ${visibleCards}))`,
                }}
              >
                {infiniteMous.map((mou, index) => {
                  return (
                    <div
                      key={`${mou.id}-${index}`}
                      style={{
                        minWidth: `calc((100% - ${(visibleCards - 1) * 16}px) / ${visibleCards})`,
                        maxWidth: `calc((100% - ${(visibleCards - 1) * 16}px) / ${visibleCards})`
                      }}
                      className="bg-[#fcfbf9] border border-slate-200/80 rounded-xl p-5 shadow-md shadow-slate-300/60 hover:shadow-lg hover:shadow-slate-300/80 hover:border-brand-primary/30 transition-all duration-300 flex flex-col justify-between text-center min-h-[340px]"
                    >
                      <div>
                        {/* Circle Emblem with Initials (Distinguished Partner style) */}
                        <div className="w-12 h-12 rounded-full bg-brand-primary/5 flex items-center justify-center font-sans font-extrabold text-brand-primary text-sm mb-3 mx-auto shadow-2xs border border-brand-primary/5">
                          {getInitials(mou.university)}
                        </div>

                        {/* Name of the Institute */}
                        <h4 className="font-sans font-extrabold text-xs text-brand-primary tracking-tight line-clamp-2 min-h-[32px] flex items-center justify-center">
                          {mou.university}
                        </h4>

                        {/* Location */}
                        <p className="text-[9px] text-brand-secondary font-semibold uppercase tracking-wider mb-3 flex items-center justify-center gap-1">
                          <Globe2 className="w-3 h-3" /> {mou.country}
                        </p>

                        {/* Scope & Focus Areas */}
                        <div className="border-t border-slate-100/60 pt-3 mt-1">
                          <span className="text-[8px] font-black uppercase text-brand-secondary tracking-widest block mb-1">
                            Scope & Focus Areas
                          </span>
                          <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3 min-h-[45px] flex items-center justify-center">
                            {mou.focusArea}
                          </p>
                        </div>
                      </div>

                      {/* Signed Date & Duration Metadata */}
                      <div className="border-t border-slate-100/60 pt-3 mt-3 grid grid-cols-2 gap-2 text-left">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Signed</span>
                          </div>
                          <span className="text-[10px] font-bold text-slate-700 block whitespace-nowrap pl-4">{mou.dateSigned}</span>
                        </div>
                        <div className="space-y-0.5 border-l border-slate-100 pl-2">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Duration</span>
                          </div>
                          <span className="text-[10px] font-bold text-slate-700 block whitespace-nowrap pl-4">{mou.durationYears} Years</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right navigation arrow - positioned after the last (5th) container */}
            <button
              onClick={handleNext}
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center hover:scale-105 active:scale-95"
              aria-label="Next MoU"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Centered Pagination Indicator */}
            <div className="flex justify-center items-center mt-6">
              <div className="flex gap-1.5">
                {allMous.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setStartIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === startIndex ? 'w-6 bg-brand-primary' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-12 text-center bg-white border border-slate-100 rounded-2xl text-slate-400 space-y-2">
            <Milestone className="w-10 h-10 mx-auto text-slate-300" />
            <p className="font-semibold text-sm">No active MoUs found</p>
          </div>
        )}
      </section>
    </div>
  );
}
