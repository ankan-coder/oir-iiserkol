'use client';

import * as React from 'react';
import { Search, FileText, Download, AlertCircle, ArrowUpRight } from 'lucide-react';
import { WebsiteData, NewsletterItem } from '@/lib/types';

interface NewslettersTabProps {
  data: WebsiteData;
}

export default function NewslettersTab({ data }: NewslettersTabProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeAlert, setActiveAlert] = React.useState<string | null>(null);

  const filteredNewsletters = data.newsletters.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.issueNumber.includes(searchTerm)
  );

  const handleDownload = (newsletter: NewsletterItem) => {
    setActiveAlert(`Initiating download for ${newsletter.title}... (Note: This is a static preview link. In production, this targets the secure static file system hosting the raw PDF)`);
    setTimeout(() => {
      setActiveAlert(null);
    }, 5000);
  };

  const latestNewsletter = data.newsletters[0];

  return (
    <div id="newsletters-tab-container" className="space-y-12">
      {/* Page Title */}
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <h1 className="font-display text-3xl font-bold text-brand-primary">OIR Newsletters & Publications</h1>
        <p className="text-sm text-slate-500">Official semester-wise publications chronicling international scientific updates at IISER Kolkata.</p>
      </div>

      {/* Floating Alert Feedback */}
      {activeAlert && (
        <div className="p-4 bg-brand-primary/10 border-l-4 border-brand-primary text-brand-primary rounded-r-xl flex items-start gap-2.5 text-xs font-semibold animate-pulse">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{activeAlert}</span>
        </div>
      )}

      {/* Latest Featured Issue Banner */}
      {latestNewsletter && (
        <section className="bg-brand-dark rounded-2xl p-6 md:p-10 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="absolute top-0 left-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-4 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-accent text-brand-dark text-[10px] font-extrabold uppercase tracking-widest">
              Latest Release
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
              {latestNewsletter.title}
            </h2>
            <p className="text-slate-300 text-xs leading-relaxed">
              Our newest edition covers the expansion of European joint-supervisions, the 2026 DAAD scholarship recipients, and active student diaries from Germany, France, and Japan.
            </p>
            <div className="text-slate-400 text-[10px] font-semibold">
              Published on: {new Date(latestNewsletter.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <button 
              onClick={() => handleDownload(latestNewsletter)}
              className="w-full px-6 py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold rounded-lg text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              Download PDF Version <Download className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Archive List Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-brand-primary">Document Archives</h2>
            <p className="text-xs text-slate-500">Search and read past semester reports and booklets.</p>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input 
              type="text"
              placeholder="Search by issue or year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs rounded-lg bg-white border border-slate-200 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary text-slate-700"
            />
          </div>
        </div>

        {/* List of archives */}
        <div className="grid sm:grid-cols-2 gap-4">
          {filteredNewsletters.map((newsletter) => (
            <div 
              key={newsletter.id}
              className="p-5 bg-white border border-slate-100 rounded-xl hover:shadow-2xs hover:border-brand-secondary/20 transition-all flex items-center justify-between gap-4 shadow-3xs"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-primary/5 rounded-lg text-brand-primary">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{newsletter.title}</h4>
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-semibold mt-1">
                    <span>Issue: #{newsletter.issueNumber}</span>
                    <span>•</span>
                    <span>Date: {newsletter.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleDownload(newsletter)}
                  className="p-2 text-slate-400 hover:text-brand-secondary hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  title="Download File"
                >
                  <Download className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          ))}
          {filteredNewsletters.length === 0 && (
            <div className="sm:col-span-2 text-center p-12 text-slate-400 text-xs">
              No matching newsletters found. Try modifying your search query.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
