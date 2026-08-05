'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  Compass, 
  Target, 
  ShieldCheck, 
  Workflow, 
  FileCheck,
  Globe,
  Landmark,
  ArrowLeftRight,
  Sparkles
} from 'lucide-react';

export default function AboutTab() {
  const cards = [
    {
      id: "vision",
      title: "Our Vision",
      icon: Compass,
      bgColor: "bg-blue-50/50",
      iconColor: "text-brand-primary",
      borderColor: "border-blue-100/40",
      desc: "To position IISER Kolkata as a globally connected center of scientific inquiry, promoting interdisciplinary research collaborations without physical borders."
    },
    {
      id: "mission",
      title: "Our Mission",
      icon: Target,
      bgColor: "bg-amber-50/40",
      iconColor: "text-amber-600",
      borderColor: "border-amber-100/40",
      desc: "To design streamlined, accessible, and high-impact international exchange paths for students and faculty while securing top-tier global research collaborations."
    },
    {
      id: "objectives",
      title: "Strategic Objectives",
      icon: ShieldCheck,
      bgColor: "bg-emerald-50/40",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-100/40",
      desc: "Formulating joint-degree programs, promoting inbound and outbound mobility, and representing IISER Kolkata at international education summits."
    },
    {
      id: "liaison",
      title: "Liaison & Coordination",
      icon: Workflow,
      bgColor: "bg-violet-50/40",
      iconColor: "text-violet-600",
      borderColor: "border-violet-100/40",
      desc: "Serving as the central liaison with foreign diplomatic missions, international funding bodies (like DAAD, Fulbright, Erasmus+), and global academic networks."
    },
    {
      id: "mou",
      title: "MoU Management",
      icon: FileCheck,
      bgColor: "bg-sky-50/40",
      iconColor: "text-sky-600",
      borderColor: "border-sky-100/40",
      desc: "Negotiating, drafting, and managing Memorandums of Understanding (MoUs) with premier international partners in compliance with national guidelines."
    },
    {
      id: "delegations",
      title: "Coordination of International Delegation",
      icon: Globe,
      bgColor: "bg-rose-50/40",
      iconColor: "text-rose-600",
      borderColor: "border-rose-100/40",
      desc: "Managing schedules, official protocol, and institutional visits for visiting foreign dignitaries, ambassadors, scientists, and university delegations."
    },
    {
      id: "government",
      title: "Interface with Government Agencies",
      icon: Landmark,
      bgColor: "bg-indigo-50/40",
      iconColor: "text-indigo-600",
      borderColor: "border-indigo-100/40",
      desc: "Direct interfacing with the Ministry of Education, Ministry of External Affairs, and Home Affairs for visa clearances, project approvals, and compliance."
    },
    {
      id: "exchange",
      title: "Student & Faculty Exchange",
      icon: ArrowLeftRight,
      bgColor: "bg-teal-50/40",
      iconColor: "text-teal-600",
      borderColor: "border-teal-100/40",
      desc: "Facilitating outbound student semesters, inbound foreign research interns, and faculty exchange visits under collaborative schemes."
    },
    {
      id: "outreach",
      title: "Outreach Programmes & Events",
      icon: Sparkles,
      bgColor: "bg-fuchsia-50/40",
      iconColor: "text-fuchsia-600",
      borderColor: "border-fuchsia-100/40",
      desc: "Hosting international seminars, organizing the annual IISER Kolkata Global Week, and running cultural integration workshops for foreign scholars."
    }
  ];

  return (
    <div id="about-tab-container" className="space-y-12">
      {/* Row 1: About Us & Overview side-by-side on large screens */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Col: About Us Banner */}
        <div className="lg:col-span-5 bg-gradient-to-br from-brand-primary to-[#004a8f] text-white p-8 rounded-2xl flex flex-col justify-between shadow-xs relative overflow-hidden">
          <div className="absolute right-[-45px] top-[-45px] w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
          <div className="space-y-4 relative z-10">
            <h1 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight">Key Functions</h1>
            <ul className="text-xs text-blue-100/95 leading-relaxed font-light list-disc list-inside space-y-1.5 mt-2">
              <li>Facilitate international academic and research collaborations.</li>
              <li>Coordinate student, faculty, and researcher exchange programmes.</li>
              <li>Manage MoUs and agreements with international institutions.</li>
              <li>Support international students, scholars, and visiting faculty.</li>
              <li>Promote participation in international research projects and funding opportunities.</li>
              <li>Coordinate visits of foreign delegations and academic partners.</li>
              <li>Organize international conferences, workshops, and outreach activities.</li>
              <li>Enhance the global visibility and reputation of IISER Kolkata.</li>
            </ul>
          </div>
          <div className="mt-8 border-t border-white/10 pt-4 flex items-center justify-between">
            <span className="text-xs text-brand-accent font-bold tracking-wider uppercase">OIR Gateway</span>
            <Globe className="w-5 h-5 text-white/50" />
          </div>
        </div>

        {/* Right Col: Overview details */}
        <div className="lg:col-span-7 bg-[#fcfbf9] border border-slate-200/80 rounded-2xl p-8 flex flex-col justify-center space-y-4 shadow-md shadow-slate-300/60">
          <h2 className="font-sans text-2xl font-black text-brand-primary uppercase tracking-tight">About Us</h2>
          <p className="text-slate-600 leading-relaxed text-sm">
            The Office of International Relations (OIR) at IISER Kolkata is the nodal office responsible for promoting, facilitating, and managing the Institute&apos;s international academic, research, and institutional collaborations. It develops strategic partnerships with leading universities, research organizations, industries, and funding agencies worldwide through Memoranda of Understanding (MoUs), student and faculty exchange programmes, joint research initiatives, international conferences, and collaborative academic activities. The Office also supports international students, scholars, and visiting faculty while enhancing IISER Kolkata&apos;s global visibility and fostering internationalization in education, research, innovation, and outreach.
          </p>
          <p className="text-slate-600 leading-relaxed text-sm">
            We actively bridge the distance between IISER Kolkata&apos;s five academic departments (Biological, Chemical, Geological, Mathematical & Physical Sciences) and foreign universities. From managing bilateral Memorandums of Understanding (MoUs) to supervising foreign research fellows, OIR operates as a full-service international gateway.
          </p>
        </div>
      </section>

      {/* Row 2: Header for core mandates */}
      <div className="space-y-2 text-center max-w-xl mx-auto pt-4">
        <h3 className="text-xs font-black text-brand-secondary uppercase tracking-widest">
          Core Mandates & Functions
        </h3>
        <h2 className="font-sans text-2xl md:text-3xl font-extrabold text-brand-primary tracking-tight">
          Institutional Roles & Objectives
        </h2>
        <p className="text-xs text-slate-500">
          Strategic pathways facilitating global research, policy implementation, and scholar mobility.
        </p>
      </div>

      {/* Row 3: 3x3 Grid of functions */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group p-6 bg-[#fcfbf9] border border-slate-200/80 rounded-xl shadow-md shadow-slate-300/60 hover:shadow-lg hover:shadow-slate-300/80 hover:border-brand-primary/30 transition-all duration-300 flex flex-col justify-between`}
            >
              <div className="space-y-4">
                <div className={`p-3 ${card.bgColor} rounded-lg w-fit transition-transform duration-300 group-hover:scale-105`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <h4 className="font-sans font-bold text-base text-brand-primary leading-tight">
                  {card.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
