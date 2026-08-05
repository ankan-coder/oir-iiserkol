'use client';

import * as React from 'react';
import { 
  HeartHandshake, 
  Globe, 
  Map, 
  Users, 
  RefreshCw, 
  GraduationCap, 
  Layers, 
  Binary, 
  BookOpen, 
  Award, 
  UserCheck, 
  CalendarDays, 
  Layers2, 
  Sparkles, 
  FileText
} from 'lucide-react';

export default function ActivitiesTab() {
  const activities = [
    {
      icon: <HeartHandshake className="w-6 h-6 text-brand-primary" />,
      title: "Student Support & Guidance",
      category: "Student Services",
      desc: "One-stop pre-departure, arrival, and on-campus support including housing assistance, health insurance clearance, and local safety registrations."
    },
    {
      icon: <Globe className="w-6 h-6 text-brand-secondary" />,
      title: "Strategic Global Engagement",
      category: "Institutional relations",
      desc: "Facilitating high-level diplomatic and institutional partnerships, delegation visits, and collaborative agreements under MEA and MoE."
    },
    {
      icon: <Map className="w-6 h-6 text-brand-primary" />,
      title: "International Mobility Guidance",
      category: "Student Services",
      desc: "Comprehensive guidelines on flight arrangements, travel rules, currency exchange, credit transfer requirements, and risk management."
    },
    {
      icon: <Users className="w-6 h-6 text-brand-secondary" />,
      title: "International Student Services",
      category: "Student Services",
      desc: "Catering to visas, police registrations (FRRO), local bank account setups, and campus integrations for our foreign students."
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-brand-primary" />,
      title: "Faculty Exchange Support",
      category: "Faculty Services",
      desc: "Administrative coordination for visiting foreign professors, lecture series support, and sabbatical placement pathways."
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-brand-secondary" />,
      title: "Student Exchange Programmes",
      category: "Student Services",
      desc: "Bilateral study-abroad pathways with partnering institutions, including tuition waivers and direct academic credit transfers."
    },
    {
      icon: <Layers className="w-6 h-6 text-brand-primary" />,
      title: "Academic Partnerships",
      category: "Institutional relations",
      desc: "Drafting dual-degree pathways, co-tutelle frameworks, and shared course curriculum matching systems for mutual credit recognition."
    },
    {
      icon: <Binary className="w-6 h-6 text-brand-secondary" />,
      title: "Research Collaborations",
      category: "Research Support",
      desc: "Aligning joint scientific laboratories, computational clusters, chemical modeling systems, and bio-resource sharing between groups."
    },
    {
      icon: <Layers2 className="w-6 h-6 text-brand-primary" />,
      title: "Joint Degree Initiatives",
      category: "Academic Programmes",
      desc: "Formulating Joint Doctoral Degree (JDP) guidelines with world-class universities where students receive certifications from both boards."
    },
    {
      icon: <Award className="w-6 h-6 text-brand-secondary" />,
      title: "Global Internship Support",
      category: "Student Services",
      desc: "Aiding students applying for foreign science internships including DAAD-WISE, Mitacs Grips, Charpak, and SN Bose scholarships."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-brand-primary" />,
      title: "International Admissions Support",
      category: "Student Services",
      desc: "Liaisoning with DASA, ICCR, and SII (Study in India) portals to simplify the BS-MS and PhD admissions processing of international students."
    },
    {
      icon: <CalendarDays className="w-6 h-6 text-brand-secondary" />,
      title: "International Events",
      category: "Events & Workshops",
      desc: "Organizing 'Global Weeks', consular interactions, country-specific study abroad roadshows, and international scientific summits."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-brand-primary" />,
      title: "Workshops & Seminars",
      category: "Events & Workshops",
      desc: "Short courses led by globally distinguished scientists and specialized webinars explaining international funding proposal writing."
    },
    {
      icon: <FileText className="w-6 h-6 text-brand-secondary" />,
      title: "OIR Newsletters & Gazette",
      category: "Communications",
      desc: "Compiling and distributing OIR publications capturing foreign delegations, mobility highlights, and partnership developments."
    }
  ];

  const categories = Array.from(new Set(activities.map(a => a.category)));
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');

  const filteredActivities = selectedCategory === 'All' 
    ? activities 
    : activities.filter(act => act.category === selectedCategory);

  return (
    <div id="activities-tab-container" className="space-y-10">
      {/* Page Title */}
      <div className="space-y-2 border-b border-slate-100 pb-6">
        <h1 className="font-display text-3xl font-bold text-brand-primary">Core Activities</h1>
        <p className="text-sm text-slate-500">Key pillars supporting the global integration of IISER Kolkata.</p>
      </div>

      {/* Categories Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
            selectedCategory === 'All'
              ? 'bg-brand-primary text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          All Activities
        </button>
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-brand-primary text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Service Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((act, idx) => (
          <div 
            key={idx}
            className="p-6 bg-white border border-slate-100 rounded-xl hover:shadow-md hover:border-brand-secondary/25 transition-all duration-300 flex flex-col justify-between group h-full shadow-2xs"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-brand-primary/5 rounded-xl group-hover:bg-brand-primary/10 transition-colors">
                  {act.icon}
                </div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-brand-secondary bg-brand-secondary/5 px-2.5 py-1 rounded-full">
                  {act.category}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-brand-primary text-base group-hover:text-brand-secondary transition-colors duration-150">
                  {act.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {act.desc}
                </p>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-[11px] font-bold text-brand-primary">
              <span>Find support</span>
              <span className="text-slate-300 group-hover:text-brand-secondary transform group-hover:translate-x-1 transition-all">
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
