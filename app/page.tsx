'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  X, 
  FileText, 
  Globe2, 
  Calendar, 
  MapPin, 
  Milestone,
  Sparkles,
  ArrowRight,
  Download
} from 'lucide-react';

import { WebsiteData, ContactEnquiry } from '@/lib/types';
import { initialWebsiteData } from '@/lib/initial-data';

// Component imports
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import HomeTab from '@/components/Tabs/HomeTab';
import GoToTop from '@/components/GoToTop';
import AboutTab from '@/components/Tabs/AboutTab';
import ActivitiesTab from '@/components/Tabs/ActivitiesTab';
import CollaborationsTab from '@/components/Tabs/CollaborationsTab';
import PeopleTab from '@/components/Tabs/PeopleTab';
import GalleryTab from '@/components/Tabs/GalleryTab';
import NewslettersTab from '@/components/Tabs/NewslettersTab';
import EventsTab from '@/components/Tabs/EventsTab';
import DownloadsTab from '@/components/Tabs/DownloadsTab';
import ContactTab from '@/components/Tabs/ContactTab';
import AdminTab from '@/components/Tabs/AdminTab';

const LOCAL_STORAGE_KEY = 'oir_iiser_kolkata_db_v3';

export default function Page() {
  const [activeTab, setActiveTab] = React.useState<string>('home');
  const [websiteData, setWebsiteData] = React.useState<WebsiteData>(initialWebsiteData);
  
  // Search Overlay state
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [globalQuery, setGlobalQuery] = React.useState('');

  // Initializing state database setup
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as WebsiteData;
        setTimeout(() => {
          setWebsiteData(parsed);
        }, 0);
      } else {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialWebsiteData));
      }
    } catch (err) {
      console.warn('LocalStorage is not accessible:', err);
    }
  }, []);

  // Sync state to localStorage when updated by CMS
  const handleUpdateData = (newData: WebsiteData) => {
    setWebsiteData(newData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
    } catch (err) {
      console.error('Failed to sync changes to localStorage:', err);
    }
  };

  // Reset database back to default pre-seeded IISER Kolkata records
  const handleResetData = () => {
    setWebsiteData(initialWebsiteData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialWebsiteData));
    } catch (err) {
      console.warn(err);
    }
  };

  // Callback to append contact enquiry submitted by visitors
  const handleAddEnquiry = (enquiry: ContactEnquiry) => {
    if (!websiteData) return;
    const updated = {
      ...websiteData,
      enquiries: [enquiry, ...websiteData.enquiries]
    };
    handleUpdateData(updated);
  };

  // Dynamic search logic
  const getSearchResults = () => {
    if (!globalQuery.trim() || !websiteData) return [];
    const query = globalQuery.toLowerCase();
    const results: Array<{
      id: string;
      title: string;
      desc: string;
      type: string;
      targetTab: string;
    }> = [];

    // Search Agreements/MoUs
    websiteData.mous.forEach(mou => {
      if (mou.university.toLowerCase().includes(query) || mou.country.toLowerCase().includes(query) || mou.focusArea.toLowerCase().includes(query)) {
        results.push({
          id: mou.id,
          title: `MoU Partnership: ${mou.university}`,
          desc: `Country: ${mou.country} | Active joint scope: ${mou.focusArea}`,
          type: 'Bilateral MoUs',
          targetTab: 'collaborations'
        });
      }
    });

    // Search Newsletters
    websiteData.newsletters.forEach(n => {
      if (n.title.toLowerCase().includes(query) || n.issueNumber.includes(query)) {
        results.push({
          id: n.id,
          title: n.title,
          desc: `Official digital issue report #${n.issueNumber} (PDF publication)`,
          type: 'OIR Newsletter',
          targetTab: 'newsletters'
        });
      }
    });

    // Search Events
    websiteData.events.forEach(evt => {
      if (evt.title.toLowerCase().includes(query) || evt.location.toLowerCase().includes(query) || evt.description.toLowerCase().includes(query)) {
        results.push({
          id: evt.id,
          title: `Event: ${evt.title}`,
          desc: `Location: ${evt.location} | Date: ${evt.date} | ${evt.description.substring(0, 100)}...`,
          type: 'Events Calendar',
          targetTab: 'events'
        });
      }
    });

    // Search Downloads
    websiteData.downloads.forEach(d => {
      if (d.title.toLowerCase().includes(query) || d.description.toLowerCase().includes(query) || d.category.toLowerCase().includes(query)) {
        results.push({
          id: d.id,
          title: `Download: ${d.title}`,
          desc: `${d.description} (File Size: ${d.size})`,
          type: 'Documents Download',
          targetTab: 'downloads'
        });
      }
    });

    return results;
  };

  const searchResults = getSearchResults();

  if (!websiteData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-500">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-brand-primary border-t-brand-accent rounded-full animate-spin" />
          <p className="text-xs font-bold uppercase tracking-widest text-brand-primary">
            Onboarding IISER Kolkata OIR Portal...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-light flex flex-col justify-between">
      {/* Navbar section */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onSearchClick={() => setIsSearchOpen(true)} 
      />

      {/* Main Page Layout Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            id="tab-rendering-wrapper"
          >
            {activeTab === 'home' && (
              <HomeTab data={websiteData} setActiveTab={setActiveTab} />
            )}
            {activeTab === 'about' && (
              <AboutTab />
            )}
            {activeTab === 'activities' && (
              <ActivitiesTab />
            )}
            {activeTab === 'collaborations' && (
              <CollaborationsTab data={websiteData} />
            )}
            {activeTab === 'people' && (
              <PeopleTab data={websiteData} />
            )}
            {activeTab === 'gallery' && (
              <GalleryTab data={websiteData} />
            )}
            {activeTab === 'newsletters' && (
              <NewslettersTab data={websiteData} />
            )}
            {activeTab === 'events' && (
              <EventsTab data={websiteData} />
            )}
            {activeTab === 'downloads' && (
              <DownloadsTab data={websiteData} />
            )}
            {activeTab === 'contact' && (
              <ContactTab onAddEnquiry={handleAddEnquiry} />
            )}
            {activeTab === 'admin' && (
              <AdminTab 
                data={websiteData} 
                onUpdateData={handleUpdateData} 
                onResetData={handleResetData} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer section */}
      <Footer setActiveTab={setActiveTab} />

      {/* Global Go To Top Button */}
      <GoToTop />

      {/* Global Interactive Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-[#020D1A]/85 backdrop-blur-md"
            />

            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden z-10 flex flex-col max-h-[80vh]"
            >
              {/* Search input header */}
              <div className="p-5 border-b border-slate-100 flex items-center gap-3">
                <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <input 
                  type="text"
                  autoFocus
                  placeholder="Global search MoUs, newsletters, events, forms..."
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  className="flex-1 bg-transparent text-slate-800 placeholder-slate-400 text-sm focus:outline-none"
                />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search result list */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {globalQuery.trim() ? (
                  searchResults.length > 0 ? (
                    <div className="space-y-3">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1 block">
                        Search Matches ({searchResults.length})
                      </span>
                      {searchResults.map((res) => (
                        <div 
                          key={res.id}
                          onClick={() => {
                            setActiveTab(res.targetTab);
                            setIsSearchOpen(false);
                            setGlobalQuery('');
                          }}
                          className="p-4 border border-slate-100 rounded-xl bg-slate-50 hover:bg-brand-primary/5 hover:border-brand-secondary/20 transition-all cursor-pointer flex justify-between items-center group"
                        >
                          <div className="space-y-1 pr-4">
                            <span className="inline-block text-[9px] font-extrabold text-brand-secondary uppercase tracking-widest">
                              {res.type}
                            </span>
                            <h4 className="font-bold text-slate-800 text-sm group-hover:text-brand-primary transition-colors leading-snug">
                              {res.title}
                            </h4>
                            <p className="text-xs text-slate-500 leading-normal line-clamp-1">
                              {res.desc}
                            </p>
                          </div>
                          <span className="text-slate-300 group-hover:text-brand-secondary transition-all">
                            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-12 text-slate-400 text-sm">
                      No documents, MoUs, or newsletters match your query. Try searching &apos;Germany&apos;, &apos;French&apos;, or &apos;Outbound&apos;.
                    </div>
                  )
                ) : (
                  <div className="text-center p-12 space-y-3 text-slate-400 text-xs">
                    <Milestone className="w-10 h-10 mx-auto text-slate-300 animate-pulse" />
                    <p className="font-bold text-slate-500">Global OIR Multi-Directory Search</p>
                    <p className="max-w-xs mx-auto leading-relaxed">
                      Enter keywords (e.g., &apos;Germany&apos;, &apos;Exchange&apos;, &apos;Form&apos;, &apos;DAAD&apos;) to search across agreements, event listings, newsletters, and downloads.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
