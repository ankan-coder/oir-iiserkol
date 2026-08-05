'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  User, 
  Mail, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { WebsiteData, EventItem } from '@/lib/types';

interface EventsTabProps {
  data: WebsiteData;
}

export default function EventsTab({ data }: EventsTabProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [showPast, setShowPast] = React.useState<boolean>(false);
  const [registeringEvent, setRegisteringEvent] = React.useState<EventItem | null>(null);
  const [regForm, setRegForm] = React.useState({ name: '', email: '', affiliation: 'Student' });
  const [regSuccess, setRegSuccess] = React.useState(false);
  const [regError, setRegError] = React.useState('');

  const categories = ['All', ...Array.from(new Set(data.events.map(item => item.category)))];

  const filteredEvents = data.events.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesPastStatus = item.isPast === showPast;
    return matchesCategory && matchesPastStatus;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.name || !regForm.email) {
      setRegError('Please fill out all required fields.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(regForm.email)) {
      setRegError('Please provide a valid email address.');
      return;
    }

    setRegError('');
    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
      setRegisteringEvent(null);
      setRegForm({ name: '', email: '', affiliation: 'Student' });
    }, 4000);
  };

  return (
    <div id="events-tab-container" className="space-y-10">
      {/* Page Title */}
      <div className="space-y-2 border-b border-slate-100 pb-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-primary">OIR Events Calendar</h1>
          <p className="text-sm text-slate-500">Connecting minds through international symposiums, orientations, and collaborative workshops.</p>
        </div>

        {/* Upcoming vs Past Toggle button */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 w-fit self-start md:self-end">
          <button
            onClick={() => { setShowPast(false); setSelectedCategory('All'); }}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
              !showPast ? 'bg-white text-brand-primary shadow-xs' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Upcoming Events
          </button>
          <button
            onClick={() => { setShowPast(true); setSelectedCategory('All'); }}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
              showPast ? 'bg-white text-brand-primary shadow-xs' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Past Events Archive
          </button>
        </div>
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

      {/* Events Grid list */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredEvents.map((evt) => (
          <div 
            key={evt.id}
            className="p-6 bg-white border border-slate-100 rounded-xl hover:shadow-md hover:border-brand-secondary/15 transition-all flex flex-col justify-between shadow-3xs"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <span className="inline-block px-2.5 py-1 rounded-full bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-wider">
                  {evt.category}
                </span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${evt.isPast ? 'bg-slate-100 text-slate-500' : 'bg-brand-accent/20 text-brand-dark'}`}>
                  {evt.isPast ? 'Concluded' : 'Open for Registration'}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-slate-800 text-base">
                  {evt.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                  {evt.description}
                </p>
              </div>

              {/* Event timings details */}
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-semibold pt-2 border-t border-slate-50">
                <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> {new Date(evt.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                {evt.time && <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> {evt.time}</div>}
                <div className="flex items-center gap-1.5 col-span-2 mt-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {evt.location}</div>
              </div>
            </div>

            {!evt.isPast && (
              <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end">
                <button 
                  onClick={() => setRegisteringEvent(evt)}
                  className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  Register Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}

        {filteredEvents.length === 0 && (
          <div className="md:col-span-2 text-center p-16 bg-white border border-slate-100 rounded-xl text-slate-400 text-sm">
            No events scheduled under this category currently. Check back later!
          </div>
        )}
      </div>

      {/* Registration Modal */}
      <AnimatePresence>
        {registeringEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRegisteringEvent(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden z-10 p-6 space-y-6"
            >
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-primary">
                    Event Registration
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Reserve your seat for: <span className="font-semibold text-brand-secondary">{registeringEvent.title}</span>
                  </p>
                </div>
                <button 
                  onClick={() => setRegisteringEvent(null)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Success Notification */}
              {regSuccess ? (
                <div className="p-6 text-center space-y-4 animate-fade-in">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full w-fit mx-auto">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-base">Seat Confirmed!</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    A confirmation pass and joining instructions have been dispatched to <span className="font-semibold">{regForm.email}</span>. Thank you for registering!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  {regError && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>{regError}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 flex items-center gap-1">
                      <User className="w-3.5 h-3.5" /> Full Name <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text"
                      required
                      value={regForm.name}
                      onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                      placeholder="e.g. Dr. Jane Doe"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-brand-secondary bg-white text-slate-700"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" /> Email Address <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="email"
                      required
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      placeholder="e.g. name@university.edu"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-brand-secondary bg-white text-slate-700"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">
                      Affiliation <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={regForm.affiliation}
                      onChange={(e) => setRegForm({ ...regForm, affiliation: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-brand-secondary bg-white text-slate-700 font-semibold"
                    >
                      <option value="Student">Student (BS-MS/MS/PhD)</option>
                      <option value="Faculty">Faculty Coordinator</option>
                      <option value="Visitor">External Visitor</option>
                    </select>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end gap-2.5">
                    <button 
                      type="button"
                      onClick={() => setRegisteringEvent(null)}
                      className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1"
                    >
                      Confirm Seat <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
