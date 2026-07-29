import React, { useState, useEffect } from 'react';
import { Mail, Phone, MoreVertical, Calendar, X, Clock, ChevronLeft, ChevronRight, Lock, Plus, Edit3, Trash2, Save, MapPin, Search, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Teacher, User } from '../types';
import { DailyScheduleMobileView, ScheduleEvent } from './DailyScheduleMobileView';

interface TeachersPageProps {
    teachers?: Teacher[];
    currentUser?: User | null;
    restrictedClass?: string;
    allStudents?: any[];
}

// Constants for Schedule Editing
const SUBJECTS = [
    'Mathématiques', 'Français', 'Anglais', 'Hist-Géo', 'SVT', 
    'Physique-Chimie', 'EPS', 'Philosophie', 'Informatique', 'Espagnol', 
    'Allemand', 'Arts Plastiques', 'Musique', 'Étude'
];

const CLASSES = [
    '6ème 1', '6ème 2', '5ème 1', '5ème 2', '4ème 1', '4ème 2', '3ème 1', '3ème 2',
    'Seconde C1', 'Seconde C2', 'Seconde A1', 'Seconde A2',
    'Première D1', 'Première D2', 'Première A1', 'Première A2',
    'Terminale D1', 'Terminale D2', 'Terminale A1', 'Terminale A2', 'Terminale C'
];

// Helper to generate a consistent fake schedule based on teacher ID
const getTeacherSchedule = (teacher: Teacher) => {
    if (teacher.scheduleData) return teacher.scheduleData;
    const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
    const fullDayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
    const slots = [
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
    
    // Deterministic random based on name length to keep it consistent
    const seed = teacher.name.length;
    
    return days.map((day, dayIndex) => {
        return {
            day,
            fullName: fullDayNames[dayIndex],
            slots: slots.map((time, timeIndex) => {
                // Simple logic to decide if there is a class
                const isBreak = timeIndex === 3 || timeIndex === 7;
                const isClass = !isBreak && (seed + dayIndex + timeIndex) % 3 === 0; 
                return {
                    time,
                    active: isClass,
                    subject: isClass ? teacher.subject : '',
                    room: isClass ? CLASSES[(seed + dayIndex + timeIndex) % CLASSES.length] : '',
                    duration: 1
                };
            })
        };
    });
};

const getSubjectColor = (subject: string): string => {
    switch (subject) {
        case 'Mathématiques': return 'bg-sky-100 border-sky-200 text-sky-700';
        case 'SVT': return 'bg-cyan-100 border-cyan-200 text-cyan-700';
        case 'Physique-Chimie': return 'bg-purple-100 border-purple-200 text-purple-700';
        case 'Français': return 'bg-pink-100 border-pink-200 text-pink-700';
        case 'Anglais': return 'bg-sky-100 border-sky-200 text-sky-700';
        case 'Hist-Géo': return 'bg-amber-100 border-amber-200 text-amber-700';
        case 'EPS': return 'bg-green-100 border-green-200 text-green-700';
        case 'Philosophie': return 'bg-slate-100 border-slate-200 text-slate-700';
        case 'Informatique': return 'bg-indigo-100 border-indigo-200 text-indigo-700';
        case 'Espagnol': return 'bg-orange-100 border-orange-200 text-orange-700';
        case 'Allemand': return 'bg-lime-100 border-lime-200 text-lime-700';
        case 'Arts Plastiques': return 'bg-fuchsia-100 border-fuchsia-200 text-fuchsia-700';
        case 'Musique': return 'bg-violet-100 border-violet-200 text-violet-700';
        case 'Étude': return 'bg-gray-100 border-gray-200 text-gray-600';
        default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
};

const convertToMobileEvents = (desktopScheduleData: any[]): ScheduleEvent[] => {
    const events: ScheduleEvent[] = [];
    desktopScheduleData.forEach((dayData, dayIndex) => {
        dayData.slots.forEach((slot: any, slotIndex: number) => {
            if (slot.active) {
                events.push({
                    id: `mobile-evt-${dayIndex}-${slotIndex}`,
                    day: dayIndex,
                    start: slotIndex,
                    duration: slot.duration || 1,
                    title: slot.subject,
                    room: slot.room,
                    color: getSubjectColor(slot.subject)
                });
            }
        });
    });
    return events;
};

export const TeachersPage: React.FC<TeachersPageProps> = ({ teachers = [], currentUser, restrictedClass, allStudents = [] }) => {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [teacherToCall, setTeacherToCall] = useState<Teacher | null>(null);
  const [teacherToEmail, setTeacherToEmail] = useState<Teacher | null>(null);
  const [scheduleData, setScheduleData] = useState<any[]>([]); // Editable Schedule State
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const isLevel1 = currentUser?.accessLevel === 1 || currentUser?.role === 'student' || currentUser?.role === 'parent';
  const studentClass = restrictedClass || currentUser?.assignedClass;

  // Find student record if available
  const matchedStudent = allStudents.find((s: any) => 
    s.studentId === currentUser?.matricule || 
    (currentUser?.name && s.name.toLowerCase() === currentUser.name.toLowerCase()) ||
    s.class === studentClass
  );
  
  const [mobileDayIndex, setMobileDayIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<{dayIndex: number, slotIndex: number} | null>(null);

  useEffect(() => {
      const isNavHidden = !!selectedTeacher || !!teacherToCall || !!teacherToEmail;
      const event = new CustomEvent('modal-state-change', { detail: { isOpen: isNavHidden } });
      window.dispatchEvent(event);
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: isNavHidden } }));
      return () => {
          const revertEvent = new CustomEvent('modal-state-change', { detail: { isOpen: false } });
          window.dispatchEvent(revertEvent);
          window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: false } }));
      };
  }, [selectedTeacher, teacherToCall, teacherToEmail]);
  const [formData, setFormData] = useState({ subject: '', room: '', duration: 1 });

  // Detect mobile screen size on mount and resize
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleOpenSchedule = (teacher: Teacher) => {
      // LOGIC: Si c'est un professeur, il ne peut voir QUE son propre emploi du temps.
      // Si c'est un admin, il voit tout.
      const isTeacher = currentUser?.role === 'teacher';
      const isMe = String(teacher.id) === String(currentUser?.id);

      if (isTeacher && !isMe) {
          alert("Accès refusé : Cet emploi du temps ne vous correspond pas.");
          return;
      }

      setSelectedTeacher(teacher);
      setScheduleData(getTeacherSchedule(teacher)); // Initialize editable state
      setMobileDayIndex(0); 
  };

  // Check if current user can edit this schedule (Direction and Éducateur)
  const canEdit = selectedTeacher && (currentUser?.role === 'admin' || currentUser?.role === 'director' || currentUser?.role === 'educator' || currentUser?.accessLevel === 5 || currentUser?.accessLevel === 2);

  const handleSlotClick = (dayIndex: number, slotIndex: number, slotData: any) => {
      if (!canEdit) return;

      setEditingSlot({ dayIndex, slotIndex });
      setFormData({
          subject: slotData.active ? slotData.subject : selectedTeacher?.subject || SUBJECTS[0],
          room: slotData.active ? slotData.room : CLASSES[0],
          duration: slotData.duration || 1
      });
      setIsModalOpen(true);
  };

  const handleSaveSlot = () => {
      if (!editingSlot) return;
      const { dayIndex, slotIndex } = editingSlot;
      
      const newData = [...scheduleData];
      newData[dayIndex].slots[slotIndex] = {
          ...newData[dayIndex].slots[slotIndex],
          active: true,
          subject: formData.subject,
          room: formData.room,
          duration: formData.duration
      };
      
      setScheduleData(newData);
      setIsModalOpen(false);
  };

  const handleDeleteSlot = () => {
      if (!editingSlot) return;
      const { dayIndex, slotIndex } = editingSlot;

      const newData = [...scheduleData];
      newData[dayIndex].slots[slotIndex] = {
          ...newData[dayIndex].slots[slotIndex],
          active: false,
          subject: '',
          room: ''
      };

      setScheduleData(newData);
      setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] pt-12 md:pt-8">
        {/* Unified Header */}
        <div className="hidden md:flex justify-between items-center mt-5 mb-8 px-8 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight">Professeurs</h1>
                <p className="text-white/70 text-sm mt-1">
                    {isLevel1 ? `Professeurs de la classe (${studentClass || "de l'élève"})` : 'Gérez le corps enseignant et leurs emplois du temps.'}
                </p>
            </div>
            <div className="flex items-center space-x-3">
                <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl border border-white/30 w-full md:w-96 text-white">
                  <Search className="text-white shrink-0" size={20} />
                  <input 
                    type="text" 
                    placeholder="Rechercher un professeur..." 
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
                {currentUser?.role === 'admin' && (
                    <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                        <Plus className="w-5 h-5 text-slate-900" strokeWidth={2} />
                    </button>
                )}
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
                        placeholder="Rechercher un professeur..."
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
                    <h1 className="text-white text-[28px] font-bold tracking-tight">Professeurs</h1>
                    {isLevel1 && <p className="text-white/80 text-xs font-semibold">Classe : {studentClass || 'Non spécifiée'}</p>}
                </div>
                <div className="flex space-x-3">
                    <button 
                        onClick={() => setShowMobileSearch(true)}
                        className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors"
                    >
                        <Search className="w-5 h-5 text-slate-900" strokeWidth={2} />
                    </button>
                    {currentUser?.role === 'admin' && (
                        <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                            <Plus className="w-5 h-5 text-slate-900" strokeWidth={2} />
                        </button>
                    )}
                </div>
            </div>
        )}

      <div className="flex-1 bg-white rounded-t-[40px] px-6 md:px-8 pt-8 overflow-y-auto pb-32 md:pb-24 shadow-2xl relative border-t border-white/50 md:border-none custom-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.filter(t => {
          if (isLevel1) {
            if (t.assignedClasses && t.assignedClasses.length > 0) {
              if (studentClass && !t.assignedClasses.includes(studentClass)) {
                return false;
              }
            } else if (matchedStudent && matchedStudent.subjects && matchedStudent.subjects.length > 0) {
              const studentSubjectNames = matchedStudent.subjects.map((sub: any) => sub.name.toLowerCase());
              const tSubLower = t.subject.toLowerCase();
              
              const matchesSubject = studentSubjectNames.some((subName: string) => {
                if (subName.includes(tSubLower) || tSubLower.includes(subName)) return true;
                if (tSubLower.includes('hist') && subName.includes('hist')) return true;
                if (tSubLower.includes('math') && subName.includes('math')) return true;
                if (tSubLower.includes('physique') && subName.includes('physique')) return true;
                if (tSubLower.includes('fran') && subName.includes('fran')) return true;
                if (tSubLower.includes('eps') && subName.includes('eps')) return true;
                if (tSubLower.includes('svt') && subName.includes('svt')) return true;
                if (tSubLower.includes('anglais') && subName.includes('anglais')) return true;
                if (tSubLower.includes('philo') && subName.includes('philo')) return true;
                return false;
              });

              if (!matchesSubject) return false;
            }
          }

          if (!searchTerm.trim()) return true;
          const term = searchTerm.toLowerCase();
          return t.name.toLowerCase().includes(term) ||
                 t.subject.toLowerCase().includes(term) ||
                 (t.email && t.email.toLowerCase().includes(term)) ||
                 (t.phone && t.phone.toLowerCase().includes(term));
        }).map((teacher) => {
          // Check role and identity
          const isTeacherRole = currentUser?.role === 'teacher' || currentUser?.accessLevel === 3;
          const isMe = String(teacher.id) === String(currentUser?.id) || 
                       (currentUser?.name && teacher.name.toLowerCase() === currentUser.name.toLowerCase());
          
          // Hide schedule button for other teachers when logged in as a teacher
          const isOtherTeacher = isTeacherRole && !isMe;
          const showScheduleBtn = !isLevel1 && !isOtherTeacher;

          return (
            <div 
                key={teacher.id} 
                className={`
                    bg-white p-6 rounded-3xl shadow-sm transition-all group flex flex-col h-full relative
                    hover:shadow-md border border-transparent hover:border-sky-50
                    ${isMe ? 'ring-2 ring-sky-100 bg-sky-50/10' : ''}
                `}
                onClick={() => {
                    if (showScheduleBtn) handleOpenSchedule(teacher);
                }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-100 relative">
                  <img src={teacher.photo} alt={teacher.name} className="w-full h-full object-cover" />
                  {isMe && <div className="absolute bottom-0 left-0 right-0 bg-sky-600 text-white text-[8px] font-bold text-center py-0.5">MOI</div>}
                </div>
                {!isLevel1 && (
                    <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical size={20} />
                    </button>
                )}
              </div>
              
              <h3 className="text-lg font-bold text-gray-800">{teacher.name}</h3>
              <p className="text-sm text-sky-500 font-medium mb-4">{teacher.subject}</p>
              
              <div className="mt-auto space-y-3">
                   {/* Contact Buttons */}
                  <div className="flex gap-2">
                      <button 
                          onClick={(e) => {
                              e.stopPropagation();
                              setTeacherToEmail(teacher);
                          }}
                          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-colors bg-gray-50 text-gray-600 hover:bg-sky-50 hover:text-sky-600"
                      >
                          <Mail size={16} />
                          Email
                      </button>
                      <button 
                          onClick={(e) => {
                              e.stopPropagation();
                              setTeacherToCall(teacher);
                          }}
                          className="flex items-center justify-center w-12 rounded-xl transition-colors bg-gray-50 text-gray-600 hover:bg-sky-50 hover:text-sky-600"
                          title="Appeler le professeur"
                      >
                          <Phone size={16} />
                      </button>
                  </div>
                  
                  {/* Schedule Button */}
                  {showScheduleBtn && (
                      <button 
                          onClick={(e) => {
                              e.stopPropagation(); // Prevent double trigger
                              handleOpenSchedule(teacher);
                          }}
                          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-all text-xs font-bold bg-sky-500 text-white shadow-md shadow-sky-200 hover:bg-sky-600"
                      >
                          <Calendar size={16} />
                          Voir Emploi du temps
                      </button>
                  )}
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* Schedule Modal */}
      {selectedTeacher && (
        isMobile ? (
            <div className="fixed inset-0 z-50 bg-[#BFDBFE]">
                <DailyScheduleMobileView 
                    onBack={() => setSelectedTeacher(null)}
                    events={convertToMobileEvents(scheduleData)}
                    onEventClick={(evt) => {
                         if (!canEdit) return;
                         handleSlotClick(evt.day, evt.start, { active: true, subject: evt.title, room: evt.room });
                    }}
                    onEmptySlotClick={(day, start) => {
                         if (!canEdit) return;
                         handleSlotClick(day, start, { active: false, subject: '', room: '' });
                    }}
                    readOnly={!canEdit}
                    classNameTitle={selectedTeacher.name}
                    subtitle={selectedTeacher.subject ? `Professeur de ${selectedTeacher.subject}` : "Planning de cours"}
                    imageUrl={selectedTeacher.photo}
                    currentUser={currentUser}
                />
                {isModalOpen && (
                     <div className="absolute inset-0 z-[300] flex items-center justify-center p-4">
                          <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" onClick={() => setIsModalOpen(false)}></div>
                          <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 relative z-50 shadow-2xl animate-in zoom-in-95">
                               <div className="flex justify-between items-center mb-6">
                                   <h3 className="text-lg font-bold text-gray-800">
                                       {editingSlot && scheduleData[editingSlot.dayIndex]?.slots[editingSlot.slotIndex].active ? 'Modifier le cours' : 'Ajouter un cours'}
                                   </h3>
                                   <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                                       <X size={20} />
                                   </button>
                               </div>

                               <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Matière</label>
                                        <select 
                                            value={formData.subject} 
                                            onChange={e => setFormData({...formData, subject: e.target.value})}
                                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                        >
                                            {SUBJECTS.map(s => <option key={s} value={s} disabled={currentUser?.role === "teacher" && currentUser?.subject && s !== currentUser.subject}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Classe</label>
                                        <select 
                                            value={formData.room} 
                                            onChange={e => setFormData({...formData, room: e.target.value})}
                                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                        >
                                            {CLASSES.map(r => <option key={r} value={r}>{r}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Durée (heures)</label>
                                        <select 
                                            value={formData.duration} 
                                            onChange={e => setFormData({...formData, duration: Number(e.target.value)})}
                                            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                        >
                                            {[1, 2, 3, 4].map(h => <option key={h} value={h}>{h} heure{h > 1 ? 's' : ''}</option>)}
                                        </select>
                                    </div>
                               </div>

                               <div className="flex gap-3 mt-8">
                                    {editingSlot && scheduleData[editingSlot.dayIndex]?.slots[editingSlot.slotIndex].active && (
                                        <button 
                                            onClick={handleDeleteSlot}
                                            className="px-4 py-3 bg-sky-50 text-sky-600 rounded-xl font-bold hover:bg-sky-100 transition-colors flex items-center justify-center"
                                            title="Supprimer"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    )}
                                    <button 
                                        onClick={handleSaveSlot}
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
        ) : (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={() => setSelectedTeacher(null)}
            ></div>

            {/* Modal Content */}
            <div className="bg-white rounded-[2rem] w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200 flex flex-col">
                
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                            <img src={selectedTeacher.photo} alt="" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">{selectedTeacher.name}</h2>
                            <p className="text-sky-600 font-medium text-sm">
                                {selectedTeacher.subject}
                                {canEdit && <span className="ml-2 text-gray-400 text-xs bg-white px-2 py-0.5 rounded-full border border-gray-200 font-normal">Mode Édition</span>}
                            </p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setSelectedTeacher(null)}
                        className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-500 hover:bg-sky-50 hover:text-sky-500 hover:border-sky-200 flex items-center justify-center transition-all"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Mobile Day Navigation (Only visible on mobile) */}
                <div className="md:hidden flex items-center justify-between bg-white p-3 mx-4 mt-4 rounded-xl border border-gray-100 shadow-sm">
                    <button 
                        onClick={() => setMobileDayIndex(Math.max(0, mobileDayIndex - 1))}
                        disabled={mobileDayIndex === 0}
                        className={`p-2 rounded-lg transition-colors ${mobileDayIndex === 0 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        <ChevronLeft size={24} />
                    </button>
                    
                    <span className="text-lg font-bold text-sky-600 uppercase tracking-wider">
                        {scheduleData[mobileDayIndex]?.fullName}
                    </span>

                    <button 
                        onClick={() => setMobileDayIndex(Math.min(scheduleData.length - 1, mobileDayIndex + 1))}
                        disabled={mobileDayIndex === scheduleData.length - 1}
                        className={`p-2 rounded-lg transition-colors ${mobileDayIndex === scheduleData.length - 1 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Schedule Grid */}
                <div className="p-4 md:p-8 overflow-y-auto custom-scrollbar flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {scheduleData.map((dayData, dIndex) => {
                            // Logic: On mobile, only show the selected day. On Desktop, show all.
                            const isVisible = dIndex === mobileDayIndex;
                            const mobileClass = isVisible ? 'block' : 'hidden';
                            const desktopClass = 'md:block';

                            return (
                                <div key={dIndex} className={`${mobileClass} ${desktopClass} flex flex-col gap-3 h-full`}>
                                    {/* Day Header (Desktop only) */}
                                    <h3 className="hidden md:block text-center font-bold text-gray-400 uppercase text-xs tracking-wider mb-2 bg-gray-50 py-2 rounded-lg">
                                        {dayData.fullName}
                                    </h3>
                                    
                                    <div className="flex flex-col gap-3">
                                        {dayData.slots.map((slot: any, sIndex: number) => {
                                            const isBreak = sIndex === 3 || sIndex === 7;
                                            if (isBreak) {
                                                return (
                                                    <div key={sIndex} className="flex justify-center items-center py-1">
                                                        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{sIndex === 3 ? 'Récréation' : 'Pause'}</span>
                                                    </div>
                                                );
                                            }
                                            return (
                                            <div 
                                                key={sIndex} 
                                                onClick={() => handleSlotClick(dIndex, sIndex, slot)}
                                                className={`
                                                    p-4 md:p-3 rounded-xl border flex flex-col gap-1 transition-all group
                                                    ${slot.active 
                                                        ? 'bg-sky-50 border-sky-100 shadow-sm' 
                                                        : 'bg-white border-gray-100'
                                                    }
                                                    ${canEdit ? 'cursor-pointer hover:border-sky-300 hover:shadow-md' : ''}
                                                `}
                                            >
                                                <div className="flex justify-between items-center">
                                                    <span className={`text-sm md:text-xs font-bold ${slot.active ? 'text-sky-600' : 'text-gray-400'}`}>{slot.time}</span>
                                                    {slot.active && <Clock size={14} className="text-sky-400"/>}
                                                    {!slot.active && canEdit && <Plus size={14} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                                </div>
                                                
                                                {slot.active ? (
                                                    <>
                                                        <span className="text-sm md:text-xs font-bold text-gray-800">{slot.subject}</span>
                                                        <div className="flex items-center justify-between mt-1 gap-1">
                                                            <span className="text-xs md:text-[10px] font-medium text-gray-500 bg-white/60 px-2 py-0.5 rounded-md border border-sky-100/50">
                                                                {slot.room} {slot.duration > 1 ? `(${slot.duration}h)` : ''}
                                                            </span>
                                                            {canEdit && <Edit3 size={10} className="text-sky-300 opacity-0 group-hover:opacity-100 shrink-0" />}
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="h-6 flex items-center justify-center">
                                                         <span className="text-xs md:text-[10px] text-gray-300">-</span>
                                                    </div>
                                                )}
                                            </div>
                                        )})}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 px-6 md:px-8">
                    <span>{canEdit ? "Cliquez sur une case pour modifier." : "* Emploi du temps généré automatiquement."}</span>
                    <button onClick={() => setSelectedTeacher(null)} className="font-bold hover:text-gray-800 px-4 py-2 hover:bg-gray-200 rounded-lg transition-colors">Fermer</button>
                </div>
            </div>

            {/* Edit Modal (Nested) */}
            {isModalOpen && (
                 <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
                      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" onClick={() => setIsModalOpen(false)}></div>
                      <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 relative z-50 shadow-2xl animate-in zoom-in-95">
                           <div className="flex justify-between items-center mb-6">
                               <h3 className="text-lg font-bold text-gray-800">
                                   {editingSlot && scheduleData[editingSlot.dayIndex]?.slots[editingSlot.slotIndex].active ? 'Modifier le cours' : 'Ajouter un cours'}
                               </h3>
                               <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                                   <X size={20} />
                               </button>
                           </div>

                           <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Matière</label>
                                    <select 
                                        value={formData.subject} 
                                        onChange={e => setFormData({...formData, subject: e.target.value})}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                    >
                                        {SUBJECTS.map(s => <option key={s} value={s} disabled={currentUser?.role === "teacher" && currentUser?.subject && s !== currentUser.subject}>{s}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Classe</label>
                                    <select 
                                        value={formData.room} 
                                        onChange={e => setFormData({...formData, room: e.target.value})}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                    >
                                        {CLASSES.map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Durée (heures)</label>
                                    <select 
                                        value={formData.duration} 
                                        onChange={e => setFormData({...formData, duration: Number(e.target.value)})}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                                    >
                                        {[1, 2, 3, 4].map(h => <option key={h} value={h}>{h} heure{h > 1 ? 's' : ''}</option>)}
                                    </select>
                                </div>
                           </div>

                           <div className="flex gap-3 mt-8">
                                {editingSlot && scheduleData[editingSlot.dayIndex]?.slots[editingSlot.slotIndex].active && (
                                    <button 
                                        onClick={handleDeleteSlot}
                                        className="px-4 py-3 bg-sky-50 text-sky-600 rounded-xl font-bold hover:bg-sky-100 transition-colors flex items-center justify-center"
                                        title="Supprimer"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                )}
                                <button 
                                    onClick={handleSaveSlot}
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
        )
      )}

      {/* Call Teacher Bottom Sheet */}
      <AnimatePresence>
        {teacherToCall && (
          <div className="fixed inset-0 z-[500] flex items-end justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTeacherToCall(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative z-10 w-full max-w-md bg-white rounded-t-[2.5rem] p-6 shadow-2xl border-t border-slate-100 flex flex-col items-center text-center space-y-5"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mb-1" />
              
              <button 
                onClick={() => setTeacherToCall(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
                title="Fermer"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center space-y-2 pt-2">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shadow-md ring-4 ring-slate-50">
                  <img src={teacherToCall.photo} alt={teacherToCall.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{teacherToCall.name}</h3>
                  <p className="text-sm font-semibold text-sky-600">{teacherToCall.subject}</p>
                </div>
              </div>

              <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-center gap-3">
                <Phone className="text-slate-400" size={20} />
                <span className="text-lg font-extrabold text-slate-800 tracking-wider">
                  {teacherToCall.phone || '+229 97 00 00 00'}
                </span>
              </div>

              <a 
                href={`tel:${(teacherToCall.phone || '+229 97 00 00 00').replace(/\s+/g, '')}`}
                className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-base"
              >
                <Phone size={20} fill="currentColor" />
                <span>Appeler</span>
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Email Teacher Bottom Sheet */}
      <AnimatePresence>
        {teacherToEmail && (
          <div className="fixed inset-0 z-[500] flex items-end justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTeacherToEmail(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative z-10 w-full max-w-md bg-white rounded-t-[2.5rem] p-6 shadow-2xl border-t border-slate-100 flex flex-col items-center text-center space-y-5"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mb-1" />
              
              <button 
                onClick={() => setTeacherToEmail(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
                title="Fermer"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center space-y-2 pt-2">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shadow-md ring-4 ring-slate-50">
                  <img src={teacherToEmail.photo} alt={teacherToEmail.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{teacherToEmail.name}</h3>
                  <p className="text-sm font-semibold text-sky-600">{teacherToEmail.subject}</p>
                </div>
              </div>

              <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-center gap-3">
                <Mail className="text-slate-400 shrink-0" size={20} />
                <span className="text-base font-extrabold text-slate-800 truncate">
                  {teacherToEmail.email || `${teacherToEmail.name.toLowerCase().replace(/\s+/g, '.')}@ecole.com`}
                </span>
              </div>

              <a 
                href={`mailto:${teacherToEmail.email || `${teacherToEmail.name.toLowerCase().replace(/\s+/g, '.')}@ecole.com`}`}
                className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-base"
              >
                <Mail size={20} />
                <span>Envoyer un e-mail</span>
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};