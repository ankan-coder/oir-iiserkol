'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Calendar, X, ZoomIn } from 'lucide-react';
import { WebsiteData, GalleryItem } from '@/lib/types';

interface GalleryTabProps {
  data: WebsiteData;
}

export default function GalleryTab({ data }: GalleryTabProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [activePhoto, setActivePhoto] = React.useState<GalleryItem | null>(null);

  const categories = ['All', ...Array.from(new Set(data.gallery.map(item => item.category)))];

  const filteredGallery = selectedCategory === 'All'
    ? data.gallery
    : data.gallery.filter(item => item.category === selectedCategory);

  return (
    <div id="gallery-tab-container" className="space-y-10">
      {/* Page Title */}
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <h1 className="font-display text-3xl font-bold text-brand-primary">Photo Gallery</h1>
        <p className="text-sm text-slate-500">A visual chronicle of historic visits, collaborative signing ceremonies, and student experiences abroad.</p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-brand-primary text-white shadow-xs'
                : 'bg-white hover:bg-slate-50 border border-slate-200 text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGallery.map((photo) => (
          <motion.div 
            key={photo.id}
            layoutId={`photo-card-${photo.id}`}
            className="group bg-white rounded-xl overflow-hidden border border-slate-100 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer"
            onClick={() => setActivePhoto(photo)}
          >
            {/* Image display */}
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={photo.image} 
                alt={photo.title} 
                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
              />
              {/* Hover Overlay Zoom Indicator */}
              <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="p-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-sm text-brand-primary">
                  <ZoomIn className="w-5 h-5" />
                </span>
              </div>
            </div>

            {/* Info Footer */}
            <div className="p-4 space-y-1">
              <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider block">
                {photo.category}
              </span>
              <h4 className="font-bold text-sm text-brand-primary leading-tight line-clamp-1">
                {photo.title}
              </h4>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium pt-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{photo.date}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePhoto(null)}
              className="absolute inset-0 bg-slate-900/95 backdrop-blur-xs"
            />
            
            <motion.div 
              layoutId={`photo-card-${activePhoto.id}`}
              className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-full overflow-hidden z-10 flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-brand-dark flex items-center justify-center">
                {/* Close Button overlay */}
                <button 
                  onClick={() => setActivePhoto(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-900/70 hover:bg-slate-900 text-white rounded-full transition-all cursor-pointer z-20 shadow-md"
                >
                  <X className="w-5 h-5" />
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={activePhoto.image} 
                  alt={activePhoto.title} 
                  className="object-contain w-full h-full max-h-[70vh]"
                />
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-extrabold text-brand-secondary bg-brand-secondary/5 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {activePhoto.category}
                    </span>
                    <h3 className="font-display font-bold text-xl text-brand-primary mt-2">
                      {activePhoto.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-white border border-slate-200 py-1.5 px-3 rounded-lg shadow-2xs">
                    <Calendar className="w-4 h-4 text-slate-400" /> Date: {activePhoto.date}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
