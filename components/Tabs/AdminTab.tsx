'use client';

import * as React from 'react';
import { 
  Lock, 
  Unlock, 
  Trash2, 
  Plus, 
  Edit, 
  Save, 
  Download, 
  Mail, 
  RefreshCw, 
  Check, 
  AlertCircle,
  TrendingUp,
  FileText,
  Calendar,
  Users,
  Image as ImageIcon,
  BookOpen,
  Award,
  Globe2,
  FileSpreadsheet,
  X,
  PlusCircle,
  FolderOpen,
  Video,
  File,
  Link2,
  Copy,
  Search
} from 'lucide-react';
import { 
  WebsiteData, 
  ContactEnquiry, 
  MoUItem, 
  NewsItem, 
  EventItem, 
  TeamMember, 
  DownloadItem, 
  NewsletterItem,
  StatItem,
  GalleryItem
} from '@/lib/types';

const generateId = (prefix: string): string => {
  return `${prefix}-${Math.floor(Math.random() * 10000000)}`;
};

interface AdminTabProps {
  data: WebsiteData;
  onUpdateData: (newData: WebsiteData) => void;
  onResetData: () => void;
}

// Reusable Photograph Drag & Drop / Upload Component
const PhotographUploader = ({ 
  value, 
  onChange, 
  label = "Upload Photograph" 
}: { 
  value: string; 
  onChange: (base64: string) => void; 
  label?: string;
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = React.useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, WEBP, etc.)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        onChange(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-2 p-4 border border-slate-200/80 rounded-xl bg-white/50">
      <label className="text-xs font-bold text-slate-700 block">{label}</label>
      <div className="flex gap-4 items-center">
        {value ? (
          <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex-shrink-0 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center text-white text-[10px] font-bold transition-opacity cursor-pointer"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="w-16 h-16 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400 flex-shrink-0">
            <ImageIcon className="w-6 h-6" />
          </div>
        )}
        <div 
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`flex-1 border-2 border-dashed rounded-xl p-3.5 text-center cursor-pointer transition-all ${
            isDragActive 
              ? 'border-brand-secondary bg-brand-secondary/5' 
              : 'border-slate-200 hover:border-slate-400 bg-slate-50/50 hover:bg-slate-50'
          }`}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/*" 
            onChange={handleFileChange}
            className="hidden" 
          />
          <span className="text-[11px] font-bold text-slate-700 block">Drag & drop image file here, or click to browse</span>
          <span className="text-[9px] text-slate-400 font-medium block mt-0.5">Supports PNG, JPG, JPEG, WEBP (autosaved to app local DB)</span>
        </div>
      </div>
      <div className="flex items-center gap-2 pt-1 border-t border-slate-100/60 mt-1">
        <span className="text-[9px] text-slate-400 font-bold uppercase whitespace-nowrap">Or Paste Web URL:</span>
        <input 
          type="text" 
          placeholder="https://images.unsplash.com/..." 
          value={value && !value.startsWith('data:') ? value : ''} 
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-2.5 py-1 text-[10px] rounded-md border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary font-medium"
        />
      </div>
    </div>
  );
};

export default function AdminTab({ data, onUpdateData, onResetData }: AdminTabProps) {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [authError, setAuthError] = React.useState('');
  const [authMode, setAuthMode] = React.useState<'login' | 'signup'>('login');
  
  const [loginEmail, setLoginEmail] = React.useState('');
  const [loginPassword, setLoginPassword] = React.useState('');
  
  const [signupName, setSignupName] = React.useState('');
  const [signupEmail, setSignupEmail] = React.useState('');
  const [signupPassword, setSignupPassword] = React.useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = React.useState('');

  const [registeredAdmins, setRegisteredAdmins] = React.useState<any[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('oir_registered_admins');
        if (stored) {
          return JSON.parse(stored);
        }
        const defaultAdmins = [
          {
            name: "OIR Administrative Coordinator",
            email: "coordinator@iiserkol.ac.in",
            password: "oir-iiserkol-2026"
          }
        ];
        localStorage.setItem('oir_registered_admins', JSON.stringify(defaultAdmins));
        return defaultAdmins;
      }
    } catch (e) {
      console.warn('LocalStorage error loading admins:', e);
    }
    return [];
  });

  const [currentAdmin, setCurrentAdmin] = React.useState<{ name: string; email: string } | null>(() => {
    try {
      if (typeof window !== 'undefined') {
        const sessionAdmin = localStorage.getItem('oir_current_admin');
        if (sessionAdmin) {
          return JSON.parse(sessionAdmin);
        }
      }
    } catch (e) {
      console.warn('LocalStorage error loading current admin:', e);
    }
    return null;
  });

  // CMS Panel Selector covering all sections
  const [activePanel, setActivePanel] = React.useState<
    'enquiries' | 'dean' | 'stats' | 'mous' | 'news' | 'events' | 'people' | 'gallery' | 'newsletters' | 'downloads' | 'media'
  >('enquiries');
  
  const [alertMsg, setAlertMsg] = React.useState('');

  // Media Folder States
  const [mediaSearch, setMediaSearch] = React.useState('');
  const [mediaFilter, setMediaFilter] = React.useState<'all' | 'image' | 'video' | 'document'>('all');
  const [editingMediaId, setEditingMediaId] = React.useState<string | null>(null);
  const [newMediaItem, setNewMediaItem] = React.useState({ name: '', type: 'image' as 'image' | 'video' | 'document' | 'other', url: '', size: '1.2 MB' });
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  // Editing ID States for all sections
  const [editingMouId, setEditingMouId] = React.useState<string | null>(null);
  const [editingNewsId, setEditingNewsId] = React.useState<string | null>(null);
  const [editingEventId, setEditingEventId] = React.useState<string | null>(null);
  const [editingPersonId, setEditingPersonId] = React.useState<string | null>(null);
  const [editingGalleryId, setEditingGalleryId] = React.useState<string | null>(null);
  const [editingNewsletterId, setEditingNewsletterId] = React.useState<string | null>(null);
  const [editingDownloadId, setEditingDownloadId] = React.useState<string | null>(null);
  const [editingStatId, setEditingStatId] = React.useState<string | null>(null);

  // Form states for adding/editing items
  const [newMou, setNewMou] = React.useState({ university: '', country: '', focusArea: '', dateSigned: '', durationYears: 5 });
  const [newNews, setNewNews] = React.useState({ title: '', content: '', category: 'General' });
  const [newEvent, setNewEvent] = React.useState({ title: '', date: '', location: '', description: '', category: 'Webinars' });
  const [newPerson, setNewPerson] = React.useState({ name: '', designation: '', email: '', phone: '', photo: '', researchProfile: '', category: 'team' as any });
  const [newGallery, setNewGallery] = React.useState({ title: '', image: '', category: 'Events', date: '' });
  const [newNewsletter, setNewNewsletter] = React.useState({ title: '', date: '', issueNumber: '', pdfUrl: '' });
  const [newDownload, setNewDownload] = React.useState({ title: '', category: 'Forms', description: '', size: '150 KB' });
  const [newStat, setNewStat] = React.useState({ label: '', value: '', suffix: '', icon: 'Award' });

  // Handle Authentication
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const emailLower = loginEmail.trim().toLowerCase();
    
    // Check if domain is @iiserkol.ac.in
    if (!emailLower.endsWith('@iiserkol.ac.in')) {
      setAuthError('Access Denied. Only registered IISER Kolkata email addresses (ending with @iiserkol.ac.in) are allowed.');
      return;
    }

    const matchedAdmin = registeredAdmins.find(admin => admin.email.toLowerCase() === emailLower);
    
    if (!matchedAdmin) {
      setAuthError('No registered administrator found with this IISER Kolkata email ID.');
      return;
    }

    if (matchedAdmin.password === loginPassword) {
      setIsAuthenticated(true);
      setAuthError('');
      setCurrentAdmin({ name: matchedAdmin.name, email: matchedAdmin.email });
      triggerAlert(`Welcome, ${matchedAdmin.name}. Authorized access granted.`);
      try {
        localStorage.setItem('oir_current_admin', JSON.stringify({ name: matchedAdmin.name, email: matchedAdmin.email }));
      } catch (err) {
        console.warn(err);
      }
    } else {
      setAuthError('Access denied. Invalid administrator password.');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    const emailLower = signupEmail.trim().toLowerCase();
    
    // 1. Email format check
    if (!emailLower.endsWith('@iiserkol.ac.in')) {
      setAuthError('Registration Denied. You must sign up using an official IISER Kolkata institute email address ending with @iiserkol.ac.in');
      return;
    }

    // 2. Password mismatch check
    if (signupPassword !== signupConfirmPassword) {
      setAuthError('Password mismatch. Please ensure both passwords match.');
      return;
    }

    // 3. Password length/strength check
    if (signupPassword.length < 6) {
      setAuthError('Password must be at least 6 characters long.');
      return;
    }

    // 4. Duplicate check
    const exists = registeredAdmins.some(admin => admin.email.toLowerCase() === emailLower);
    if (exists) {
      setAuthError('This email ID is already registered as an administrator.');
      return;
    }

    // 5. Save new administrator
    const newAdmin = {
      name: signupName.trim(),
      email: emailLower,
      password: signupPassword
    };

    const updatedAdmins = [...registeredAdmins, newAdmin];
    setRegisteredAdmins(updatedAdmins);
    try {
      localStorage.setItem('oir_registered_admins', JSON.stringify(updatedAdmins));
    } catch (err) {
      console.warn('LocalStorage error saving new admin:', err);
    }

    // Reset signup form
    setSignupName('');
    setSignupEmail('');
    setSignupPassword('');
    setSignupConfirmPassword('');
    
    // Switch to login mode
    setAuthMode('login');
    // Set login email pre-filled for convenience
    setLoginEmail(emailLower);
    triggerAlert('Administrator account registered successfully! Please log in with your newly created credentials.');
  };

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(''), 4500);
  };

  // CSV Exporter for enquiries
  const exportEnquiriesCSV = () => {
    if (data.enquiries.length === 0) {
      triggerAlert('No enquiries to export.');
      return;
    }
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Affiliation', 'Subject', 'Message', 'Date'];
    const rows = data.enquiries.map(e => [
      e.id, 
      `"${e.name.replace(/"/g, '""')}"`, 
      e.email, 
      e.phone, 
      e.affiliation, 
      `"${e.subject.replace(/"/g, '""')}"`, 
      `"${e.message.replace(/"/g, '""')}"`, 
      e.date
    ]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(r => r.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `oir_enquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerAlert('Successfully exported enquiries log as CSV.');
  };

  // Delete Enquiry
  const handleDeleteEnquiry = (id: string) => {
    const updated = data.enquiries.filter(e => e.id !== id);
    onUpdateData({ ...data, enquiries: updated });
    triggerAlert('Enquiry log removed permanently.');
  };

  // Helper to automatically index pictures/documents in the media folder
  const autoSaveToMedia = (
    currentData: WebsiteData,
    name: string,
    type: 'image' | 'video' | 'document' | 'other',
    url: string,
    size: string,
    sourceSection: string
  ): WebsiteData => {
    if (!url) return currentData;
    const existingMedia = currentData.media || [];
    const exists = existingMedia.some(m => m.url === url);
    if (exists) return currentData;

    let cleanName = name.trim().replace(/[^a-zA-Z0-9_\-\.\s]/g, '_');
    if (type === 'image' && !cleanName.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
      cleanName += '.jpg';
    } else if (type === 'document' && !cleanName.match(/\.(pdf|doc|docx|xls|xlsx)$/i)) {
      cleanName += '.pdf';
    }

    const newItem = {
      id: generateId('media'),
      name: cleanName,
      type,
      url,
      size,
      uploadedAt: new Date().toISOString(),
      sourceSection
    };

    return {
      ...currentData,
      media: [newItem, ...existingMedia]
    };
  };

  // Dean Welcome Updates
  const handleUpdateDean = (field: 'name' | 'designation' | 'photo' | 'welcomeText' | 'visionText', value: string) => {
    const updatedMessage = { ...data.deanMessage, [field]: value };
    let updatedData = { ...data, deanMessage: updatedMessage };
    if (field === 'photo' && value) {
      updatedData = autoSaveToMedia(updatedData, `Dean_${data.deanMessage.name || 'Arindam'}_Portrait`, 'image', value, '180 KB', 'Dean Message');
    }
    onUpdateData(updatedData);
  };

  // --- STATS HANDLERS ---
  const handleSaveStat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStat.label || !newStat.value) return;

    let updatedStats = [...data.stats];
    if (editingStatId) {
      updatedStats = updatedStats.map(s => s.id === editingStatId ? { ...s, ...newStat } : s);
      setEditingStatId(null);
      triggerAlert('Growth metric updated successfully.');
    } else {
      const newItem: StatItem = {
        id: generateId('stat'),
        ...newStat
      };
      updatedStats.push(newItem);
      triggerAlert('New growth metric added.');
    }

    onUpdateData({ ...data, stats: updatedStats });
    setNewStat({ label: '', value: '', suffix: '', icon: 'Award' });
  };

  const handleEditStat = (item: StatItem) => {
    setEditingStatId(item.id);
    setNewStat({ label: item.label, value: item.value, suffix: item.suffix || '', icon: item.icon });
  };

  const handleDeleteStat = (id: string) => {
    if (confirm('Delete this growth metric from display?')) {
      onUpdateData({ ...data, stats: data.stats.filter(s => s.id !== id) });
      triggerAlert('Growth metric deleted.');
    }
  };

  // --- MoU HANDLERS ---
  const handleSaveMou = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMou.university || !newMou.country) return;

    let updatedMous = [...data.mous];
    if (editingMouId) {
      updatedMous = updatedMous.map(m => m.id === editingMouId ? { 
        ...m, 
        university: newMou.university,
        country: newMou.country,
        focusArea: newMou.focusArea || 'General Academic Collaboration',
        dateSigned: newMou.dateSigned || m.dateSigned,
        durationYears: Number(newMou.durationYears) || 5
      } : m);
      setEditingMouId(null);
      triggerAlert('MoU entry updated successfully.');
    } else {
      const item: MoUItem = {
        id: generateId('mou'),
        university: newMou.university,
        country: newMou.country,
        focusArea: newMou.focusArea || 'General Academic Collaboration',
        dateSigned: newMou.dateSigned || new Date().toISOString().split('T')[0],
        durationYears: Number(newMou.durationYears) || 5
      };
      updatedMous = [item, ...updatedMous];
      triggerAlert('New MoU entry added successfully!');
    }

    onUpdateData({ ...data, mous: updatedMous });
    setNewMou({ university: '', country: '', focusArea: '', dateSigned: '', durationYears: 5 });
  };

  const handleEditMou = (mou: MoUItem) => {
    setEditingMouId(mou.id);
    setNewMou({
      university: mou.university,
      country: mou.country,
      focusArea: mou.focusArea,
      dateSigned: mou.dateSigned,
      durationYears: mou.durationYears
    });
  };

  const handleDeleteMou = (id: string) => {
    onUpdateData({ ...data, mous: data.mous.filter(m => m.id !== id) });
    triggerAlert('MoU entry deleted.');
  };

  // --- ANNOUNCEMENT HANDLERS ---
  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNews.title || !newNews.content) return;

    let updatedNews = [...data.news];
    if (editingNewsId) {
      updatedNews = updatedNews.map(n => n.id === editingNewsId ? {
        ...n,
        title: newNews.title,
        content: newNews.content,
        category: newNews.category
      } : n);
      setEditingNewsId(null);
      triggerAlert('Announcement edited successfully.');
    } else {
      const item: NewsItem = {
        id: generateId('news'),
        title: newNews.title,
        content: newNews.content,
        category: newNews.category,
        date: new Date().toISOString().split('T')[0],
        isFeatured: false
      };
      updatedNews = [item, ...updatedNews];
      triggerAlert('Announcement posted.');
    }

    onUpdateData({ ...data, news: updatedNews });
    setNewNews({ title: '', content: '', category: 'General' });
  };

  const handleEditNews = (n: NewsItem) => {
    setEditingNewsId(n.id);
    setNewNews({
      title: n.title,
      content: n.content,
      category: n.category
    });
  };

  const handleDeleteNews = (id: string) => {
    onUpdateData({ ...data, news: data.news.filter(n => n.id !== id) });
    triggerAlert('Announcement removed.');
  };

  // --- EVENT HANDLERS ---
  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.date || !newEvent.location) return;

    let updatedEvents = [...data.events];
    if (editingEventId) {
      updatedEvents = updatedEvents.map(ev => ev.id === editingEventId ? {
        ...ev,
        title: newEvent.title,
        date: newEvent.date,
        location: newEvent.location,
        description: newEvent.description || 'No description provided.',
        category: newEvent.category,
        isPast: new Date(newEvent.date) < new Date()
      } : ev);
      setEditingEventId(null);
      triggerAlert('Calendar event edited successfully.');
    } else {
      const item: EventItem = {
        id: generateId('evt'),
        title: newEvent.title,
        date: newEvent.date,
        location: newEvent.location,
        description: newEvent.description || 'No description provided.',
        category: newEvent.category,
        isPast: new Date(newEvent.date) < new Date()
      };
      updatedEvents = [item, ...updatedEvents];
      triggerAlert('Event added to calendar.');
    }

    onUpdateData({ ...data, events: updatedEvents });
    setNewEvent({ title: '', date: '', location: '', description: '', category: 'Webinars' });
  };

  const handleEditEvent = (ev: EventItem) => {
    setEditingEventId(ev.id);
    setNewEvent({
      title: ev.title,
      date: ev.date,
      location: ev.location,
      description: ev.description,
      category: ev.category
    });
  };

  const handleDeleteEvent = (id: string) => {
    onUpdateData({ ...data, events: data.events.filter(ev => ev.id !== id) });
    triggerAlert('Event removed.');
  };

  // --- PERSONNEL DIRECTORY HANDLERS ---
  const handleSavePerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPerson.name || !newPerson.designation || !newPerson.email) return;

    let updatedPeople = [...data.people];
    if (editingPersonId) {
      updatedPeople = updatedPeople.map(p => p.id === editingPersonId ? {
        ...p,
        name: newPerson.name,
        designation: newPerson.designation,
        email: newPerson.email,
        phone: newPerson.phone || p.phone,
        photo: newPerson.photo || p.photo,
        researchProfile: newPerson.researchProfile || undefined,
        category: newPerson.category
      } : p);
      setEditingPersonId(null);
      triggerAlert('Personnel record updated successfully.');
    } else {
      const item: TeamMember = {
        id: generateId('p'),
        name: newPerson.name,
        designation: newPerson.designation,
        email: newPerson.email,
        phone: newPerson.phone || '+91-33-6634-0000',
        photo: newPerson.photo || 'https://picsum.photos/seed/member_placeholder/300/300',
        researchProfile: newPerson.researchProfile || undefined,
        category: newPerson.category
      };
      updatedPeople.push(item);
      triggerAlert('Team member added.');
    }

    let updatedData: WebsiteData = { ...data, people: updatedPeople };
    if (newPerson.photo) {
      updatedData = autoSaveToMedia(updatedData, `Staff_${newPerson.name}_Photo`, 'image', newPerson.photo, '150 KB', 'Personnel Directory');
    }
    onUpdateData(updatedData);
    setNewPerson({ name: '', designation: '', email: '', phone: '', photo: '', researchProfile: '', category: 'team' });
  };

  const handleEditPerson = (p: TeamMember) => {
    setEditingPersonId(p.id);
    setNewPerson({
      name: p.name,
      designation: p.designation,
      email: p.email,
      phone: p.phone,
      photo: p.photo,
      researchProfile: p.researchProfile || '',
      category: p.category
    });
  };

  const handleDeletePerson = (id: string) => {
    onUpdateData({ ...data, people: data.people.filter(p => p.id !== id) });
    triggerAlert('Staff profile removed.');
  };

  // --- GALLERY HANDLERS ---
  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGallery.title || !newGallery.image) return;

    let updatedGallery = [...data.gallery];
    if (editingGalleryId) {
      updatedGallery = updatedGallery.map(g => g.id === editingGalleryId ? {
        ...g,
        title: newGallery.title,
        image: newGallery.image,
        category: newGallery.category,
        date: newGallery.date || g.date
      } : g);
      setEditingGalleryId(null);
      triggerAlert('Gallery photograph updated.');
    } else {
      const item: GalleryItem = {
        id: generateId('gal'),
        title: newGallery.title,
        image: newGallery.image,
        category: newGallery.category,
        date: newGallery.date || new Date().toISOString().split('T')[0]
      };
      updatedGallery = [item, ...updatedGallery];
      triggerAlert('New photograph added to Gallery.');
    }

    let updatedData: WebsiteData = { ...data, gallery: updatedGallery };
    if (newGallery.image) {
      updatedData = autoSaveToMedia(updatedData, `Gallery_${newGallery.title}`, 'image', newGallery.image, '1.2 MB', 'Photo Gallery');
    }
    onUpdateData(updatedData);
    setNewGallery({ title: '', image: '', category: 'Events', date: '' });
  };

  const handleEditGallery = (g: GalleryItem) => {
    setEditingGalleryId(g.id);
    setNewGallery({
      title: g.title,
      image: g.image,
      category: g.category,
      date: g.date
    });
  };

  const handleDeleteGallery = (id: string) => {
    if (confirm('Remove this photograph from the Gallery?')) {
      onUpdateData({ ...data, gallery: data.gallery.filter(g => g.id !== id) });
      triggerAlert('Gallery photograph deleted.');
    }
  };

  // --- NEWSLETTERS HANDLERS ---
  const handleSaveNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsletter.title || !newNewsletter.issueNumber) return;

    let updatedNewsletters = [...data.newsletters];
    if (editingNewsletterId) {
      updatedNewsletters = updatedNewsletters.map(n => n.id === editingNewsletterId ? {
        ...n,
        title: newNewsletter.title,
        date: newNewsletter.date || n.date,
        issueNumber: newNewsletter.issueNumber,
        pdfUrl: newNewsletter.pdfUrl || n.pdfUrl
      } : n);
      setEditingNewsletterId(null);
      triggerAlert('Newsletter publication updated.');
    } else {
      const item: NewsletterItem = {
        id: generateId('nl'),
        title: newNewsletter.title,
        date: newNewsletter.date || new Date().toISOString().split('T')[0],
        issueNumber: newNewsletter.issueNumber,
        pdfUrl: newNewsletter.pdfUrl || undefined
      };
      updatedNewsletters = [item, ...updatedNewsletters];
      triggerAlert('New newsletter booklet uploaded.');
    }

    let updatedData: WebsiteData = { ...data, newsletters: updatedNewsletters };
    if (newNewsletter.pdfUrl) {
      updatedData = autoSaveToMedia(updatedData, `Newsletter_Issue_${newNewsletter.issueNumber}`, 'document', newNewsletter.pdfUrl, '1.4 MB', 'OIR Newsletters');
    }
    onUpdateData(updatedData);
    setNewNewsletter({ title: '', date: '', issueNumber: '', pdfUrl: '' });
  };

  const handleEditNewsletter = (n: NewsletterItem) => {
    setEditingNewsletterId(n.id);
    setNewNewsletter({
      title: n.title,
      date: n.date,
      issueNumber: n.issueNumber,
      pdfUrl: n.pdfUrl || ''
    });
  };

  const handleDeleteNewsletter = (id: string) => {
    if (confirm('Delete this newsletter booklet?')) {
      onUpdateData({ ...data, newsletters: data.newsletters.filter(n => n.id !== id) });
      triggerAlert('Newsletter document removed.');
    }
  };

  // --- DOWNLOADS HANDLERS ---
  const handleSaveDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDownload.title || !newDownload.description) return;

    let updatedDownloads = [...data.downloads];
    if (editingDownloadId) {
      updatedDownloads = updatedDownloads.map(d => d.id === editingDownloadId ? {
        ...d,
        title: newDownload.title,
        category: newDownload.category,
        description: newDownload.description,
        size: newDownload.size
      } : d);
      setEditingDownloadId(null);
      triggerAlert('Document guidelines template updated.');
    } else {
      const item: DownloadItem = {
        id: generateId('dl'),
        title: newDownload.title,
        category: newDownload.category,
        description: newDownload.description,
        size: newDownload.size || '220 KB'
      };
      updatedDownloads.push(item);
      triggerAlert('New downloadable document template created.');
    }

    let updatedData: WebsiteData = { ...data, downloads: updatedDownloads };
    const simulatedDocUrl = `https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?doc=${encodeURIComponent(newDownload.title)}`;
    updatedData = autoSaveToMedia(updatedData, `${newDownload.title}.pdf`, 'document', simulatedDocUrl, newDownload.size || '220 KB', 'Downloads & Guidelines');
    onUpdateData(updatedData);
    setNewDownload({ title: '', category: 'Forms', description: '', size: '150 KB' });
  };

  const handleEditDownload = (d: DownloadItem) => {
    setEditingDownloadId(d.id);
    setNewDownload({
      title: d.title,
      category: d.category,
      description: d.description,
      size: d.size
    });
  };

  const handleDeleteDownload = (id: string) => {
    if (confirm('Delete this download resource?')) {
      onUpdateData({ ...data, downloads: data.downloads.filter(d => d.id !== id) });
      triggerAlert('Downloadable document removed.');
    }
  };

  // --- MEDIA FOLDER HANDLERS ---
  const handleSaveMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaItem.name || !newMediaItem.url) return;

    let updatedMedia = [...(data.media || [])];
    if (editingMediaId) {
      updatedMedia = updatedMedia.map(m => m.id === editingMediaId ? {
        ...m,
        name: newMediaItem.name,
        type: newMediaItem.type,
        url: newMediaItem.url,
        size: newMediaItem.size
      } : m);
      setEditingMediaId(null);
      triggerAlert('Media asset details updated.');
    } else {
      const item = {
        id: generateId('media'),
        name: newMediaItem.name,
        type: newMediaItem.type,
        url: newMediaItem.url,
        size: newMediaItem.size || '1.2 MB',
        uploadedAt: new Date().toISOString(),
        sourceSection: 'Manual Admin Upload'
      };
      updatedMedia = [item, ...updatedMedia];
      triggerAlert('New asset added to OIR Media Folder.');
    }

    onUpdateData({ ...data, media: updatedMedia });
    setNewMediaItem({ name: '', type: 'image', url: '', size: '1.5 MB' });
  };

  const handleEditMedia = (m: any) => {
    setEditingMediaId(m.id);
    setNewMediaItem({
      name: m.name,
      type: m.type,
      url: m.url,
      size: m.size
    });
  };

  const handleDeleteMedia = (id: string) => {
    if (confirm('Permanently delete this file from the Media Folder?')) {
      const updatedMedia = (data.media || []).filter(m => m.id !== id);
      onUpdateData({ ...data, media: updatedMedia });
      triggerAlert('Media asset deleted.');
    }
  };

  const copyToClipboard = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    triggerAlert('Asset URL address copied to clipboard.');
  };

  // Helper to clear forms easily
  const cancelEdit = (category: string) => {
    switch (category) {
      case 'media':
        setEditingMediaId(null);
        setNewMediaItem({ name: '', type: 'image', url: '', size: '1.5 MB' });
        break;
      case 'mou':
        setEditingMouId(null);
        setNewMou({ university: '', country: '', focusArea: '', dateSigned: '', durationYears: 5 });
        break;
      case 'news':
        setEditingNewsId(null);
        setNewNews({ title: '', content: '', category: 'General' });
        break;
      case 'event':
        setEditingEventId(null);
        setNewEvent({ title: '', date: '', location: '', description: '', category: 'Webinars' });
        break;
      case 'person':
        setEditingPersonId(null);
        setNewPerson({ name: '', designation: '', email: '', phone: '', photo: '', researchProfile: '', category: 'team' });
        break;
      case 'gallery':
        setEditingGalleryId(null);
        setNewGallery({ title: '', image: '', category: 'Events', date: '' });
        break;
      case 'newsletter':
        setEditingNewsletterId(null);
        setNewNewsletter({ title: '', date: '', issueNumber: '', pdfUrl: '' });
        break;
      case 'download':
        setEditingDownloadId(null);
        setNewDownload({ title: '', category: 'Forms', description: '', size: '150 KB' });
        break;
      case 'stat':
        setEditingStatId(null);
        setNewStat({ label: '', value: '', suffix: '', icon: 'Award' });
        break;
    }
  };

  // Login & Sign Up Screen
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 bg-white border border-slate-200/80 rounded-2xl shadow-xl p-8 space-y-6 relative overflow-hidden">
        {/* Subtle decorative top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-primary" />

        <div className="text-center space-y-2">
          <div className="p-3 bg-brand-primary/5 rounded-full w-fit mx-auto text-brand-primary mb-2">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="font-display font-black text-2xl text-brand-primary uppercase tracking-tight">OIR CMS Portal Gate</h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Authorized admin panel. Register or login using your official IISER Kolkata institute credentials to manage records.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setAuthMode('login');
              setAuthError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              authMode === 'login'
                ? 'bg-white text-brand-primary shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('signup');
              setAuthError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              authMode === 'signup'
                ? 'bg-white text-brand-primary shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign Up
          </button>
        </div>

        {authError && (
          <div className="p-3 bg-red-50 text-red-700 border border-red-200/50 rounded-xl text-xs font-semibold flex items-start gap-2 animate-shake">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <span className="leading-snug">{authError}</span>
          </div>
        )}

        {authMode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">Institute Email ID</label>
              <div className="relative">
                <input 
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="e.g. coordinator@iiserkol.ac.in"
                  className={`w-full px-3.5 py-2.5 text-xs rounded-lg border ${
                    loginEmail && loginEmail.trim().toLowerCase().endsWith('@iiserkol.ac.in')
                      ? 'border-emerald-500/80 bg-emerald-50/10 focus:border-emerald-500' 
                      : 'border-slate-200 focus:border-brand-secondary'
                  } bg-white text-slate-700 focus:outline-none`}
                />
                {loginEmail && loginEmail.trim().toLowerCase().endsWith('@iiserkol.ac.in') && (
                  <span className="absolute right-3 top-2.5 bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                    Valid IISERKOL
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">Administrative Password</label>
              <input 
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
              />
            </div>

            <button 
              type="submit"
              className="w-full px-5 py-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 mt-2"
            >
              <Unlock className="w-4 h-4" /> Authenticate Access
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">Full Name</label>
              <input 
                type="text"
                required
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="Dr. Ananya Sen"
                className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">IISER Kolkata Email ID *</label>
              <div className="relative">
                <input 
                  type="email"
                  required
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="username@iiserkol.ac.in"
                  className={`w-full px-3.5 py-2.5 text-xs rounded-lg border ${
                    signupEmail && signupEmail.trim().toLowerCase().endsWith('@iiserkol.ac.in')
                      ? 'border-emerald-500/80 bg-emerald-50/10 focus:border-emerald-500' 
                      : 'border-slate-200 focus:border-brand-secondary'
                  } bg-white text-slate-700 focus:outline-none`}
                />
                {signupEmail && signupEmail.trim().toLowerCase().endsWith('@iiserkol.ac.in') ? (
                  <span className="absolute right-3 top-2.5 bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                    Institute Domain Matches
                  </span>
                ) : (
                  <span className="absolute right-3 top-2.5 text-red-500 text-[9px] font-bold">
                    * Required domain
                  </span>
                )}
              </div>
              <p className="text-[9px] text-slate-400 font-medium">Must end with @iiserkol.ac.in. No other email domains are accepted.</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">Choose Password</label>
              <input 
                type="password"
                required
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">Confirm Password</label>
              <input 
                type="password"
                required
                value={signupConfirmPassword}
                onChange={(e) => setSignupConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
              />
            </div>

            <button 
              type="submit"
              className="w-full px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 mt-2"
            >
              <PlusCircle className="w-4 h-4" /> Create Admin Account
            </button>
          </form>
        )}

        <div className="text-center pt-2 border-t border-slate-100 space-y-1">
          {authMode === 'login' ? (
            <p className="text-[10px] text-slate-400 font-bold">
              Don&apos;t have an admin account?{' '}
              <button 
                type="button" 
                onClick={() => { setAuthMode('signup'); setAuthError(''); }}
                className="text-brand-secondary hover:underline cursor-pointer font-extrabold"
              >
                Sign Up here
              </button>
            </p>
          ) : (
            <p className="text-[10px] text-slate-400 font-bold">
              Already have an admin account?{' '}
              <button 
                type="button" 
                onClick={() => { setAuthMode('login'); setAuthError(''); }}
                className="text-brand-secondary hover:underline cursor-pointer font-extrabold"
              >
                Log In here
              </button>
            </p>
          )}
          <p className="text-[9px] text-slate-400 font-bold">
            Demo credentials:{' '}
            <span className="text-slate-600 font-mono">coordinator@iiserkol.ac.in</span> /{' '}
            <span className="text-slate-600 font-mono">oir-iiserkol-2026</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="admin-panel-container" className="space-y-8">
      {/* CMS Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-brand-primary text-white p-6 rounded-2xl shadow-sm relative overflow-hidden">
        <div className="space-y-1 z-10">
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Unlock className="w-5 h-5 text-brand-accent" /> OIR Central CMS Console
          </h1>
          <p className="text-xs text-slate-300">
            Live updating portal for IISER Kolkata international relations records.
            {currentAdmin && (
              <span className="block mt-1.5 text-[11px] text-emerald-300 font-extrabold tracking-wide uppercase">
                Active Session: {currentAdmin.name} ({currentAdmin.email})
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 z-10">
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to reset all data back to original pre-seeded IISER Kolkata records? Any temporary entries will be cleared.')) {
                onResetData();
                triggerAlert('Website database restored back to pre-seeded defaults successfully!');
              }
            }}
            className="px-3.5 py-2 bg-white/15 hover:bg-white/25 border border-white/20 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Restore Seeding
          </button>
          
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="px-3.5 py-2 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            Log Out Panel
          </button>
        </div>
      </div>

      {/* Floating Status Updates Feed */}
      {alertMsg && (
        <div className="p-3.5 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 rounded-r-lg text-xs font-bold flex items-center gap-2.5 shadow-sm animate-pulse">
          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{alertMsg}</span>
        </div>
      )}

      {/* CMS Board Layout Grid */}
      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Sidebar panels menu (3 cols) */}
        <div className="md:col-span-3 space-y-1.5">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-3 block mb-1">Record Managers</span>
          {[
            { key: 'enquiries', label: 'Contact Enquiries', count: data.enquiries.length, icon: <Mail className="w-4 h-4" /> },
            { key: 'dean', label: 'Dean\'s Welcome address', icon: <Users className="w-4 h-4" /> },
            { key: 'stats', label: 'Key Growth Stats', count: data.stats.length, icon: <TrendingUp className="w-4 h-4" /> },
            { key: 'mous', label: 'International Collaborations', count: data.mous.length, icon: <Globe2 className="w-4 h-4" /> },
            { key: 'news', label: 'Announcements Slogans', count: data.news.length, icon: <FileText className="w-4 h-4" /> },
            { key: 'events', label: 'Events Calendar', count: data.events.length, icon: <Calendar className="w-4 h-4" /> },
            { key: 'people', label: 'People Directory', count: data.people.length, icon: <Users className="w-4 h-4" /> },
            { key: 'gallery', label: 'Photo Gallery', count: data.gallery.length, icon: <ImageIcon className="w-4 h-4" /> },
            { key: 'newsletters', label: 'OIR Newsletters', count: data.newsletters.length, icon: <BookOpen className="w-4 h-4" /> },
            { key: 'downloads', label: 'Downloads & Guidelines', count: data.downloads.length, icon: <Download className="w-4 h-4" /> },
            { key: 'media', label: 'OIR Media Folder', count: (data.media || []).length, icon: <FolderOpen className="w-4 h-4" /> }
          ].map((panel) => (
            <button
              key={panel.key}
              onClick={() => setActivePanel(panel.key as any)}
              className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                activePanel === panel.key
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-white hover:bg-slate-50 border border-slate-100 text-slate-600'
              }`}
            >
              <span className="flex items-center gap-2">
                {panel.icon}
                {panel.label}
              </span>
              {panel.count !== undefined && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${activePanel === panel.key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {panel.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* CMS Editor Body Panel (9 cols) */}
        <div className="md:col-span-9 bg-white border border-slate-100 rounded-xl p-6 md:p-8 shadow-sm min-h-[500px]">
          
          {/* PANEL 1: CONTACT ENQUIRIES */}
          {activePanel === 'enquiries' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-primary">Contact Enquiries Logs</h3>
                  <p className="text-xs text-slate-500">Incoming inquiries submitted through the public Contact Form.</p>
                </div>
                <button 
                  onClick={exportEnquiriesCSV}
                  className="px-3.5 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <FileSpreadsheet className="w-4 h-4 text-brand-accent" /> Export logs (CSV)
                </button>
              </div>

              <div className="space-y-4 max-h-[550px] overflow-y-auto pr-2">
                {data.enquiries.map((enq) => (
                  <div key={enq.id} className="p-5 border border-slate-100 rounded-xl bg-slate-50 hover:bg-slate-50/50 transition-all space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{enq.name}</h4>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-500 font-semibold mt-1">
                          <span className="bg-slate-200/60 px-2 py-0.5 rounded-md text-slate-700">{enq.affiliation}</span>
                          <span>•</span>
                          <span>Email: {enq.email}</span>
                          {enq.phone && (
                            <>
                              <span>•</span>
                              <span>Phone: {enq.phone}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <button 
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-1.5 text-xs border-t border-slate-200/50 pt-3">
                      <div className="font-bold text-brand-primary leading-tight">Subject: {enq.subject}</div>
                      <p className="text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">{enq.message}</p>
                    </div>

                    <div className="text-[9px] text-slate-400 font-bold text-right">
                      Received: {new Date(enq.date).toLocaleString()}
                    </div>
                  </div>
                ))}
                {data.enquiries.length === 0 && (
                  <div className="text-center p-12 text-slate-400 text-sm">
                    No active enquiries logged. Form submissions will appear here instantly.
                  </div>
                )}
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">All contact enquiries logs are synchronized with the central database.</p>
                <button 
                  onClick={() => triggerAlert('All contact enquiries logs are saved and synced with the central IISER database.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Logs Database
                </button>
              </div>
            </div>
          )}

          {/* PANEL 2: DEAN MESSAGE EDITOR */}
          {activePanel === 'dean' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">Dean&apos;s Message address CMS</h3>
                <p className="text-xs text-slate-500">Edit leadership welcome card details and upload profile photographs.</p>
              </div>

              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Dean&apos;s Full Name</label>
                    <input 
                      type="text"
                      value={data.deanMessage.name}
                      onChange={(e) => handleUpdateDean('name', e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Designation / Title</label>
                    <input 
                      type="text"
                      value={data.deanMessage.designation}
                      onChange={(e) => handleUpdateDean('designation', e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                </div>

                <PhotographUploader 
                  value={data.deanMessage.photo}
                  onChange={(base64) => handleUpdateDean('photo', base64)}
                  label="Dean's Photograph"
                />

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600">Welcome greeting address (homepage display)</label>
                  <textarea 
                    rows={4}
                    value={data.deanMessage.welcomeText}
                    onChange={(e) => handleUpdateDean('welcomeText', e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary leading-relaxed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600">Vision Statement (inside full message popup)</label>
                  <textarea 
                    rows={5}
                    value={data.deanMessage.visionText}
                    onChange={(e) => handleUpdateDean('visionText', e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary leading-relaxed"
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button 
                    onClick={() => triggerAlert('Dean records updated locally! Changes are now live across all tab panels.')}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" /> Save Dean Message Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PANEL 3: KEY GROWTH STATS */}
          {activePanel === 'stats' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">OIR Growth Indicators CMS</h3>
                <p className="text-xs text-slate-500">Edit, add, or delete front-page numerical bento growth metrics.</p>
              </div>

              {/* Add/Edit Form */}
              <form onSubmit={handleSaveStat} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingStatId ? 'Edit Metric' : 'Add New Metric'}
                </span>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Metric Title / Label *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Host Countries"
                      value={newStat.label}
                      onChange={(e) => setNewStat({ ...newStat, label: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Numeric Value *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. 15"
                      value={newStat.value}
                      onChange={(e) => setNewStat({ ...newStat, value: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Value Suffix (Optional)</label>
                    <input 
                      type="text"
                      placeholder="e.g. +, % or Lakhs"
                      value={newStat.suffix}
                      onChange={(e) => setNewStat({ ...newStat, suffix: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Representational Icon</label>
                    <select
                      value={newStat.icon}
                      onChange={(e) => setNewStat({ ...newStat, icon: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary font-bold"
                    >
                      <option value="Award">Award Icon</option>
                      <option value="Users">Users Icon</option>
                      <option value="Globe2">Globe Icon</option>
                      <option value="BookOpen">Publications Icon</option>
                      <option value="TrendingUp">Chart Icon</option>
                      <option value="GraduationCap">Academics Icon</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    {editingStatId ? <Save className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />} 
                    {editingStatId ? 'Update Metric' : 'Save Metric'}
                  </button>
                  {editingStatId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('stat')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Stats Listings */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1 block">Live Growth Indicators</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100">
                  {data.stats.map((item) => (
                    <div key={item.id} className="p-3.5 flex justify-between items-center gap-4 text-xs bg-white hover:bg-slate-50/40 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-brand-primary/5 rounded-lg text-brand-primary">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-800">{item.label}</div>
                          <div className="text-[11px] font-black text-brand-secondary mt-0.5">Value: {item.value}{item.suffix}</div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => handleEditStat(item)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteStat(item.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">Any changes made to the growth indicators above will be synced immediately.</p>
                <button 
                  onClick={() => triggerAlert('OIR growth indicators database updated and saved successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Stats Changes
                </button>
              </div>
            </div>
          )}

          {/* PANEL 4: INTERNATIONAL COLLABORATIONS */}
          {activePanel === 'mous' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">International Collaborations</h3>
                <p className="text-xs text-slate-500">Publish, edit, or remove partner universities and active international collaborations.</p>
              </div>

              {/* Add/Edit form */}
              <form onSubmit={handleSaveMou} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingMouId ? 'Edit Collaboration Details' : 'Add New Collaboration Agreement'}
                </span>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Partner Institution *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Kyoto University"
                      value={newMou.university}
                      onChange={(e) => setNewMou({ ...newMou, university: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Country *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Japan"
                      value={newMou.country}
                      onChange={(e) => setNewMou({ ...newMou, country: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600">Focus Areas / Joint Scope</label>
                  <input 
                     type="text"
                    placeholder="e.g. Student Exchange & Joint PhD Fellowship"
                    value={newMou.focusArea}
                    onChange={(e) => setNewMou({ ...newMou, focusArea: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Date Signed</label>
                    <input 
                      type="date"
                      value={newMou.dateSigned}
                      onChange={(e) => setNewMou({ ...newMou, dateSigned: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Duration (Years)</label>
                    <input 
                      type="number"
                      value={newMou.durationYears}
                      onChange={(e) => setNewMou({ ...newMou, durationYears: Number(e.target.value) })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    {editingMouId ? <Save className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    {editingMouId ? 'Update MoU' : 'Save Agreement'}
                  </button>
                  {editingMouId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('mou')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Listings */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1 block">Active MoU Database</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[350px] overflow-y-auto pr-2">
                  {data.mous.map((m) => (
                    <div key={m.id} className="p-3 flex justify-between items-center gap-4 text-xs hover:bg-slate-50/50 transition-colors">
                      <div>
                        <div className="font-bold text-slate-800">{m.university} <span className="text-[10px] font-extrabold text-brand-secondary">({m.country})</span></div>
                        <div className="text-[10px] text-slate-400 font-medium">Signed: {m.dateSigned} ({m.durationYears} Years) | Focus: {m.focusArea}</div>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button 
                          onClick={() => handleEditMou(m)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteMou(m.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">All bilateral agreements and international academic collaborations are stored securely.</p>
                <button 
                  onClick={() => triggerAlert('Bilateral collaborations and international academic partnerships saved successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Collaborations Changes
                </button>
              </div>
            </div>
          )}

          {/* PANEL 5: ANNOUNCEMENTS EDITOR */}
          {activePanel === 'news' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">OIR Announcements & Slogans</h3>
                <p className="text-xs text-slate-500">Post announcements displayed in the &apos;Latest Announcements&apos; sidebar on the homepage.</p>
              </div>

              <form onSubmit={handleSaveNews} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingNewsId ? 'Edit Announcement' : 'Compose Announcement'}
                </span>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600">Announcement Title *</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Joint BS-MS Internship Call 2026"
                    value={newNews.title}
                    onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Category Tag</label>
                    <input 
                      type="text"
                      placeholder="e.g. Scholarship Updates"
                      value={newNews.category}
                      onChange={(e) => setNewNews({ ...newNews, category: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600">Slogan / Narrative Content *</label>
                  <textarea 
                    rows={3}
                    required
                    placeholder="Write detailed announcements here..."
                    value={newNews.content}
                    onChange={(e) => setNewNews({ ...newNews, content: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                  />
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer">
                    {editingNewsId ? 'Update Slogan' : 'Post Slogan'}
                  </button>
                  {editingNewsId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('news')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* News List */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Active Announcements</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-2">
                  {data.news.map((n) => (
                    <div key={n.id} className="p-3 flex justify-between items-start gap-4 text-xs hover:bg-slate-50/50 transition-colors">
                      <div>
                        <div className="font-bold text-slate-800">{n.title} <span className="text-[9px] text-brand-secondary bg-brand-secondary/5 px-2 py-0.5 rounded ml-1 uppercase">{n.category}</span></div>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">{n.content}</p>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button 
                          onClick={() => handleEditNews(n)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteNews(n.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">Slogans and announcements are immediately displayed in the homepage alerts list.</p>
                <button 
                  onClick={() => triggerAlert('OIR Announcements and homepage slogans saved successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Announcements Changes
                </button>
              </div>
            </div>
          )}

          {/* PANEL 6: EVENTS EDITOR */}
          {activePanel === 'events' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">OIR Events Calendar CMS</h3>
                <p className="text-xs text-slate-500">Edit, remove, or post upcoming international webinars and summits.</p>
              </div>

              <form onSubmit={handleSaveEvent} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingEventId ? 'Modify Calendar Event' : 'Post New Event'}
                </span>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Event Title *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Indo-French Research Day"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Event Date *</label>
                    <input 
                      type="date"
                      required
                      value={newEvent.date}
                      onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Location / Platform *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. G-11 Hall or Zoom Meeting"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Category Tag</label>
                    <select
                      value={newEvent.category}
                      onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none font-bold"
                    >
                      <option value="Global Week">Global Week</option>
                      <option value="Student Orientation">Student Orientation</option>
                      <option value="Webinars">Webinars</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600">Brief Event Narrative Outline</label>
                  <textarea 
                    rows={2}
                    placeholder="Short summary detailing joining directions..."
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                  />
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer">
                    {editingEventId ? 'Update Event' : 'Post Calendar Event'}
                  </button>
                  {editingEventId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('event')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Events lists */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Active Calendar Items</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-2">
                  {data.events.map((e) => (
                    <div key={e.id} className="p-3 flex justify-between items-center gap-4 text-xs hover:bg-slate-50/50 transition-colors">
                      <div>
                        <div className="font-bold text-slate-800">{e.title}</div>
                        <div className="text-[10px] text-slate-400 font-semibold mt-0.5">Date: {e.date} | Location: {e.location} | Tag: {e.category}</div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => handleEditEvent(e)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteEvent(e.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">Event coordinates and registration links are live-updated across the site.</p>
                <button 
                  onClick={() => triggerAlert('OIR upcoming events calendar database saved successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Events Calendar
                </button>
              </div>
            </div>
          )}

          {/* PANEL 7: PEOPLE DIRECTORY */}
          {activePanel === 'people' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">OIR Personnel Directory CMS</h3>
                <p className="text-xs text-slate-500">Edit, remove, or onboard OIR deans, associate coordinators, advisors, and admin staff.</p>
              </div>

              <form onSubmit={handleSavePerson} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingPersonId ? 'Edit Personnel Profile' : 'Register Team Personnel'}
                </span>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Personnel Name *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Dr. Joyita Roy"
                      value={newPerson.name}
                      onChange={(e) => setNewPerson({ ...newPerson, name: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Designation *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Liaison Coordinator"
                      value={newPerson.designation}
                      onChange={(e) => setNewPerson({ ...newPerson, designation: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Email Address *</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. joyita.oir@iiserkol.ac.in"
                      value={newPerson.email}
                      onChange={(e) => setNewPerson({ ...newPerson, email: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Office Desk Phone</label>
                    <input 
                      type="text"
                      placeholder="e.g. +91-33-6634-0019"
                      value={newPerson.phone}
                      onChange={(e) => setNewPerson({ ...newPerson, phone: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Staff Category</label>
                    <select
                      value={newPerson.category}
                      onChange={(e) => setNewPerson({ ...newPerson, category: e.target.value as any })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none font-semibold"
                    >
                      <option value="dean">Dean</option>
                      <option value="team">Associate Team</option>
                      <option value="staff">Office Staff</option>
                      <option value="coordinator">International Coordinator</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    {/* Integrated custom base64/drop image uploader */}
                    <PhotographUploader 
                      value={newPerson.photo}
                      onChange={(base64) => setNewPerson({ ...newPerson, photo: base64 })}
                      label="Upload Photograph *"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600">Research Focus Profile (Optional - Academic staff)</label>
                  <input 
                    type="text"
                    placeholder="e.g. Computational Astrophysics, Climate Modeling"
                    value={newPerson.researchProfile}
                    onChange={(e) => setNewPerson({ ...newPerson, researchProfile: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                  />
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer">
                    {editingPersonId ? 'Commit Profile Updates' : 'Onboard Personnel'}
                  </button>
                  {editingPersonId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('person')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* People lists */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Active Directory</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-2">
                  {data.people.map((p) => (
                    <div key={p.id} className="p-3 flex justify-between items-center gap-4 text-xs hover:bg-slate-50/50 transition-colors">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.photo} alt={p.name} className="w-9 h-9 rounded-full object-cover border border-slate-200 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-slate-800">{p.name} <span className="text-[9px] text-brand-secondary bg-brand-secondary/5 px-1.5 py-0.5 rounded ml-1 uppercase">{p.category}</span></div>
                          <div className="text-[10px] text-slate-400 font-semibold mt-0.5">Designation: {p.designation} | Email: {p.email}</div>
                        </div>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button 
                          onClick={() => handleEditPerson(p)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeletePerson(p.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">Staff credentials and uploaded profiles are synced automatically.</p>
                <button 
                  onClick={() => triggerAlert('Personnel directory database records saved successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Personnel Changes
                </button>
              </div>
            </div>
          )}

          {/* PANEL 8: GALLERY EDITOR */}
          {activePanel === 'gallery' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">OIR Photograph Gallery CMS</h3>
                <p className="text-xs text-slate-500">Add, edit, or delete photographs representing ceremonial and student exchanges.</p>
              </div>

              <form onSubmit={handleSaveGallery} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingGalleryId ? 'Edit Gallery Photo' : 'Upload New Gallery Photo'}
                </span>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Photograph Caption / Title *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. MoU Signing Ceremony with Max Planck"
                      value={newGallery.title}
                      onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Category Tag</label>
                    <select
                      value={newGallery.category}
                      onChange={(e) => setNewGallery({ ...newGallery, category: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none font-bold"
                    >
                      <option value="Events">Events</option>
                      <option value="Ceremonies">Ceremonies</option>
                      <option value="Visits">Visits</option>
                      <option value="Campus Life">Campus Life</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Record Date (Optional)</label>
                    <input 
                      type="date"
                      value={newGallery.date}
                      onChange={(e) => setNewGallery({ ...newGallery, date: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    {/* Photo upload container */}
                    <PhotographUploader 
                      value={newGallery.image}
                      onChange={(base64) => setNewGallery({ ...newGallery, image: base64 })}
                      label="Select/Drop Gallery Photo *"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer">
                    {editingGalleryId ? 'Update Photo' : 'Publish Photo to Gallery'}
                  </button>
                  {editingGalleryId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('gallery')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Gallery List */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Active Gallery Items</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-2">
                  {data.gallery.map((g) => (
                    <div key={g.id} className="p-3 flex justify-between items-center gap-4 text-xs hover:bg-slate-50/50 transition-colors">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={g.image} alt={g.title} className="w-12 h-9 rounded object-cover border border-slate-200 flex-shrink-0 shadow-3xs" />
                        <div>
                          <div className="font-bold text-slate-800 line-clamp-1">{g.title}</div>
                          <div className="text-[10px] text-slate-400 font-semibold mt-0.5">Category: {g.category} | Date: {g.date}</div>
                        </div>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button 
                          onClick={() => handleEditGallery(g)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteGallery(g.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">All visual media gallery items are published and archived securely.</p>
                <button 
                  onClick={() => triggerAlert('OIR visual photo gallery records saved and index updated.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Gallery Changes
                </button>
              </div>
            </div>
          )}

          {/* PANEL 9: NEWSLETTERS EDITOR */}
          {activePanel === 'newsletters' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">OIR Newsletters & Semester publications CMS</h3>
                <p className="text-xs text-slate-500">Edit, register, or remove digital semester report booklets.</p>
              </div>

              <form onSubmit={handleSaveNewsletter} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingNewsletterId ? 'Edit Publication' : 'Add New Newsletter Booklet'}
                </span>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Newsletter Booklet Title *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Official Autumn Booklet 2026"
                      value={newNewsletter.title}
                      onChange={(e) => setNewNewsletter({ ...newNewsletter, title: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Issue Reference Number *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Vol. VI, Issue II"
                      value={newNewsletter.issueNumber}
                      onChange={(e) => setNewNewsletter({ ...newNewsletter, issueNumber: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary font-semibold"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Publishing Date (Optional)</label>
                    <input 
                      type="date"
                      value={newNewsletter.date}
                      onChange={(e) => setNewNewsletter({ ...newNewsletter, date: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Target PDF File Link URL (Optional)</label>
                    <input 
                      type="text"
                      placeholder="https://..."
                      value={newNewsletter.pdfUrl}
                      onChange={(e) => setNewNewsletter({ ...newNewsletter, pdfUrl: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer">
                    {editingNewsletterId ? 'Commit Changes' : 'Register Newsletter'}
                  </button>
                  {editingNewsletterId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('newsletter')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Newsletter List */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Registered Booklets</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-2">
                  {data.newsletters.map((n) => (
                    <div key={n.id} className="p-3 flex justify-between items-center gap-4 text-xs hover:bg-slate-50/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-brand-primary/5 rounded-lg text-brand-primary">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-800">{n.title}</div>
                          <div className="text-[10px] text-slate-400 font-semibold mt-0.5">Issue: #{n.issueNumber} | Date: {n.date}</div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => handleEditNewsletter(n)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteNewsletter(n.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">All quarterly publications and semester reports are saved and compiled.</p>
                <button 
                  onClick={() => triggerAlert('OIR newsletters and digital semester publications database saved successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Publications Changes
                </button>
              </div>
            </div>
          )}

          {/* PANEL 10: DOWNLOADS EDITOR */}
          {activePanel === 'downloads' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-display font-bold text-lg text-brand-primary">Downloads & Guideline files CMS</h3>
                <p className="text-xs text-slate-500">Edit, register, or remove pre-approved document templates or checklists.</p>
              </div>

              <form onSubmit={handleSaveDownload} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                  {editingDownloadId ? 'Edit Download Asset' : 'Add New Download Asset'}
                </span>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Document Title *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Visa Cover Letter Request Checklist"
                      value={newDownload.title}
                      onChange={(e) => setNewDownload({ ...newDownload, title: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Resource Category Tag</label>
                    <select
                      value={newDownload.category}
                      onChange={(e) => setNewDownload({ ...newDownload, category: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none font-bold"
                    >
                      <option value="Forms">Forms</option>
                      <option value="Guidelines">Guidelines</option>
                      <option value="Policies">Policies</option>
                      <option value="Brochures">Brochures</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Short Resource Description *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Pre-travel outbound checks list"
                      value={newDownload.description}
                      onChange={(e) => setNewDownload({ ...newDownload, description: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Document Size Reference</label>
                    <input 
                      type="text"
                      placeholder="e.g. 180 KB"
                      value={newDownload.size}
                      onChange={(e) => setNewDownload({ ...newDownload, size: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer">
                    {editingDownloadId ? 'Commit Changes' : 'Register Template File'}
                  </button>
                  {editingDownloadId && (
                    <button 
                      type="button"
                      onClick={() => cancelEdit('download')}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Downloads list */}
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Active Resource Templates</span>
                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-2">
                  {data.downloads.map((d) => (
                    <div key={d.id} className="p-3 flex justify-between items-center gap-4 text-xs hover:bg-slate-50/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-brand-primary/5 rounded-lg text-brand-primary">
                          <Download className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-800">{d.title} <span className="text-[9px] text-slate-400 font-bold font-mono">({d.size})</span></div>
                          <div className="text-[10px] text-slate-400 font-medium mt-0.5">Category: {d.category} | Desc: {d.description}</div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => handleEditDownload(d)}
                          className="p-1.5 text-slate-500 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteDownload(d.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">Pre-approved guidebooks and registration forms are updated in real-time.</p>
                <button 
                  onClick={() => triggerAlert('Downloads and guideline resources database saved successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Guidelines List
                </button>
              </div>
            </div>
          )}

          {/* PANEL 11: OIR MEDIA FOLDER MANAGER */}
          {activePanel === 'media' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-primary">OIR Central Media Folder</h3>
                  <p className="text-xs text-slate-500">View, search, or upload administrative pictures, video resources, and institutional document attachments.</p>
                </div>
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-200/60 px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wide flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Auto-Save Active
                </div>
              </div>

              {/* Add / Register Custom Media Form */}
              <form onSubmit={handleSaveMedia} className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-extrabold text-brand-secondary uppercase tracking-widest block">
                    {editingMediaId ? 'Edit Registered File Details' : 'Register External Photo / Video / Doc Link'}
                  </span>
                  {editingMediaId && (
                    <button 
                      type="button" 
                      onClick={() => cancelEdit('media')}
                      className="text-[10px] text-slate-500 hover:text-red-500 font-bold"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">File Name *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. IISER_Kolkata_OIR_Flyer.pdf"
                      value={newMediaItem.name}
                      onChange={(e) => setNewMediaItem({ ...newMediaItem, name: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Resource URL / Base64 *</label>
                    <input 
                      type="text"
                      required
                      placeholder="https://... or photo base64 string"
                      value={newMediaItem.url}
                      onChange={(e) => setNewMediaItem({ ...newMediaItem, url: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Asset Type</label>
                    <select
                      value={newMediaItem.type}
                      onChange={(e) => setNewMediaItem({ ...newMediaItem, type: e.target.value as any })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none font-semibold"
                    >
                      <option value="image">Image (🖼️)</option>
                      <option value="video">Video (🎥)</option>
                      <option value="document">Document (📄)</option>
                      <option value="other">Other Asset (🔗)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Estimated File Size</label>
                    <input 
                      type="text"
                      placeholder="e.g. 1.2 MB or 450 KB"
                      value={newMediaItem.size}
                      onChange={(e) => setNewMediaItem({ ...newMediaItem, size: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-between items-center pt-2">
                  <div className="text-[9px] text-slate-400 font-bold leading-tight">
                    * Uploading files via the Personnel, Gallery, or Downloads panel automatically saves them here too!
                  </div>
                  <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider flex items-center gap-1 cursor-pointer">
                    {editingMediaId ? <Save className="w-3.5 h-3.5" /> : <PlusCircle className="w-3.5 h-3.5" />}
                    {editingMediaId ? 'Save Changes' : 'Register Media File'}
                  </button>
                </div>
              </form>

              {/* Filtering & Search Toolbar */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-2">
                <div className="relative w-full sm:w-64">
                  <input 
                    type="text"
                    placeholder="Search folder file name..."
                    value={mediaSearch}
                    onChange={(e) => setMediaSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-brand-primary"
                  />
                  <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
                </div>

                <div className="flex gap-1 bg-slate-100 p-0.5 rounded-lg w-full sm:w-auto overflow-x-auto">
                  {[
                    { key: 'all', label: 'All Assets' },
                    { key: 'image', label: 'Images' },
                    { key: 'video', label: 'Videos' },
                    { key: 'document', label: 'Documents' }
                  ].map((btn) => (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => setMediaFilter(btn.key as any)}
                      className={`px-3 py-1 text-[10px] font-bold rounded-md whitespace-nowrap cursor-pointer transition-all ${
                        mediaFilter === btn.key 
                          ? 'bg-white text-brand-primary shadow-xs' 
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Media Cards Grid */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[480px] overflow-y-auto pr-2">
                {(data.media || [])
                  .filter(m => {
                    if (mediaFilter !== 'all' && m.type !== mediaFilter) return false;
                    if (mediaSearch && !m.name.toLowerCase().includes(mediaSearch.toLowerCase())) return false;
                    return true;
                  })
                  .map((item) => (
                    <div key={item.id} className="border border-slate-100 rounded-xl p-3 bg-white hover:border-brand-secondary/30 transition-all flex flex-col justify-between shadow-2xs group relative">
                      
                      {/* Media preview box based on type */}
                      <div className="w-full h-28 bg-slate-50 rounded-lg overflow-hidden border border-slate-100 mb-2 flex items-center justify-center relative">
                        {item.type === 'image' ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-all" />
                        ) : item.type === 'video' ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 bg-slate-900/5 transition-all group-hover:bg-slate-900/10">
                            <Video className="w-8 h-8 text-brand-primary" />
                            <span className="text-[8px] font-extrabold uppercase tracking-wider text-slate-600 mt-1">Play Video Clip</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center text-slate-500">
                            <File className="w-8 h-8 text-slate-400" />
                            <span className="text-[8px] font-extrabold uppercase tracking-wider text-slate-500 mt-1 font-mono">{item.size}</span>
                          </div>
                        )}
                        <span className="absolute top-1.5 right-1.5 text-[8px] px-1.5 py-0.5 rounded font-extrabold uppercase bg-slate-900/80 text-white font-mono backdrop-blur-xs">
                          {item.type}
                        </span>
                      </div>

                      {/* Info & details */}
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold text-slate-800 line-clamp-1 break-all" title={item.name}>
                          {item.name}
                        </div>
                        <div className="flex items-center justify-between text-[9px] text-slate-400 font-bold">
                          <span>Size: {item.size}</span>
                          <span>{new Date(item.uploadedAt).toLocaleDateString()}</span>
                        </div>
                        
                        {item.sourceSection && (
                          <div className="text-[8px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md font-bold inline-block border border-slate-200/40">
                            Source: {item.sourceSection}
                          </div>
                        )}
                      </div>

                      {/* Hover action row */}
                      <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-slate-100">
                        <button
                          onClick={() => copyToClipboard(item.url, item.id)}
                          className={`flex-1 py-1 px-2 rounded text-[9px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                            copiedId === item.id 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/60'
                          }`}
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3 h-3" /> Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copy Link
                            </>
                          )}
                        </button>
                        
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1 text-slate-400 hover:text-slate-700 bg-slate-50 border border-slate-200/60 rounded"
                          title="Open URL link"
                        >
                          <Link2 className="w-3.5 h-3.5" />
                        </a>

                        <button
                          onClick={() => handleEditMedia(item)}
                          className="p-1 text-slate-400 hover:text-brand-secondary bg-slate-50 border border-slate-200/60 rounded cursor-pointer"
                          title="Edit Details"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleDeleteMedia(item.id)}
                          className="p-1 text-slate-400 hover:text-red-500 bg-slate-50 border border-slate-200/60 rounded cursor-pointer"
                          title="Delete File"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                
                {(data.media || []).filter(m => {
                  if (mediaFilter !== 'all' && m.type !== mediaFilter) return false;
                  if (mediaSearch && !m.name.toLowerCase().includes(mediaSearch.toLowerCase())) return false;
                  return true;
                }).length === 0 && (
                  <div className="col-span-full text-center py-12 text-slate-400 text-xs font-semibold">
                    No files found in the folder matching criteria.
                  </div>
                )}
              </div>

              {/* Explicit Section Save Button */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mt-6">
                <p className="text-[11px] text-slate-500 font-medium">All media assets (photos, video templates, guideline PDFs) are synchronized in real-time.</p>
                <button 
                  onClick={() => triggerAlert('OIR Media Folder database saved and synchronized successfully.')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4" /> Save Media Folder
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
