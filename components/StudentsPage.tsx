import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, CheckCircle, XCircle, Clock, Save, UserCheck, ArrowLeft, ArrowRight, Users, Book, AlertCircle, Plus, Minus, Lock, PenTool, BookOpen, FileText, ClipboardCheck, X } from 'lucide-react';
import { CustomSelect } from './CustomSelect';
import { Student, ClassItem, getSubjectsForClass } from '../types';
import { mockClasses } from '../data/mockData';
import { getStoredClassSchedule, getStoredTimeSlots, DAYS, DEFAULT_TIME_SLOTS } from './SchedulePage';

interface StudentsPageProps {
  students?: Student[];
  onUpdateAttendance: (updates: { id: string; hours: number; type: 'absent' | 'late' }[], context: { subject: string; time: string; teacherName: string }) => void;
  readOnly?: boolean;
  onNavigate?: (page: string) => void;
  currentUser?: any;
}

type AttendanceStatus = 'present' | 'absent' | 'late';

interface AttendanceRecord {
    status: AttendanceStatus;
    hours: number;
}

const SUBJECTS = [
    'Mathématiques', 'Français', 'Anglais', 'Hist-Géo', 'SVT', 
    'Physique-Chimie', 'EPS', 'Philosophie', 'Informatique', 'Espagnol', 
    'Allemand', 'Arts Plastiques', 'Musique', 'Étude',
    'Histoire', 'Géographie', 'EDHC', 'Sciences et Technologies', 'Éducation Musicale', 'Sciences et Technologies (notions de base)'
];

const TIME_SLOTS = DEFAULT_TIME_SLOTS;

// Helper to generate fake filler students
const generateFillerStudents = (count: number, classCode: string): Student[] => {
    return Array.from({ length: count }, (_, i) => ({
        id: `filler-${classCode}-${i}`,
        name: `Élève ${i + 1}`,
        class: classCode,
        studentId: `2024-${classCode.replace(/\s/g, '')}-${500 + i}`,
        birthDate: '01/01/2009',
        photoUrl: `https://i.pravatar.cc/150?u=${i + 500 + classCode.length}`,
        absences: Math.floor(Math.random() * 5),
        attendanceHistory: [
  {
    id: "abs1",
    date: "12 Oct 2023",
    type: "absent",
    hours: 2,
    justified: true,
    subject: "Mathématiques",
    timeSlot: "08:00 - 10:00"
  },
  {
    id: "abs2",
    date: "05 Nov 2023",
    type: "late",
    hours: 2,
    justified: false,
    subject: "Physique-Chimie",
    timeSlot: "14:00"
  }
],
        performance: [],
        subjects: [],
        activities: []
    }));
};

export const StudentsPage: React.FC<StudentsPageProps> = ({ students = [], onUpdateAttendance, readOnly = false, onNavigate, currentUser }) => {
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const [attendance, setAttendance] = useState<Record<string, AttendanceRecord>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [selectedSection, setSelectedSection] = useState<'Primaire' | 'Général' | 'Technique'>(currentUser?.section === 'Primaire' ? 'Primaire' : 'Général');
  
  // Date formatée en français avec le jour (ex: Lundi 24 Octobre 2023)
  const [currentDate] = useState(() => {
      const date = new Date();
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
      const formatted = date.toLocaleDateString('fr-FR', options);
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  });

  // Calculate current day name (Lundi, Mardi, Mercredi, Jeudi, Vendredi)
  const getCurrentDayName = () => {
      const d = new Date().getDay(); // 0 = Sun, 1 = Mon ... 5 = Fri, 6 = Sat
      if (d >= 1 && d <= 5) return DAYS[d - 1];
      return DAYS[0]; // Default to Lundi
  };

  // Dynamic Time Slots State from Schedule
  const [timeSlots, setTimeSlots] = useState<string[]>(() => getStoredTimeSlots(selectedClass?.id, selectedClass?.name));

  React.useEffect(() => {
      setTimeSlots(getStoredTimeSlots(selectedClass?.id, selectedClass?.name));
  }, [selectedClass]);

  // Call Context State
  const [selectedDay, setSelectedDay] = useState<string>(getCurrentDayName());
  const [selectedSubject, setSelectedSubject] = useState(currentUser?.role === "teacher" && currentUser?.subject ? currentUser.subject : SUBJECTS[0]);
  const [selectedTime, setSelectedTime] = useState<string>(() => timeSlots[0] || DEFAULT_TIME_SLOTS[0]);
  const [isContextConfirmed, setIsContextConfirmed] = useState(false);
  const [teacherSignature, setTeacherSignature] = useState('');
  const [isClosed, setIsClosed] = useState(false);
  const [scheduleVersion, setScheduleVersion] = useState<number>(0);

  // Listen to schedule and time slots updates in SchedulePage (Emploi du temps)
  React.useEffect(() => {
      const handleScheduleOrSlotsUpdate = () => {
          setTimeSlots(getStoredTimeSlots(selectedClass?.id, selectedClass?.name));
          setScheduleVersion(v => v + 1);
      };
      window.addEventListener('school_schedule_updated', handleScheduleOrSlotsUpdate);
      window.addEventListener('school_time_slots_updated', handleScheduleOrSlotsUpdate);
      window.addEventListener('storage', handleScheduleOrSlotsUpdate);
      return () => {
          window.removeEventListener('school_schedule_updated', handleScheduleOrSlotsUpdate);
          window.removeEventListener('school_time_slots_updated', handleScheduleOrSlotsUpdate);
          window.removeEventListener('storage', handleScheduleOrSlotsUpdate);
      };
  }, [selectedClass]);

  // Ensure selectedTime remains valid if timeSlots array changes
  React.useEffect(() => {
      if (timeSlots.length > 0 && !timeSlots.includes(selectedTime)) {
          setSelectedTime(timeSlots[0]);
      }
  }, [timeSlots]);

  // Retrieve stored class schedule for the selected class
  const classSchedule = useMemo(() => {
      if (!selectedClass) return [];
      return getStoredClassSchedule(selectedClass.id, selectedClass.name);
  }, [selectedClass, scheduleVersion]);

  // Find index of selected day (0: Lundi ... 4: Vendredi)
  const dayIndex = useMemo(() => {
      const idx = DAYS.indexOf(selectedDay);
      return idx !== -1 ? idx : 0;
  }, [selectedDay]);

  // Map time slots to scheduled subject for selectedDay
  const slotScheduleMap = useMemo(() => {
      const dayEvents = classSchedule.filter(e => e.day === dayIndex);
      const map: Record<string, string> = {};

      timeSlots.forEach((slot, slotIdx) => {
          const evt = dayEvents.find(e => slotIdx >= e.start && slotIdx < e.start + e.duration);
          if (evt) {
              map[slot] = evt.title;
          }
      });

      return map;
  }, [classSchedule, dayIndex, timeSlots]);

  // Create items for Horaire select dropdown showing scheduled subject
  const horaireSelectItems = useMemo(() => {
      return timeSlots.map(slot => {
          const scheduledSubject = slotScheduleMap[slot];
          const label = scheduledSubject ? `${slot} • ${scheduledSubject}` : `${slot} (Libre)`;
          return {
              label,
              value: slot
          };
      });
  }, [timeSlots, slotScheduleMap]);

  // Synchronize subject and time slot whenever selectedClass, selectedDay, or slotScheduleMap updates
  React.useEffect(() => {
      if (!selectedClass) return;

      const scheduledAtCurrentTime = slotScheduleMap[selectedTime];
      if (scheduledAtCurrentTime) {
          setSelectedSubject(scheduledAtCurrentTime);
      } else {
          // If current time slot has no scheduled subject, find first slot with a course
          const firstScheduledSlot = timeSlots.find(slot => slotScheduleMap[slot]);
          if (firstScheduledSlot) {
              setSelectedTime(firstScheduledSlot);
              setSelectedSubject(slotScheduleMap[firstScheduledSlot]);
          } else {
              const classSubs = getSubjectsForClass(selectedClass.name);
              const defaultSub = currentUser?.role === "teacher" && currentUser?.subject ? currentUser.subject : classSubs[0];
              setSelectedSubject(prev => prev || defaultSub);
          }
      }
  }, [selectedClass, selectedDay, slotScheduleMap, timeSlots]);

  const handleDayChange = (newDay: string) => {
      setSelectedDay(newDay);
  };

  const handleTimeChange = (newTime: string) => {
      setSelectedTime(newTime);
      const scheduledSub = slotScheduleMap[newTime];
      if (scheduledSub) {
          setSelectedSubject(scheduledSub);
      }
  };

  const handleSubjectChange = (newSubject: string) => {
      setSelectedSubject(newSubject);
      // If this subject is scheduled at a time slot today, switch to that time slot
      const matchingSlot = timeSlots.find(slot => slotScheduleMap[slot] === newSubject);
      if (matchingSlot) {
          setSelectedTime(matchingSlot);
      }
  };

  // Mobile Action Modal State
  const [mobileActionModal, setMobileActionModal] = useState<{
      studentId: string;
      studentName: string;
  } | null>(null);

  // Modal State for Hour Input
  const [inputModal, setInputModal] = useState<{ 
      studentId: string; 
      studentName: string; 
      targetStatus: 'absent' | 'late'; 
  } | null>(null);
  const [hourValue, setHourValue] = useState<number>(1);

  // Dispatch modal-state-change when a class is selected to hide bottom nav
  React.useEffect(() => {
    const isHidden = !!selectedClass;
    window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden } }));
    window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: isHidden } }));
    
    // Cleanup on unmount
    return () => {
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: false } }));
      window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: false } }));
    }
  }, [selectedClass]);

  // Reset state and sync attendance records when class selection, subject, or time slot changes
  React.useEffect(() => {
      if (selectedClass) {
          const classSubs = getSubjectsForClass(selectedClass.name);
          const defaultSub = currentUser?.role === "teacher" && currentUser?.subject ? currentUser.subject : classSubs[0];
          setSelectedSubject(prev => prev || defaultSub);
      } else {
          setTeacherSignature('');
          setIsClosed(false);
          setAttendance({});
          setIsContextConfirmed(false);
      }
  }, [selectedClass, currentUser]);

  const classStudents = useMemo(() => {
      if (!selectedClass) return [];
      return students.filter(s => s.class === selectedClass.name || s.class === selectedClass.code);
  }, [selectedClass, students]);

  // Synchronize local attendance map with actual student records for the selected subject and time
  React.useEffect(() => {
      if (!selectedClass || classStudents.length === 0) return;

      const todayStr = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
      const attMap: Record<string, AttendanceRecord> = {};

      classStudents.forEach(s => {
          const history = s.attendanceHistory || [];
          const record = history.find(r => 
              (r.date === todayStr || r.date === "Aujourd'hui") && 
              r.subject === selectedSubject && 
              r.timeSlot === selectedTime
          );

          if (record) {
              attMap[s.id] = {
                  status: record.type,
                  hours: record.hours
              };
          } else {
              attMap[s.id] = {
                  status: 'present',
                  hours: 0
              };
          }
      });

      setAttendance(attMap);
  }, [selectedClass, selectedSubject, selectedTime, classStudents]);

  const filteredStudents = useMemo(() => {
    if (!searchTerm.trim()) return classStudents;
    const term = searchTerm.toLowerCase();
    return classStudents.filter(s => 
      s.name.toLowerCase().includes(term) || 
      (s.studentId && s.studentId.toLowerCase().includes(term)) ||
      (s.id && s.id.toLowerCase().includes(term))
    );
  }, [classStudents, searchTerm]);

  const initiateStatusChange = (studentId: string, studentName: string, status: AttendanceStatus) => {
    if (readOnly || isClosed) return; 

    if (status === 'present') {
        setAttendance(prev => ({
            ...prev,
            [studentId]: { status: 'present', hours: 0 }
        }));
        // Immediately sync to App.tsx & Firestore
        onUpdateAttendance(
            [{ id: studentId, type: 'present', hours: 0 }],
            { subject: selectedSubject, time: selectedTime, teacherName: teacherSignature }
        );
    } else {
        setHourValue(1); 
        setInputModal({
            studentId,
            studentName,
            targetStatus: status as 'absent' | 'late'
        });
    }
  };

  const confirmHours = () => {
    if (!inputModal) return;
    const { studentId, targetStatus } = inputModal;

    setAttendance(prev => ({
        ...prev,
        [studentId]: { 
            status: targetStatus, 
            hours: hourValue 
        }
    }));

    // Immediately sync to App.tsx & Firestore
    onUpdateAttendance(
        [{ id: studentId, type: targetStatus, hours: hourValue }],
        { subject: selectedSubject, time: selectedTime, teacherName: teacherSignature }
    );

    setInputModal(null);
  };

  const displayedClasses = useMemo(() => {
    let classes = mockClasses;
    const isTeacher = currentUser?.role === 'teacher' || currentUser?.accessLevel === 3;
    if (isTeacher) {
        const teacherClasses: string[] = [];
        const addClass = (clsName: any) => {
          if (typeof clsName === 'string') {
            const trimmed = clsName.trim();
            if (trimmed && !teacherClasses.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
              teacherClasses.push(trimmed);
            }
          }
        };

        if (Array.isArray(currentUser.assignedClasses)) {
          currentUser.assignedClasses.forEach((c: any) => {
            if (typeof c === 'string' && c.includes(',')) c.split(',').forEach(subC => addClass(subC));
            else addClass(c);
          });
        } else if (typeof currentUser.assignedClasses === 'string') {
          currentUser.assignedClasses.split(',').forEach((c: string) => addClass(c));
        }

        if (currentUser.assignedClass) {
          if (typeof currentUser.assignedClass === 'string' && currentUser.assignedClass.includes(',')) {
            currentUser.assignedClass.split(',').forEach((c: string) => addClass(c));
          } else {
            addClass(currentUser.assignedClass);
          }
        }

        if (currentUser.principalClasses) {
          if (Array.isArray(currentUser.principalClasses)) {
            currentUser.principalClasses.forEach((c: any) => addClass(c));
          } else if (typeof currentUser.principalClasses === 'string') {
            currentUser.principalClasses.split(',').forEach((c: string) => addClass(c));
          }
        }

        if (teacherClasses.length > 0) {
            const matched = classes.filter(c => 
              teacherClasses.some(tc => tc.toLowerCase() === c.name.toLowerCase() || tc.toLowerCase() === c.code.toLowerCase())
            );

            teacherClasses.forEach((tc, idx) => {
              const exists = matched.some(c => c.name.toLowerCase() === tc.toLowerCase() || c.code.toLowerCase() === tc.toLowerCase());
              if (!exists) {
                let sec: 'Primaire' | 'Général' | 'Technique' = 'Général';
                const lower = tc.toLowerCase();
                if (lower.startsWith('cp') || lower.startsWith('ce') || lower.startsWith('cm')) sec = 'Primaire';
                else if (lower.includes('g') || lower.includes('ab')) sec = 'Technique';

                matched.push({
                  id: 9000 + idx,
                  name: tc,
                  code: tc,
                  students: 0,
                  time: '07:30 - 13:30',
                  color: 'bg-sky-100 text-sky-600',
                  section: sec
                });
              }
            });
            return matched;
        }
    } else if (currentUser?.section === 'Primaire') {
        classes = classes.filter(c => c.section === 'Primaire');
    }
    return classes;
  }, [currentUser]);

  const stats = useMemo(() => {
    let presentCount = 0;
    let absentCount = 0;
    let lateCount = 0;
    let totalAbsentHours = 0;
    let totalLateHours = 0;

    classStudents.forEach(s => {
        const record = attendance[s.id] || { status: 'present', hours: 0 };
        if (record.status === 'present') presentCount++;
        if (record.status === 'absent') { absentCount++; totalAbsentHours += record.hours; }
        if (record.status === 'late') { lateCount++; totalLateHours += record.hours; }
    });
    return { presentCount, absentCount, lateCount, totalAbsentHours, totalLateHours };
  }, [attendance, classStudents]);

  const handleCloseRegister = () => {
    if (readOnly || isClosed) return;
    if (teacherSignature.length < 3) {
        alert("Veuillez signer le registre avant de clôturer (entrez votre nom).");
        return;
    }
    
    // Collect updates
    const updates: { id: string; hours: number; type: 'absent' | 'late' }[] = [];
    Object.entries(attendance).forEach(([studentId, record]) => {
        const attRecord = record as AttendanceRecord;
        if ((attRecord.status === 'absent' || attRecord.status === 'late') && attRecord.hours > 0) {
            updates.push({ id: studentId, hours: attRecord.hours, type: attRecord.status });
        }
    });

    // Pass context (Subject, Time) along with updates
    onUpdateAttendance(updates, { subject: selectedSubject, time: selectedTime, teacherName: teacherSignature });

    setIsClosed(true);
    alert(`Appel CLÔTURÉ avec succès.\n\nCours: ${selectedSubject} (${selectedTime})\nProfesseur: ${teacherSignature}\n\nLes absences ont été transmises au Dashboard.`);
    setTimeout(() => setSelectedClass(null), 2000); 
  };

  // --- VIEW 1: CLASS SELECTION ---
  if (!selectedClass) {
      return (
        <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] pt-12 md:pt-8">
            {/* Unified Header */}
            <div className="hidden md:flex justify-between items-center mt-5 mb-8 px-8 shrink-0">
                <div className="flex items-center gap-4">
                    {onNavigate && (
                        <button 
                            onClick={() => onNavigate('dashboard')}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white transition-colors shrink-0"
                        >
                            <ArrowLeft size={20} />
                        </button>
                    )}
                    <div>
                        <h1 className="text-white text-[28px] font-bold tracking-tight">Présences</h1>
                    <p className="text-white/70 text-sm mt-1">Sélectionnez une classe pour commencer l'appel.</p>
                    </div>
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
                    {currentUser && (currentUser.role === 'educator' || currentUser.role === 'cashier' || currentUser.role === 'director' || currentUser.role === 'admin' || [2, 4, 5].includes(currentUser.accessLevel)) && (
                        <button 
                            onClick={() => window.print()}
                            title="Imprimer"
                            className="btn-print hidden md:flex w-10 h-10 rounded-full bg-white/40 items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors"
                        >
                            <FileText className="w-5 h-5 text-slate-900" strokeWidth={2} />
                        </button>
                    )}
                    <div className="hidden md:flex bg-white/20 px-4 py-2 rounded-xl border border-white/30 shadow-sm items-center gap-3 ml-2">
                        <Calendar size={18} className="text-white" />
                        <span className="text-sm font-bold text-white capitalize">{currentDate}</span>
                    </div>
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
                    <div className="flex items-center gap-3">
                        {onNavigate && (
                            <button 
                                onClick={() => onNavigate('dashboard')}
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-md border border-white/50 text-slate-900 transition-colors shrink-0"
                            >
                                <ArrowLeft size={20} />
                            </button>
                        )}
                        <h1 className="text-white text-[28px] font-bold tracking-tight">Présences</h1>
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

            {/* Section Tabs */}
            {!selectedClass && currentUser?.section !== 'Primaire' && (
                <div className="flex items-center gap-2 px-6 md:px-8 mb-6 overflow-x-auto no-scrollbar shrink-0">
                    <button 
                        type="button"
                        onClick={() => setSelectedSection('Primaire')}
                        className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-colors cursor-pointer ${selectedSection === 'Primaire' ? 'bg-white text-sky-700 shadow-sm' : 'bg-white/30 text-white hover:bg-white/40 border border-white/40'}`}
                    >
                        Primaire
                    </button>
                    <button 
                        type="button"
                        onClick={() => setSelectedSection('Général')}
                        className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${selectedSection === 'Général' ? 'bg-white text-sky-700 shadow-sm' : 'bg-white/30 text-white hover:bg-white/40 border border-white/40'}`}
                    >
                        Général
                    </button>
                    <button 
                        type="button"
                        onClick={() => setSelectedSection('Technique')}
                        className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${selectedSection === 'Technique' ? 'bg-white text-sky-700 shadow-sm' : 'bg-white/30 text-white hover:bg-white/40 border border-white/40'}`}
                    >
                        Technique (Professionnel)
                    </button>
                </div>
            )}

            <div className="flex-1 bg-white rounded-t-[40px] px-6 md:px-8 pt-8 overflow-y-auto pb-32 md:pb-24 shadow-2xl relative border-t border-white/50 md:border-none custom-scrollbar">
                {(() => {
                    const filteredClasses = displayedClasses.filter(cls => {
                        const isTeacher = currentUser?.role === 'teacher' || currentUser?.accessLevel === 3;
                        if (!isTeacher) {
                            const classSection = cls.section || 'Général';
                            if (classSection !== selectedSection) {
                                return false;
                            }
                        }
                        if (!searchTerm.trim()) return true;
                        const term = searchTerm.toLowerCase();
                        return cls.name.toLowerCase().includes(term) || (cls.code && cls.code.toLowerCase().includes(term));
                    });

                    if (filteredClasses.length === 0) {
                        return (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
                                    <BookOpen size={32} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800 mb-2">Aucune classe trouvée</h3>
                                <p className="text-slate-500 text-sm max-w-xs">
                                    {selectedSection !== 'Général' 
                                        ? `Les classes de la section ${selectedSection} ne sont pas encore configurées.`
                                        : "Aucune classe ne correspond à votre recherche."}
                                </p>
                            </div>
                        );
                    }

                    return (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredClasses.map((cls) => (
                                <div 
                                    key={cls.id}
                                    onClick={() => setSelectedClass(cls)}
                                    className="bg-white p-6 rounded-[2rem] shadow-sm md:shadow-sm shadow-black/5 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer group border border-transparent hover:border-sky-100 flex flex-col md:border-gray-100"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`p-3 rounded-2xl ${cls.color.replace('text-', 'bg-').replace('100', '50')} ${cls.color.split(' ')[1]}`}>
                                            <Book size={24} />
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Effectif</span>
                                            <span className="text-lg font-bold text-gray-800">{students.filter(s => s.class === cls.name || s.class === cls.code).length}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-1">{cls.name}</h3>
                                    <p className="text-sm text-gray-400 font-medium mb-6">Salle principale: {100 + cls.id}</p>
                                    <button className="mt-auto w-full py-3 rounded-xl bg-sky-50 text-sky-600 font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-sky-600 group-hover:text-white transition-all">
                                        {readOnly ? 'Voir l\'appel' : 'Faire l\'appel'}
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

  // --- VIEW 2: ATTENDANCE SHEET ---
  return (
    <>
      {/* MOBILE CONTEXT CONFIGURATOR (Full screen modal) */}
      {!isContextConfirmed && (
        <div className="md:hidden fixed inset-0 z-[100] bg-gray-50/50 flex flex-col p-6 animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center gap-4 mb-6 pt-4">
                <button 
                    onClick={() => setSelectedClass(null)}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 text-gray-500"
                >
                    <ArrowLeft size={20} />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Configuration</h1>
            </div>
            
            <div className="flex flex-col gap-6 mb-8">
                <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${selectedClass.color.replace('text-', 'bg-').replace('100', '50')} ${selectedClass.color.split(' ')[1]}`}>
                        <Users size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-800 flex items-center gap-2">
                            {selectedClass.name}
                        </h1>
                        <p className="text-gray-500 font-medium flex items-center gap-2 mt-1">
                            <Calendar size={14} className="text-sky-500"/>
                            <span className="capitalize">{currentDate}</span>
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <div className="bg-white px-4 py-2 rounded-xl border-b-4 border-green-500 shadow-sm flex-1">
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Présents</p>
                        <p className="text-xl font-bold text-gray-800">{stats.presentCount}</p>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-xl border-b-4 border-red-500 shadow-sm flex-1">
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Absents</p>
                        <p className="text-xl font-bold text-gray-800">{stats.absentCount}</p>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-xl border-b-4 border-orange-400 shadow-sm flex-1">
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Retards</p>
                        <p className="text-xl font-bold text-gray-800">{stats.lateCount}</p>
                    </div>
                </div>
            </div>
            
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold text-gray-400">Jour</label>
                    <CustomSelect 
                        value={selectedDay}
                        onChange={handleDayChange}
                        placeholder="Choisir un jour"
                        items={DAYS.map(d => ({ label: d, value: d }))}
                        icon={<Calendar size={20} />}
                        className="py-3.5 text-base font-bold"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold text-gray-400">Matière</label>
                    <CustomSelect 
                        value={selectedSubject}
                        onChange={handleSubjectChange}
                        placeholder="Choisir une matière"
                        items={getSubjectsForClass(selectedClass ? selectedClass.name : '').map(sub => {
                            const isScheduled = Object.values(slotScheduleMap).includes(sub);
                            return { 
                                label: isScheduled ? `${sub} (Au programme)` : sub, 
                                value: sub, 
                                disabled: currentUser?.role === "teacher" && currentUser?.subject && sub !== currentUser.subject 
                            };
                        })}
                        icon={<BookOpen size={20} />}
                        className="py-3.5 text-base font-bold"
                    />
                </div>
                
                <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold text-gray-400">Horaire (Emploi du temps)</label>
                    <CustomSelect 
                        value={selectedTime}
                        onChange={handleTimeChange}
                        placeholder="Choisir un horaire"
                        items={horaireSelectItems}
                        icon={<Clock size={20} />}
                        className="py-3.5 text-base font-bold"
                    />
                </div>

                <div className="flex flex-col gap-3">
                    <label className="text-xs uppercase font-bold text-gray-400">Signature du Professeur</label>
                    <div className="relative">
                        <PenTool size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Entrez votre nom..."
                            value={teacherSignature}
                            onChange={(e) => setTeacherSignature(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl text-base font-bold text-gray-800 outline-none focus:ring-2 focus:ring-sky-100 border border-transparent placeholder-gray-300"
                        />
                    </div>
                </div>
            </div>

            <div className="mt-auto pb-6 px-2">
                <button 
                    onClick={() => {
                        if (teacherSignature.length < 3) {
                            alert("Veuillez entrer votre nom (au moins 3 caractères) pour signer le registre.");
                            return;
                        }
                        setIsContextConfirmed(true);
                    }} 
                    className="w-full bg-sky-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-sky-500/30 flex justify-center items-center gap-2 active:scale-95 transition-transform"
                >
                    <ClipboardCheck size={20} />
                    Confirmer et faire l'appel
                </button>
            </div>
        </div>
      )}

    <div className={`flex flex-col h-full w-full relative z-10 md:p-8 overflow-hidden md:bg-transparent animate-in slide-in-from-right duration-300 ${!isContextConfirmed ? 'hidden md:flex' : 'flex bg-[#BFDBFE] pt-12'}`}>
      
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
                      placeholder="Rechercher un élève..."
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
              <div className="flex items-center gap-3">
                  <button 
                      onClick={() => { setSelectedClass(null); setSearchTerm(''); }}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-md border border-white/50 text-slate-900 transition-colors"
                  >
                      <ArrowLeft size={20} />
                  </button>
                  <h1 className="text-white text-[28px] font-bold tracking-tight">
                      {selectedClass.name}
                  </h1>
              </div>
              <div className="flex items-center space-x-3">
                  <button 
                      onClick={() => setShowMobileSearch(true)}
                      className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 text-slate-900"
                  >
                      <Search className="w-5 h-5" strokeWidth={2} />
                  </button>
              </div>
          </div>
      )}

      <div className="flex-1 min-h-0 md:bg-transparent bg-white md:rounded-none rounded-t-[2rem] overflow-hidden md:px-0 px-6 pt-0 shadow-2xl md:shadow-none relative flex flex-col border-t border-white/50 md:border-none custom-scrollbar">

      {/* Header & Controls */}
      <div className="hidden md:flex flex-col gap-6 mb-6">
        <button 
            onClick={() => setSelectedClass(null)}
            className="flex items-center gap-2 text-gray-500 hover:text-sky-600 transition-colors w-fit"
        >
            <ArrowLeft size={20} />
            <span className="font-medium">Retour aux classes</span>
        </button>

        <div className="hidden md:flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setSelectedClass(null)}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors shrink-0"
                    title="Retour aux classes"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${selectedClass.color.replace('text-', 'bg-').replace('100', '50')} ${selectedClass.color.split(' ')[1]}`}>
                    <Users size={28} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        {selectedClass.name}
                        {readOnly && <Lock size={20} className="text-gray-400" />}
                    </h1>
                    <p className="text-gray-500 font-medium flex items-center gap-2">
                        <Calendar size={14} className="text-sky-500"/>
                        <span className="capitalize">{currentDate}</span>
                    </p>
                </div>
            </div>
            
            {/* Context Selectors (Jour, Matière & Horaire) */}
            <div className="hidden md:flex flex-col xl:flex-row gap-3 bg-white p-3 rounded-2xl shadow-sm border border-gray-100 items-center">
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400 ml-1">Jour</label>
                    <CustomSelect 
                        value={selectedDay}
                        onChange={handleDayChange}
                        placeholder="Choisir un jour"
                        disabled={isClosed || readOnly}
                        items={DAYS.map(d => ({ label: d, value: d }))}
                        icon={<Calendar size={16} />}
                        className="py-2.5 min-w-[130px] text-sm font-bold"
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400 ml-1">Matière</label>
                    <CustomSelect 
                        value={selectedSubject}
                        onChange={handleSubjectChange}
                        placeholder="Choisir une matière"
                        disabled={isClosed || readOnly}
                        items={getSubjectsForClass(selectedClass ? selectedClass.name : '').map(sub => {
                            const isScheduled = Object.values(slotScheduleMap).includes(sub);
                            return { 
                                label: isScheduled ? `${sub} (Au programme)` : sub, 
                                value: sub, 
                                disabled: currentUser?.role === "teacher" && currentUser?.subject && sub !== currentUser.subject 
                            };
                        })}
                        icon={<BookOpen size={16} />}
                        className="py-2.5 min-w-[190px] text-sm font-bold"
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400 ml-1">Horaire (Emploi du temps)</label>
                    <CustomSelect 
                        value={selectedTime}
                        onChange={handleTimeChange}
                        placeholder="Choisir un horaire"
                        disabled={isClosed || readOnly}
                        items={horaireSelectItems}
                        icon={<Clock size={16} />}
                        className="py-2.5 min-w-[210px] text-sm font-bold"
                    />
                </div>
            </div>
        </div>

        {/* Stats & Search & Actions Row */}
        <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center">
             {/* Stats */}
            <div className="hidden md:flex gap-2">
                <div className="bg-white px-4 py-2 rounded-xl border-b-4 border-green-500 shadow-sm">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Présents</p>
                    <p className="text-xl font-bold text-gray-800">{stats.presentCount}</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-xl border-b-4 border-red-500 shadow-sm">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Absents</p>
                    <p className="text-xl font-bold text-gray-800">{stats.absentCount}</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-xl border-b-4 border-orange-400 shadow-sm">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Retards</p>
                    <p className="text-xl font-bold text-gray-800">{stats.lateCount}</p>
                </div>
            </div>

            {/* Search */}
            <div className="flex-1 relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                    type="text" 
                    placeholder={`Rechercher un élève...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-xl shadow-sm outline-none focus:border-sky-500 text-sm font-medium h-full"
                />
            </div>
            
            {/* Desktop Actions (Sign & Close) */}
            {!readOnly && (
                <div className="hidden md:flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center shrink-0">
                            <PenTool size={18} />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Signature..."
                            value={teacherSignature}
                            onChange={(e) => setTeacherSignature(e.target.value)}
                            disabled={isClosed}
                            className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-bold text-gray-800 outline-none focus:border-sky-500 w-32 placeholder-gray-300 h-full"
                        />
                    </div>
                    {isClosed ? (
                        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 h-full rounded-lg font-bold border border-green-100 whitespace-nowrap">
                            <CheckCircle size={18} />
                            Clôturé
                        </div>
                    ) : (
                        <button 
                            onClick={handleCloseRegister}
                            className="flex items-center justify-center gap-2 px-6 py-2 h-full bg-sky-600 text-white rounded-lg font-bold shadow-md hover:bg-sky-700 transition-all whitespace-nowrap"
                        >
                            <Save size={18} />
                            <span>Clôturer</span>
                        </button>
                    )}
                </div>
            )}
        </div>
      </div>

      {/* Attendance Table */}
      <div className="flex-1 min-h-0 flex flex-col -mx-6 md:-mx-8">
        <div className="overflow-y-auto flex-1 min-h-0 custom-scrollbar pb-6 md:pb-0">
          <table className="w-full">
            <thead className="bg-gray-50/80 border-b border-gray-100 sticky top-0 z-10 backdrop-blur-sm">
              <tr>
                <th className="px-6 md:px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Élève</th>
                <th className="px-6 md:px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">Matricule</th>
                <th className="px-6 md:px-8 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Pointage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => {
                const record = attendance[student.id] || { status: 'present', hours: 0 };
                return (
                    <tr 
                        key={student.id} 
                        onClick={() => {
                            if (!readOnly && !isClosed && window.innerWidth < 768) {
                                setMobileActionModal({ studentId: student.id, studentName: student.name });
                            }
                        }}
                        className={`transition-all duration-200 ${record.status === 'absent' ? 'bg-red-50/30' : record.status === 'late' ? 'bg-orange-50/20' : 'hover:bg-gray-50'} md:cursor-default cursor-pointer active:bg-red-100/50 active:scale-[0.99]`}
                    >
                    <td className="px-6 md:px-8 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-4">
                            <img className="h-10 w-10 rounded-full object-cover border border-gray-200 shrink-0" src={student.photoUrl} alt="" />
                            <div>
                                <div className="text-sm font-bold text-gray-900 flex items-center gap-2">
                                    {student.name}
                                    {student.assignedStatus === 'non_affecte' ? (
                                        <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-amber-100 text-amber-800 border border-amber-200">
                                            Non affecté
                                        </span>
                                    ) : (
                                        <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-sky-100 text-sky-800 border border-sky-200">
                                            Affecté
                                        </span>
                                    )}
                                </div>
                                <div className="text-xs text-gray-400 font-mono md:hidden">{student.studentId}</div>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 md:px-8 py-3.5 whitespace-nowrap text-sm text-gray-500 font-mono hidden md:table-cell"> 
                        {student.studentId}
                    </td>
                    <td className="px-6 md:px-8 py-3.5 whitespace-nowrap">
                        {/* Desktop buttons */}
                        <div className={`hidden md:flex items-center justify-center gap-2 bg-gray-100 p-1 rounded-xl w-fit mx-auto ${readOnly || isClosed ? 'opacity-60 pointer-events-none' : ''}`}>
                            <button
                                onClick={(e) => { e.stopPropagation(); initiateStatusChange(student.id, student.name, 'present'); }}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${record.status === 'present' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <CheckCircle size={14} className={record.status === 'present' ? 'fill-green-100' : ''} />
                                Présent
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); initiateStatusChange(student.id, student.name, 'absent'); }}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${record.status === 'absent' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <XCircle size={14} className={record.status === 'absent' ? 'fill-red-100' : ''} />
                                {record.status === 'absent' ? `${record.hours}h` : 'Abs'}
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); initiateStatusChange(student.id, student.name, 'late'); }}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${record.status === 'late' ? 'bg-white text-orange-500 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <Clock size={14} className={record.status === 'late' ? 'fill-orange-100' : ''} />
                                {record.status === 'late' ? `${record.hours}h` : 'Rtd'}
                            </button>
                        </div>
                        
                        {/* Mobile Badge */}
                        <div className="md:hidden flex justify-end">
                            {record.status === 'present' && <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1.5 rounded-lg border border-green-100"><CheckCircle size={14} className="fill-green-100" /> Présent</span>}
                            {record.status === 'absent' && <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1.5 rounded-lg border border-red-100"><XCircle size={14} className="fill-red-100" /> Absent {record.hours > 0 ? `(${record.hours}h)` : ''}</span>}
                            {record.status === 'late' && <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 bg-orange-50 px-2.5 py-1.5 rounded-lg border border-orange-100"><Clock size={14} className="fill-orange-100" /> Retard {record.hours > 0 ? `(${record.hours}h)` : ''}</span>}
                        </div>
                    </td>
                    </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* --- SIGNATURE & CLOSE FOOTER (MOBILE ONLY) --- */}
        {!readOnly && (
            <div className="shrink-0 bg-white border-t border-gray-100 p-4 flex md:hidden flex-col justify-between items-center gap-4 z-20 pb-4 shadow-[0_-10px_30px_rgba(0,0,0,0.04)]">
                <div className="flex items-center gap-4 w-full">
                    {isClosed ? (
                        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-6 py-3 rounded-xl font-bold border border-green-100 w-full justify-center">
                            <CheckCircle size={20} />
                            Appel Clôturé
                        </div>
                    ) : (
                        <button 
                            onClick={handleCloseRegister}
                            className="flex items-center justify-center gap-2 px-8 py-3 bg-sky-600 text-white rounded-xl font-bold shadow-lg shadow-sky-200 hover:bg-sky-700 transition-all w-full"
                        >
                            <Save size={18} />
                            <span>Clôturer l'appel</span>
                        </button>
                    )}
                </div>
            </div>
        )}
      </div>
      </div>

      {/* --- HOUR INPUT MODAL --- */}
      {inputModal && !readOnly && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={() => setInputModal(null)}
            ></div>
            <div className="bg-white rounded-[2rem] w-full max-w-sm shadow-2xl relative animate-in zoom-in-95 duration-200 overflow-hidden">
                <div className="p-6 text-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${inputModal.targetStatus === 'absent' ? 'bg-red-100 text-red-500' : 'bg-orange-100 text-orange-500'}`}>
                        {inputModal.targetStatus === 'absent' ? <XCircle size={32} /> : <Clock size={32} />}
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 mb-1">
                        {inputModal.targetStatus === 'absent' ? 'Déclarer une absence' : 'Déclarer un retard'}
                    </h2>
                    <p className="text-sm text-gray-500 font-medium mb-6">Pour {inputModal.studentName}</p>

                    <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100">
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Durée (Heures)</label>
                        <div className="flex items-center justify-center gap-6">
                            <button onClick={() => setHourValue(Math.max(1, hourValue - 1))} className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100 shadow-sm"><Minus size={20} /></button>
                            <div className="text-3xl font-bold text-gray-800 w-20 text-center">{hourValue}h</div>
                            <button onClick={() => setHourValue(hourValue + 1)} className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100 shadow-sm"><Plus size={20} /></button>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={() => setInputModal(null)} className="flex-1 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors">Annuler</button>
                        <button onClick={confirmHours} className={`flex-1 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${inputModal.targetStatus === 'absent' ? 'bg-red-500 shadow-red-200 hover:bg-red-600' : 'bg-orange-500 shadow-orange-200 hover:bg-orange-600'}`}>Valider</button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* --- MOBILE ACTION MODAL --- */}
      <AnimatePresence>
      {mobileActionModal && !readOnly && !isClosed && (
          <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-0 z-[110] bg-gray-900/50 backdrop-blur-sm flex flex-col justify-end"
          >
              <div 
                  className="absolute inset-0"
                  onClick={() => setMobileActionModal(null)}
              />
              <motion.div 
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 26, stiffness: 300 }}
                  className="bg-white rounded-t-[2.5rem] p-6 shadow-2xl relative border-t border-gray-100 z-10"
              >
                  <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-5"></div>
                  <div className="flex justify-between items-center mb-6">
                      <div>
                          <p className="text-[11px] uppercase font-bold text-gray-400 tracking-wider">Pointage de l'élève</p>
                          <h3 className="text-xl font-black text-gray-900">{mobileActionModal.studentName}</h3>
                      </div>
                      <button onClick={() => setMobileActionModal(null)} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                          <XCircle size={22} />
                      </button>
                  </div>
                  <div className="flex flex-col gap-3.5 pb-6">
                      <motion.button 
                          whileTap={{ scale: 0.96 }}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05, duration: 0.2 }}
                          onClick={() => {
                              initiateStatusChange(mobileActionModal.studentId, mobileActionModal.studentName, 'present');
                              setMobileActionModal(null);
                          }}
                          className="flex items-center justify-between w-full p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-green-200/70 text-emerald-900 font-bold shadow-sm hover:shadow active:scale-[0.98] transition-all"
                      >
                          <div className="flex items-center gap-3.5">
                              <div className="w-11 h-11 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-200 shrink-0">
                                  <CheckCircle size={22} />
                              </div>
                              <span className="text-base font-bold">Marquer Présent</span>
                          </div>
                      </motion.button>
                      <motion.button 
                          whileTap={{ scale: 0.96 }}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1, duration: 0.2 }}
                          onClick={() => {
                              initiateStatusChange(mobileActionModal.studentId, mobileActionModal.studentName, 'absent');
                              setMobileActionModal(null);
                          }}
                          className="flex items-center justify-between w-full p-4 rounded-2xl bg-gradient-to-r from-red-50 to-red-50 border border-red-200/70 text-red-900 font-bold shadow-sm hover:shadow active:scale-[0.98] transition-all"
                      >
                          <div className="flex items-center gap-3.5">
                              <div className="w-11 h-11 rounded-xl bg-red-500 text-white flex items-center justify-center shadow-md shadow-red-200 shrink-0">
                                  <XCircle size={22} />
                              </div>
                              <span className="text-base font-bold">Marquer Absent</span>
                          </div>
                      </motion.button>
                      <motion.button 
                          whileTap={{ scale: 0.96 }}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15, duration: 0.2 }}
                          onClick={() => {
                              initiateStatusChange(mobileActionModal.studentId, mobileActionModal.studentName, 'late');
                              setMobileActionModal(null);
                          }}
                          className="flex items-center justify-between w-full p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/70 text-amber-900 font-bold shadow-sm hover:shadow active:scale-[0.98] transition-all"
                      >
                          <div className="flex items-center gap-3.5">
                              <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-200 shrink-0">
                                  <Clock size={22} />
                              </div>
                              <span className="text-base font-bold">Marquer en Retard</span>
                          </div>
                      </motion.button>
                  </div>
              </motion.div>
          </motion.div>
      )}
      </AnimatePresence>
    </div>
    </>
  );
};
