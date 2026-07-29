import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Pin, 
  AlertTriangle, 
  Trash2, 
  Edit3, 
  Sparkles, 
  X, 
  CheckCircle2, 
  PartyPopper, 
  Bus, 
  FileCheck, 
  GraduationCap, 
  Megaphone, 
  Bookmark, 
  Share2,
  Info
} from 'lucide-react';
import { User } from '../types';

export interface Announcement {
  id: string;
  title: string;
  category: 'examen' | 'remise_bulletin' | 'sortie' | 'fete' | 'reunion' | 'info';
  date: string; // YYYY-MM-DD or formatted string
  time?: string;
  location?: string;
  targetAudience: string; // e.g., 'Toutes les classes', '3ème & Terminale', etc.
  description: string;
  isUrgent?: boolean;
  isPinned?: boolean;
  author: string;
  createdAt: string;
  notes?: string; // Additional info like "Tenue correcte exigée", "Autorisation requise"
  likesCount?: number;
}

interface AnnouncementsPageProps {
  currentUser?: User | null;
  onNavigate?: (page: string) => void;
}

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [];

export const AnnouncementsPage: React.FC<AnnouncementsPageProps> = ({ currentUser, onNavigate }) => {
  // Announcements State
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('school_db_announcements');
    if (saved) {
      try {
        const parsed: Announcement[] = JSON.parse(saved);
        // Filter out default simulated items if they exist
        return parsed.filter(a => !['ann-1', 'ann-2', 'ann-3', 'ann-4', 'ann-5'].includes(a.id));
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAudience, setSelectedAudience] = useState<string>('all');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('school_bookmarked_announcements');
    return saved ? JSON.parse(saved) : [];
  });

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'info' as Announcement['category'],
    date: '',
    time: '',
    location: '',
    targetAudience: 'Toutes les classes',
    description: '',
    notes: '',
    isUrgent: false,
    isPinned: false
  });

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('school_db_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('school_bookmarked_announcements', JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  const allowedLevels = [2, 4, 5];
  const canManage = currentUser ? (
    allowedLevels.includes(currentUser.accessLevel) ||
    currentUser.role === 'educator' ||
    currentUser.role === 'cashier' ||
    currentUser.role === 'director'
  ) : false;

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAnnouncements(prev => prev.map(ann => {
      if (ann.id === id) {
        return { ...ann, likesCount: (ann.likesCount || 0) + 1 };
      }
      return ann;
    }));
  };

  const handleOpenAdd = () => {
    setEditingAnnouncement(null);
    setFormData({
      title: '',
      category: 'info',
      date: new Date().toISOString().split('T')[0],
      time: '08h00 - 12h00',
      location: 'Salles de classe / Cour',
      targetAudience: 'Toutes les classes',
      description: '',
      notes: '',
      isUrgent: false,
      isPinned: false
    });
    setShowAddModal(true);
  };

  const handleOpenEdit = (ann: Announcement, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingAnnouncement(ann);
    setFormData({
      title: ann.title,
      category: ann.category,
      date: ann.date,
      time: ann.time || '',
      location: ann.location || '',
      targetAudience: ann.targetAudience,
      description: ann.description,
      notes: ann.notes || '',
      isUrgent: !!ann.isUrgent,
      isPinned: !!ann.isPinned
    });
    setShowAddModal(true);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Voulez-vous vraiment supprimer cette annonce ?')) {
      setAnnouncements(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Veuillez renseigner le titre et la description.');
      return;
    }

    if (editingAnnouncement) {
      setAnnouncements(prev => prev.map(a => a.id === editingAnnouncement.id ? {
        ...a,
        title: formData.title,
        category: formData.category,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        targetAudience: formData.targetAudience,
        description: formData.description,
        notes: formData.notes,
        isUrgent: formData.isUrgent,
        isPinned: formData.isPinned
      } : a));
    } else {
      const newAnn: Announcement = {
        id: `ann-${Date.now()}`,
        title: formData.title,
        category: formData.category,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        targetAudience: formData.targetAudience,
        description: formData.description,
        notes: formData.notes,
        isUrgent: formData.isUrgent,
        isPinned: formData.isPinned,
        author: currentUser?.name || 'Administration',
        createdAt: new Date().toISOString().split('T')[0],
        likesCount: 0
      };
      setAnnouncements(prev => [newAnn, ...prev]);
    }

    setShowAddModal(false);
  };

  // Filtered List
  const filteredAnnouncements = announcements.filter(ann => {
    const matchesSearch = ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ann.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ann.targetAudience.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (ann.location && ann.location.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' ? true :
                            selectedCategory === 'bookmarked' ? bookmarkedIds.includes(ann.id) :
                            ann.category === selectedCategory;

    const matchesAudience = selectedAudience === 'all' ? true :
                            ann.targetAudience.toLowerCase().includes(selectedAudience.toLowerCase());

    return matchesSearch && matchesCategory && matchesAudience;
  });

  // Sort pinned first, then by date descending
  const sortedAnnouncements = [...filteredAnnouncements].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Category Configuration Helper
  const getCategoryBadge = (category: Announcement['category']) => {
    switch (category) {
      case 'examen':
        return {
          label: 'Examen & Évaluation',
          icon: <GraduationCap size={15} />,
          bgColor: 'bg-rose-50 text-rose-700 border-rose-200',
          gradient: 'from-rose-500 to-red-600',
          lightBg: 'bg-rose-500/10 text-rose-600'
        };
      case 'remise_bulletin':
        return {
          label: 'Remise de Bulletins',
          icon: <FileCheck size={15} />,
          bgColor: 'bg-amber-50 text-amber-700 border-amber-200',
          gradient: 'from-amber-500 to-orange-600',
          lightBg: 'bg-amber-500/10 text-amber-600'
        };
      case 'sortie':
        return {
          label: 'Sortie Scolaire',
          icon: <Bus size={15} />,
          bgColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          gradient: 'from-emerald-500 to-teal-600',
          lightBg: 'bg-emerald-500/10 text-emerald-600'
        };
      case 'fete':
        return {
          label: 'Fête & Événement',
          icon: <PartyPopper size={15} />,
          bgColor: 'bg-purple-50 text-purple-700 border-purple-200',
          gradient: 'from-purple-500 to-pink-600',
          lightBg: 'bg-purple-500/10 text-purple-600'
        };
      case 'reunion':
        return {
          label: 'Réunion & APE',
          icon: <Users size={15} />,
          bgColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          gradient: 'from-indigo-500 to-blue-600',
          lightBg: 'bg-indigo-500/10 text-indigo-600'
        };
      default:
        return {
          label: 'Information Générale',
          icon: <Megaphone size={15} />,
          bgColor: 'bg-sky-50 text-sky-700 border-sky-200',
          gradient: 'from-sky-500 to-blue-600',
          lightBg: 'bg-sky-500/10 text-sky-600'
        };
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] pt-12 md:pt-8 overflow-hidden">
      
      {/* Desktop Header */}
      <div className="hidden md:flex justify-between items-center mb-6 px-8 shrink-0">
        <div>
          <h1 className="text-white text-[28px] font-bold tracking-tight flex items-center gap-3">
            <Bell className="text-white" size={32} />
            Annonces & Événements Scolaires
          </h1>
          <p className="text-white/80 text-sm mt-1">
            Examens, sorties, remise de bulletins, fêtes et réunions d'établissement.
          </p>
        </div>

        {canManage && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 bg-white text-sky-700 hover:bg-sky-50 px-5 py-3 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all transform active:scale-95"
          >
            <Plus size={20} />
            <span>Publier une Annonce</span>
          </button>
        )}
      </div>

      {/* Mobile Header */}
      <div className="md:hidden flex justify-between items-center mb-6 px-6 shrink-0">
        <div>
          <h1 className="text-white text-[26px] font-extrabold tracking-tight flex items-center gap-2">
            <Bell size={24} />
            Annonces
          </h1>
          <p className="text-white/80 text-xs">Événements & Notes d'information</p>
        </div>

        {canManage && (
          <button
            onClick={handleOpenAdd}
            className="p-3 bg-white text-sky-600 rounded-full shadow-lg active:scale-95 transition-all"
            title="Publier"
          >
            <Plus size={20} />
          </button>
        )}
      </div>

      {/* Main Glass Content Body */}
      <div className="flex-1 bg-white rounded-t-[40px] px-4 pt-6 pb-28 md:px-8 md:pt-8 md:pb-20 shadow-2xl relative overflow-y-auto custom-scrollbar border-t border-white/50 md:border-none flex flex-col gap-6">

        {/* Filters & Search Header */}
        <div className="space-y-4">
          
          {/* Top Row: Search input & Quick Badges */}
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Rechercher un événement, examen, sortie, classe..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 font-medium transition-all shadow-sm"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Audience filter dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <Filter size={16} className="text-slate-500 ml-[3px] mt-0 mr-0 p-0" />
              <select
                value={selectedAudience}
                onChange={(e) => setSelectedAudience(e.target.value)}
                className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:border-sky-500 shadow-sm cursor-pointer ml-[56px] my-0"
              >
                <option value="all">Toutes les cibles</option>
                <option value="6ème">6ème</option>
                <option value="5ème">5ème</option>
                <option value="4ème">4ème</option>
                <option value="3ème">3ème</option>
                <option value="Terminale">Terminale</option>
                <option value="Parents">Parents</option>
              </select>
            </div>
          </div>

          {/* Category Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar scrollbar-none">
            {[
              { id: 'all', label: 'Toutes', icon: <Megaphone size={14} /> },
              { id: 'examen', label: 'Examens', icon: <GraduationCap size={14} /> },
              { id: 'remise_bulletin', label: 'Bulletins', icon: <FileCheck size={14} /> },
              { id: 'sortie', label: 'Sorties', icon: <Bus size={14} /> },
              { id: 'fete', label: 'Fêtes & Sport', icon: <PartyPopper size={14} /> },
              { id: 'reunion', label: 'Réunions', icon: <Users size={14} /> },
              { id: 'bookmarked', label: `Enregistrées (${bookmarkedIds.length})`, icon: <Bookmark size={14} /> },
            ].map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20 scale-105'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-sky-300 hover:bg-slate-50'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Announcements Cards Feed */}
        {sortedAnnouncements.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sortedAnnouncements.map((ann) => {
              const catInfo = getCategoryBadge(ann.category);
              const isBookmarked = bookmarkedIds.includes(ann.id);

              return (
                <div
                  key={ann.id}
                  className={`relative bg-white rounded-3xl p-5 md:p-6 border transition-all duration-300 hover:shadow-xl flex flex-col justify-between group ${
                    ann.isUrgent
                      ? 'border-rose-300 ring-2 ring-rose-500/10 shadow-lg shadow-rose-500/5'
                      : 'border-slate-200 shadow-sm'
                  }`}
                >
                  {/* Top Badges & Actions Bar */}
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      {/* Category Badge & Urgent Tag */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${catInfo.bgColor}`}>
                          {catInfo.icon}
                          <span>{catInfo.label}</span>
                        </span>

                        {ann.isUrgent && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-rose-500 text-white animate-pulse">
                            <AlertTriangle size={12} />
                            <span>URGENT</span>
                          </span>
                        )}

                        {ann.isPinned && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-amber-500 text-white">
                            <Pin size={12} />
                            <span>À LA UNE</span>
                          </span>
                        )}
                      </div>

                      {/* Top Right Action Icons */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => toggleBookmark(ann.id, e)}
                          className={`p-2 rounded-xl transition-colors ${
                            isBookmarked
                              ? 'bg-amber-100 text-amber-600'
                              : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                          }`}
                          title={isBookmarked ? 'Retirer des favoris' : 'Enregistrer'}
                        >
                          <Bookmark size={18} className={isBookmarked ? 'fill-amber-500' : ''} />
                        </button>

                        {canManage && (
                          <>
                            <button
                              onClick={(e) => handleOpenEdit(ann, e)}
                              className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-colors"
                              title="Modifier"
                            >
                              <Edit3 size={17} />
                            </button>
                            <button
                              onClick={(e) => handleDelete(ann.id, e)}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 size={17} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Event Title */}
                    <h3 className="text-slate-900 font-extrabold text-lg md:text-xl leading-snug mb-2 group-hover:text-sky-600 transition-colors">
                      {ann.title}
                    </h3>

                    {/* Metadata Pill Box (Date, Time, Location, Target) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-3 p-3 rounded-2xl bg-slate-50 border border-slate-150/80 text-xs font-semibold text-slate-700">
                      <div className="flex items-center gap-2 text-slate-800">
                        <Calendar size={15} className="text-sky-600 shrink-0" />
                        <span>{formatDate(ann.date)}</span>
                      </div>

                      {ann.time && (
                        <div className="flex items-center gap-2 text-slate-700">
                          <Clock size={15} className="text-amber-500 shrink-0" />
                          <span>{ann.time}</span>
                        </div>
                      )}

                      {ann.location && (
                        <div className="flex items-center gap-2 text-slate-700">
                          <MapPin size={15} className="text-rose-500 shrink-0" />
                          <span className="truncate">{ann.location}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-slate-700">
                        <Users size={15} className="text-indigo-500 shrink-0" />
                        <span className="truncate font-bold text-indigo-900">{ann.targetAudience}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 whitespace-pre-line">
                      {ann.description}
                    </p>

                    {/* Special Instructions Note */}
                    {ann.notes && (
                      <div className="mb-4 p-3 rounded-2xl bg-amber-500/10 border border-amber-300/40 text-amber-900 text-xs flex items-start gap-2.5">
                        <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-extrabold uppercase tracking-wide block text-[10px] text-amber-700 mb-0.5">Instruction Importante</span>
                          <span>{ann.notes}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Footer Row */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold text-[10px]">
                        {ann.author.charAt(0)}
                      </div>
                      <span>Publié par <strong className="text-slate-700">{ann.author}</strong></span>
                    </div>

                    <button
                      onClick={(e) => toggleLike(ann.id, e)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-600 font-bold transition-all active:scale-95"
                    >
                      <Sparkles size={14} className="text-amber-500" />
                      <span>{ann.likesCount || 0} Intéressé(s)</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center flex flex-col items-center justify-center my-8">
            <div className="w-16 h-16 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mb-4">
              <Bell size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Aucune annonce trouvée</h3>
            <p className="text-slate-500 text-sm max-w-sm mb-6">
              Aucune publication ne correspond à vos critères de recherche ou de filtre.
            </p>
            {canManage && (
              <button
                onClick={handleOpenAdd}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-sm transition-all shadow-md"
              >
                Créer une nouvelle annonce
              </button>
            )}
          </div>
        )}
      </div>

      {/* --- ADD / EDIT ANNOUNCEMENT MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          ></div>

          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl p-6 md:p-8 shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                  <Bell size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    {editingAnnouncement ? 'Modifier l\'Annonce' : 'Nouvelle Annonce Scolaire'}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Visibilité immédiate pour les élèves, parents et professeurs.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-full bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Titre de l'événement / Annonce *
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="ex: Remise des bulletins, Composition BEPC, Sortie musée..."
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-medium text-slate-800 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all"
                />
              </div>

              {/* Category & Audience */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Catégorie
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-bold text-slate-700 focus:border-sky-500 outline-none"
                  >
                    <option value="examen">🎓 Examen & Évaluation</option>
                    <option value="remise_bulletin">📜 Remise de Bulletins</option>
                    <option value="sortie">🚌 Sortie Scolaire & Voyage</option>
                    <option value="fete">🎉 Fête & Kermesse / Sport</option>
                    <option value="reunion">👥 Réunion Parents-Professeurs</option>
                    <option value="info">📢 Information Générale</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Public Cible
                  </label>
                  <input 
                    type="text" 
                    placeholder="ex: Toutes les classes, Classes de 3ème, Parents..."
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-medium text-slate-800 focus:border-sky-500 outline-none"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Date de l'Événement *
                  </label>
                  <input 
                    type="date" 
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-medium text-slate-800 focus:border-sky-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Horaire (Optionnel)
                  </label>
                  <input 
                    type="text" 
                    placeholder="ex: 08h00 - 12h00"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-medium text-slate-800 focus:border-sky-500 outline-none"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Lieu (Optionnel)
                </label>
                <input 
                  type="text" 
                  placeholder="ex: Grande Salle, Amphithéâtre, Terrain de sport..."
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-medium text-slate-800 focus:border-sky-500 outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Description détaillée *
                </label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Expliquez en détail l'événement, les modalités, les objectifs..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-medium text-slate-800 focus:border-sky-500 outline-none resize-none"
                />
              </div>

              {/* Special Instructions Note */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Instruction / Remarque importante (Optionnel)
                </label>
                <input 
                  type="text" 
                  placeholder="ex: Tenue correcte exigée, Autorisation parentale requise..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-medium text-slate-800 focus:border-sky-500 outline-none"
                />
              </div>

              {/* Switches: Urgent & Pinned */}
              <div className="flex flex-wrap gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={formData.isUrgent}
                    onChange={(e) => setFormData({ ...formData, isUrgent: e.target.checked })}
                    className="w-5 h-5 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                  />
                  <span className="text-sm font-bold text-rose-700 flex items-center gap-1">
                    <AlertTriangle size={15} /> Marquer comme URGENT
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={formData.isPinned}
                    onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
                    className="w-5 h-5 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                  />
                  <span className="text-sm font-bold text-amber-700 flex items-center gap-1">
                    <Pin size={15} /> Épingler à la une
                  </span>
                </label>
              </div>

              {/* Buttons */}
              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg shadow-sky-500/20 transition-all"
                >
                  {editingAnnouncement ? 'Enregistrer les modifications' : 'Publier l\'annonce'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
