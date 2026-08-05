'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';

export interface CarouselSlide {
  id: string;
  image: string;
  tag: string;
  title: string;
  description: string;
  ctaText?: string;
  ctaTab?: string;
}

export interface HeroCarouselProps {
  images?: string[];
  slides?: CarouselSlide[];
  autoPlayInterval?: number;
  onCtaClick?: (tab: string) => void;
}

const DEFAULT_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-1',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/IISER_Kolkata_Entrance.jpg',
    tag: 'IISER Kolkata Global Campus',
    title: 'Pioneering Global Scientific Excellence',
    description: 'Fostering world-class research and academic collaboration across international borders through strategic global partnerships.',
    ctaText: 'Explore Collaborations',
    ctaTab: 'collaborations'
  },
  {
    id: 'slide-2',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Full_view_of_main_building,_IISER_Pune.jpg',
    tag: 'Advanced Scientific Facilities',
    title: 'Cutting-Edge Frontier Research',
    description: 'Empowering young scholars and international scientists with state-of-the-art laboratories and interdisciplinary research infrastructure.',
    ctaText: 'Our Mandate & Vision',
    ctaTab: 'about'
  },
  {
    id: 'slide-3',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rungta_College_International_Students.jpg',
    tag: 'International Student Mobility',
    title: 'Diverse & Inclusive Academic Community',
    description: 'Welcoming scholars from around the globe to participate in exchange programs, joint research projects, and cultural immersion.',
    ctaText: 'Events & Activities',
    ctaTab: 'activities'
  },
  {
    id: 'slide-4',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/IISER_TVM_aerial_view.jpg',
    tag: 'Bilateral MoUs & Partnerships',
    title: 'Global Academic & Research Alliances',
    description: 'Establishing active Memorandums of Understanding with top-tier universities and institutes worldwide for joint degrees and faculty exchange.',
    ctaText: 'Active Bilateral MoUs',
    ctaTab: 'collaborations'
  },
  {
    id: 'slide-5',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iiser_Mohali_campus.jpg',
    tag: 'Symposia & Global Conferences',
    title: 'Hosting International Scientific Dialogues',
    description: 'Bringing together world leaders, Nobel laureates, and researchers to address critical global scientific challenges.',
    ctaText: 'Upcoming Symposia',
    ctaTab: 'events'
  }
];

export default function HeroCarousel({
  images,
  slides: customSlides,
  autoPlayInterval = 5000,
  onCtaClick
}: HeroCarouselProps) {
  // If image array is provided directly, map it to slides structure
  const activeSlides: CarouselSlide[] = React.useMemo(() => {
    if (customSlides && customSlides.length > 0) {
      return customSlides;
    }
    if (images && images.length > 0) {
      return images.map((imgUrl, idx) => ({
        id: `image-slide-${idx}`,
        image: imgUrl,
        tag: DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].tag,
        title: DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].title,
        description: DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].description,
        ctaText: DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].ctaText,
        ctaTab: DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].ctaTab
      }));
    }
    return DEFAULT_SLIDES;
  }, [images, customSlides]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play interval
  useEffect(() => {
    if (!isAutoPlaying || activeSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [isAutoPlaying, activeSlides.length, autoPlayInterval]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const current = activeSlides[currentSlide] || activeSlides[0];

  return (
    <section 
      id="hero-carousel-section" 
      className="relative overflow-hidden rounded-3xl bg-slate-950 text-white min-h-[480px] md:min-h-[520px] flex items-center shadow-xl border border-slate-800 group"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Carousel Background Images with Fade & Scale Transition */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Background Image */}
          <img 
            src={current.image} 
            alt={current.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Gradient Overlays for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40" />
        </motion.div>
      </AnimatePresence>

      {/* Ambient background glow */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none z-10" />

      {/* Hero Content Overlay */}
      <div className="relative z-10 w-full px-8 py-16 md:px-16 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Hero Left: Animated Slide Content */}
        <div className="max-w-2xl space-y-5 text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-brand-accent/20 border border-brand-accent/40 text-brand-accent text-[11px] font-black uppercase tracking-widest rounded-full backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" /> {current.tag}
              </div>
              
              <h1 className="font-sans text-3xl md:text-5xl font-black tracking-tight leading-tight text-white uppercase drop-shadow-sm">
                {current.title}
              </h1>
              
              <p className="text-sm md:text-base text-slate-200 font-light leading-relaxed max-w-xl drop-shadow-xs">
                {current.description}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-3">
                {current.ctaText && (
                  <button 
                    onClick={() => onCtaClick && current.ctaTab && onCtaClick(current.ctaTab)}
                    className="px-6 py-3 bg-brand-accent hover:bg-white text-slate-950 font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer text-[11px] uppercase tracking-wider whitespace-nowrap flex items-center gap-2"
                  >
                    {current.ctaText} <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                <button 
                  onClick={() => onCtaClick && onCtaClick('about')}
                  className="px-6 py-3 border border-slate-600 hover:border-slate-300 bg-slate-900/60 backdrop-blur-md text-slate-200 hover:text-white font-bold rounded-lg transition-all duration-300 cursor-pointer text-[11px] uppercase tracking-wider whitespace-nowrap"
                >
                  About OIR Office
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hero Right: Slide Selector Card & Controls */}
        <div className="hidden lg:flex flex-col items-end gap-4 w-80 z-20">
          <div className="w-full bg-slate-900/80 border border-slate-700/80 rounded-2xl p-5 backdrop-blur-md relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-black tracking-widest text-brand-accent uppercase">
                Slide {currentSlide + 1} of {activeSlides.length}
              </span>
              <button 
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="p-1 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[10px]"
                title={isAutoPlaying ? "Pause Auto-play" : "Start Auto-play"}
              >
                {isAutoPlaying ? <Pause className="w-3.5 h-3.5 text-brand-accent" /> : <Play className="w-3.5 h-3.5 text-slate-400" />}
                <span className="text-[9px] uppercase font-bold">{isAutoPlaying ? 'Live' : 'Paused'}</span>
              </button>
            </div>

            {/* Slide Thumbnail Preview List */}
            <div className="space-y-2">
              {activeSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-full text-left p-2 rounded-lg transition-all duration-200 flex items-center gap-3 cursor-pointer border ${
                    currentSlide === idx 
                      ? 'bg-brand-accent/15 border-brand-accent text-white' 
                      : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <div className="w-10 h-7 rounded overflow-hidden flex-shrink-0 border border-slate-700">
                    <img src={slide.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[11px] font-bold truncate leading-tight flex-1">
                    {slide.tag}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Carousel Navigation Arrows */}
      <button 
        onClick={handlePrevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-950/60 hover:bg-brand-accent hover:text-slate-950 text-white border border-slate-700 backdrop-blur-md transition-all duration-200 cursor-pointer shadow-lg opacity-80 group-hover:opacity-100"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button 
        onClick={handleNextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-950/60 hover:bg-brand-accent hover:text-slate-950 text-white border border-slate-700 backdrop-blur-md transition-all duration-200 cursor-pointer shadow-lg opacity-80 group-hover:opacity-100"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Carousel Bottom Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-slate-800/80">
        {activeSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentSlide === idx 
                ? 'w-7 bg-brand-accent' 
                : 'w-2 bg-slate-600 hover:bg-slate-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
