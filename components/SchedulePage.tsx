import { DailyScheduleMobileView } from './DailyScheduleMobileView';
import React, { useState, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, MapPin, BookOpen, ArrowRight, Plus, Trash2, X, Save, Edit3, Lock, Clock, Search } from 'lucide-react';
import { mockClasses } from '../data/mockData';
import { ClassItem } from '../types';

interface SchedulePageProps {
  readOnly?: boolean;
  restrictedClass?: string;
  currentUser?: any;
  onNavigate?: (page: string) => void;
}

// Configuration Data
const timeSlots = [
  '07h30 - 08h25',
  '08h25 - 09h20',
  '09h20 - 10h15',
  '10h15 - 10h30',
  '10h30 - 11h25',
  '11h25 - 12h20',
  '12h20 - 13h15',
  '13h15 - 14h50',
  '14h50 - 15h45',
  '15h45 - 16h40',
  '16h40 - 17h35'
];
const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

const SUBJECTS = [
    'Mathématiques', 'Français', 'Anglais', 'Hist-Géo', 'SVT', 
    'Physique-Chimie', 'EPS', 'Philosophie', 'Informatique', 'Espagnol', 
    'Allemand', 'Arts Plastiques', 'Musique', 'Étude'
];

const ROOMS = [
    'Salle 101', 'Salle 102', 'Salle 103', 'Salle 104', 
    'Labo 1', 'Labo 2', 'Salle Info', 'Gymnase', 'Terrain Sport', 'CDI'
];

// Mapping Couleur par Matière
const getSubjectColor = (subject: string): string => {
    switch (subject) {
        case 'Mathématiques': return 'bg-sky-100 border-sky-200 text-sky-700'; // Bleu Ciel/Roi
        case 'SVT': return 'bg-cyan-100 border-cyan-200 text-cyan-700'; // Couleur Ciel
        case 'Physique-Chimie': return 'bg-purple-100 border-purple-200 text-purple-700'; // Violet
        case 'Français': return 'bg-pink-100 border-pink-200 text-pink-700'; // Rose
        case 'Anglais': return 'bg-sky-100 border-sky-200 text-sky-700'; // Rouge
        case 'Hist-Géo': return 'bg-amber-100 border-amber-200 text-amber-700'; // Jaune/Orange
        case 'EPS': return 'bg-green-100 border-green-200 text-green-700'; // Vert
        case 'Philosophie': return 'bg-slate-100 border-slate-200 text-slate-700'; // Gris
        case 'Informatique': return 'bg-indigo-100 border-indigo-200 text-indigo-700'; // Indigo
        case 'Espagnol': return 'bg-orange-100 border-orange-200 text-orange-700'; // Orange
        case 'Allemand': return 'bg-lime-100 border-lime-200 text-lime-700'; // Citron vert
        case 'Arts Plastiques': return 'bg-fuchsia-100 border-fuchsia-200 text-fuchsia-700'; // Fuchsia
        case 'Musique': return 'bg-violet-100 border-violet-200 text-violet-700'; // Violet clair
        case 'Étude': return 'bg-gray-100 border-gray-200 text-gray-600'; // Gris clair
        default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
};

interface ScheduleEvent {
    id: string;
    day: number;
    start: number; // Index in timeSlots
    duration: number; // In slots
    title: string;
    room: string;
    color: string;
}

// Initial Generator (reused logic but returns typed objects)
const generateClassSchedule = (classId: number): ScheduleEvent[] => {
    const schedule: ScheduleEvent[] = [];
    let seed = classId; 

    for (let d = 0; d < 5; d++) {
        let t = 0;
        while (t < 11) { 
            // Skip breaks
            if (t === 3 || t === 7) {
                t++;
                continue;
            }

            if ((seed + t + d) % 5 === 0) {
                t++;
                continue;
            }
            
            let duration = (seed + t) % 3 === 0 ? 2 : 1;

            // Prevent classes from overlapping into breaks
            if (t === 2) duration = 1; // Before Récréation
            if (t === 6) duration = 1; // Before Pause Midi
            
            if (t + duration > 11) break;

            const subjIndex = (seed + t + d) % SUBJECTS.length;
            const roomIndex = (seed + t + d) % ROOMS.length;
            const subjectName = SUBJECTS[subjIndex];

            schedule.push({
                id: `evt-${d}-${t}-${classId}`,
                day: d,
                start: t, 
                duration: duration,
                title: subjectName,
                room: ROOMS[roomIndex],
                color: getSubjectColor(subjectName)
            });

            t += duration;
        }
    }
    return schedule;
};

export const SchedulePage: React.FC<SchedulePageProps> = ({ readOnly, restrictedClass, currentUser, onNavigate }) => {
  const displayedClasses = React.useMemo(() => {
      let classes = mockClasses;
      if (currentUser?.role === 'teacher' && currentUser.assignedClasses && currentUser.assignedClasses.length > 0) {
          classes = classes.filter(c => currentUser.assignedClasses.includes(c.name));
      }
      return classes;
  }, [currentUser]);

  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(() => {
      if (restrictedClass) {
          return displayedClasses.find(c => c.name === restrictedClass) || displayedClasses[0];
      }
      return null;
  });
  const [events, setEvents] = useState<ScheduleEvent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  
  // Mobile Navigation State
  const [mobileDayIndex, setMobileDayIndex] = useState(0);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  useEffect(() => {
      const isHidden = !!selectedClass;
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden } }));
      window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: isHidden } }));
      return () => {
          window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: false } }));
          window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: false } }));
      };
  }, [selectedClass]);
  
  // Form State
  const [formData, setFormData] = useState<Partial<ScheduleEvent>>({
      day: 0,
      start: 0,
      duration: 1,
      title: SUBJECTS[0],
      room: ROOMS[0],
      color: getSubjectColor(SUBJECTS[0])
  });

  // Load events when class is selected
  useEffect(() => {
      if (selectedClass) {
          setEvents(generateClassSchedule(selectedClass.id));
          setMobileDayIndex(0); // Reset to Monday
      }
  }, [selectedClass]);

  // Handlers
  const handleCellClick = (dayIndex: number, timeIndex: number) => {
      if (readOnly) return;
      if (timeIndex === 3 || timeIndex === 7) return; // Cannot click on breaks
      
      // Check if clicked on empty space (not occupied by existing event)
      const isOccupied = events.some(e => e.day === dayIndex && timeIndex >= e.start && timeIndex < e.start + e.duration);
      if (isOccupied) return; // Let the event click handler take over

      setEditingEventId(null); // New event
      const defaultSubject = SUBJECTS[0];
      setFormData({
          day: dayIndex,
          start: timeIndex,
          duration: 1,
          title: defaultSubject,
          room: ROOMS[0],
          color: getSubjectColor(defaultSubject)
      });
      setIsModalOpen(true);
  };

  const handleEventClick = (e: React.MouseEvent, event: ScheduleEvent) => {
      e.stopPropagation();
      if (readOnly) return;

      setEditingEventId(event.id);
      setFormData({ ...event });
      setIsModalOpen(true);
  };

  const handleSave = () => {
      if (editingEventId) {
          // Update existing
          setEvents(prev => prev.map(ev => ev.id === editingEventId ? { ...ev, ...formData } as ScheduleEvent : ev));
      } else {
          // Create new
          const newEvent: ScheduleEvent = {
              ...formData,
              id: Date.now().toString(),
          } as ScheduleEvent;
          setEvents(prev => [...prev, newEvent]);
      }
      setIsModalOpen(false);
  };

  const handleDelete = () => {
      if (editingEventId) {
          setEvents(prev => prev.filter(ev => ev.id !== editingEventId));
          setIsModalOpen(false);
      }
  };

  // Helper to update form data and color simultaneously
  const handleSubjectChange = (newSubject: string) => {
      setFormData({
          ...formData,
          title: newSubject,
          color: getSubjectColor(newSubject)
      });
  };

  if (!selectedClass) {
      return (
        <div className="flex flex-col h-full md:p-8 animate-in fade-in duration-300 relative z-10 md:bg-transparent bg-[#BFDBFE] pt-12 md:pt-0">
             
             {/* Unified Header */}
             <div className="hidden md:flex justify-between items-center mt-5 mb-8 px-8 shrink-0">
                 <div>
                     <h1 className="text-white text-[28px] font-bold tracking-tight">Emploi du temps</h1>
                     <p className="text-white/70 text-sm mt-1">Sélectionnez une classe pour voir ou modifier l'emploi du temps.</p>
                 </div>
                 
                 <div className="flex items-center space-x-3">
                     <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl border border-white/30 w-full md:w-96 text-white">
                       <Search className="text-white shrink-0" size={20} />
                       <input 
                         type="text" 
                         placeholder="Rechercher une classe..." 
                         value={searchTerm}
                         onChange={(e) => setSearchTerm(e.target.value)}
                         className="bg-transparent border-none outline-none text-white placeholder-white/70 font-medium w-full"
                       />
                       {searchTerm && (
                         <button onClick={() => setSearchTerm('')} className="p-1 text-white/80 hover:text-white">
                             <X size={16} />
                         </button>
                       )}
                     </div>
                     <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                         <Calendar className="w-5 h-5 text-slate-900" strokeWidth={2} />
                     </button>
                 </div>
             </div>

             {/* Mobile App Bar */}
             {showMobileSearch ? (
                 <div className="md:hidden flex items-center gap-2 mb-8 px-6 shrink-0 w-full animate-in fade-in duration-200">
                     <div className="flex-1 flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/40 px-4 py-2 rounded-2xl text-white">
                         <Search className="text-white shrink-0" size={18} />
                         <input
                             type="text"
                             autoFocus
                             value={searchTerm}
                             onChange={(e) => setSearchTerm(e.target.value)}
                             placeholder="Rechercher une classe..."
                             className="bg-transparent border-none outline-none text-white placeholder-white/70 text-sm font-medium w-full"
                         />
                         {searchTerm && (
                             <button onClick={() => setSearchTerm('')} className="p-1 text-white/80 hover:text-white">
                                 <X size={16} />
                             </button>
                         )}
                     </div>
                     <button 
                         onClick={() => { setShowMobileSearch(false); setSearchTerm(''); }}
                         className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 text-slate-900 shrink-0"
                     >
                         <X size={20} />
                     </button>
                 </div>
             ) : (
                 <div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">
                     <div>
                        <h1 className="text-white text-[28px] font-bold tracking-tight">Planning</h1>
                     </div>
                     <div className="flex space-x-3">
                        <button 
                            onClick={() => setShowMobileSearch(true)}
                            className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors"
                        >
                           <Search className="w-5 h-5 text-slate-900" strokeWidth={2} />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                           <Calendar className="w-5 h-5 text-slate-900" strokeWidth={2} />
                        </button>
                     </div>
                 </div>
             )}
            
            <div className="flex-1 bg-white rounded-t-[2.5rem] md:rounded-none md:bg-transparent pt-6 px-6 md:px-8 md:pt-0 overflow-y-auto pb-32 md:pb-24 relative custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {displayedClasses.filter(cls => {
                        if (!searchTerm.trim()) return true;
                        const term = searchTerm.toLowerCase();
                        return cls.name.toLowerCase().includes(term) || cls.code.toLowerCase().includes(term);
                    }).map((cls) => (
                        <div 
                            key={cls.id}
                            onClick={() => setSelectedClass(cls)}
                            className="bg-slate-50 md:bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer group border border-slate-100 hover:border-sky-200 flex flex-col"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-2xl ${cls.color.replace('text-', 'bg-').replace('100', '50')} ${cls.color.split(' ')[1]}`}>
                                    <BookOpen size={24} />
                                </div>
                                <span className="bg-gray-50 text-gray-500 text-xs font-bold px-2 py-1 rounded-lg uppercase">
                                    {cls.code}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-1">{cls.name}</h3>
                            <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                                <Clock size={14} />
                                <span>{cls.time}</span>
                            </div>

                            <button className="mt-auto w-full py-3 rounded-xl bg-sky-50 text-sky-600 font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-sky-600 group-hover:text-white transition-all">
                                Voir Planning
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className="flex flex-col h-full md:p-8 animate-in slide-in-from-right duration-300 relative z-10 md:bg-transparent bg-[#BFDBFE] pt-12 md:pt-0">
      
      {/* Mobile Custom View */}
      <div className="md:hidden absolute inset-0 z-[100] bg-[#BFDBFE]">
            <DailyScheduleMobileView 
                onBack={() => {
                    if (!restrictedClass && selectedClass && displayedClasses.length > 1) {
                        setSelectedClass(null);
                    } else if (onNavigate) {
                        onNavigate('dashboard');
                    } else if (!restrictedClass) {
                        setSelectedClass(null);
                    }
                }}
                events={events}
                onEventClick={(evt) => {
                     if (readOnly) return;
                     setEditingEventId(evt.id);
                     setFormData({
                         day: evt.day,
                         start: evt.start,
                         duration: evt.duration,
                         title: evt.title,
                         room: evt.room || '',
                         color: evt.color
                     });
                     setIsModalOpen(true);
                }}
                onEmptySlotClick={(day, start) => {
                    setEditingEventId(null);
                    const defaultSub = SUBJECTS[0];
                    setFormData({ day, start, duration: 1, title: defaultSub, room: ROOMS[0], color: getSubjectColor(defaultSub) });
                    setIsModalOpen(true);
                }}
                readOnly={readOnly}
                classNameTitle={selectedClass.name}
                currentUser={currentUser}
            />
      </div>

      {/* Desktop Detail View Wrapper */}
      <div className="hidden md:flex flex-col h-full">
        <div className="flex flex-col gap-6 mb-6 px-6 md:px-0">
        
        {!restrictedClass && (
            <button 
                onClick={() => setSelectedClass(null)}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-gray-700 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-200 transition-all w-fit font-bold text-sm ml-[2px] mt-3"
            >
                <ChevronLeft size={18} />
                <span>Retour aux classes</span>
            </button>
        )}

        <div className="flex justify-between items-center gap-6">
            <div className="flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedClass.color.replace('text-', 'bg-').replace('100', '50')} ${selectedClass.color.split(' ')[1]}`}>
                     <Calendar size={24} />
                 </div>
                 <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 md:text-gray-800">{selectedClass.name}</h1>
                    <p className="text-slate-600 md:text-gray-400 text-xs md:text-sm font-medium">
                        {readOnly ? "Lecture Seule" : "Modifier le planning"}
                    </p>
                 </div>
            </div>

            {!readOnly && (
                <button 
                    onClick={() => {
                        setEditingEventId(null);
                        const defaultSub = SUBJECTS[0];
                        setFormData({ day: 0, start: 0, duration: 1, title: defaultSub, room: ROOMS[0], color: getSubjectColor(defaultSub) });
                        setIsModalOpen(true);
                    }}
                    className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2.5 rounded-full font-bold hover:bg-sky-700 transition-colors shadow-md shadow-sky-100 text-sm shrink-0"
                >
                    <Plus size={18} />
                    <span>Ajouter Cours</span>
                </button>
            )}
        </div>
      </div>

      <div className="flex flex-col flex-1 relative overflow-hidden px-4 md:px-0 pb-4">
            
            {/* Mobile Day Navigation */}
            <div className="md:hidden flex items-center justify-between mb-4 bg-gray-50 p-2 rounded-xl">
                 <button 
                    onClick={() => setMobileDayIndex(Math.max(0, mobileDayIndex - 1))}
                    disabled={mobileDayIndex === 0}
                    className={`p-2 rounded-lg ${mobileDayIndex === 0 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-200'}`}
                 >
                     <ChevronLeft size={24} />
                 </button>
                 <span className="font-bold text-lg text-gray-800">{days[mobileDayIndex]}</span>
                 <button 
                    onClick={() => setMobileDayIndex(Math.min(days.length - 1, mobileDayIndex + 1))}
                    disabled={mobileDayIndex === days.length - 1}
                    className={`p-2 rounded-lg ${mobileDayIndex === days.length - 1 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-200'}`}
                 >
                     <ChevronRight size={24} />
                 </button>
            </div>

            {/* Calendar Header (Desktop) */}
            <div className="hidden md:grid grid-cols-6 mb-4 border-b border-gray-100 pb-2">
                <div className="text-center font-bold text-gray-400 text-xs uppercase tracking-wider py-2">H</div>
                {days.map(d => (
                    <div key={d} className="text-center font-bold text-gray-700 py-2">{d}</div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 overflow-y-auto relative custom-scrollbar">
                <div className="grid md:grid-cols-6 grid-cols-[50px_1fr] gap-0 relative min-h-[600px]">
                    
                    {/* Time Column */}
                    <div className="flex flex-col border-r border-gray-50 h-full">
                        {timeSlots.map((t, i) => (
                            <div key={t} className="flex-1 flex items-center justify-center min-h-[60px] relative border-t border-transparent">
                                <span className="text-[10px] md:text-xs text-gray-400 font-medium text-center px-1">{t}</span>
                            </div>
                        ))}
                    </div>

                    {/* Day Columns */}
                    {days.map((_, dayIndex) => {
                        const isVisibleMobile = dayIndex === mobileDayIndex;
                        const visibilityClass = isVisibleMobile ? 'block' : 'hidden md:block';

                        return (
                            <div key={dayIndex} className={`${visibilityClass} relative border-l border-gray-50 h-full`}>
                                {/* Empty Clickable Slots (Background Layer) */}
                                <div className="absolute inset-0 flex flex-col h-full w-full z-0">
                                    {timeSlots.map((_, i) => {
                                        const isBreak = i === 3 || i === 7;
                                        return (
                                        <div 
                                            key={i} 
                                            onClick={() => handleCellClick(dayIndex, i)}
                                            className={`flex-1 border-t border-gray-50 transition-colors flex items-center justify-center ${isBreak ? 'bg-slate-50 cursor-not-allowed' : 'hover:bg-gray-50 cursor-pointer'}`}
                                        >
                                           {isBreak && <span className="text-slate-400 font-bold text-xs uppercase tracking-widest rotate-[-90deg] md:rotate-0 truncate">{i === 3 ? 'Récréation' : 'Pause Midi'}</span>}
                                        </div>
                                    )})}
                                </div>

                                {/* Events (Foreground Layer) */}
                                {events.filter(e => e.day === dayIndex).map((ev) => (
                                    <div 
                                        key={ev.id}
                                        onClick={(e) => handleEventClick(e, ev)}
                                        className={`
                                            absolute left-1 right-1 rounded-xl p-2 text-xs border-l-4 shadow-sm z-10
                                            flex flex-col justify-center overflow-hidden transition-all
                                            ${readOnly ? '' : 'cursor-pointer hover:scale-[1.02] hover:shadow-md group'}
                                            ${ev.color}
                                        `}
                                        style={{
                                            top: `${(ev.start / timeSlots.length) * 100}%`,
                                            height: `${(ev.duration / timeSlots.length) * 100}%`
                                        }}
                                    >
                                        <div className="flex justify-between items-start">
                                            <span className="font-bold truncate">{ev.title}</span>
                                            {!readOnly && <Edit3 size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
                                        </div>
                                        <div className="flex items-center gap-1 opacity-75 font-medium mt-0.5">
                                            <MapPin size={10} />
                                            <span className="truncate">{ev.room}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            </div>
      </div>
      </div>

      {/* --- EDIT MODAL --- */}
      {isModalOpen && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
              
              <div className="bg-white rounded-[2rem] w-full max-w-md p-6 relative z-10 shadow-2xl animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold text-gray-800">
                          {editingEventId ? 'Modifier Cours' : 'Ajouter un Cours'}
                      </h2>
                      <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                          <X size={20} />
                      </button>
                  </div>

                  <div className="space-y-4">
                      {/* Matière */}
                      <div>
                          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Matière</label>
                          <select 
                            value={formData.title} 
                            onChange={e => handleSubjectChange(e.target.value)}
                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                          >
                              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                      </div>

                      {/* Salle (Couleur automatique maintenant) */}
                      <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Salle</label>
                            <select 
                                value={formData.room} 
                                onChange={e => setFormData({...formData, room: e.target.value})}
                                className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                            >
                                {ROOMS.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>

                      {/* Jour & Heure */}
                      <div className="grid grid-cols-2 gap-4">
                           <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Jour</label>
                                <select 
                                    value={formData.day} 
                                    onChange={e => setFormData({...formData, day: parseInt(e.target.value)})}
                                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                >
                                    {days.map((d, i) => <option key={i} value={i}>{d}</option>)}
                                </select>
                           </div>
                           <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Début</label>
                                <select 
                                    value={formData.start} 
                                    onChange={e => setFormData({...formData, start: parseInt(e.target.value)})}
                                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                >
                                    {timeSlots.map((t, i) => <option key={i} value={i}>{t}</option>)}
                                </select>
                           </div>
                      </div>

                      {/* Durée Slider/Select */}
                      <div>
                          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Durée: {formData.duration}h</label>
                          <div className="flex gap-2">
                              {[1, 2, 3, 4].map(h => (
                                  <button
                                    key={h}
                                    onClick={() => setFormData({...formData, duration: h})}
                                    className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${
                                        formData.duration === h 
                                        ? 'bg-sky-600 text-white shadow-md' 
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                    }`}
                                  >
                                      {h}h
                                  </button>
                              ))}
                          </div>
                      </div>
                  </div>

                  <div className="flex gap-3 mt-8">
                      {editingEventId && (
                          <button 
                            onClick={handleDelete}
                            className="px-4 py-3 bg-sky-50 text-sky-600 rounded-xl font-bold hover:bg-sky-100 transition-colors flex items-center justify-center"
                            title="Supprimer"
                          >
                              <Trash2 size={20} />
                          </button>
                      )}
                      
                      <button 
                        onClick={handleSave}
                        className="flex-1 py-3 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-700 shadow-lg shadow-sky-200 transition-colors flex items-center justify-center gap-2"
                      >
                          <Save size={18} />
                          Enregistrer
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};
