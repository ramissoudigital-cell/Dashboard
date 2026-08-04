import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, BookOpen, UserCheck, Calendar, Plus, Search, ArrowLeft, 
  Mail, Phone, FileText, CheckCircle2, Clock, Sparkles, ChevronRight, 
  GraduationCap, X, Building2, Download, MessageSquare, Award, AlertCircle, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Teacher, User } from '../types';

interface MeetingCE {
  id: string;
  subject: string;
  title: string;
  date: string;
  time: string;
  location: string;
  status: 'planifiee' | 'terminee';
  agenda: string;
  decisions?: string;
  attendeesCount?: number;
}

interface ConseilEnseignementPageProps {
  teachers: Teacher[];
  currentUser?: User | null;
  onNavigate?: (page: string) => void;
}

const ALL_SUBJECTS = [
  { name: 'Mathématiques', color: 'from-blue-500 to-indigo-600', bgLight: 'bg-blue-50', textColor: 'text-blue-600', borderColor: 'border-blue-200' },
  { name: 'Français', color: 'from-purple-500 to-pink-600', bgLight: 'bg-purple-50', textColor: 'text-purple-600', borderColor: 'border-purple-200' },
  { name: 'Anglais', color: 'from-rose-500 to-red-600', bgLight: 'bg-rose-50', textColor: 'text-rose-600', borderColor: 'border-rose-200' },
  { name: 'Physique-Chimie', color: 'from-amber-500 to-orange-600', bgLight: 'bg-amber-50', textColor: 'text-amber-600', borderColor: 'border-amber-200' },
  { name: 'SVT', color: 'from-emerald-500 to-teal-600', bgLight: 'bg-emerald-50', textColor: 'text-emerald-600', borderColor: 'border-emerald-200' },
  { name: 'Histoire-Géo', color: 'from-cyan-500 to-sky-600', bgLight: 'bg-cyan-50', textColor: 'text-cyan-600', borderColor: 'border-cyan-200' },
  { name: 'Philosophie', color: 'from-indigo-500 to-violet-600', bgLight: 'bg-indigo-50', textColor: 'text-indigo-600', borderColor: 'border-indigo-200' },
  { name: 'EPS', color: 'from-pink-500 to-rose-600', bgLight: 'bg-pink-50', textColor: 'text-pink-600', borderColor: 'border-pink-200' },
  { name: 'EDHC', color: 'from-orange-500 to-amber-600', bgLight: 'bg-orange-50', textColor: 'text-orange-600', borderColor: 'border-orange-200' },
  { name: 'Informatique', color: 'from-teal-500 to-cyan-600', bgLight: 'bg-teal-50', textColor: 'text-teal-600', borderColor: 'border-teal-200' },
];

const DEFAULT_MEETINGS: MeetingCE[] = [
  {
    id: 'm1',
    subject: 'Mathématiques',
    title: 'Conseil d\'enseignement de rentrée & Alignement des programmes',
    date: '15 Septembre 2024',
    time: '14:30 - 16:30',
    location: 'Salle des Professeurs 1',
    status: 'terminee',
    agenda: 'Harmonisation des devoirs de contrôle continu, calendrier des devoirs communs de 3ème et Terminale.',
    decisions: 'Adopté : 3 devoirs communs prévus par trimestre pour la 3ème et Tle C/D. Banque d\'exercices partagée créée.',
    attendeesCount: 4
  },
  {
    id: 'm2',
    subject: 'Mathématiques',
    title: 'Bilan intermédiaire Trimestre 1 & Préparation des compositions',
    date: '28 Novembre 2024',
    time: '15:00 - 17:00',
    location: 'Salle Info 2',
    status: 'planifiee',
    agenda: 'Analyse du niveau moyen des élèves de 6ème, mise en place des cours de soutien en calcul mental.',
    attendeesCount: 4
  },
  {
    id: 'm3',
    subject: 'Français',
    title: 'Analyse des progressions pédagogiques & Concours de lecture',
    date: '02 Octobre 2024',
    time: '10:00 - 12:00',
    location: 'Bibliothèque / CDI',
    status: 'terminee',
    agenda: 'Mise en œuvre du projet de lecture suivie pour le cycle collège et évaluation de l\'expression écrite.',
    decisions: 'Lancement du concours d\'orthographe inter-classes le 15 Décembre. Sélections en cours.',
    attendeesCount: 3
  },
  {
    id: 'm4',
    subject: 'Physique-Chimie',
    title: 'Inventaire des équipements de laboratoire & Travaux Pratiques',
    date: '10 Octobre 2024',
    time: '16:00 - 17:30',
    location: 'Laboratoire de Sciences',
    status: 'terminee',
    agenda: 'Répartition du matériel expérimental pour les TP de Seconde et Première D.',
    decisions: 'Commande de verrerie de laboratoire validée auprès de la direction.',
    attendeesCount: 3
  }
];

export const ConseilEnseignementPage: React.FC<ConseilEnseignementPageProps> = ({
  teachers,
  currentUser,
  onNavigate
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>('Mathématiques');
  const [activeTabDetail, setActiveTabDetail] = useState<'members' | 'meetings' | 'program'>('members');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Meetings state with localStorage
  const [meetings, setMeetings] = useState<MeetingCE[]>(() => {
    const saved = localStorage.getItem('school_db_ce_meetings');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return DEFAULT_MEETINGS; }
    }
    return DEFAULT_MEETINGS;
  });

  // Coordonnateurs mapping state (Subject -> Teacher ID or Name)
  const [coordonnateurs, setCoordonnateurs] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('school_db_ce_coordonnateurs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return {}; }
    }
    // Default assignments
    return {
      'Mathématiques': 'Sarah Dubois',
      'Physique-Chimie': 'Julien Roux',
      'Histoire-Géo': 'Émilie Petit',
      'EPS': 'Michel Brun',
      'Français': 'Jessica Tessier',
      'Informatique': 'David Legrand'
    };
  });

  useEffect(() => {
    localStorage.setItem('school_db_ce_meetings', JSON.stringify(meetings));
  }, [meetings]);

  useEffect(() => {
    localStorage.setItem('school_db_ce_coordonnateurs', JSON.stringify(coordonnateurs));
  }, [coordonnateurs]);

  // Modal states
  const [showAddMeetingModal, setShowAddMeetingModal] = useState(false);
  const [showCoordModal, setShowCoordModal] = useState(false);
  const [teacherContactModal, setTeacherContactModal] = useState<Teacher | null>(null);

  // New Meeting Form
  const [newMeeting, setNewMeeting] = useState({
    title: '',
    date: '',
    time: '15:00 - 17:00',
    location: 'Salle des Professeurs',
    agenda: '',
    decisions: ''
  });

  // Can user edit or add (Strictly restricted to Director / Administrator)
  const canEdit = currentUser?.role === 'director' || (currentUser?.accessLevel ?? 0) >= 5;

  // Group teachers by subject
  const teachersBySubject = useMemo(() => {
    const map: Record<string, Teacher[]> = {};
    ALL_SUBJECTS.forEach(s => { map[s.name] = []; });

    teachers.forEach(teacher => {
      const subj = teacher.subject || 'Autre';
      if (!map[subj]) map[subj] = [];
      map[subj].push(teacher);
    });

    return map;
  }, [teachers]);

  // Filtered Subjects list
  const filteredSubjects = useMemo(() => {
    return ALL_SUBJECTS.filter(s => {
      const matchesName = s.name.toLowerCase().includes(searchTerm.toLowerCase());
      const teachersInSubject = teachersBySubject[s.name] || [];
      const matchesTeacher = teachersInSubject.some(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesName || matchesTeacher;
    });
  }, [searchTerm, teachersBySubject]);

  const handleAddMeetingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubject || !newMeeting.title.trim()) return;

    const created: MeetingCE = {
      id: `ce-m-${Date.now()}`,
      subject: selectedSubject,
      title: newMeeting.title.trim(),
      date: newMeeting.date || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      time: newMeeting.time,
      location: newMeeting.location,
      status: 'planifiee',
      agenda: newMeeting.agenda.trim(),
      decisions: newMeeting.decisions.trim() || undefined,
      attendeesCount: (teachersBySubject[selectedSubject] || []).length
    };

    setMeetings(prev => [created, ...prev]);
    setShowAddMeetingModal(false);
    setNewMeeting({
      title: '',
      date: '',
      time: '15:00 - 17:00',
      location: 'Salle des Professeurs',
      agenda: '',
      decisions: ''
    });
  };

  const handleSelectCoordonnateur = (teacherName: string) => {
    if (!selectedSubject) return;
    setCoordonnateurs(prev => ({ ...prev, [selectedSubject]: teacherName }));
    setShowCoordModal(false);
  };

  // Stats calculation
  const totalSubjectsCount = ALL_SUBJECTS.length;
  const totalTeachersCount = teachers.length;
  const totalPlannedMeetings = meetings.filter(m => m.status === 'planifiee').length;
  const totalCoordonnateurs = Object.keys(coordonnateurs).length;

  const currentSubjectObj = ALL_SUBJECTS.find(s => s.name === selectedSubject);
  const currentTeachers = selectedSubject ? (teachersBySubject[selectedSubject] || []) : [];
  const currentCoordonnateurName = selectedSubject ? coordonnateurs[selectedSubject] : null;
  const currentCoordonnateur = currentTeachers.find(t => t.name === currentCoordonnateurName) || (currentTeachers[0] || null);
  const currentMeetings = selectedSubject ? meetings.filter(m => m.subject === selectedSubject) : [];

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] overflow-hidden">
      
      {/* HEADER SECTION - Dashboard Style */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-4 sm:pt-7 pb-4 sm:pb-6 px-4 sm:px-8 shrink-0 relative z-10 print:hidden">
        <div>
          <h1 className="text-white text-xl sm:text-[28px] font-bold tracking-tight leading-tight">
            Conseils d'Enseignement (CE)
          </h1>
          <p className="text-white/80 text-xs font-semibold mt-0.5 sm:mt-1">
            Gestion académique, responsables UP et conseils de classe
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 self-stretch sm:self-auto overflow-x-auto no-scrollbar pb-0.5">
          {onNavigate && (
            <button
              onClick={() => onNavigate('responsables_up')}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/40 hover:bg-white/60 active:scale-95 backdrop-blur-md border border-white/50 text-slate-900 font-bold text-xs sm:text-sm transition-all shadow-xs shrink-0"
            >
              <Building2 size={16} className="text-slate-900 shrink-0" />
              <span>Responsables UP</span>
            </button>
          )}

          {selectedSubject && (
            <button
              onClick={() => setSelectedSubject(null)}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/40 hover:bg-white/60 active:scale-95 backdrop-blur-md border border-white/50 text-slate-900 font-bold text-xs sm:text-sm transition-all shadow-xs shrink-0"
            >
              <ArrowLeft size={16} className="text-slate-900 shrink-0" />
              <span>Retour</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area with White Background & Curved Top */}
      <main className="flex-1 bg-white rounded-t-[28px] sm:rounded-t-[40px] px-3 sm:px-6 md:px-8 pt-5 sm:pt-8 pb-24 overflow-y-auto custom-scrollbar shadow-2xl relative">


      {/* SEARCH BAR & MATIÈRES SECTIONS PILL NAVIGATION */}
      <div className="mb-4 sm:mb-6 shrink-0 space-y-3 sm:space-y-4">
        {!selectedSubject && (
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher une discipline ou un professeur..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-9 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200/60"
              >
                <X size={16} />
              </button>
            )}
          </div>
        )}

        {/* PILL NAVIGATION TABS - SECTIONS PAR MATIÈRE */}
        <div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-0.5 no-scrollbar max-w-full touch-pan-x">
            {ALL_SUBJECTS.map((subj) => {
              const isSelected = selectedSubject === subj.name;
              const teacherCount = (teachersBySubject[subj.name] || []).length;
              return (
                <button
                  key={subj.name}
                  onClick={() => {
                    setSelectedSubject(subj.name);
                    setActiveTabDetail('members');
                  }}
                  className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 border transition-all whitespace-nowrap shrink-0 active:scale-95 shadow-2xs ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50 text-sky-600 ring-2 ring-sky-100/80'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <GraduationCap size={16} className={isSelected ? 'text-sky-600' : 'text-slate-400'} />
                  <span>{subj.name}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isSelected ? 'bg-sky-200 text-sky-800' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {teacherCount} prof{teacherCount > 1 ? 's' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1">
        
        {/* VIEW 1: SUBJECT COUNCILS GRID */}
        {!selectedSubject ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {filteredSubjects.map((subject) => {
              const teachersInSubject = teachersBySubject[subject.name] || [];
              const coordName = coordonnateurs[subject.name];
              const coordTeacher = teachersInSubject.find(t => t.name === coordName) || (teachersInSubject[0] || null);
              const subjectMeetings = meetings.filter(m => m.subject === subject.name);
              const nextMeeting = subjectMeetings.find(m => m.status === 'planifiee');

              return (
                <div
                  key={subject.name}
                  onClick={() => {
                    setSelectedSubject(subject.name);
                    setActiveTabDetail('members');
                  }}
                  className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-xs hover:shadow-md hover:border-sky-200 transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden active:scale-[0.99]"
                >
                  {/* Decorative Header Bar */}
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${subject.color}`} />

                  <div>
                    {/* Top Row: Title & Badge */}
                    <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4 pt-1">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl ${subject.bgLight} ${subject.textColor} flex items-center justify-center font-bold text-base sm:text-lg shadow-2xs shrink-0`}>
                          <BookOpen size={18} className="sm:hidden" />
                          <BookOpen size={20} className="hidden sm:block" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-extrabold text-slate-900 text-base sm:text-lg group-hover:text-sky-600 transition-colors truncate">
                            {subject.name}
                          </h3>
                          <p className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">
                            Conseil d'Enseignement
                          </p>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-extrabold bg-slate-100 text-slate-700 shrink-0">
                        {teachersInSubject.length} prof{teachersInSubject.length > 1 ? 's' : ''}
                      </span>
                    </div>

                    {/* Coordonnateur Info */}
                    <div className="bg-slate-50 rounded-2xl p-3 sm:p-3.5 mb-3 sm:mb-4 border border-slate-100 flex items-center gap-2.5 sm:gap-3">
                      {coordTeacher ? (
                        <>
                          <img 
                            src={coordTeacher.photo} 
                            alt={coordTeacher.name} 
                            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-white shadow-xs shrink-0" 
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] sm:text-[10px] font-extrabold text-sky-600 uppercase tracking-wider bg-sky-100 px-1.5 py-0.5 rounded">
                                Coordonnateur
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-bold text-slate-800 truncate mt-0.5">
                              {coordTeacher.name}
                            </p>
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold py-1">
                          <AlertCircle size={15} className="shrink-0" />
                          <span className="truncate">Aucun coordonnateur désigné</span>
                        </div>
                      )}
                    </div>

                    {/* Teachers Avatars Row */}
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <span className="text-xs font-bold text-slate-500">Membres du CE</span>
                      <div className="flex -space-x-2 overflow-hidden shrink-0">
                        {teachersInSubject.slice(0, 4).map((t, i) => (
                          <img
                            key={t.id || i}
                            src={t.photo}
                            alt={t.name}
                            className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-white object-cover"
                            title={t.name}
                          />
                        ))}
                        {teachersInSubject.length > 4 && (
                          <div className="flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-slate-200 text-slate-600 font-bold text-[10px] sm:text-xs ring-2 ring-white">
                            +{teachersInSubject.length - 4}
                          </div>
                        )}
                        {teachersInSubject.length === 0 && (
                          <span className="text-xs text-slate-400 font-medium italic">Aucun enseignant</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Next Meeting / Action */}
                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between mt-auto gap-2">
                    {nextMeeting ? (
                      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-amber-700 bg-amber-50 px-2 sm:px-2.5 py-1 rounded-xl min-w-0">
                        <Clock size={13} className="shrink-0" />
                        <span className="truncate">{nextMeeting.date}</span>
                      </div>
                    ) : (
                      <div className="text-[11px] sm:text-xs font-medium text-slate-400 truncate">
                        {subjectMeetings.length} réunion{subjectMeetings.length > 1 ? 's' : ''} au total
                      </div>
                    )}

                    <div className="flex items-center gap-0.5 text-sky-600 font-bold text-xs group-hover:translate-x-0.5 transition-transform shrink-0">
                      <span>Consulter</span>
                      <ChevronRight size={15} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (

        /* VIEW 2: DETAILED COUNCIL VIEW FOR A SELECTED SUBJECT */
        <div className="flex flex-col gap-4 sm:gap-6 animate-in fade-in duration-200">
          
          {/* TOP COUNCIL BANNER */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 shadow-xs border border-slate-100 relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r ${currentSubjectObj?.color || 'from-sky-500 to-blue-600'}`} />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl ${currentSubjectObj?.bgLight || 'bg-sky-50'} ${currentSubjectObj?.textColor || 'text-sky-600'} flex items-center justify-center font-bold text-xl sm:text-2xl shadow-2xs shrink-0`}>
                  <BookOpen size={24} className="sm:hidden" />
                  <BookOpen size={32} className="hidden sm:block" />
                </div>

                <div className="min-w-0 flex-1">
                  {/* Wrap badges nicely on mobile so text NEVER overflows or breaks! */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg">
                      Conseil d'Enseignement
                    </span>
                    {!canEdit && (
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg flex items-center gap-1 border border-slate-200/80">
                        <Lock size={12} className="shrink-0 text-slate-400" />
                        Mode lecture seule
                      </span>
                    )}
                    <span className="text-[11px] sm:text-xs font-semibold text-slate-500">
                      Discipline : <span className="font-extrabold text-slate-800">{selectedSubject}</span>
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 mt-1 truncate">
                    {selectedSubject}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                    {currentTeachers.length} enseignant{currentTeachers.length > 1 ? 's' : ''} rattaché{currentTeachers.length > 1 ? 's' : ''} à ce conseil.
                  </p>
                </div>
              </div>

              {/* Coordonnateur Highlight Box */}
              <div className="bg-slate-50 rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 flex items-center gap-3 sm:gap-4 w-full lg:w-auto lg:min-w-[280px] shrink-0">
                {currentCoordonnateur ? (
                  <>
                    <img 
                      src={currentCoordonnateur.photo} 
                      alt={currentCoordonnateur.name} 
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover border-2 border-white shadow-xs shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[9px] sm:text-[10px] font-extrabold text-sky-600 uppercase tracking-wider">
                          Coordonnateur CE
                        </span>
                        {canEdit && (
                          <button 
                            onClick={() => setShowCoordModal(true)}
                            className="text-[11px] font-bold text-slate-500 hover:text-sky-600 underline shrink-0"
                          >
                            Changer
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 truncate mt-0.5">
                        {currentCoordonnateur.name}
                      </p>
                      <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                        {currentCoordonnateur.email}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 w-full">
                    <span className="text-xs font-bold text-slate-500">Aucun coordonnateur désigné</span>
                    {canEdit && (
                      <button 
                        onClick={() => setShowCoordModal(true)}
                        className="px-3 py-2 bg-sky-600 text-white rounded-xl font-bold text-xs hover:bg-sky-700 transition-colors w-fit active:scale-95"
                      >
                        Nommer un coordonnateur
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* TAB SELECTOR INSIDE SUBJECT VIEW */}
            <div className="flex items-center gap-2 mt-5 sm:mt-8 border-t border-slate-100 pt-4 sm:pt-6 overflow-x-auto no-scrollbar touch-pan-x pb-0.5">
              <button
                onClick={() => setActiveTabDetail('members')}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 active:scale-95 ${
                  activeTabDetail === 'members'
                    ? 'bg-sky-600 text-white shadow-xs shadow-sky-100'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Users size={16} />
                <span>Membres ({currentTeachers.length})</span>
              </button>

              <button
                onClick={() => setActiveTabDetail('meetings')}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 active:scale-95 ${
                  activeTabDetail === 'meetings'
                    ? 'bg-sky-600 text-white shadow-xs shadow-sky-100'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Calendar size={16} />
                <span>Réunions & PV ({currentMeetings.length})</span>
              </button>

              <button
                onClick={() => setActiveTabDetail('program')}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 active:scale-95 ${
                  activeTabDetail === 'program'
                    ? 'bg-sky-600 text-white shadow-xs shadow-sky-100'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <FileText size={16} />
                <span>Orientations Pédagogiques</span>
              </button>
            </div>
          </div>

          {/* TAB CONTENT 1: MEMBERS LIST */}
          {activeTabDetail === 'members' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
              {currentTeachers.map((teacher) => {
                const isCoord = teacher.name === currentCoordonnateurName;
                return (
                  <div 
                    key={teacher.id}
                    className={`bg-white rounded-3xl p-4 sm:p-6 border transition-all ${
                      isCoord ? 'border-sky-300 ring-2 ring-sky-100 shadow-xs' : 'border-slate-100 shadow-xs hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                      <img 
                        src={teacher.photo} 
                        alt={teacher.name} 
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover shadow-2xs border-2 border-slate-50 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        {isCoord && (
                          <span className="inline-block px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-extrabold bg-sky-100 text-sky-700 uppercase tracking-wider mb-1">
                            Coordonnateur CE
                          </span>
                        )}
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base truncate">
                          {teacher.name}
                        </h4>
                        <p className="text-xs font-semibold text-sky-600 truncate mt-0.5">
                          Prof. de {teacher.subject}
                        </p>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {teacher.email}
                        </p>
                      </div>
                    </div>

                    {/* Classes Taught */}
                    <div className="bg-slate-50 rounded-2xl p-2.5 sm:p-3 mb-3 sm:mb-4">
                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Classes Enseignées
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {teacher.principalClasses && teacher.principalClasses.length > 0 ? (
                          teacher.principalClasses.map((cls, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-white text-slate-700 border border-slate-200 rounded-lg text-xs font-bold shadow-2xs">
                              {cls}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-500 font-medium italic">Classes collège & lycée</span>
                        )}
                      </div>
                    </div>

                    {/* Contact Button */}
                    <button
                      onClick={() => setTeacherContactModal(teacher)}
                      className="w-full py-2.5 sm:py-3 bg-slate-900 hover:bg-black text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
                    >
                      <Mail size={15} />
                      <span>Contacter l'enseignant</span>
                    </button>
                  </div>
                );
              })}

              {currentTeachers.length === 0 && (
                <div className="col-span-full bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-100">
                  <GraduationCap className="mx-auto text-slate-300 mb-3" size={36} />
                  <h3 className="text-base sm:text-lg font-bold text-slate-800">Aucun professeur répertorié</h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                    Les enseignants enregistrés dans cette discipline apparaîtront automatiquement ici.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT 2: MEETINGS & PROCES-VERBAUX */}
          {activeTabDetail === 'meetings' && (
            <div className="flex flex-col gap-4 sm:gap-6">
              
              {/* Header Actions for Meetings */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white rounded-2xl p-4 border border-slate-100">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm sm:text-base">
                    Historique des Conseils & Compte-rendus
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    Consultez les réunions tenues et planifiez les prochaines sessions de concertation.
                  </p>
                </div>

                {canEdit && (
                  <button
                    onClick={() => setShowAddMeetingModal(true)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold text-xs sm:text-sm transition-colors shadow-xs shadow-sky-100 shrink-0 active:scale-95"
                  >
                    <Plus size={16} />
                    <span>Planifier une réunion</span>
                  </button>
                )}
              </div>

              {/* Meetings List */}
              <div className="space-y-3.5 sm:space-y-4">
                {currentMeetings.map((meeting) => (
                  <div 
                    key={meeting.id}
                    className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-xs flex flex-col md:flex-row gap-4 sm:gap-6 items-start justify-between"
                  >
                    <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0 w-full">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        meeting.status === 'terminee' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {meeting.status === 'terminee' ? <CheckCircle2 size={20} className="sm:hidden" /> : <Clock size={20} className="sm:hidden" />}
                        {meeting.status === 'terminee' ? <CheckCircle2 size={24} className="hidden sm:block" /> : <Clock size={24} className="hidden sm:block" />}
                      </div>

                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold ${
                            meeting.status === 'terminee' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {meeting.status === 'terminee' ? 'PV Validé' : 'Planifiée'}
                          </span>
                          <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                            <Calendar size={13} className="shrink-0" />
                            <span>{meeting.date}</span>
                            <span className="text-slate-400">({meeting.time})</span>
                          </span>
                          <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                            <Building2 size={13} className="shrink-0" />
                            <span className="truncate max-w-[140px]">{meeting.location}</span>
                          </span>
                        </div>

                        <h4 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                          {meeting.title}
                        </h4>

                        <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-100/80 text-xs sm:text-sm font-medium text-slate-700 space-y-1.5 leading-relaxed">
                          <p><strong className="text-slate-900 font-bold">Ordre du jour :</strong> {meeting.agenda}</p>
                          {meeting.decisions && (
                            <p className="text-emerald-900 bg-emerald-50/70 p-2 sm:p-2.5 rounded-xl border border-emerald-100 mt-2">
                              <strong className="text-emerald-950 font-bold">Décisions :</strong> {meeting.decisions}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {currentMeetings.length === 0 && (
                  <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-100">
                    <Calendar className="mx-auto text-slate-300 mb-3" size={36} />
                    <h3 className="text-base sm:text-lg font-bold text-slate-800">Aucune réunion enregistrée</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Planifiez la première réunion du Conseil d'Enseignement de {selectedSubject} pour fixer le calendrier des évaluations et la progression du programme.
                    </p>
                    {canEdit && (
                      <button
                        onClick={() => setShowAddMeetingModal(true)}
                        className="mt-4 px-4 py-2.5 bg-sky-600 text-white font-bold rounded-xl text-xs hover:bg-sky-700 inline-flex items-center gap-2 active:scale-95"
                      >
                        <Plus size={16} />
                        <span>Planifier maintenant</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB CONTENT 3: PROGRAM & DIRECTIVES */}
          {activeTabDetail === 'program' && (
            <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 border border-slate-100 shadow-xs space-y-4 sm:space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Directives & Progression Annuelle — {selectedSubject}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                  Cadre de travail et ressources officielles pour tous les enseignants de la discipline.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-sky-50/50 border border-sky-100 flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0 font-bold text-sm sm:text-base">
                    1
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">Devoirs Communs & Harmonisation</h4>
                    <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                      Chaque niveau d'étude doit réaliser au moins deux (2) devoirs synthétiques communs par trimestre afin de garantir l'équité des évaluations.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-purple-50/50 border border-purple-100 flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-500 text-white flex items-center justify-center shrink-0 font-bold text-sm sm:text-base">
                    2
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">Cahiers de texte & Suivi</h4>
                    <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                      Le coordonnateur effectue une vérification mensuelle de la concordance des cahiers de texte avec la progression officielle du Ministère.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 font-bold text-sm sm:text-base">
                    3
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">Accompagnement & Soutien</h4>
                    <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                      Analyse périodique des résultats des classes d'examen (3ème, Tle) pour identifier les élèves nécessitant des séances de soutien ciblé.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 font-bold text-sm sm:text-base">
                    4
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">Matériel & Laboratoire</h4>
                    <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                      Transmission des besoins en manuels, consommables et équipements numériques lors des conseils d'enseignement du début de trimestre.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
        )}
      </div>

      {/* MODAL 1: ADD MEETING / PROCES VERBAL */}
      <AnimatePresence>
        {showAddMeetingModal && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddMeetingModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 bg-white rounded-3xl p-5 sm:p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Planifier un Conseil d'Enseignement
                  </h3>
                  <p className="text-xs font-semibold text-sky-600 mt-0.5">
                    Discipline : {selectedSubject}
                  </p>
                </div>
                <button
                  onClick={() => setShowAddMeetingModal(false)}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddMeetingSubmit} className="space-y-3.5 sm:space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Titre ou Sujet principal
                  </label>
                  <input
                    type="text"
                    required
                    value={newMeeting.title}
                    onChange={(e) => setNewMeeting({ ...newMeeting, title: e.target.value })}
                    placeholder="Ex: Conseil de préparation des compositions T1"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Date
                    </label>
                    <input
                      type="text"
                      value={newMeeting.date}
                      onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })}
                      placeholder="Ex: 12 Décembre 2024"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Horaire
                    </label>
                    <input
                      type="text"
                      value={newMeeting.time}
                      onChange={(e) => setNewMeeting({ ...newMeeting, time: e.target.value })}
                      placeholder="Ex: 15:00 - 17:00"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Lieu
                  </label>
                  <input
                    type="text"
                    value={newMeeting.location}
                    onChange={(e) => setNewMeeting({ ...newMeeting, location: e.target.value })}
                    placeholder="Ex: Salle des Professeurs 1"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Ordre du jour & Points à aborder
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={newMeeting.agenda}
                    onChange={(e) => setNewMeeting({ ...newMeeting, agenda: e.target.value })}
                    placeholder="Précisez les thèmes d'harmonisation, examens blancs, devoirs communs..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Procès-Verbal / Décisions (Optionnel)
                  </label>
                  <textarea
                    rows={2}
                    value={newMeeting.decisions}
                    onChange={(e) => setNewMeeting({ ...newMeeting, decisions: e.target.value })}
                    placeholder="Résultats ou engagements pris lors de la réunion..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowAddMeetingModal(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs shadow-xs shadow-sky-100 active:scale-95"
                  >
                    Enregistrer la réunion
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: CHANGE COORDONNATEUR */}
      <AnimatePresence>
        {showCoordModal && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCoordModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 bg-white rounded-3xl p-5 sm:p-6 md:p-8 max-w-md w-full shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                    Nommer un Coordonnateur
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    Conseil d'Enseignement : {selectedSubject}
                  </p>
                </div>
                <button
                  onClick={() => setShowCoordModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="text-xs font-medium text-slate-600 mb-3.5 leading-relaxed">
                Sélectionnez un enseignant parmi les membres du conseil pour assurer la coordination pédagogique :
              </p>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                {currentTeachers.map((t) => {
                  const isSelected = t.name === currentCoordonnateurName;
                  return (
                    <button
                      key={t.id}
                      onClick={() => handleSelectCoordonnateur(t.name)}
                      className={`w-full p-2.5 sm:p-3 rounded-2xl flex items-center gap-3 border transition-all text-left active:scale-[0.98] ${
                        isSelected 
                          ? 'bg-sky-50 border-sky-300 ring-2 ring-sky-100' 
                          : 'bg-slate-50 border-slate-200 hover:border-sky-200 hover:bg-white'
                      }`}
                    >
                      <img src={t.photo} alt={t.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">{t.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{t.email}</p>
                      </div>
                      {isSelected && <CheckCircle2 className="text-sky-600 shrink-0" size={18} />}
                    </button>
                  );
                })}

                {currentTeachers.length === 0 && (
                  <p className="text-xs text-slate-400 italic text-center py-4">
                    Aucun enseignant disponible pour cette discipline.
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: TEACHER CONTACT BOTTOM SHEET */}
      <AnimatePresence>
        {teacherContactModal && (
          <div className="fixed inset-0 z-[500] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTeacherContactModal(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative z-10 w-full max-w-md bg-white rounded-t-[2rem] sm:rounded-3xl p-5 sm:p-6 shadow-2xl border-t sm:border border-slate-100 flex flex-col items-center text-center space-y-4"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mb-1 sm:hidden" />
              <button
                onClick={() => setTeacherContactModal(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center space-y-2 pt-1">
                <img 
                  src={teacherContactModal.photo} 
                  alt={teacherContactModal.name} 
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md ring-4 ring-slate-50"
                />
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">{teacherContactModal.name}</h3>
                  <p className="text-xs sm:text-sm font-semibold text-sky-600">Discipline : {teacherContactModal.subject}</p>
                </div>
              </div>

              <div className="w-full bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-100 flex items-center justify-center gap-2.5 min-w-0">
                <Mail className="text-slate-400 shrink-0" size={18} />
                <span className="text-xs sm:text-sm font-extrabold text-slate-800 truncate">
                  {teacherContactModal.email || `${teacherContactModal.name.toLowerCase().replace(/\s+/g, '.')}@ecole.com`}
                </span>
              </div>

              <a
                href={`mailto:${teacherContactModal.email || `${teacherContactModal.name.toLowerCase().replace(/\s+/g, '.')}@ecole.com`}`}
                className="w-full py-3 sm:py-3.5 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl shadow-md flex items-center justify-center gap-2.5 active:scale-[0.98] transition-all text-xs sm:text-sm"
              >
                <Mail size={16} />
                <span>Envoyer un E-mail</span>
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      </main>
    </div>
  );
};
