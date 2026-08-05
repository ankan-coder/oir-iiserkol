import { WebsiteData } from './types';

export const initialWebsiteData: WebsiteData = {
  deanMessage: {
    name: "Prof. Arindam Kundagrami",
    designation: "Dean of International Relations & Professor of Physics",
    photo: "https://picsum.photos/seed/dean_arindam/300/400",
    welcomeText: "It is my great privilege to welcome you to the Office of International Relations (OIR) at the Indian Institute of Science Education and Research (IISER) Kolkata. At IISER Kolkata, we believe that science knows no national boundaries. Our mission is to integrate a global perspective into our high-caliber learning and research ecosystem, paving the way for revolutionary discoveries and trans-national academic development.",
    visionText: "The Office of International Relations serves as the primary gateway for global academic engagement. We actively facilitate student and faculty exchange programs, coordinate joint research projects, manage international MoUs, and welcome distinguished delegations from across the globe. Our ultimate vision is to create a vibrant, diverse, and universally integrated scientific community where minds from different cultures collaborate to address the world's most critical scientific challenges."
  },
  stats: [
    { id: "stat-1", label: "Global Alumni", value: "4500", suffix: "+", icon: "GraduationCap" },
    { id: "stat-2", label: "Active Students", value: "5000", suffix: "+", icon: "Users" },
    { id: "stat-3", label: "World-Class Faculty", value: "150", suffix: "+", icon: "BookOpen" },
    { id: "stat-4", label: "Nature Index (India)", value: "3", suffix: "rd", icon: "Award" },
    { id: "stat-5", label: "International MoUs", value: "25", suffix: "+", icon: "Globe" }
  ],
  news: [
    {
      id: "news-1",
      title: "IISER Kolkata and ENS Lyon Strengthen Joint Master's Exchange",
      content: "Following the recent visit of the French academic delegation, OIR is proud to announce an expanded student exchange agreement with École Normale Supérieure (ENS) Lyon. Beginning Fall 2026, additional BS-MS dual degree students will have the opportunity to complete their final-year thesis research projects in France under mutual supervision.",
      date: "2026-07-15",
      category: "Academic Collaborations",
      isFeatured: true
    },
    {
      id: "news-2",
      title: "Prof. Kundagrami Delivers Keynote at Global Higher Education Summit",
      content: "Our Dean of International Relations represented IISER Kolkata at the 2026 Global Education Forum in Tokyo, speaking on the role of specialized public science institutions in driving multi-national research consortia. Dialogues for new strategic partnerships with leading Japanese universities were initiated.",
      date: "2026-06-28",
      category: "Global Conferences",
      isFeatured: false
    },
    {
      id: "news-3",
      title: "German Academic Exchange Service (DAAD) Offers Scholarship Briefing",
      content: "OIR hosted a comprehensive briefing session with representatives from DAAD India. Over 200 students attended the seminar, which detailed the prestigious WISE (Working Internships in Science and Engineering) internships and post-graduate funding opportunities in Germany.",
      date: "2026-05-10",
      category: "Scholarship Updates",
      isFeatured: false
    }
  ],
  events: [
    {
      id: "evt-1",
      title: "IISER Kolkata OIR Global Week 2026",
      date: "2026-10-12",
      time: "10:00 AM - 05:00 PM IST",
      location: "Main Auditorium & Virtual Streams",
      description: "Our signature annual international symposium featuring talks by partner university deans, foreign consular representatives, study abroad panels, and cultural exhibitions showcasing global science opportunities.",
      category: "Global Week",
      registrationLink: "https://iiserkol.ac.in/oir-global-week",
      isPast: false
    },
    {
      id: "evt-2",
      title: "Fall 2026 Inbound Student Exchange Orientation",
      date: "2026-08-20",
      time: "02:30 PM - 04:30 PM IST",
      location: "OIR Conference Room, JC Bose Building",
      description: "Welcome seminar and onboarding session for incoming international exchange students. Covers campus tours, academic registration, health insurance, local host family match, and cultural adaptation guidelines.",
      category: "Student Orientation",
      registrationLink: "https://iiserkol.ac.in/oir-orientation",
      isPast: false
    },
    {
      id: "evt-3",
      title: "Joint Research Avenues with Australia-India Strategic Research Fund",
      date: "2026-04-18",
      location: "Virtual Meeting Room (Zoom)",
      description: "A collaborative workshop connecting materials science and chemistry faculty from IISER Kolkata with Australian universities to draft proposals for joint research grants funded by AISRF.",
      category: "Webinars",
      isPast: true
    }
  ],
  mous: [
    { id: "mou-1", university: "Max Planck Society", country: "Germany", focusArea: "Joint Research & Doctoral Fellowships", dateSigned: "2024-03-12", durationYears: 5 },
    { id: "mou-2", university: "École Normale Supérieure (ENS) Lyon", country: "France", focusArea: "Student Exchange & Joint MS Thesis Supervision", dateSigned: "2025-01-20", durationYears: 5 },
    { id: "mou-3", university: "Hokkaido University", country: "Japan", focusArea: "Collaborative Materials Science Research", dateSigned: "2023-09-15", durationYears: 5 },
    { id: "mou-4", university: "University of Melbourne", country: "Australia", focusArea: "Climate Science Joint Research & Doctoral Exchange", dateSigned: "2024-06-05", durationYears: 5 },
    { id: "mou-5", university: "Cardiff University", country: "United Kingdom", focusArea: "Biomedical Science Research & Faculty Mobility", dateSigned: "2025-04-02", durationYears: 3 }
  ],
  people: [
    {
      id: "p-1",
      name: "Prof. Arindam Kundagrami",
      designation: "Dean, International Relations",
      email: "dean.ir@iiserkol.ac.in",
      phone: "+91-33-6634-0010",
      photo: "https://picsum.photos/seed/dean_p/300/300",
      researchProfile: "Theoretical Condensed Matter Physics, Soft Matter Dynamics",
      category: "dean"
    },
    {
      id: "p-2",
      name: "Dr. Amit Kumar",
      designation: "Associate Coordinator, International Relations",
      email: "assoc.ir@iiserkol.ac.in",
      phone: "+91-33-6634-0011",
      photo: "https://picsum.photos/seed/coordinator_p/300/300",
      researchProfile: "Atmospheric Chemistry, Climate Dynamics, Environment",
      category: "team"
    },
    {
      id: "p-3",
      name: "Mr. Joydeep Mukherjee",
      designation: "Administrative Officer",
      email: "oir.admin@iiserkol.ac.in",
      phone: "+91-33-6634-0012",
      photo: "https://picsum.photos/seed/staff_p1/300/300",
      category: "staff"
    },
    {
      id: "p-4",
      name: "Ms. Priya Sharma",
      designation: "Executive Assistant (Mobility & Visas)",
      email: "oir.mobility@iiserkol.ac.in",
      phone: "+91-33-6634-0013",
      photo: "https://picsum.photos/seed/staff_p2/300/300",
      category: "staff"
    },
    {
      id: "p-5",
      name: "Dr. Robert Mueller",
      designation: "International Student Advisor",
      email: "robert.advisor@iiserkol.ac.in",
      phone: "+91-33-6634-0014",
      photo: "https://picsum.photos/seed/advisor_p/300/300",
      category: "coordinator"
    }
  ],
  gallery: [
    { id: "g-1", title: "Delegation from CNRS France", image: "https://picsum.photos/seed/cnrs/800/600", category: "International Delegations", date: "2026-01" },
    { id: "g-2", title: "Signing of MoU with Osaka University", image: "https://picsum.photos/seed/signing/800/600", category: "MoU Signing", date: "2025-11" },
    { id: "g-3", title: "IISER Exchange Students in ENS Lyon", image: "https://picsum.photos/seed/exchange/800/600", category: "Student Exchange", date: "2025-07" },
    { id: "g-4", title: "Campus Tour during OIR Global Week", image: "https://picsum.photos/seed/tour/800/600", category: "Campus Visits", date: "2025-10" },
    { id: "g-5", title: "International Student Orientation Dinner", image: "https://picsum.photos/seed/dinner/800/600", category: "Student Exchange", date: "2025-08" },
    { id: "g-6", title: "Indo-German Joint Seminar on Chemical Sciences", image: "https://picsum.photos/seed/seminar/800/600", category: "Workshops", date: "2025-12" }
  ],
  newsletters: [
    { id: "n-1", title: "OIR Gazette - Spring 2026 (Issue 12)", date: "2026-04-15", issueNumber: "12" },
    { id: "n-2", title: "OIR Annual Newsletter 2025", date: "2025-12-20", issueNumber: "11" },
    { id: "n-3", title: "Special Issue: International Mobility during Pandemics", date: "2024-09-10", issueNumber: "10" }
  ],
  downloads: [
    { id: "d-1", title: "Outbound Student Exchange Application (Form OIR-01)", category: "Application Forms", description: "Mandatory initial application form for IISER Kolkata students seeking to study abroad under mutual MoUs.", size: "245 KB" },
    { id: "d-2", title: "Foreign Student Campus Guidelines & Onboarding", category: "Guidelines", description: "Comprehensive welcome manual containing details regarding hostel accommodation, dining, health services, and academic guidelines.", size: "1.2 MB" },
    { id: "d-3", title: "OIR Foreign Travel & Visa Support Guidelines", category: "Visa Information", description: "Official institutional guide detailing documentation required for requesting official support letters for visa processing.", size: "480 KB" },
    { id: "d-4", title: "Institutional MoU Template Draft (Word Format)", category: "MoU Documents", description: "Pre-approved standard template of Memorandums of Understanding for partnerships between IISER Kolkata and foreign entities.", size: "112 KB" },
    { id: "d-5", title: "Faculty International Travel Funding Rules", category: "Guidelines", description: "Detailed policies and application templates for faculty requesting OIR funding support for overseas conference visits.", size: "320 KB" }
  ],
  enquiries: [
    {
      id: "e-1",
      name: "Dr. Catherine Laroche",
      email: "catherine.laroche@ens-lyon.fr",
      phone: "+33-4-72-72-80-00",
      affiliation: "Visitor",
      subject: "Inquiry regarding physics faculty exchange opportunities",
      message: "Hello OIR Office, I am an associate professor of physics at ENS Lyon. I would love to explore short-term research residency opportunities at your biological sciences or chemical physics labs during my upcoming sabbatical. Let me know the relevant guidelines. Best regards.",
      date: "2026-07-23T14:24:00.000Z"
    }
  ],
  media: [
    {
      id: "media-1",
      name: "Prof_Arindam_Kundagrami_Dean_Portrait.jpg",
      type: "image",
      url: "https://picsum.photos/seed/dean_p/300/300",
      size: "185 KB",
      uploadedAt: "2026-07-10T10:00:00.000Z",
      sourceSection: "Dean Message"
    },
    {
      id: "media-2",
      name: "Dr_Amit_Kumar_Coordinator.jpg",
      type: "image",
      url: "https://picsum.photos/seed/coordinator_p/300/300",
      size: "142 KB",
      uploadedAt: "2026-07-11T11:15:00.000Z",
      sourceSection: "Personnel Directory"
    },
    {
      id: "media-3",
      name: "Joydeep_Mukherjee_Admin_Officer.jpg",
      type: "image",
      url: "https://picsum.photos/seed/staff_p1/300/300",
      size: "115 KB",
      uploadedAt: "2026-07-12T09:30:00.000Z",
      sourceSection: "Personnel Directory"
    },
    {
      id: "media-4",
      name: "Delegation_CNRS_France_HighRes.jpg",
      type: "image",
      url: "https://picsum.photos/seed/cnrs/800/600",
      size: "1.4 MB",
      uploadedAt: "2026-01-15T15:20:00.000Z",
      sourceSection: "Photo Gallery"
    },
    {
      id: "media-5",
      name: "MoU_Signing_Osaka_University.jpg",
      type: "image",
      url: "https://picsum.photos/seed/signing/800/600",
      size: "1.1 MB",
      uploadedAt: "2025-11-10T14:40:00.000Z",
      sourceSection: "Photo Gallery"
    },
    {
      id: "media-6",
      name: "Exchange_Students_ENS_Lyon_2025.jpg",
      type: "image",
      url: "https://picsum.photos/seed/exchange/800/600",
      size: "1.6 MB",
      uploadedAt: "2025-07-22T10:05:00.000Z",
      sourceSection: "Photo Gallery"
    },
    {
      id: "media-7",
      name: "Outbound_Student_Application_OIR_01.pdf",
      type: "document",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      size: "245 KB",
      uploadedAt: "2026-07-01T09:00:00.000Z",
      sourceSection: "Downloads & Guidelines"
    },
    {
      id: "media-8",
      name: "Foreign_Student_Campus_Guidelines_Manual.pdf",
      type: "document",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      size: "1.2 MB",
      uploadedAt: "2026-07-02T10:10:00.000Z",
      sourceSection: "Downloads & Guidelines"
    },
    {
      id: "media-9",
      name: "Institutional_MoU_Standard_Draft_Word.docx",
      type: "document",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      size: "112 KB",
      uploadedAt: "2026-07-03T11:20:00.000Z",
      sourceSection: "Downloads & Guidelines"
    },
    {
      id: "media-10",
      name: "IISER_Kolkata_OIR_Official_Campus_Tour_Intro.mp4",
      type: "video",
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      size: "14.2 MB",
      uploadedAt: "2026-06-15T08:00:00.000Z",
      sourceSection: "OIR Promo Material"
    },
    {
      id: "media-11",
      name: "Global_Week_Virtual_Ceremony_Highlight_Video.mp4",
      type: "video",
      url: "https://www.w3schools.com/html/movie.mp4",
      size: "8.5 MB",
      uploadedAt: "2026-06-20T09:30:00.000Z",
      sourceSection: "OIR Event Video"
    }
  ]
};
