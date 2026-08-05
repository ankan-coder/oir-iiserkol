export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  affiliation: 'Student' | 'Faculty' | 'Visitor';
  subject: string;
  message: string;
  date: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  suffix?: string;
  icon: string;
}

export interface DeanMessage {
  name: string;
  designation: string;
  photo: string;
  welcomeText: string;
  visionText: string;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
  isFeatured: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  description: string;
  category: string;
  registrationLink?: string;
  isPast: boolean;
}

export interface MoUItem {
  id: string;
  university: string;
  country: string;
  focusArea: string;
  dateSigned: string;
  durationYears: number;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  email: string;
  phone: string;
  photo: string;
  researchProfile?: string;
  category: 'dean' | 'team' | 'staff' | 'coordinator';
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
  date: string;
}

export interface NewsletterItem {
  id: string;
  title: string;
  date: string;
  issueNumber: string;
  pdfUrl?: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: string;
  description: string;
  size: string;
}

export interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video' | 'document' | 'other';
  url: string;
  size: string;
  uploadedAt: string;
  sourceSection?: string;
}

export interface WebsiteData {
  deanMessage: DeanMessage;
  stats: StatItem[];
  news: NewsItem[];
  events: EventItem[];
  mous: MoUItem[];
  people: TeamMember[];
  gallery: GalleryItem[];
  newsletters: NewsletterItem[];
  downloads: DownloadItem[];
  enquiries: ContactEnquiry[];
  media?: MediaItem[];
}
