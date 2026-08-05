'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  PhoneCall, 
  Mail, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Loader2, 
  MapPin,
  Sparkles
} from 'lucide-react';
import { ContactEnquiry } from '@/lib/types';

interface ContactTabProps {
  onAddEnquiry: (enquiry: ContactEnquiry) => void;
}

export default function ContactTab({ onAddEnquiry }: ContactTabProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    affiliation: 'Student' as 'Student' | 'Faculty' | 'Visitor',
    subject: '',
    message: ''
  });

  const [isLoading, setIsLoading] = React.useState(false);
  const [successMsg, setSuccessMsg] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMsg(result.message);
        // Add submission to local shared state immediately so admin can view it!
        onAddEnquiry(result.submission);
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          affiliation: 'Student',
          subject: '',
          message: ''
        });
      } else {
        setErrorMsg(result.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error. Failed to reach OIR servers. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="contact-tab-container" className="space-y-12">
      {/* Page Title */}
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <h1 className="font-display text-3xl font-bold text-brand-primary">Contact Us</h1>
        <p className="text-sm text-slate-500">Reach out directly to the Office of International Relations at IISER Kolkata.</p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* 1. Office Info (Left Side - 5 cols) */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-white border border-slate-100 p-6 rounded-xl shadow-2xs space-y-6">
            <h3 className="font-display font-bold text-lg text-brand-primary">OIR Headquarters</h3>
            
            <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-brand-secondary flex-shrink-0" />
                <div>
                  <strong className="text-slate-700 block font-bold mb-0.5">Office Address:</strong>
                  Office of International Relations (OIR)<br />
                  Room 214, JC Bose Research Complex<br />
                  Indian Institute of Science Education and Research (IISER) Kolkata<br />
                  Mohanpur, West Bengal - 741246, India
                </div>
              </div>

              <div className="flex gap-3">
                <PhoneCall className="w-5 h-5 text-brand-secondary flex-shrink-0" />
                <div>
                  <strong className="text-slate-700 block font-bold mb-0.5">Telephone Queries:</strong>
                  +91-33-6136 0000 (Ext-1191) (Dean&apos;s Desk)<br />
                  +91-33-6634-0012 (Administrative Liaisons)
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-brand-secondary flex-shrink-0" />
                <div>
                  <strong className="text-slate-700 block font-bold mb-0.5">Official Emails:</strong>
                  doiro@iiserkol.ac.in (Prof. Arindam Kundagrami)<br />
                  oir.admin@iiserkol.ac.in (General Administrative Enquiries)<br />
                  oir.mobility@iiserkol.ac.in (Student Mobility Desk)
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-brand-secondary flex-shrink-0" />
                <div>
                  <strong className="text-slate-700 block font-bold mb-0.5">Working Hours:</strong>
                  Monday to Friday: 09:30 AM to 05:30 PM IST<br />
                  (Closed on weekends and national public holidays)
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Mock Block */}
          <div className="rounded-xl overflow-hidden border border-slate-200 aspect-video shadow-2xs relative">
            {/* Real embedded iframe for maps fallback or vector display */}
            <iframe 
              src="https://maps.google.com/maps?q=Indian%20Institute%20of%20Science%20Education%20and%20Research%20Kolkata&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* 2. Interactive Form (Right Side - 7 cols) */}
        <div className="md:col-span-7 bg-white border border-slate-100 rounded-xl p-6 md:p-8 shadow-sm">
          <div className="space-y-4 mb-6">
            <h3 className="font-display font-bold text-lg text-brand-primary">OIR Contact Gateway</h3>
            <p className="text-slate-500 text-xs">Fill out the official questionnaire below. Validated forms are securely routed to the OIR inbox and logged.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Feedback Notifications */}
            {successMsg && (
              <div className="p-4 bg-emerald-50 text-emerald-700 border-l-4 border-emerald-500 rounded-r-lg text-xs font-semibold flex items-start gap-2 animate-fade-in">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-4 bg-red-50 text-red-700 border-l-4 border-red-500 rounded-r-lg text-xs font-semibold flex items-start gap-2 animate-fade-in">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 text-red-500" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Inputs Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Full Name <span className="text-red-500">*</span></label>
                <input 
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Prof. Jean-Pierre"
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Email Address <span className="text-red-500">*</span></label>
                <input 
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. jp@univ-lyon1.fr"
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Phone Number</label>
                <input 
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +33-472-72-8000"
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Institutional Affiliation <span className="text-red-500">*</span></label>
                <select
                  value={formData.affiliation}
                  onChange={(e) => setFormData({ ...formData, affiliation: e.target.value as any })}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary font-semibold"
                >
                  <option value="Student">Student (IISER / Inbound Exchange)</option>
                  <option value="Faculty">Faculty (IISER / Foreign Visiting Partner)</option>
                  <option value="Visitor">Diplomatic Representative / General Visitor</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600">Inquiry Subject <span className="text-red-500">*</span></label>
              <input 
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Requesting MoE permission guidelines for joint-PhD"
                className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600">Detailed Message <span className="text-red-500">*</span></label>
              <textarea 
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your research proposal, collaborative intent, or student exchange enquiry in detail..."
                className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary leading-relaxed"
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Verifying Connection...
                  </>
                ) : (
                  <>
                    Transmit Inquiry <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
