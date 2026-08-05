'use client';

import * as React from 'react';
import { Search, Download, FileText, AlertCircle, Sparkles } from 'lucide-react';
import { WebsiteData, DownloadItem } from '@/lib/types';

interface DownloadsTabProps {
  data: WebsiteData;
}

export default function DownloadsTab({ data }: DownloadsTabProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [activeAlert, setActiveAlert] = React.useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(data.downloads.map(item => item.category)))];

  const filteredDownloads = data.downloads.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (item: DownloadItem) => {
    setActiveAlert(`Initiating download for ${item.title}... (Note: This is a secure preview link. In production, this pulls the signed static binary asset from the server)`);
    setTimeout(() => {
      setActiveAlert(null);
    }, 5000);
  };

  return (
    <div id="downloads-tab-container" className="space-y-10">
      {/* Page Title */}
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <h1 className="font-display text-3xl font-bold text-brand-primary">Downloads & Guidelines</h1>
        <p className="text-sm text-slate-500">Access pre-approved templates, official policy outlines, outbound student checklists, and visa letters.</p>
      </div>

      {/* Floating Alert Feedbacks */}
      {activeAlert && (
        <div className="p-4 bg-brand-primary/10 border-l-4 border-brand-primary text-brand-primary rounded-r-xl flex items-start gap-2.5 text-xs font-semibold animate-pulse">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{activeAlert}</span>
        </div>
      )}

      {/* Grid of Search & Filter selectors */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Categories Selector */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-white hover:bg-slate-50 border border-slate-200 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Quick Search */}
        <div className="relative w-full md:w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input 
            type="text"
            placeholder="Search downloads, policy guidelines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-xs rounded-lg bg-white border border-slate-200 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary text-slate-700"
          />
        </div>
      </div>

      {/* Downloads Table-like Grid */}
      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-3xs">
        <div className="hidden sm:grid grid-cols-12 bg-slate-50 p-4 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <div className="col-span-6">Document Title & Description</div>
          <div className="col-span-3">Category</div>
          <div className="col-span-1.5 text-center">File Size</div>
          <div className="col-span-1.5 text-right">Action</div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredDownloads.length > 0 ? (
            filteredDownloads.map((item) => (
              <div 
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 p-4 sm:p-5 items-center gap-4 sm:gap-2 hover:bg-slate-50/50 transition-colors"
              >
                <div className="col-span-1 sm:col-span-6 space-y-1">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4.5 h-4.5 text-slate-400 flex-shrink-0" />
                    <h3 className="font-bold text-slate-800 text-sm leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed pl-6.5">
                    {item.description}
                  </p>
                </div>

                <div className="col-span-1 sm:col-span-3">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                    {item.category}
                  </span>
                </div>

                <div className="col-span-1 sm:col-span-1.5 text-slate-500 text-xs font-semibold sm:text-center">
                  <span className="sm:hidden text-[10px] text-slate-400 font-bold block mb-0.5">Size:</span>
                  {item.size}
                </div>

                <div className="col-span-1 sm:col-span-1.5 text-right">
                  <button 
                    onClick={() => handleDownload(item)}
                    className="w-full sm:w-auto px-4.5 py-2 sm:p-2 bg-brand-primary/5 hover:bg-brand-primary text-brand-primary hover:text-white border border-brand-primary/10 rounded-lg transition-colors cursor-pointer text-xs font-bold sm:font-normal flex items-center justify-center gap-2 sm:inline-flex"
                  >
                    <Download className="w-4 h-4" />
                    <span className="sm:hidden">Download Document</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center p-12 text-slate-400 text-xs">
              No downloads or templates found matching the current filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
