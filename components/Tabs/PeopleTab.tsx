'use client';

import * as React from 'react';
import { Mail } from 'lucide-react';
import { WebsiteData } from '@/lib/types';

interface PeopleTabProps {
  data: WebsiteData;
}

const getCategoryLabel = (category: string) => {
  switch (category) {
    case 'dean': return 'Leadership';
    case 'team': return 'Associate Team';
    case 'staff': return 'Office Staff';
    case 'coordinator': return 'International Coordinator';
    default: return category;
  }
};

export default function PeopleTab({ data }: PeopleTabProps) {
  const peopleList = data?.people || [];

  return (
    <div id="people-tab-container" className="space-y-8 max-w-4xl mx-auto px-4">
      {/* Page Title */}
      <div className="space-y-2 border-b border-slate-100 pb-5 text-center">
        <h1 className="font-sans text-3xl font-black text-brand-primary uppercase tracking-tight">
          People of OIR
        </h1>
        <p className="text-xs text-slate-500 max-w-lg mx-auto">
          Our dedicated team of professionals coordinating strategic global alliances, bilateral agreements, and international scholar mobility.
        </p>
      </div>

      {/* Grid containing dynamic OIR team members */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {peopleList.length > 0 ? (
          peopleList.map((person) => (
            <div 
              key={person.id}
              className="group bg-[#fcfbf9] border border-slate-200/80 rounded-xl p-4 shadow-md shadow-slate-300/60 hover:shadow-lg hover:shadow-slate-300/80 hover:border-brand-primary/30 transition-all duration-300 flex flex-col justify-between items-center text-center relative overflow-hidden"
            >
              {/* Minimal card accent line on top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-primary/10 group-hover:bg-brand-primary/40 transition-colors duration-300" />
              
              <div className="space-y-3 flex flex-col items-center w-full mt-2">
                {/* Photo */}
                <div className="relative w-16 h-16 rounded-full overflow-hidden border border-slate-100 shadow-2xs bg-slate-50 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={person.photo} 
                    alt={person.name} 
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Specialty Badge */}
                <span className="text-[8px] font-black uppercase bg-brand-primary/5 text-brand-primary px-2 py-0.5 rounded-md tracking-wider">
                  {getCategoryLabel(person.category) || person.researchProfile || 'OIR Team'}
                </span>

                {/* Name & Designation */}
                <div className="space-y-0.5">
                  <h3 className="font-sans font-bold text-xs text-slate-800 tracking-tight leading-tight group-hover:text-brand-primary transition-colors duration-200">
                    {person.name}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium leading-tight">
                    {person.designation}
                  </p>
                </div>
              </div>

              {/* Email link below */}
              <div className="mt-4 pt-2.5 border-t border-slate-50 w-full flex justify-center">
                <a 
                  href={`mailto:${person.email}`}
                  className="inline-flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-brand-secondary transition-colors font-medium group/mail"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 group-hover/mail:text-brand-secondary" />
                  <span className="truncate max-w-[120px]">{person.email.split('@')[0]}</span>
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500 text-xs">
            No team members found in the OIR directory.
          </div>
        )}
      </div>
    </div>
  );
}
