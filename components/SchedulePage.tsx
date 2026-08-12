import { DailyScheduleMobileView } from './DailyScheduleMobileView';
import React, { useState, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, MapPin, BookOpen, ArrowRight, ArrowLeft, Plus, Trash2, X, Save, Edit3, Lock, Clock, Search, FileText, User, GraduationCap, LayoutGrid, Table, Users, CheckCircle } from 'lucide-react';
import { mockClasses, mockTeachers } from '../data/mockData';
import { ClassItem, getSubjectsForClass } from '../types';
import { getParentChildren, isSameClass } from '../src/utils/parentUtils';

interface SchedulePageProps {
  allStudents?: any[];
  readOnly?: boolean;
  restrictedClass?: string;
  currentUser?: any;
  onNavigate?: (page: string) => void;
  teachers?: any[];
  onClose?: () => void;
}

export const getTeacherForSubject = (subject: string, teachersList?: any[], className?: string): { name: string; photo?: string; email?: string } => {
  if (teachersList && teachersList.length > 0) {
    if (className) {
      const exactMatch = teachersList.find(t => {
        if (!t.subject) return false;
        const tSub = t.subject.toLowerCase();
        const sSub = subject.toLowerCase();
        const isSub = tSub === sSub || tSub.includes(sSub) || sSub.includes(tSub);
        const isClass = (t.assignedClasses && t.assignedClasses.includes(className)) || (t.principalClasses && t.principalClasses.includes(className));
        return isSub && isClass;
      });
      if (exactMatch) {
        return { name: exactMatch.name, photo: exactMatch.photo, email: exactMatch.email };
      }
    }

    const found = teachersList.find(t => {
      if (!t.subject) return false;
      const tSub = t.subject.toLowerCase();
      const sSub = subject.toLowerCase();
      return tSub === sSub || tSub.includes(sSub) || sSub.includes(tSub);
    });
    if (found) {
      return {
        name: found.name,
        photo: found.photo,
        email: found.email
      };
    }
  }

  const fallbackMap: Record<string, { name: string; photo?: string; email?: string }> = {
    'Mathématiques': { name: 'Sarah Dubois', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', email: 's.dubois@ecole.edu' },
    'Français': { name: 'Jessica Tessier', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', email: 'j.tessier@ecole.edu' },
    'Anglais': { name: 'Mme DIALLO Aminata', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80', email: 'a.diallo@ecole.edu' },
    'Hist-Géo': { name: 'Émilie Petit', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80', email: 'e.petit@ecole.edu' },
    'SVT': { name: 'M. KOUASSI Paul', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80', email: 'p.kouassi@ecole.edu' },
    'Physique-Chimie': { name: 'Julien Roux', photo: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=150&q=80', email: 'j.roux@ecole.edu' },
    'EPS': { name: 'Michel Brun', photo: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=150&q=80', email: 'm.brun@ecole.edu' },
    'Philosophie': { name: 'M. BA Amadou', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', email: 'a.ba@ecole.edu' },
    'Informatique': { name: 'David Legrand', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80', email: 'd.legrand@ecole.edu' },
    'Espagnol': { name: 'Mme MORENO Elena', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', email: 'e.moreno@ecole.edu' },
    'Allemand': { name: 'M. SCHMIDT Karl', photo: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=150&q=80', email: 'k.schmidt@ecole.edu' },
    'Arts Plastiques': { name: 'Mme MONET Claire', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', email: 'c.monet@ecole.edu' },
    'Musique': { name: 'M. SENGHOR David', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80', email: 'd.senghor@ecole.edu' },
    'Étude': { name: 'Surveillant Général', photo: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=150&q=80', email: 'surveillance@ecole.edu' },
  };

  return fallbackMap[subject] || { name: 'Professeur de ' + subject, photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' };
};

// Configuration Data
export const DEFAULT_TIME_SLOTS = [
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

export const getStoredTimeSlots = (classId?: number | string, className?: string): string[] => {
    try {
        if (classId) {
            const classKey = `school_time_slots_${classId}`;
            const classSaved = localStorage.getItem(classKey);
            if (classSaved) return JSON.parse(classSaved);
        }
        if (className) {
            const classKeyName = `school_time_slots_${className}`;
            const classSavedName = localStorage.getItem(classKeyName);
            if (classSavedName) return JSON.parse(classSavedName);
        }
        const saved = localStorage.getItem('school_time_slots');
        if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_TIME_SLOTS;
};

export const saveTimeSlots = (slots: string[]) => {
    try {
        localStorage.setItem('school_time_slots', JSON.stringify(slots));
        window.dispatchEvent(new CustomEvent('school_time_slots_updated', { detail: slots }));
    } catch (e) {}
};

export const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
const days = DAYS;

export const abbreviateClassName = (str?: string): string => {
  if (!str) return '';
  return str
    .replace(/terminale/gi, 'Tle')
    .replace(/TERMINALE/g, 'TLE');
};

const SUBJECTS = [
    'Mathématiques', 'Français', 'Anglais', 'Hist-Géo', 'SVT', 
    'Physique-Chimie', 'EPS', 'Philosophie', 'Informatique', 'Espagnol', 
    'Allemand', 'Arts Plastiques', 'Musique', 'Étude',
    'Histoire', 'Géographie', 'EDHC', 'Sciences et Technologies', 'Éducation Musicale', 'Sciences et Technologies (notions de base)'
];

const ROOMS = [
    'CP1', 'CP2', 'CE1', 'CE2', 'CM1', 'CM2',
    '6ème A', '6ème B', '5ème A', '5ème B', 
    '4ème A', '4ème B', '3ème A', '3ème B', 
    'Seconde A', 'Seconde C', '1ère A', '1ère D', 'Tle A', 'Tle D'
];

// Mapping Couleur par Matière
const getSubjectColor = (subject: string): string => {
    switch (subject) {
        case 'Mathématiques': return 'bg-sky-100 border-sky-200 text-sky-700';
        case 'SVT': 
        case 'Sciences et Technologies':
            return 'bg-cyan-100 border-cyan-200 text-cyan-700';
        case 'Physique-Chimie': return 'bg-purple-100 border-purple-200 text-purple-700';
        case 'Français': return 'bg-pink-100 border-pink-200 text-pink-700';
        case 'Anglais': return 'bg-sky-100 border-sky-200 text-sky-700';
        case 'Hist-Géo': 
        case 'Histoire':
        case 'Géographie':
            return 'bg-amber-100 border-amber-200 text-amber-700';
        case 'EPS': return 'bg-green-100 border-green-200 text-green-700';
        case 'Philosophie': return 'bg-slate-100 border-slate-200 text-slate-700';
        case 'Informatique': return 'bg-indigo-100 border-indigo-200 text-indigo-700';
        case 'Espagnol': return 'bg-orange-100 border-orange-200 text-orange-700';
        case 'Allemand': return 'bg-lime-100 border-lime-200 text-lime-700';
        case 'Arts Plastiques': return 'bg-fuchsia-100 border-fuchsia-200 text-fuchsia-700';
        case 'Musique': 
        case 'Éducation Musicale':
            return 'bg-violet-100 border-violet-200 text-violet-700';
        case 'EDHC': return 'bg-teal-100 border-teal-200 text-teal-700';
        case 'Étude': return 'bg-gray-100 border-gray-200 text-gray-600';
        default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
};

export interface ScheduleEvent {
    id: string;
    day: number;
    start: number; // Index in timeSlots
    duration: number; // In slots
    title: string;
    room: string;
    color: string;
    customTime?: string;
}

// Initial Generator (reused logic but returns typed objects)
const generateClassSchedule = (classId: number | string): ScheduleEvent[] => {
    const schedule: ScheduleEvent[] = [];
    const targetClass = mockClasses.find(c => String(c.id) === String(classId));
    const defaultRoomName = targetClass ? targetClass.name : ROOMS[0];
    let seed = typeof classId === 'number' ? classId : parseInt(String(classId)) || 1; 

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

            const classSubjects = getSubjectsForClass(defaultRoomName);
            const subjIndex = (seed + t + d) % classSubjects.length;
            const subjectName = classSubjects[subjIndex];

            schedule.push({
                id: `evt-${d}-${t}-${classId}`,
                day: d,
                start: t, 
                duration: duration,
                title: subjectName,
                room: defaultRoomName,
                color: getSubjectColor(subjectName)
            });

            t += duration;
        }
    }
    return schedule;
};

export const getStoredClassSchedule = (classId: number | string, className?: string): ScheduleEvent[] => {
    try {
        const key = `school_schedule_${classId || className}`;
        const saved = localStorage.getItem(key);
        if (saved !== null) {
            return JSON.parse(saved);
        }
    } catch (e) {}
    return generateClassSchedule(classId || className || 1);
};

export const saveClassSchedule = (classId: number | string, events: ScheduleEvent[], className?: string) => {
    try {
        const key = `school_schedule_${classId || className}`;
        localStorage.setItem(key, JSON.stringify(events));
        window.dispatchEvent(new CustomEvent('school_schedule_updated', { detail: { classId, className } }));
    } catch (e) {}
};

export const SchedulePage: React.FC<SchedulePageProps> = ({ allStudents, readOnly, restrictedClass, currentUser, onNavigate, teachers, onClose }) => {
  const isTeacherUser = currentUser?.role === 'teacher' || currentUser?.role === 'professeur' || currentUser?.accessLevel === 3;
  const isReadOnly = Boolean(readOnly || isTeacherUser || currentUser?.role === 'student' || currentUser?.role === 'parent' || currentUser?.accessLevel === 1);
  const allTeachers = (teachers && teachers.length > 0) ? teachers : mockTeachers;
  const displayedClasses = React.useMemo(() => {
      let classes = mockClasses;

      if (currentUser?.role === 'student') {
        const studentClassName = restrictedClass || currentUser.assignedClass || (allStudents?.find(s => s.studentId === currentUser.matricule || s.name?.toLowerCase() === currentUser.name?.toLowerCase())?.class);
        if (studentClassName) {
          const matched = classes.filter(c => isSameClass(studentClassName, c.name) || isSameClass(studentClassName, c.code));
          if (matched.length > 0) return matched;

          let sec: 'Primaire' | 'Général' | 'Technique' = 'Général';
          const lower = studentClassName.toLowerCase();
          if (lower.startsWith('cp') || lower.startsWith('ce') || lower.startsWith('cm')) sec = 'Primaire';
          else if (lower.includes('g') || lower.includes('ab')) sec = 'Technique';

          return [{
            id: 7600,
            name: studentClassName,
            code: studentClassName,
            students: 1,
            time: '07:30 - 13:30',
            color: 'bg-sky-100 text-sky-600',
            section: sec
          }];
        }
      }

      const isTeacher = currentUser?.role === 'teacher' || currentUser?.accessLevel === 3;
      if (isTeacher) {
          const assigned: string[] = [];
          const addCls = (c: any) => {
            if (typeof c === 'string') {
              const trimmed = c.trim();
              if (trimmed && !assigned.some(a => a.toLowerCase() === trimmed.toLowerCase())) {
                assigned.push(trimmed);
              }
            }
          };
          if (Array.isArray(currentUser.assignedClasses)) {
            currentUser.assignedClasses.forEach((c: any) => {
              if (typeof c === 'string' && c.includes(',')) c.split(',').forEach(sub => addCls(sub));
              else addCls(c);
            });
          } else if (typeof currentUser.assignedClasses === 'string') {
            currentUser.assignedClasses.split(',').forEach((c: string) => addCls(c));
          }
          if (currentUser.assignedClass) {
            if (typeof currentUser.assignedClass === 'string' && currentUser.assignedClass.includes(',')) {
              currentUser.assignedClass.split(',').forEach((c: string) => addCls(c));
            } else {
              addCls(currentUser.assignedClass);
            }
          }

          if (assigned.length > 0) {
            const matched = classes.filter(c => assigned.some(ac => ac.toLowerCase() === c.name.toLowerCase() || ac.toLowerCase() === c.code.toLowerCase()));
            assigned.forEach((ac, idx) => {
              if (!matched.some(m => m.name.toLowerCase() === ac.toLowerCase() || m.code.toLowerCase() === ac.toLowerCase())) {
                let sec: 'Primaire' | 'Général' | 'Technique' = 'Général';
                const lower = ac.toLowerCase();
                if (lower.startsWith('cp') || lower.startsWith('ce') || lower.startsWith('cm')) sec = 'Primaire';
                else if (lower.includes('g') || lower.includes('ab')) sec = 'Technique';
                matched.push({
                  id: 9600 + idx,
                  name: ac,
                  code: ac,
                  students: 0,
                  time: '07:30 - 13:30',
                  color: 'bg-purple-100 text-purple-600',
                  section: sec
                });
              }
            });
            return matched;
          }
      } else if (currentUser?.role === 'parent') {
          const children = getParentChildren(currentUser, allStudents || []);
          const parentClassNames = Array.from(new Set(children.map(c => c.class).filter(Boolean)));
          
          if (parentClassNames.length > 0) {
            const matched = classes.filter(c => 
              parentClassNames.some(cn => isSameClass(cn, c.name) || isSameClass(cn, c.code))
            );

            parentClassNames.forEach((cn, idx) => {
              const exists = matched.some(c => isSameClass(cn, c.name) || isSameClass(cn, c.code));
              if (!exists) {
                let sec: 'Primaire' | 'Général' | 'Technique' = 'Général';
                const lower = cn.toLowerCase();
                if (lower.startsWith('cp') || lower.startsWith('ce') || lower.startsWith('cm')) sec = 'Primaire';
                else if (lower.includes('g') || lower.includes('ab')) sec = 'Technique';

                matched.push({
                  id: 8800 + idx,
                  name: cn,
                  code: cn,
                  students: children.filter(ch => ch.class === cn).length,
                  time: '07:30 - 13:30',
                  color: 'bg-sky-100 text-sky-600',
                  section: sec
                });
              }
            });

            if (matched.length > 0) return matched;
          }
      } else if (currentUser?.section === 'Primaire') {
          return classes.filter(c => c.section === 'Primaire');
      }
      return classes;
  }, [currentUser, allStudents, restrictedClass]);

  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(() => {
      if (restrictedClass) {
          return displayedClasses.find(c => c.name === restrictedClass) || displayedClasses[0];
      }
      return null;
  });

  useEffect(() => {
      if (restrictedClass) {
          const found = displayedClasses.find(c => c.name === restrictedClass || String(c.id) === String(restrictedClass));
          if (found) {
              setSelectedClass(found);
          } else if (displayedClasses.length > 0) {
              setSelectedClass(displayedClasses[0]);
          }
      } else if (currentUser?.role === 'student' && displayedClasses.length > 0) {
          setSelectedClass(displayedClasses[0]);
      }
  }, [restrictedClass, displayedClasses, currentUser?.role]);
  const [timeSlots, setTimeSlots] = useState<string[]>(() => getStoredTimeSlots(selectedClass?.id, selectedClass?.name));

  useEffect(() => {
      setTimeSlots(getStoredTimeSlots(selectedClass?.id, selectedClass?.name));
  }, [selectedClass]);

  useEffect(() => {
      const handleSlotsUpdate = () => {
          setTimeSlots(getStoredTimeSlots(selectedClass?.id, selectedClass?.name));
      };
      window.addEventListener('school_time_slots_updated', handleSlotsUpdate);
      window.addEventListener('storage', handleSlotsUpdate);
      return () => {
          window.removeEventListener('school_time_slots_updated', handleSlotsUpdate);
          window.removeEventListener('storage', handleSlotsUpdate);
      };
  }, [selectedClass]);

  const [isTimeSlotsModalOpen, setIsTimeSlotsModalOpen] = useState(false);
  const [isConfirmSaveModalOpen, setIsConfirmSaveModalOpen] = useState(false);
  const [tempTimeSlots, setTempTimeSlots] = useState<string[]>([]);

  const handleSaveTimeSlotsAllClasses = () => {
      try {
          // Preserve current time slots for all Primary classes so Primary section remains unchanged
          const currentPrimarySlots = getStoredTimeSlots();
          mockClasses.forEach(c => {
              if (c.section === 'Primaire') {
                  const classKeyId = `school_time_slots_${c.id}`;
                  const classKeyName = `school_time_slots_${c.name}`;
                  if (!localStorage.getItem(classKeyId) && !localStorage.getItem(classKeyName)) {
                      localStorage.setItem(classKeyId, JSON.stringify(currentPrimarySlots));
                      localStorage.setItem(classKeyName, JSON.stringify(currentPrimarySlots));
                  }
              } else {
                  // Remove class-specific overrides for non-Primary so they adopt global slots
                  localStorage.removeItem(`school_time_slots_${c.id}`);
                  localStorage.removeItem(`school_time_slots_${c.name}`);
              }
          });

          // Save global time slots for Secondaire (Général) & Technique
          saveTimeSlots(tempTimeSlots);
          setTimeSlots(tempTimeSlots);

          setIsConfirmSaveModalOpen(false);
          setIsTimeSlotsModalOpen(false);
      } catch (e) {
          console.error("Error saving time slots for all classes:", e);
      }
  };

  const handleSaveTimeSlotsSingleClass = () => {
      if (!selectedClass) return;
      try {
          const classKeyId = `school_time_slots_${selectedClass.id}`;
          const classKeyName = `school_time_slots_${selectedClass.name}`;
          localStorage.setItem(classKeyId, JSON.stringify(tempTimeSlots));
          localStorage.setItem(classKeyName, JSON.stringify(tempTimeSlots));

          setTimeSlots(tempTimeSlots);

          window.dispatchEvent(new CustomEvent('school_time_slots_updated', { 
              detail: { classId: selectedClass.id, className: selectedClass.name, slots: tempTimeSlots } 
          }));

          setIsConfirmSaveModalOpen(false);
          setIsTimeSlotsModalOpen(false);
      } catch (e) {
          console.error("Error saving time slots for single class:", e);
      }
  };

  const [events, setEvents] = useState<ScheduleEvent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [selectedSection, setSelectedSection] = useState<'Primaire' | 'Général' | 'Technique'>(currentUser?.section === 'Primaire' ? 'Primaire' : 'Général');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [scheduleViewMode, setScheduleViewMode] = useState<'grid' | 'table'>('grid');
  const [directorStudiesName, setDirectorStudiesName] = useState<string>(() => {
      return localStorage.getItem('school_director_studies_name') || 'M. TAPE MAURICE';
  });

  const handleDirectorNameChange = (newName: string) => {
      setDirectorStudiesName(newName);
      localStorage.setItem('school_director_studies_name', newName);
  };
  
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
  const [formData, setFormData] = useState<Partial<ScheduleEvent>>(() => {
      const defaultSub = getSubjectsForClass(ROOMS[0])[0];
      return {
          day: 0,
          start: 0,
          duration: 1,
          title: defaultSub,
          room: ROOMS[0],
          color: getSubjectColor(defaultSub)
      };
  });

  // Load events when class is selected
  useEffect(() => {
      if (selectedClass) {
          setEvents(getStoredClassSchedule(selectedClass.id, selectedClass.name));
          setMobileDayIndex(0); // Reset to Monday
      }
  }, [selectedClass]);

  useEffect(() => {
      const handleScheduleUpdate = (e: any) => {
          if (selectedClass && (e.detail?.classId === selectedClass.id || e.detail?.className === selectedClass.name)) {
              setEvents(getStoredClassSchedule(selectedClass.id, selectedClass.name));
          }
      };
      window.addEventListener('school_schedule_updated', handleScheduleUpdate);
      return () => window.removeEventListener('school_schedule_updated', handleScheduleUpdate);
  }, [selectedClass]);

  // Handlers
  const handleCellClick = (dayIndex: number, timeIndex: number) => {
      if (isReadOnly) return;
      if (timeIndex === 3 || timeIndex === 7) return; // Cannot click on breaks

      // Check if clicked on empty space (not occupied by existing event)
      const isOccupied = events.some(e => e.day === dayIndex && timeIndex >= e.start && timeIndex < e.start + e.duration);
      if (isOccupied) return; // Let the event click handler take over

      setEditingEventId(null); // New event
      const defaultSubject = getSubjectsForClass(selectedClass ? selectedClass.name : ROOMS[0])[0];
      setFormData({
          day: dayIndex,
          start: timeIndex,
          duration: 1,
          title: defaultSubject,
          room: selectedClass ? selectedClass.name : ROOMS[0],
          color: getSubjectColor(defaultSubject),
          customTime: ''
      });
      setIsModalOpen(true);
  };

  const handleEventClick = (e: React.MouseEvent, event: ScheduleEvent) => {
      if (isReadOnly) return;
      e.stopPropagation();

      setEditingEventId(event.id);
      setFormData({ 
          ...event,
          customTime: event.customTime || ''
      });
      setIsModalOpen(true);
  };

  const handleSave = () => {
      let updatedEvents: ScheduleEvent[];
      if (editingEventId) {
          // Update existing
          updatedEvents = events.map(ev => ev.id === editingEventId ? { ...ev, ...formData } as ScheduleEvent : ev);
      } else {
          // Create new
          const newEvent: ScheduleEvent = {
              ...formData,
              id: Date.now().toString(),
          } as ScheduleEvent;
          updatedEvents = [...events, newEvent];
      }
      setEvents(updatedEvents);
      if (selectedClass) {
          saveClassSchedule(selectedClass.id, updatedEvents, selectedClass.name);
      }
      setIsModalOpen(false);
  };

  const handleDelete = () => {
      if (editingEventId) {
          const updatedEvents = events.filter(ev => ev.id !== editingEventId);
          setEvents(updatedEvents);
          if (selectedClass) {
              saveClassSchedule(selectedClass.id, updatedEvents, selectedClass.name);
          }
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

  const handlePrint = () => {
    const formatClassForPrint = (str: string) => {
      if (!str) return '';
      return str
        .replace(/terminale/gi, 'Tle')
        .replace(/TERMINALE/g, 'TLE');
    };

    const isClassSelected = !!selectedClass;
    const title = isClassSelected 
      ? `EMPLOI DU TEMPS — CLASSE DE ${formatClassForPrint(selectedClass.name).toUpperCase()}`
      : `LISTE DES PLANNINGS ET CLASSES — SECTION ${selectedSection.toUpperCase()}`;
    const subtitle = isClassSelected 
      ? `Année Scolaire 2025 - 2026 • Code: ${formatClassForPrint(selectedClass.code)} • Section: ${selectedClass.section || selectedSection}`
      : `Collège Les Phalènes II — Année Scolaire 2025 - 2026`;

    try {
      const win = window.open('', '_blank');
      if (win) {
        let contentHtml = '';

        if (isClassSelected && selectedClass) {
          const daysList = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

          contentHtml = `
            <div class="mb-4 p-4 bg-sky-50 rounded-2xl border border-sky-200 flex justify-between items-center">
              <div>
                <h2 class="text-base font-black text-sky-900 uppercase">EMPLOI DU TEMPS : ${formatClassForPrint(selectedClass.name).toUpperCase()}</h2>
                <p class="text-xs text-slate-600 font-semibold">Horaire habituel : ${selectedClass.time} • Code : ${formatClassForPrint(selectedClass.code)}</p>
              </div>
              <div class="text-right">
                <span class="px-3 py-1 rounded-full bg-sky-200 text-sky-900 font-extrabold text-xs">Section ${selectedClass.section || selectedSection}</span>
              </div>
            </div>

            <div class="rounded-2xl border border-slate-200 bg-white mb-6 overflow-hidden">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-100/90 border-b border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider">
                    <th class="print-col-time py-4 px-4 w-36 text-center bg-slate-200/60 border-r border-slate-200">Horaire</th>
                    ${daysList.map(d => `<th class="print-col-day py-4 px-4 text-center font-bold border-r border-slate-200 last:border-r-0">${d}</th>`).join('')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                  ${timeSlots.map((slotText, slotIdx) => {
                    const isBreak = slotIdx === 3 || slotIdx === 7;
                    const breakLabel = slotIdx === 3 ? 'Récréation (10h15 - 10h30)' : 'Pause Midi (13h15 - 14h50)';

                    if (isBreak) {
                      return `
                        <tr>
                          <td class="print-col-time py-3 px-3 text-center font-extrabold text-slate-800 text-xs bg-slate-50 border-r border-slate-200 whitespace-nowrap">${slotText}</td>
                          <td colSpan="5" class="print-break-row py-3 px-4 text-center bg-slate-100/90 font-bold text-slate-500 text-xs tracking-widest uppercase border-r border-slate-200">${breakLabel}</td>
                        </tr>
                      `;
                    }

                    return `
                      <tr>
                        <td class="print-col-time py-3 px-3 text-center font-extrabold text-slate-800 text-xs bg-slate-50 border-r border-slate-200 whitespace-nowrap">${slotText}</td>
                        ${daysList.map((dayName, dayIdx) => {
                          const ev = events.find(e => e.day === dayIdx && slotIdx >= e.start && slotIdx < e.start + e.duration);
                          if (ev) {
                            const teacher = getTeacherForSubject(ev.title, allTeachers, selectedClass.name);
                            return `
                              <td class="py-2.5 px-3 border-r border-slate-200 last:border-r-0 align-top">
                                <div class="print-card-box p-2.5 rounded-xl border text-xs shadow-xs ${ev.color}">
                                  <div class="print-card-title font-extrabold text-slate-900 text-[13px] leading-tight mb-1 flex items-center justify-between gap-1">
                                    <span>${ev.title}</span>
                                    ${ev.room ? `<span class="print-card-room text-[10px] font-semibold opacity-80 bg-white/70 px-1.5 py-0.5 rounded shrink-0">${formatClassForPrint(ev.room)}</span>` : ''}
                                  </div>
                                  <div class="print-card-teacher flex items-center gap-1.5 text-slate-800 font-bold text-[11px] pt-1 border-t border-black/5 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-indigo-600 shrink-0 inline-block"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                                    <span class="truncate">${teacher.name}</span>
                                  </div>
                                </div>
                              </td>
                            `;
                          }
                          return `<td class="py-3 px-3 border-r border-slate-200 last:border-r-0 align-middle text-center text-slate-300 font-bold">-</td>`;
                        }).join('')}
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `;
        } else {
          const filtered = displayedClasses.filter(cls => (cls.section || 'Général') === selectedSection);
          contentHtml = `
            <div class="grid grid-cols-3 gap-4 mb-6">
              ${filtered.map(cls => `
                <div class="border border-slate-300 rounded-2xl p-4 bg-white shadow-xs space-y-2">
                  <div class="flex justify-between items-center border-b pb-2">
                    <span class="font-black text-sm text-slate-900">${formatClassForPrint(cls.name)}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${formatClassForPrint(cls.code)}</span>
                  </div>
                  <p class="text-xs text-slate-600 font-semibold">⏰ Horaires : ${cls.time}</p>
                  <p class="text-xs text-sky-800 font-bold">Section : ${cls.section || selectedSection}</p>
                </div>
              `).join('')}
            </div>
          `;
        }

        win.document.write(`
          <!DOCTYPE html>
          <html lang="fr">
            <head>
              <meta charset="utf-8">
              <title>${title} - Dashboard</title>
              <script src="https://cdn.tailwindcss.com"></script>
              <style>
                * {
                  -webkit-print-color-adjust: exact !important;
                  print-color-adjust: exact !important;
                }
                @media print {
                  @page { size: A4 portrait; margin: 4mm 4mm; }
                  .no-print { display: none !important; }
                  body { background-color: #ffffff !important; color: #0f172a !important; padding: 2px !important; margin: 0 !important; font-family: system-ui, -apple-system, sans-serif !important; }
                  
                  /* Table beautifully expanded to fill space and look highly legible */
                  table { table-layout: fixed !important; width: 100% !important; max-width: 100% !important; border-spacing: 0 !important; border-collapse: collapse !important; }
                  .print-col-time { width: 90px !important; font-size: 9px !important; font-weight: 800 !important; padding: 10px 2px !important; text-align: center !important; letter-spacing: -0.02em !important; }
                  .print-col-day { width: calc((100% - 90px) / 5) !important; font-size: 11px !important; font-weight: 800 !important; padding: 10px 4px !important; text-align: center !important; }
                  th { padding: 10px 4px !important; }
                  td { padding: 5px 3px !important; vertical-align: middle !important; }
                  
                  /* Card item expanded for high readability */
                  .print-card-box { 
                    padding: 6px 8px !important; 
                    border-radius: 8px !important; 
                    margin: 0 !important; 
                    box-shadow: none !important;
                    min-height: 50px !important;
                    display: flex !important;
                    flex-direction: column !important;
                    justify-content: space-between !important;
                    border: 1px solid rgba(0, 0, 0, 0.12) !important;
                  }
                  .print-card-title { 
                    font-size: 11px !important; 
                    line-height: 1.2 !important; 
                    margin-bottom: 2px !important;
                    font-weight: 900 !important;
                  }
                  .print-card-room { 
                    font-size: 7.5px !important; 
                    padding: 0.5px 2px !important; 
                    border-radius: 3px !important;
                  }
                  .print-card-teacher { 
                    font-size: 9px !important; 
                    margin-top: 3px !important; 
                    padding-top: 3px !important; 
                    font-weight: 700 !important;
                  }
                  .print-card-teacher svg {
                    width: 12px !important;
                    height: 12px !important;
                  }
                  
                  /* General layouts scaled elegantly */
                  h1 { font-size: 18px !important; margin-bottom: 4px !important; }
                  h2 { font-size: 13px !important; }
                  p { font-size: 10px !important; line-height: 1.3 !important; }
                  .mb-6 { margin-bottom: 16px !important; }
                  .mb-4 { margin-bottom: 8px !important; }
                  .pb-4 { padding-bottom: 8px !important; }
                  .mt-8 { margin-top: 24px !important; }
                  .pt-4 { padding-top: 12px !important; }
                  .p-4 { padding: 12px !important; }
                  .rounded-2xl { border-radius: 16px !important; }
                  .rounded-xl { border-radius: 12px !important; }
                  
                  /* Break / Recess Row expanded */
                  .print-break-row {
                    padding: 8px !important;
                    font-size: 10px !important;
                    letter-spacing: 0.08em !important;
                    font-weight: 800 !important;
                  }
                }
                body { background-color: #ffffff !important; color: #0f172a !important; font-family: system-ui, -apple-system, sans-serif; padding: 20px; }; font-family: system-ui, -apple-system, sans-serif; padding: 20px; }
              </style>
            </head>
            <body>
              <div class="no-print" style="margin-bottom: 20px; padding: 14px 20px; background-color: #0f172a; color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 14px; font-family: sans-serif;">
                <div>
                  <strong style="font-size: 15px;">Impression : ${title}</strong>
                  <p style="font-size: 12px; margin: 2px 0 0 0; color: #94a3b8;">${subtitle}</p>
                </div>
                <div style="display: flex; gap: 10px;">
                  <button onclick="window.print()" class="btn-print" style="padding: 9px 18px; background-color: #0284c7; color: white; font-weight: bold; border: none; border-radius: 8px; cursor: pointer; font-size: 13px;">
                    🖨️ Imprimer ce document
                  </button>
                  <button onclick="window.close()" style="padding: 9px 14px; background-color: #334155; color: white; font-weight: bold; border: none; border-radius: 8px; cursor: pointer; font-size: 13px;">
                    Fermer
                  </button>
                </div>
              </div>

              <!-- OFFICIAL HEADER -->
              <div class="mb-6 pb-4 border-b-2 border-slate-900 flex justify-between items-center">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 flex items-center justify-center shrink-0">
                    <img src="icone.png" alt="Logo" class="w-12 h-12 object-contain" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=150';" />
                  </div>
                  <div>
                    <h1 class="text-xl font-black uppercase text-slate-900">${title}</h1>
                    <p class="text-xs font-bold text-slate-600">${subtitle}</p>
                  </div>
                </div>
                <div class="text-right text-[11px] text-slate-700 space-y-0.5">
                  <p class="font-black uppercase text-slate-900 text-xs">DASHBOARD</p>
                  <p>Yopougon Niangon Sud Carrefour Centre Social</p>
                  <p>Tél : 27 23 45 61 11 / 05 05 96 70 80 / 07 07 50 12 99</p>
                  <p>Email : zangabeh@gmail.com • 31 BP 144 Abidjan 31</p>
                </div>
              </div>

              <!-- MAIN CONTENT -->
              ${contentHtml}

              <!-- FOOTER STAMP -->
              <div class="mt-8 pt-4 border-t border-slate-300 flex justify-between items-center text-xs">
                <p class="italic text-slate-500">Document certifié conforme par la Direction des Études du Dashboard.</p>
                <div class="text-center flex-1 mx-6 px-4" style="text-align: center !important; flex: 1 !important;">
                  <span style="display: block !important; font-size: 8px !important; font-weight: bold !important; text-transform: uppercase !important; letter-spacing: 0.15em !important; color: #4f46e5 !important; margin-bottom: 2px !important;">Notre Devise</span>
                  <span style="display: block !important; font-size: 13px !important; font-weight: 900 !important; font-style: italic !important; color: #1e293b !important; letter-spacing: 0.05em !important;">" Discipline • Travail • Succès "</span>
                </div>
                <div class="text-right">
                  <p class="font-bold text-slate-900">Le Directeur des Études</p>
                  <p class="font-black text-slate-900 uppercase">${directorStudiesName.toUpperCase()}</p>
                </div>
              </div>

              <script>
                setTimeout(function() {
                  window.print();
                }, 600);
              </script>
            </body>
          </html>
        `);
        win.document.close();
        return;
      }
    } catch (e) {
      console.warn("window.open print failed, falling back to window.print()", e);
    }

    try {
      window.print();
    } catch (err) {
      console.error("Print error", err);
    }
  };

  if (!selectedClass) {
      return (
        <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] pt-12 md:pt-8">
             
             {/* Unified Header */}
             <div className="hidden md:flex justify-between items-center mt-5 mb-8 px-8 shrink-0">
                 <div className="flex items-center gap-4">
                     {onNavigate && (
                         <button 
                             onClick={() => onNavigate('dashboard')}
                             title="Retour au tableau de bord"
                             className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 text-slate-900 transition-colors shrink-0 cursor-pointer active:scale-95"
                         >
                             <ArrowLeft size={20} />
                         </button>
                     )}
                     <div>
                         <h1 className="text-white text-[28px] font-bold tracking-tight">Planning & Emploi du Temps</h1>
                         <p className="text-white/80 text-xs font-medium">Consultez les plannings par classe ou en mode tableau</p>
                     </div>
                 </div>
                 
                 <div className="flex items-center space-x-3">
                     <div className="flex items-center gap-1 bg-white/20 p-1 rounded-xl border border-white/30 backdrop-blur-md shrink-0">
                         <button
                             onClick={() => setViewMode('cards')}
                             className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                                 viewMode === 'cards' ? 'bg-white text-sky-700 shadow-sm' : 'text-white hover:bg-white/20'
                             }`}
                         >
                             <LayoutGrid size={14} />
                             <span>Cartes</span>
                         </button>
                         <button
                             onClick={() => setViewMode('table')}
                             className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                                 viewMode === 'table' ? 'bg-white text-sky-700 shadow-sm' : 'text-white hover:bg-white/20'
                             }`}
                         >
                             <Table size={14} />
                             <span>Tableau</span>
                         </button>
                     </div>

                     <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl border border-white/30 w-full md:w-80 text-white">
                       <Search className="text-white shrink-0" size={20} />
                       <input 
                         type="text" 
                         placeholder="Rechercher une classe..." 
                         value={searchTerm}
                         onChange={(e) => setSearchTerm(e.target.value)}
                         className="bg-transparent border-none outline-none text-white placeholder-white/70 font-medium w-full text-sm"
                       />
                       {searchTerm && (
                         <button onClick={() => setSearchTerm('')} className="p-1 text-white/80 hover:text-white">
                             <X size={16} />
                         </button>
                       )}
                     </div>
                     {currentUser && (currentUser.role === 'educator' || currentUser.role === 'cashier' || currentUser.role === 'director' || currentUser.role === 'admin' || [2, 4, 5].includes(currentUser.accessLevel)) && (
                         <button 
                             onClick={handlePrint}
                             title="Imprimer"
                             className="hidden md:flex w-10 h-10 rounded-full bg-white/40 items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors shrink-0 text-slate-900 cursor-pointer active:scale-95"
                         >
                             <FileText className="w-5 h-5" strokeWidth={2} />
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
                     </div>
                 </div>
             )}
            
            {currentUser?.section !== 'Primaire' && (
                <div className="flex items-center gap-2 px-6 md:px-8 mb-6 overflow-x-auto no-scrollbar shrink-0">
                    <button 
                        onClick={() => setSelectedSection('Primaire')}
                        className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${selectedSection === 'Primaire' ? 'bg-white text-sky-700 shadow-sm' : 'bg-white/30 text-white hover:bg-white/40 border border-white/40'}`}
                    >
                        Primaire
                    </button>
                    <button 
                        onClick={() => setSelectedSection('Général')}
                        className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${selectedSection === 'Général' ? 'bg-white text-sky-700 shadow-sm' : 'bg-white/30 text-white hover:bg-white/40 border border-white/40'}`}
                    >
                        Général
                    </button>
                    <button 
                        onClick={() => setSelectedSection('Technique')}
                        className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${selectedSection === 'Technique' ? 'bg-white text-sky-700 shadow-sm' : 'bg-white/30 text-white hover:bg-white/40 border border-white/40'}`}
                    >
                        Technique (Professionnel)
                    </button>
                </div>
            )}

            <div className="flex-1 bg-white rounded-t-[40px] px-6 md:px-8 pt-8 pb-32 md:pb-24 overflow-y-auto relative custom-scrollbar shadow-2xl">
                {(() => {
                    const filteredClasses = displayedClasses.filter(cls => {
                        const isTeacherOrParent = currentUser?.role === 'teacher' || currentUser?.role === 'parent' || currentUser?.accessLevel === 3;
                        if (!isTeacherOrParent) {
                          const classSection = cls.section || 'Général';
                          if (classSection !== selectedSection) {
                              return false;
                          }
                        }
                        if (!searchTerm.trim()) return true;
                        const term = searchTerm.toLowerCase();
                        return cls.name.toLowerCase().includes(term) || cls.code.toLowerCase().includes(term);
                    });

                    if (filteredClasses.length === 0) {
                        return (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-20 h-20 bg-slate-50 md:bg-white text-slate-300 rounded-full flex items-center justify-center mb-4">
                                    <BookOpen size={32} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800 md:text-white mb-2">Aucune classe trouvée</h3>
                                <p className="text-slate-500 md:text-white/70 text-sm max-w-xs">
                                    {selectedSection !== 'Général' 
                                        ? `Les classes de la section ${selectedSection} ne sont pas encore configurées.`
                                        : "Aucune classe ne correspond à votre recherche."}
                                </p>
                            </div>
                        );
                    }

                    if (viewMode === 'table') {
                        return (
                            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
                                            <th className="py-4 px-4 text-center w-12">N°</th>
                                            <th className="py-4 px-6">Classe</th>
                                            <th className="py-4 px-6">Code</th>
                                            <th className="py-4 px-6">Section</th>
                                            <th className="py-4 px-6">Horaire Habituel</th>
                                            <th className="py-4 px-6 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                                        {filteredClasses.map((cls, idx) => (
                                            <tr 
                                                key={cls.id}
                                                onClick={() => setSelectedClass(cls)}
                                                className="hover:bg-sky-50/60 transition-colors cursor-pointer group"
                                            >
                                                <td className="py-4 px-4 text-center font-bold text-slate-400">
                                                    {idx + 1}
                                                </td>
                                                <td className="py-4 px-6 font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`p-2 rounded-xl ${cls.color.replace('text-', 'bg-').replace('100', '50')} ${cls.color.split(' ')[1]}`}>
                                                            <BookOpen size={18} />
                                                        </div>
                                                        <span>{cls.name}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span className="bg-slate-100 text-slate-700 text-xs font-bold px-2.5 py-1 rounded-lg uppercase">
                                                        {cls.code}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-slate-600 font-semibold">
                                                    {cls.section || selectedSection}
                                                </td>
                                                <td className="py-4 px-6 text-slate-600 font-semibold">
                                                    <div className="flex items-center gap-1.5">
                                                        <Clock size={14} className="text-sky-500" />
                                                        <span>{cls.time}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-right">
                                                    <button className="px-4 py-2 rounded-xl bg-sky-50 text-sky-600 font-bold text-xs inline-flex items-center gap-1.5 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-xs">
                                                        <span>Voir Planning</span>
                                                        <ArrowRight size={14} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        );
                    }

                    return (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredClasses.map((cls) => (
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
                    );
                })()}
            </div>
        </div>
      );
  }

  return (
    <div className="flex flex-col w-full md:p-8 animate-in slide-in-from-right duration-300 relative z-10 md:bg-transparent bg-[#BFDBFE] pt-12 md:pt-0">
      
      {/* Mobile Custom View */}
      <div className="md:hidden fixed inset-0 z-[120] bg-[#BFDBFE]">
            <DailyScheduleMobileView 
                onBack={() => {
                    if (onClose) {
                        onClose();
                    } else if (!restrictedClass && selectedClass && displayedClasses.length > 1) {
                        setSelectedClass(null);
                    } else if (onNavigate) {
                        onNavigate('dashboard');
                    } else if (!restrictedClass) {
                        setSelectedClass(null);
                    }
                }}
                events={events}
                onEventClick={(evt) => {
                     if (isReadOnly) return;
                     setEditingEventId(evt.id);
                     setFormData({
                         day: evt.day,
                         start: evt.start,
                         duration: evt.duration,
                         title: evt.title,
                         room: evt.room || '',
                         color: evt.color,
                         customTime: evt.customTime || ''
                     });
                     setIsModalOpen(true);
                }}
                onEmptySlotClick={(day, start) => {
                    if (isReadOnly) return;
                    setEditingEventId(null);
                    const defaultSub = getSubjectsForClass(selectedClass ? selectedClass.name : ROOMS[0])[0];
                    setFormData({ day, start, duration: 1, title: defaultSub, room: selectedClass ? selectedClass.name : ROOMS[0], color: getSubjectColor(defaultSub) });
                    setIsModalOpen(true);
                }}
                readOnly={isReadOnly}
                classNameTitle={abbreviateClassName(selectedClass.name)}
                currentUser={currentUser}
                isEmbedded={false}
                subtitle="Planning de cours" 
            />
      </div>

      {/* Desktop Detail View Wrapper */}
      <div className="hidden md:flex flex-col w-full">
        <div className="flex flex-col gap-6 mb-6 px-6 md:px-0">
        
        {onClose ? (
            <button 
                onClick={() => onClose()}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-gray-700 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-200 transition-all w-fit font-bold text-sm ml-[2px] mt-3"
            >
                <ChevronLeft size={18} />
                <span>Retour</span>
            </button>
        ) : restrictedClass ? (
            <button 
                onClick={() => { if (onNavigate) onNavigate('dashboard'); }}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-gray-700 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-200 transition-all w-fit font-bold text-sm ml-[2px] mt-3"
            >
                <ChevronLeft size={18} />
                <span>Retour au tableau de bord</span>
            </button>
        ) : (
            <button 
                onClick={() => setSelectedClass(null)}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-gray-700 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-200 transition-all w-fit font-bold text-sm ml-[2px] mt-3"
            >
                <ChevronLeft size={18} />
                <span>Retour aux classes</span>
            </button>
        )}

        <div className="flex justify-between items-center gap-6 flex-wrap">
            <div className="flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedClass.color.replace('text-', 'bg-').replace('100', '50')} ${selectedClass.color.split(' ')[1]}`}>
                     <Calendar size={24} />
                 </div>
                 <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 md:text-gray-800">{abbreviateClassName(selectedClass.name)}</h1>
                    <p className="text-slate-600 md:text-gray-400 text-xs md:text-sm font-medium">
                        {isReadOnly ? "Lecture Seule" : "Consultez ou modifiez le planning"}
                    </p>
                 </div>
            </div>

            <div className="flex items-center gap-3">
                {/* Mode Selector: Grille vs Tableau */}
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button
                        onClick={() => setScheduleViewMode('grid')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                            scheduleViewMode === 'grid' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                        <LayoutGrid size={14} />
                        <span>Grille</span>
                    </button>
                    <button
                        onClick={() => setScheduleViewMode('table')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                            scheduleViewMode === 'table' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                        <Table size={14} />
                        <span>Tableau (Professeurs)</span>
                    </button>
                </div>

                {/* Print button */}
                {currentUser?.role !== 'student' && currentUser?.accessLevel !== 1 && currentUser?.role !== 'teacher' && currentUser?.accessLevel !== 3 && (
                  <button 
                      onClick={handlePrint}
                      title="Imprimer l'emploi du temps"
                      className="btn-print hidden sm:flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold border border-slate-200 transition-all text-xs shrink-0 cursor-pointer active:scale-95"
                  >
                      <FileText size={14} />
                      <span className="inline">Imprimer</span>
                  </button>
                )}

                {!isReadOnly && (
                  <>
                    <button 
                        onClick={() => {
                            setTempTimeSlots([...timeSlots]);
                            setIsTimeSlotsModalOpen(true);
                        }}
                        title="Modifier les créneaux horaires manuellement"
                        className="flex items-center gap-1.5 px-3 py-2 bg-sky-50 hover:bg-sky-100 text-sky-700 rounded-xl font-bold border border-sky-200 transition-all text-xs shrink-0 cursor-pointer active:scale-95 shadow-xs"
                    >
                        <Clock size={14} className="text-sky-600" />
                        <span>Créneaux Horaires</span>
                    </button>

                    <button 
                        onClick={() => {
                        setEditingEventId(null);
                        const defaultSub = getSubjectsForClass(ROOMS[0])[0];
                        setFormData({ day: 0, start: 0, duration: 1, title: defaultSub, room: ROOMS[0], color: getSubjectColor(defaultSub), customTime: '' });
                            setIsModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2 rounded-full font-bold hover:bg-sky-700 transition-colors shadow-md shadow-sky-100 text-sm shrink-0 active:scale-95 cursor-pointer"
                    >
                        <Plus size={18} />
                        <span>Ajouter Cours</span>
                    </button>
                  </>
                )}
            </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 relative px-4 md:px-0 pb-4">
            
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

            {/* GRID VIEW MODE */}
            {scheduleViewMode === 'grid' && (
                <>
                    {events.length === 0 && (
                        <div className="flex flex-col items-center justify-center p-8 bg-sky-50/70 border border-sky-100 rounded-2xl mb-4 text-center space-y-3">
                            <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                                <Calendar size={24} />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-slate-800">Aucun emploi du temps disponible pour cette classe.</h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Aucun cours n'a encore été programmé pour la classe <span className="font-semibold text-slate-700">{selectedClass.name}</span>.
                                </p>
                            </div>
                            {!readOnly && (
                                <button 
                                    onClick={() => {
                                        setEditingEventId(null);
                                        const defaultSub = getSubjectsForClass(selectedClass ? selectedClass.name : ROOMS[0])[0];
                                        setFormData({ day: 0, start: 0, duration: 1, title: defaultSub, room: selectedClass ? selectedClass.name : ROOMS[0], color: getSubjectColor(defaultSub), customTime: '' });
                                        setIsModalOpen(true);
                                    }}
                                    className="flex items-center gap-1.5 bg-sky-600 text-white px-4 py-2 rounded-full font-bold hover:bg-sky-700 transition-colors shadow-xs text-xs cursor-pointer active:scale-95"
                                >
                                    <Plus size={16} />
                                    <span>Ajouter un cours</span>
                                </button>
                            )}
                        </div>
                    )}
                    {/* Calendar Header (Desktop) */}
                    <div className="hidden md:grid grid-cols-6 mb-4 border-b border-gray-100 pb-2">
                        <div className="text-center font-bold text-gray-400 text-xs uppercase tracking-wider py-2">H</div>
                        {days.map(d => (
                            <div key={d} className="text-center font-bold text-gray-700 py-2">{d}</div>
                        ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="w-full relative overflow-x-auto pb-6 custom-scrollbar">
                        <div className="grid md:grid-cols-6 grid-cols-[50px_1fr] gap-0 relative min-h-[660px] w-full min-w-[650px]">
                            
                            {/* Time Column */}
                            <div className="flex flex-col border-r border-gray-50 h-full">
                                {timeSlots.map((t, i) => (
                                    <button 
                                        key={t + i}
                                        type="button"
                                        onClick={() => {
                                            setTempTimeSlots([...timeSlots]);
                                            setIsTimeSlotsModalOpen(true);
                                        }}
                                        title="Cliquer pour modifier les créneaux horaires"
                                        className="flex-1 flex items-center justify-center min-h-[60px] relative border-t border-transparent hover:bg-sky-50/70 transition-colors group cursor-pointer"
                                    >
                                        <span className="text-[10px] md:text-xs text-gray-500 font-medium text-center px-1 group-hover:text-sky-700 group-hover:font-bold">{t}</span>
                                    </button>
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
                                        {events.filter(e => e.day === dayIndex).map((ev) => {
                                            const teacherInfo = getTeacherForSubject(ev.title, allTeachers, selectedClass.name);
                                            return (
                                                <div 
                                                    key={ev.id}
                                                    onClick={(e) => handleEventClick(e, ev)}
                                                    className={`
                                                        absolute left-1 right-1 rounded-xl p-2 text-xs border-l-4 shadow-sm z-10
                                                        flex flex-col justify-between overflow-hidden transition-all
                                                        ${readOnly ? '' : 'cursor-pointer hover:scale-[1.02] hover:shadow-md group'}
                                                        ${ev.color}
                                                    `}
                                                    style={{
                                                        top: `${(ev.start / timeSlots.length) * 100}%`,
                                                        height: `${(ev.duration / timeSlots.length) * 100}%`
                                                    }}
                                                >
                                                    <div>
                                                        <div className="flex justify-between items-start">
                                                            <span className="font-bold truncate">{ev.title}</span>
                                                            {!readOnly && <Edit3 size={10} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-1" />}
                                                        </div>
                                                        <div className="flex items-center gap-1 font-semibold text-[10px] text-slate-800 mt-0.5 truncate">
                                                            <GraduationCap size={11} className="text-indigo-600 shrink-0" />
                                                            <span className="truncate">{teacherInfo.name}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-1 opacity-75 font-medium mt-0.5 text-[10px]">
                                                        <span className="truncate flex items-center gap-1">
                                                            <MapPin size={10} className="shrink-0" />
                                                            {ev.room}
                                                        </span>
                                                        {ev.customTime && (
                                                            <span className="font-bold text-slate-800 shrink-0 bg-white/70 px-1 rounded">
                                                                {ev.customTime}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}

            {/* TABLE VIEW MODE */}
            {scheduleViewMode === 'table' && (
                <div className="w-full bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                    {/* Printable Header */}
                    <div className="hidden print:block mb-8 text-center pb-4 border-b-2 border-slate-300">
                        <h1 className="text-2xl font-extrabold uppercase tracking-wide text-slate-900">Emploi du Temps — {selectedClass.name}</h1>
                        <p className="text-sm text-slate-600 mt-1">
                            Code : {selectedClass.code} — Section : {selectedClass.section || 'Général'} — Horaires : {selectedClass.time}
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm print:border-none print:shadow-none">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-100/90 border-b border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider print:bg-gray-100">
                                    <th className="py-4 px-4 w-36 text-center bg-slate-200/60 border-r border-slate-200">Horaire</th>
                                    {days.map(d => (
                                        <th key={d} className="py-4 px-4 text-center font-bold border-r border-slate-200 last:border-r-0">{d}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                                {timeSlots.map((slotText, slotIdx) => {
                                    const isBreak = slotIdx === 3 || slotIdx === 7;
                                    const breakLabel = slotIdx === 3 ? `Récréation (${timeSlots[3] || '10h15 - 10h30'})` : `Pause Midi (${timeSlots[7] || '13h15 - 14h50'})`;

                                    return (
                                        <tr key={slotIdx} className="hover:bg-slate-50/50 transition-colors">
                                            {/* Horaire Column */}
                                            <td className="py-3 px-3 text-center font-extrabold text-slate-800 text-xs bg-slate-50 border-r border-slate-200 whitespace-nowrap">
                                                {slotText}
                                            </td>

                                            {/* If Break Row */}
                                            {isBreak ? (
                                                <td colSpan={5} className="py-3 px-4 text-center bg-slate-100/90 font-bold text-slate-500 text-xs tracking-widest uppercase border-r border-slate-200">
                                                    {breakLabel}
                                                </td>
                                            ) : (
                                                days.map((dayName, dayIdx) => {
                                                    const ev = events.find(e => e.day === dayIdx && slotIdx >= e.start && slotIdx < e.start + e.duration);
                                                    
                                                    if (ev) {
                                                        const teacher = getTeacherForSubject(ev.title, allTeachers, selectedClass.name);
                                                        return (
                                                            <td 
                                                                key={dayIdx} 
                                                                onClick={(e) => handleEventClick(e, ev)}
                                                                className={`py-2.5 px-3 border-r border-slate-200 last:border-r-0 align-top ${readOnly ? '' : 'cursor-pointer hover:brightness-95 transition-all'}`}
                                                            >
                                                                <div className={`p-2.5 rounded-xl border text-xs shadow-xs ${ev.color}`}>
                                                                    <div className="font-extrabold text-slate-900 text-[13px] leading-tight mb-1 flex items-center justify-between gap-1">
                                                                        <span>{ev.title}</span>
                                                                        {ev.room && (
                                                                            <span className="text-[10px] font-semibold opacity-80 bg-white/70 px-1.5 py-0.5 rounded shrink-0">
                                                                                {ev.room}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <div className="flex items-center gap-1.5 text-slate-800 font-bold text-[11px] pt-1 border-t border-black/5 mt-1">
                                                                        <GraduationCap size={13} className="text-indigo-600 shrink-0" />
                                                                        <span className="truncate">{teacher.name}</span>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        );
                                                    }

                                                    return (
                                                        <td 
                                                            key={dayIdx} 
                                                            onClick={() => handleCellClick(dayIdx, slotIdx)}
                                                            className={`py-3 px-3 border-r border-slate-200 last:border-r-0 align-middle text-center ${readOnly ? '' : 'cursor-pointer hover:bg-sky-50/50 transition-colors'}`}
                                                        >
                                                            {!readOnly && (
                                                                <span className="text-slate-300 font-bold text-sm hover:text-sky-500 transition-colors">
                                                                    +
                                                                </span>
                                                            )}
                                                        </td>
                                                    );
                                                })
                                            )}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Directeur des Études Name Configuration */}
            <div className="mt-8 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-sky-100 text-sky-700 rounded-2xl">
                        <User size={24} />
                    </div>
                    <div>
                        <h4 className="text-base font-bold text-slate-800">Directeur des Études</h4>
                        <p className="text-xs text-slate-500 font-medium">Modifier le nom du directeur pour l'impression de l'emploi du temps.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <input 
                        type="text"
                        value={directorStudiesName}
                        onChange={(e) => handleDirectorNameChange(e.target.value)}
                        placeholder="Ex: M. TAPE MAURICE"
                        disabled={readOnly}
                        className="bg-white border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 rounded-xl px-4 py-2.5 font-bold text-slate-700 text-sm outline-none transition-all w-full sm:w-72"
                    />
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
                              {(() => {
                                  const c = formData.room || selectedClass?.name || '';
                                  const available = getSubjectsForClass(c);
                                  return available.map(s => <option key={s} value={s}>{s}</option>);
                              })()}
                          </select>
                      </div>

                      {/* Classe */}
                      <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Classe</label>
                            <select 
                                value={formData.room} 
                                onChange={e => setFormData({...formData, room: e.target.value})}
                                className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 transition-all"
                            >
                                {ROOMS.filter(r => {
                                    if (currentUser?.section === 'Primaire') {
                                        return r.startsWith('CP') || r.startsWith('CE') || r.startsWith('CM');
                                    }
                                    return true;
                                }).map(r => <option key={r} value={r}>{r}</option>)}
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
                                    type="button"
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

                      {/* Horaire libre / spécifique (Optionnel) */}
                      <div>
                          <div className="flex justify-between items-center mb-1 ml-1">
                              <label className="block text-xs font-bold text-gray-500">Horaire sur mesure (optionnel)</label>
                              {formData.customTime && (
                                  <button 
                                      type="button"
                                      onClick={() => setFormData({...formData, customTime: ''})}
                                      className="text-[11px] text-sky-600 font-bold hover:underline"
                                  >
                                      Effacer
                                  </button>
                              )}
                          </div>
                          <input 
                              type="text"
                              placeholder="ex: 08h00 - 09h30, 14h15 - 16h00..."
                              value={formData.customTime || ''}
                              onChange={e => setFormData({...formData, customTime: e.target.value})}
                              className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 outline-none font-medium text-gray-800 text-sm transition-all"
                          />
                          <p className="text-[11px] text-gray-400 mt-1 ml-1">
                              Permet d'afficher n'importe quelle heure personnalisée sur le cours.
                          </p>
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

      {/* --- TIME SLOTS CONFIGURATION MODAL --- */}
      {isTimeSlotsModalOpen && (
          <div className="fixed inset-0 z-[350] flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsTimeSlotsModalOpen(false)}></div>
              
              <div className="bg-white rounded-[2rem] w-full max-w-lg p-6 relative z-10 shadow-2xl animate-in zoom-in-95 max-h-[90vh] flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                      <div>
                          <h2 className="text-xl font-bold text-gray-800">Configuration des créneaux horaires</h2>
                          <p className="text-xs text-gray-500">Modifiez manuellement les heures de la grille de l'emploi du temps</p>
                      </div>
                      <button onClick={() => setIsTimeSlotsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                          <X size={20} />
                      </button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-2 custom-scrollbar">
                      {tempTimeSlots.map((slot, index) => (
                          <div key={index} className="flex items-center gap-3 bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                              <span className="text-xs font-bold text-gray-400 w-6 text-center">{index + 1}</span>
                              <input 
                                  type="text"
                                  value={slot}
                                  onChange={(e) => {
                                      const newSlots = [...tempTimeSlots];
                                      newSlots[index] = e.target.value;
                                      setTempTimeSlots(newSlots);
                                  }}
                                  className="flex-1 bg-white border border-gray-300 focus:border-sky-500 rounded-lg px-3 py-1.5 text-sm font-bold text-gray-800 outline-none"
                                  placeholder="ex: 08h00 - 09h00"
                              />
                              <button 
                                  onClick={() => {
                                      const newSlots = tempTimeSlots.filter((_, i) => i !== index);
                                      setTempTimeSlots(newSlots);
                                  }}
                                  className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                  title="Supprimer ce créneau"
                              >
                                  <Trash2 size={16} />
                              </button>
                          </div>
                      ))}

                      <button 
                          onClick={() => setTempTimeSlots([...tempTimeSlots, '08h00 - 09h00'])}
                          className="w-full py-2.5 border-2 border-dashed border-sky-300 text-sky-600 rounded-xl font-bold text-sm hover:bg-sky-50 transition-colors flex items-center justify-center gap-2 mt-2"
                      >
                          <Plus size={16} />
                          Ajouter un créneau horaire
                      </button>
                  </div>

                  <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
                      <button 
                          onClick={() => {
                              setTempTimeSlots([...DEFAULT_TIME_SLOTS]);
                          }}
                          className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors"
                      >
                          Réinitialiser
                      </button>
                      
                      <button 
                          onClick={() => {
                              setIsConfirmSaveModalOpen(true);
                          }}
                          className="flex-1 py-2.5 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-700 shadow-lg shadow-sky-200 transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer"
                      >
                          <Save size={16} />
                          Enregistrer les horaires
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* Modal de confirmation d'application des créneaux horaires */}
      {isConfirmSaveModalOpen && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsConfirmSaveModalOpen(false)}></div>
              
              <div className="bg-white rounded-[2rem] max-w-lg w-full p-6 sm:p-8 relative z-10 shadow-2xl border border-slate-100 flex flex-col gap-6 animate-in zoom-in-95 duration-200">
                  {/* Title & Header */}
                  <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-100">
                          <Clock size={24} />
                      </div>
                      <div>
                          <h3 className="text-xl font-bold text-slate-900">Appliquer la modification</h3>
                          <p className="text-sm font-medium text-slate-500 mt-1">
                              Comment souhaitez-vous appliquer cette modification du créneau horaire ?
                          </p>
                      </div>
                  </div>

                  {/* Options */}
                  <div className="flex flex-col gap-3">
                      {/* Option 1: All classes (Secondaire et Technique & Professionnel) */}
                      <button
                          onClick={handleSaveTimeSlotsAllClasses}
                          className="group relative flex items-start gap-3.5 p-4 rounded-2xl border-2 border-sky-100 bg-sky-50/50 hover:bg-sky-600 hover:border-sky-600 text-left transition-all cursor-pointer active:scale-[0.99]"
                      >
                          <div className="p-2 rounded-xl bg-sky-100 group-hover:bg-sky-500 text-sky-700 group-hover:text-white transition-colors shrink-0 mt-0.5">
                              <Users size={18} />
                          </div>
                          <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900 group-hover:text-white transition-colors">
                                  Appliquer à toutes les classes (Secondaire et Technique & Professionnel)
                              </span>
                              <span className="text-xs font-medium text-slate-500 group-hover:text-sky-100 transition-colors mt-0.5">
                                  Applique les nouveaux horaires au Général et au Technique. Les classes de la section Primaire restent inchangées.
                              </span>
                          </div>
                      </button>

                      {/* Option 2: Only this class */}
                      <button
                          onClick={handleSaveTimeSlotsSingleClass}
                          disabled={!selectedClass}
                          className={`group relative flex items-start gap-3.5 p-4 rounded-2xl border-2 text-left transition-all ${
                              selectedClass
                                  ? 'border-slate-200 hover:border-slate-800 bg-slate-50 hover:bg-slate-800 cursor-pointer active:scale-[0.99]'
                                  : 'border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed'
                          }`}
                      >
                          <div className={`p-2 rounded-xl shrink-0 mt-0.5 transition-colors ${
                              selectedClass ? 'bg-slate-200 group-hover:bg-slate-700 text-slate-700 group-hover:text-white' : 'bg-slate-100 text-slate-400'
                          }`}>
                              <CheckCircle size={18} />
                          </div>
                          <div className="flex flex-col">
                              <span className={`text-sm font-bold transition-colors ${
                                  selectedClass ? 'text-slate-900 group-hover:text-white' : 'text-slate-400'
                              }`}>
                                  Appliquer uniquement à cette classe {selectedClass ? `(${selectedClass.name})` : ''}
                              </span>
                              <span className={`text-xs font-medium mt-0.5 transition-colors ${
                                  selectedClass ? 'text-slate-500 group-hover:text-slate-300' : 'text-slate-400'
                              }`}>
                                  {selectedClass 
                                      ? `Enregistre ces horaires uniquement pour la classe de ${selectedClass.name}.`
                                      : 'Sélectionnez une classe pour enregistrer uniquement pour elle.'}
                              </span>
                          </div>
                      </button>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end pt-2 border-t border-slate-100">
                      <button
                          onClick={() => setIsConfirmSaveModalOpen(false)}
                          className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition-colors cursor-pointer"
                      >
                          Annuler
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};
