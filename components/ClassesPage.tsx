import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DailyScheduleMobileView } from './DailyScheduleMobileView';
import { BookOpen, Users, ArrowRight, ArrowLeft, GraduationCap, Calendar, MoreVertical, Mail, Phone, BarChart2, Plus, Trash2, X, Save, Edit3, MapPin, ChevronLeft, ChevronRight, ChevronDown, Search, ShoppingBag, Package, CheckSquare, Sparkles, AlertCircle, Check } from 'lucide-react';
import { Student } from '../types';
import { mockClasses, mockTeachers } from '../data/mockData';
import { getSuppliesForClass, saveSuppliesForClass, SchoolSupply } from '../data/suppliesData';

// Constants for Schedule Editing
const SUBJECTS = [
    'Mathématiques', 'Français', 'Anglais', 'Hist-Géo', 'SVT', 
    'Physique-Chimie', 'EPS', 'Philosophie', 'Informatique', 'Espagnol', 
    'Allemand', 'Arts Plastiques', 'Musique', 'Étude'
];

const ROOMS = [
    'Salle 101', 'Salle 102', 'Salle 103', 'Salle 104', 
    'Labo 1', 'Labo 2', 'Salle Info', 'Gymnase', 'Terrain Sport', 'CDI'
];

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

const CustomSubjectSelect: React.FC<{ value: string; onChange: (val: string) => void }> = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-white border border-gray-200 hover:border-sky-300 focus:border-sky-500 rounded-xl px-3.5 py-2 flex items-center justify-between text-left font-bold text-slate-800 text-sm transition-all shadow-2xs cursor-pointer group"
            >
                <div className="flex items-center gap-2 truncate pr-2">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${value === 'Fournitures Communes' ? 'bg-sky-500' : 'bg-indigo-500'}`} />
                    <span className="truncate">{value === 'Fournitures Communes' ? 'Fournitures Communes (Général)' : value}</span>
                </div>
                <ChevronDown size={16} className={`text-gray-400 group-hover:text-sky-600 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-sky-600' : ''}`} />
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />

                    <div className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white border border-slate-200/90 rounded-2xl shadow-xl py-1.5 max-h-56 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
                        <div className="px-1.5 pb-1 mb-1 border-b border-slate-100">
                            <button
                                type="button"
                                onClick={() => {
                                    onChange('Fournitures Communes');
                                    setIsOpen(false);
                                }}
                                className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                                    value === 'Fournitures Communes'
                                        ? 'bg-sky-50 text-sky-700'
                                        : 'text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500 shrink-0" />
                                    <span>Fournitures Communes (Général)</span>
                                </div>
                                {value === 'Fournitures Communes' && <Check size={14} className="text-sky-600 stroke-[2.5]" />}
                            </button>
                        </div>

                        <div className="px-1.5 space-y-0.5">
                            {SUBJECTS.map((s) => {
                                const isSelected = value === s;
                                return (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => {
                                            onChange(s);
                                            setIsOpen(false);
                                        }}
                                        className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                                            isSelected
                                                ? 'bg-sky-50 text-sky-700'
                                                : 'text-slate-700 hover:bg-slate-50'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0" />
                                            <span>{s}</span>
                                        </div>
                                        {isSelected && <Check size={14} className="text-sky-600 stroke-[2.5]" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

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

// Initial Mock Data (Updated Colors)
const initialSchedule = [
    { id: '1', day: 0, start: 0, duration: 2, title: 'Mathématiques', color: 'bg-sky-100 border-sky-200 text-sky-700', room: 'Salle 101' },
    { id: '2', day: 0, start: 2, duration: 1, title: 'Anglais', color: 'bg-sky-100 border-sky-200 text-sky-700', room: 'Salle 204' },
    { id: '3', day: 1, start: 0, duration: 2, title: 'Physique-Chimie', color: 'bg-purple-100 border-purple-200 text-purple-700', room: 'Labo 2' },
    { id: '4', day: 1, start: 3, duration: 1.5, title: 'Français', color: 'bg-pink-100 border-pink-200 text-pink-700', room: 'Salle 105' },
    { id: '5', day: 2, start: 0, duration: 4, title: 'EPS', color: 'bg-green-100 border-green-200 text-green-700', room: 'Stade' },
    { id: '6', day: 3, start: 0, duration: 2, title: 'Hist-Géo', color: 'bg-amber-100 border-amber-200 text-amber-700', room: 'Salle 102' },
    { id: '7', day: 4, start: 2, duration: 2, title: 'SVT', color: 'bg-cyan-100 border-cyan-200 text-cyan-700', room: 'Labo 1' },
];

// Helper to generate fake filler students
const generateFillerStudents = (count: number, classCode: string): Student[] => {
    let subjectsList = ['Mathématiques', 'Français', 'Anglais', 'Hist-Géo', 'SVT', 'EPS', 'Conduite']; 

    if (classCode.toLowerCase().includes('seconde') || classCode.includes('2nde')) {
         subjectsList = ['Mathématiques', 'Français', 'Physique-Chimie', 'SVT', 'Anglais', 'Hist-Géo', 'EPS', 'Informatique', 'Conduite'];
    } else if (classCode.toLowerCase().includes('première') || classCode.includes('1ère')) {
         if (classCode.match(/(1ère D|1ere D|1°D|1D|Première D|Premiere D)/i)) {
             subjectsList = ['Mathématiques', 'Français', 'Anglais', 'Histoire-Géographie', 'Philosophie', 'Physique-Chimie', 'SVT', 'EPS', 'Informatique', 'Conduite'];
         } else {
             subjectsList = ['Mathématiques', 'Français', 'Anglais', 'Histoire-Géographie', 'Philosophie', 'L.V.2 (Allemand / Espagnol)', 'Physique-Chimie', 'SVT', 'EPS', 'Informatique', 'Conduite'];
         }
    } else if (classCode.toLowerCase().includes('terminale') || classCode.toLowerCase().includes('tle') || classCode.includes('T°')) {
         if (classCode.match(/(A1|A2)/i)) {
             subjectsList = ['Mathématiques', 'Français', 'Anglais', 'Histoire-Géographie', 'Philosophie', 'L.V.2 (Allemand / Espagnol)', 'SVT', 'EPS', 'Informatique', 'Conduite'];
         } else {
             subjectsList = ['Mathématiques', 'Français', 'Anglais', 'Histoire-Géographie', 'Philosophie', 'Physique-Chimie', 'SVT', 'EPS', 'Informatique', 'Conduite'];
         }
    }

    const colors = ['#ef4444', '#f97316', '#db2777', '#f43f5e', '#b91c1c', '#fb923c', '#be123c', '#991b1b'];

    return Array.from({ length: count }, (_, i) => ({
        id: `filler-${classCode}-${i}`,
        name: `Élève ${i + 1}`,
        class: classCode,
        studentId: `2024-${classCode.replace(/\s/g, '')}-${500 + i}`,
        birthDate: '01/01/2009',
        photoUrl: `https://i.pravatar.cc/150?u=${i + 500 + classCode.length}`,
        absences: Math.floor(Math.random() * 5),
        attendanceHistory: [],
        performance: [
            { name: 'Sep', studentScore: 10 + Math.random() * 5, classAverage: 14 },
            { name: 'Oct', studentScore: 10 + Math.random() * 5, classAverage: 14.5 },
        ],
        subjects: subjectsList.map((sub, idx) => ({
            name: sub,
            value: 100 / subjectsList.length,
            average: parseFloat((8 + Math.random() * 10).toFixed(2)), 
            fill: colors[idx % colors.length]
        })),
        activities: []
    }));
};

interface ClassesPageProps {
    onAnalyzeStudent?: (student: Student) => void;
    allStudents?: Student[];
    readOnly?: boolean;
    restrictedClass?: string;
    currentUser?: any;
}

export const ClassesPage: React.FC<ClassesPageProps> = ({ onAnalyzeStudent, allStudents = [], readOnly = false, restrictedClass, currentUser }) => {
  const displayedClasses = useMemo(() => {
      let classes = mockClasses;
      if (currentUser?.role === 'teacher' && currentUser.assignedClasses && currentUser.assignedClasses.length > 0) {
          classes = classes.filter(c => currentUser.assignedClasses.includes(c.name));
      }
      return classes;
  }, [currentUser]);

  const [selectedClass, setSelectedClass] = useState<any>(() => {
      if (restrictedClass) {
          return displayedClasses.find(c => c.name === restrictedClass) || displayedClasses[0];
      }
      // If there are displayedClasses (filtered), but no restrictedClass, don't auto-select unless we want to, wait we can just return null
      return null;
  });
  const [activeTab, setActiveTab] = useState<'students' | 'principal' | 'teachers' | 'schedule' | 'supplies'>('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [teacherToCall, setTeacherToCall] = useState<any | null>(null);
  const [teacherToEmail, setTeacherToEmail] = useState<any | null>(null);
  
  // Mobile Schedule State
  const [mobileDayIndex, setMobileDayIndex] = useState(0);

  // Teachers and Professeur Principal Logic
  const allTeachersList = useMemo(() => {
      try {
          const saved = localStorage.getItem('school_db_teachers');
          if (saved) {
              const parsed = JSON.parse(saved);
              if (Array.isArray(parsed) && parsed.length > 0) return parsed;
          }
      } catch (e) {}
      return mockTeachers;
  }, []);

  const mainTeacherOfClass = useMemo(() => {
      if (!selectedClass) return null;
      return allTeachersList.find((t: any) => 
          t.isPrincipal && 
          t.principalClasses && 
          Array.isArray(t.principalClasses) &&
          (t.principalClasses.includes(selectedClass.name) || t.principalClasses.includes(selectedClass.code))
      );
  }, [selectedClass, allTeachersList]);

  const isCurrentUserPPOfClass = useMemo(() => {
      if (!selectedClass || !currentUser) return false;
      
      const isTeacher = currentUser.role === 'teacher' || currentUser.accessLevel === 3;
      if (!isTeacher) return false;

      if (currentUser.isPrincipal && currentUser.principalClasses && Array.isArray(currentUser.principalClasses) && currentUser.principalClasses.includes(selectedClass.name)) {
          return true;
      }

      if (mainTeacherOfClass) {
          const matchesId = String(currentUser.id) === String(mainTeacherOfClass.id);
          const matchesName = currentUser.name && mainTeacherOfClass.name && 
              currentUser.name.toLowerCase().trim() === mainTeacherOfClass.name.toLowerCase().trim();
          return matchesId || matchesName;
      }

      return false;
  }, [selectedClass, currentUser, mainTeacherOfClass]);

  // Schedule State
  const [scheduleEvents, setScheduleEvents] = useState<any[]>(initialSchedule);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
      day: 0,
      start: 0,
      duration: 1,
      title: SUBJECTS[0],
      room: ROOMS[0],
      color: getSubjectColor(SUBJECTS[0])
  });

  // School Supplies State
  const [classSupplies, setClassSupplies] = useState<SchoolSupply[]>([]);
  const [showSupplyModal, setShowSupplyModal] = useState(false);
  const [editingSupply, setEditingSupply] = useState<SchoolSupply | null>(null);
  const [selectedMobileStudent, setSelectedMobileStudent] = useState<Student | null>(null);

  useEffect(() => {
      const isHidden = !!selectedMobileStudent;
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden } }));
  }, [selectedMobileStudent]);
  const [supplyItemsList, setSupplyItemsList] = useState<Array<{
      id: string;
      subject: string;
      item: string;
      quantity: number;
      isMandatory: boolean;
      notes: string;
  }>>([]);

  useEffect(() => {
      if (selectedClass) {
          setClassSupplies(getSuppliesForClass(selectedClass.name));
      }
  }, [selectedClass]);

  const handleOpenAddSupply = () => {
      setEditingSupply(null);
      setSupplyItemsList([
          {
              id: `row-${Date.now()}`,
              subject: 'Mathématiques',
              item: '',
              quantity: 1,
              isMandatory: true,
              notes: ''
          }
      ]);
      setShowSupplyModal(true);
  };

  const handleOpenEditSupply = (supply: SchoolSupply) => {
      setEditingSupply(supply);
      setSupplyItemsList([
          {
              id: supply.id,
              subject: supply.subject,
              item: supply.item,
              quantity: supply.quantity,
              isMandatory: supply.isMandatory,
              notes: supply.notes || ''
          }
      ]);
      setShowSupplyModal(true);
  };

  const handleAddSupplyRow = () => {
      const lastSubject = supplyItemsList.length > 0 ? supplyItemsList[supplyItemsList.length - 1].subject : 'Mathématiques';
      setSupplyItemsList(prev => [
          ...prev,
          {
              id: `row-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
              subject: lastSubject,
              item: '',
              quantity: 1,
              isMandatory: true,
              notes: ''
          }
      ]);
  };

  const handleRemoveSupplyRow = (index: number) => {
      if (supplyItemsList.length <= 1) return;
      setSupplyItemsList(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateSupplyRow = (index: number, field: string, value: any) => {
      setSupplyItemsList(prev => prev.map((row, i) => i === index ? { ...row, [field]: value } : row));
  };

  const handleSaveSupply = (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedClass) return;

      const validRows = supplyItemsList.filter(row => row.item.trim() !== '');
      if (validRows.length === 0) return;

      let updatedList: SchoolSupply[];
      if (editingSupply) {
          const updatedFirst = {
              ...editingSupply,
              subject: validRows[0].subject,
              item: validRows[0].item,
              quantity: Number(validRows[0].quantity) || 1,
              isMandatory: validRows[0].isMandatory,
              notes: validRows[0].notes
          };
          const additionalNew = validRows.slice(1).map(row => ({
              id: `sup-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
              className: selectedClass.name,
              subject: row.subject,
              item: row.item,
              quantity: Number(row.quantity) || 1,
              isMandatory: row.isMandatory,
              notes: row.notes
          }));
          updatedList = classSupplies.map(item => item.id === editingSupply.id ? updatedFirst : item).concat(additionalNew);
      } else {
          const newSupplies: SchoolSupply[] = validRows.map(row => ({
              id: `sup-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
              className: selectedClass.name,
              subject: row.subject,
              item: row.item,
              quantity: Number(row.quantity) || 1,
              isMandatory: row.isMandatory,
              notes: row.notes
          }));
          updatedList = [...classSupplies, ...newSupplies];
      }

      setClassSupplies(updatedList);
      saveSuppliesForClass(selectedClass.name, updatedList);
      setShowSupplyModal(false);
  };

  const handleDeleteSupply = (id: string) => {
      if (!selectedClass) return;
      const updatedList = classSupplies.filter(item => item.id !== id);
      setClassSupplies(updatedList);
      saveSuppliesForClass(selectedClass.name, updatedList);
  };

  // Reset mobile day index when switching tabs or classes, and keep restrictedClass selected
  useEffect(() => {
     setMobileDayIndex(0);
  }, [selectedClass, activeTab]);

  useEffect(() => {
      if (restrictedClass) {
          const cls = displayedClasses.find(c => c.name === restrictedClass) || displayedClasses[0];
          setSelectedClass(cls);
      }
  }, [restrictedClass, displayedClasses]);

  // Hide sidebar when inside a class
  useEffect(() => {
      const isHidden = !!selectedClass;
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden } }));
      window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: isHidden } }));
      return () => {
          window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: false } }));
          window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: false } }));
      };
  }, [selectedClass]);

  // Logic to combine Real students with Filler students
  const displayedStudents = useMemo(() => {
    if (!selectedClass) return [];

    const studentsSource = allStudents || []; 
    const realStudents = studentsSource.filter(s => s.class === selectedClass.name);

    if (!searchTerm.trim()) return realStudents;

    const term = searchTerm.toLowerCase();
    return realStudents.filter(s => 
      s.name.toLowerCase().includes(term) || 
      (s.studentId && s.studentId.toLowerCase().includes(term))
    );
  }, [selectedClass, allStudents, searchTerm]);

  // Handlers for Schedule
  const handleCellClick = (dayIndex: number, timeIndex: number) => {
      if (readOnly) return;
      const isBreak = timeIndex === 3 || timeIndex === 7;
      if (isBreak) return;
      
      const isOccupied = scheduleEvents.some(e => e.day === dayIndex && timeIndex >= e.start && timeIndex < e.start + e.duration);
      if (isOccupied) return;

      setEditingEventId(null);
      const defaultSub = SUBJECTS[0];
      setFormData({
          day: dayIndex,
          start: timeIndex,
          duration: 1,
          title: defaultSub,
          room: ROOMS[0],
          color: getSubjectColor(defaultSub)
      });
      setIsModalOpen(true);
  };

  const handleEventClick = (e: React.MouseEvent, event: any) => {
      e.stopPropagation();
      if (readOnly) return;

      setEditingEventId(event.id);
      setFormData({
          day: event.day,
          start: event.start,
          duration: event.duration,
          title: event.title,
          room: event.room,
          color: event.color
      });
      setIsModalOpen(true);
  };

  const handleSaveSchedule = () => {
      if (editingEventId) {
          setScheduleEvents(prev => prev.map(ev => ev.id === editingEventId ? { ...ev, ...formData } : ev));
      } else {
          setScheduleEvents(prev => [...prev, { ...formData, id: Date.now().toString() }]);
      }
      setIsModalOpen(false);
  };

  const handleDeleteSchedule = () => {
      if (editingEventId) {
          setScheduleEvents(prev => prev.filter(ev => ev.id !== editingEventId));
          setIsModalOpen(false);
      }
  };

  const handleSubjectChange = (newSubject: string) => {
      setFormData({
          ...formData,
          title: newSubject,
          color: getSubjectColor(newSubject)
      });
  };


  const renderContent = () => {
  if (selectedClass) {
    return (
        <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] md:bg-white pt-12 md:pt-8">
            {/* Header Detail View */}
            <div className="flex flex-col gap-6 mb-8 shrink-0 px-6 md:px-8">
                {/* Desktop Back Button */}
                {!restrictedClass && (
                    <button 
                        onClick={() => { setSelectedClass(null); setActiveTab('students'); setSearchTerm(''); }}
                        className="hidden md:flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-gray-700 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-200 transition-all w-fit font-bold text-sm ml-[2px] mt-3"
                    >
                        <ArrowLeft size={18} />
                        <span>Retour aux classes</span>
                    </button>
                )}

                {/* Mobile App Bar */}
                <div className="md:hidden flex flex-col gap-4 w-full">
                    <div className="flex justify-between items-center w-full">
                        <div className="flex items-center gap-3">
                            {!restrictedClass && (
                                <button 
                                    onClick={() => { setSelectedClass(null); setActiveTab('students'); setSearchTerm(''); }}
                                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-md border border-white/50 text-slate-900 transition-colors shrink-0"
                                >
                                    <ArrowLeft size={20} />
                                </button>
                            )}
                            <div className="flex flex-col">
                                <h1 className="text-white text-[24px] md:text-[26px] font-bold tracking-tight leading-tight">
                                    {selectedClass.name}
                                </h1>
                                {mainTeacherOfClass && (
                                    <p className="text-sky-100 text-xs font-semibold mt-1 flex items-center gap-1">
                                        <span>{mainTeacherOfClass.name}</span>
                                        <span className="font-bold text-white bg-white/20 px-2 py-0.5 rounded-full text-[10px] border border-white/30 backdrop-blur-md">
                                            (Professeur Principal)
                                        </span>
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm border border-sky-100">
                                <span className="block text-lg font-black text-sky-600 leading-none">{displayedStudents.length}</span>
                                <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Élèves</span>
                            </div>
                        </div>
                    </div>
                    {/* Mobile Search Bar */}
                    <div className="relative w-full">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Rechercher un élève..."
                            className="w-full bg-white border border-gray-200 focus:border-sky-500 rounded-full py-2 pl-10 pr-8 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all shadow-sm"
                        />
                        {searchTerm && (
                            <button 
                                onClick={() => setSearchTerm('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <X size={14} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Desktop Header */}
                <div className="hidden md:flex justify-between items-center gap-6 w-full">
                    <div>
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                             <div className={`w-3 h-3 rounded-full ${selectedClass.color.split(' ')[0].replace('bg-', 'bg-')}`}></div>
                             <span className="text-slate-600 md:text-gray-400 font-medium uppercase tracking-wider text-sm">{selectedClass.code}</span>
                             {mainTeacherOfClass && (
                                 <span className="bg-sky-100 text-sky-800 text-xs font-bold px-3 py-1 rounded-full border border-sky-200 flex items-center gap-1.5 shadow-2xs">
                                     <GraduationCap size={14} className="text-sky-600" />
                                     <span>{mainTeacherOfClass.name}</span>
                                     <span className="text-sky-900 font-black">(Professeur Principal)</span>
                                 </span>
                             )}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 md:text-gray-800">{selectedClass.name}</h1>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {/* Search Bar */}
                        <div className="relative w-64 lg:w-80">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Rechercher un élève, matricule..."
                                className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-sky-500 rounded-full py-2.5 pl-10 pr-8 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all shadow-sm"
                            />
                            {searchTerm && (
                                <button 
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        {/* Schedule / Supplies Add Button or Student Count */}
                        {activeTab === 'schedule' && !readOnly ? (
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
                        ) : activeTab === 'supplies' ? (
                            <button 
                                onClick={handleOpenAddSupply}
                                className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2.5 rounded-full font-bold hover:bg-sky-700 transition-colors shadow-md shadow-sky-100 text-sm shrink-0"
                            >
                                <Plus size={18} />
                                <span>Ajouter Fourniture</span>
                            </button>
                        ) : (
                            <div className="flex items-center gap-3 bg-sky-50 border border-sky-100/80 px-4 py-2 rounded-2xl shrink-0 shadow-sm">
                                <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600">
                                    <Users size={20} />
                                </div>
                                <div className="text-left">
                                    <span className="block text-2xl font-black text-sky-600 leading-none">{displayedStudents.length}</span>
                                    <span className="text-[11px] text-sky-700/80 font-bold uppercase tracking-wider">Élèves</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Tabs - Scrollable on mobile */}
                <div className="overflow-x-auto pb-2">
                    <div className="flex items-center gap-3 min-w-max px-2 md:px-0">
                        <button 
                            onClick={() => setActiveTab('students')}
                            className={`px-5 py-2 font-semibold text-sm transition-all rounded-full border ${activeTab === 'students' ? 'border-sky-600 text-sky-600 bg-sky-50/80 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-800'}`}
                        >
                            <div className="flex items-center gap-2">
                                <Users size={18} />
                                Liste des Élèves
                            </div>
                        </button>
                        <button 
                            onClick={() => setActiveTab('principal')}
                            className={`px-5 py-2 font-semibold text-sm transition-all rounded-full border ${activeTab === 'principal' ? 'border-sky-600 text-sky-600 bg-sky-50/80 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-800'}`}
                        >
                            <div className="flex items-center gap-2">
                                <Sparkles size={18} />
                                Professeur Principal
                            </div>
                        </button>
                        <button 
                            onClick={() => setActiveTab('teachers')}
                            className={`px-5 py-2 font-semibold text-sm transition-all rounded-full border ${activeTab === 'teachers' ? 'border-sky-600 text-sky-600 bg-sky-50/80 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-800'}`}
                        >
                            <div className="flex items-center gap-2">
                                <GraduationCap size={18} />
                                Professeurs
                            </div>
                        </button>
                        <button 
                            onClick={() => setActiveTab('schedule')}
                            className={`px-5 py-2 font-semibold text-sm transition-all rounded-full border ${activeTab === 'schedule' ? 'border-sky-600 text-sky-600 bg-sky-50/80 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-800'}`}
                        >
                            <div className="flex items-center gap-2">
                                <Calendar size={18} />
                                Emploi du temps
                            </div>
                        </button>
                        <button 
                            onClick={() => setActiveTab('supplies')}
                            className={`px-5 py-2 font-semibold text-sm transition-all rounded-full border ${activeTab === 'supplies' ? 'border-sky-600 text-sky-600 bg-sky-50/80 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-800'}`}
                        >
                            <div className="flex items-center gap-2">
                                <ShoppingBag size={18} />
                                Fournitures Scolaires
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex-1 md:bg-white bg-white md:rounded-none rounded-t-[40px] md:px-8 px-6 md:pt-0 pt-8 shadow-2xl md:shadow-none relative overflow-y-auto pb-24 border-t border-white/50 md:border-none custom-scrollbar">
            {/* Tab Content */}
            <div className="flex-1 pb-12">
                
                {/* PROFESSEUR PRINCIPAL BANNER FOR CURRENT USER */}
                {isCurrentUserPPOfClass && (
                    <div className="mb-6 bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-600 text-white p-4 md:p-5 rounded-2xl shadow-md border border-sky-400/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
                        <div className="flex items-center gap-3.5">
                            <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl text-white shrink-0">
                                <Sparkles size={24} />
                            </div>
                            <div>
                                <h3 className="font-extrabold text-base md:text-lg tracking-wide">
                                    Vous êtes le professeur principal de la classe {selectedClass.name}
                                </h3>
                                <p className="text-xs md:text-sm text-sky-100 mt-0.5">
                                    Vous avez la responsabilité pédagogique, la gestion des appréciations des bulletins et le suivi de cette classe.
                                </p>
                            </div>
                        </div>
                        <span className="px-3.5 py-1.5 bg-white text-sky-700 rounded-full text-xs font-black shadow-sm shrink-0 uppercase tracking-wider">
                            Professeur Principal
                        </span>
                    </div>
                )}

                {/* STUDENTS TAB */}
                {activeTab === 'students' && (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nom & Prénom</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Matricule</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date de Naissance</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Statut</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {displayedStudents.map((student: Student) => (
                                        <tr key={student.id} 
                                            onClick={() => {
                                                if (window.innerWidth < 768) {
                                                    setSelectedMobileStudent(student);
                                                }
                                            }}
                                            className="hover:bg-gray-50 transition-colors group md:cursor-default cursor-pointer">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold overflow-hidden">
                                                        <img src={student.photoUrl} alt="" className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="text-sm font-semibold text-gray-900">{student.name}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                                                {student.studentId}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {student.birthDate}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                        Actif
                                                    </span>
                                                    {student.assignedStatus === 'non_affecte' ? (
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                                            Non affecté
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-100 text-sky-800 border border-sky-200">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                                                            Affecté
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                {(() => {
                                                    const isLevel1 = currentUser?.accessLevel === 1 || currentUser?.role === 'student' || currentUser?.role === 'parent';
                                                    const isSelfOrChild = isLevel1 && (
                                                        (currentUser?.matricule && student.studentId === currentUser.matricule) ||
                                                        (currentUser?.name && student.name.toLowerCase().includes(currentUser.name.toLowerCase())) ||
                                                        (currentUser?.name && currentUser.name.toLowerCase().includes(student.name.toLowerCase()))
                                                    );

                                                    if (!isLevel1 || isSelfOrChild) {
                                                        return (
                                                            <button 
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    if (onAnalyzeStudent) onAnalyzeStudent(student);
                                                                }}
                                                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-sky-50 text-sky-600 rounded-lg hover:bg-sky-600 hover:text-white transition-all font-semibold text-xs opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                                            >
                                                                <BarChart2 size={14} />
                                                                Analyser l'élève
                                                            </button>
                                                        );
                                                    }

                                                    return (
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-400 select-none">
                                                            Lecture seule
                                                        </span>
                                                    );
                                                })()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                )}

                {/* PROFESSEUR PRINCIPAL TAB */}
                {activeTab === 'principal' && (
                    <div className="py-4">
                        {mainTeacherOfClass ? (
                            <div className="max-w-xl mx-auto">
                                <div className="bg-gradient-to-br from-white via-sky-50/30 to-white p-6 md:p-8 rounded-[2.5rem] shadow-lg border border-sky-100/80 relative overflow-hidden flex flex-col items-center text-center space-y-5">
                                    <div className="absolute top-0 right-0 w-40 h-40 bg-sky-400/10 rounded-full blur-3xl pointer-events-none"></div>
                                    
                                    <div className="relative">
                                        <div className="w-28 h-28 md:w-32 md:h-32 rounded-3xl overflow-hidden shadow-xl ring-4 ring-white">
                                            <img src={mainTeacherOfClass.photo} alt={mainTeacherOfClass.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="absolute -bottom-2 -right-2 bg-sky-500 text-white p-2 rounded-2xl shadow-md border-2 border-white">
                                            <Sparkles size={18} />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <span className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-800 text-xs font-black px-3.5 py-1 rounded-full border border-sky-200/80 uppercase tracking-wider mb-2">
                                            <GraduationCap size={14} className="text-sky-600" />
                                            Professeur Principal
                                        </span>
                                        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">{mainTeacherOfClass.name}</h2>
                                        <p className="text-sm font-bold text-sky-600 bg-sky-50 inline-block px-3.5 py-1 rounded-xl border border-sky-100/80">
                                            {mainTeacherOfClass.subject || 'Enseignant'}
                                        </p>
                                    </div>

                                    <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-sm text-slate-600">
                                        <div className="flex items-center justify-center gap-2">
                                            <Mail size={16} className="text-sky-500 shrink-0" />
                                            <span className="font-semibold text-slate-800 truncate">
                                                {mainTeacherOfClass.email || `${mainTeacherOfClass.name.toLowerCase().replace(/\s+/g, '.')}@ecole.com`}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-center gap-2">
                                            <Phone size={16} className="text-sky-500 shrink-0" />
                                            <span className="font-semibold text-slate-800">
                                                {mainTeacherOfClass.phone || '+229 97 00 00 00'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 w-full pt-2">
                                        <button
                                            onClick={() => setTeacherToCall(mainTeacherOfClass)}
                                            className="w-full py-3.5 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-bold rounded-2xl shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 transition-all text-sm"
                                        >
                                            <Phone size={18} fill="currentColor" />
                                            <span>Appel</span>
                                        </button>
                                        <button
                                            onClick={() => setTeacherToEmail(mainTeacherOfClass)}
                                            className="w-full py-3.5 bg-slate-900 hover:bg-black active:scale-95 text-white font-bold rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all text-sm"
                                        >
                                            <Mail size={18} />
                                            <span>Email</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="max-w-md mx-auto text-center py-12 px-6 bg-slate-50/80 border border-slate-200/80 rounded-[2.5rem] space-y-4">
                                <div className="w-16 h-16 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                                    <GraduationCap size={32} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800">Aucun Professeur Principal</h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        Aucun enseignant n'a été désigné comme professeur principal pour la classe <span className="font-semibold text-slate-700">{selectedClass.name}</span>.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* TEACHERS TAB */}
                {activeTab === 'teachers' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {allTeachersList.map((teacher: any) => {
                            const isPP = teacher.isPrincipal && teacher.principalClasses && Array.isArray(teacher.principalClasses) && teacher.principalClasses.includes(selectedClass.name);
                            return (
                                <div key={teacher.id} className={`bg-white p-6 rounded-[2rem] shadow-sm border transition-all ${isPP ? 'border-sky-300 ring-2 ring-sky-100 bg-sky-50/20' : 'border-transparent hover:border-sky-100'}`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden relative">
                                            <img src={teacher.photo} alt={teacher.name} className="w-full h-full object-cover" />
                                            {isPP && (
                                                <div className="absolute top-0 right-0 bg-sky-500 text-white p-1 rounded-bl-lg shadow-xs" title="Professeur Principal">
                                                    <Sparkles size={12} />
                                                </div>
                                            )}
                                        </div>
                                        <button className="text-gray-400 hover:text-gray-600">
                                            <MoreVertical size={20} />
                                        </button>
                                    </div>
                                    
                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                        <h3 className="text-lg font-bold text-gray-800">{teacher.name}</h3>
                                        {isPP && (
                                            <span className="text-[11px] font-black text-sky-600 bg-sky-100 px-2.5 py-0.5 rounded-full border border-sky-200">
                                                (Professeur Principal)
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-sky-500 font-medium mb-4">{teacher.subject}</p>
                                    
                                    <div className="flex gap-2 mt-4">
                                        <button 
                                            onClick={() => setTeacherToEmail(teacher)}
                                            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-gray-50 text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors text-sm font-medium"
                                        >
                                            <Mail size={16} />
                                            Email
                                        </button>
                                        <button 
                                            onClick={() => setTeacherToCall(teacher)}
                                            className="flex items-center justify-center w-10 rounded-xl bg-gray-50 text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
                                            title="Appeler"
                                        >
                                            <Phone size={16} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* SCHEDULE TAB */}
                {activeTab === 'schedule' && (
                    <>
                        {/* Mobile View - Full Screen Overlay */}
                        <div className="md:hidden fixed inset-0 z-[150] bg-[#BFDBFE]">
                            <DailyScheduleMobileView 
                                onBack={() => setActiveTab('students')}
                                events={scheduleEvents}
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
                                    if (readOnly) return;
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

                        {/* Desktop View */}
                        <div className="hidden md:flex flex-col h-[600px] relative overflow-hidden px-4 md:px-0 pb-4">
                            {/* Desktop Header Row */}
                            <div className="grid grid-cols-6 mb-4 border-b border-gray-100 pb-2">
                                <div className="text-center font-bold text-gray-400 text-xs uppercase tracking-wider py-2">Heure</div>
                                {days.map(d => (
                                    <div key={d} className="text-center font-bold text-gray-700 py-2">{d}</div>
                                ))}
                            </div>

                            {/* Calendar Grid */}
                            <div className="flex-1 overflow-y-auto relative custom-scrollbar">
                                <div className="grid grid-cols-6 gap-0 relative min-h-[600px]">
                                    {/* Time Column */}
                                    <div className="flex flex-col py-4 border-r border-gray-50">
                                        {timeSlots.map(t => (
                                            <div key={t} className="flex-1 min-h-[60px] relative">
                                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs text-gray-400 font-medium">{t}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Day Columns */}
                                    {days.map((_, dayIndex) => (
                                        <div key={dayIndex} className="relative border-l border-gray-50 h-full">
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
                                                        {isBreak && <span className="text-slate-400 font-bold text-xs uppercase tracking-widest rotate-0 truncate">{i === 3 ? 'Récréation' : 'Pause Midi'}</span>}
                                                    </div>
                                                )})}
                                            </div>

                                            {/* Events */}
                                            {scheduleEvents.filter(e => e.day === dayIndex).map((ev, idx) => (
                                                <div 
                                                    key={ev.id || idx}
                                                    onClick={(e) => handleEventClick(e, ev)}
                                                    className={`
                                                        absolute left-1 right-1 rounded-xl p-2 text-xs border-l-4 shadow-sm z-10
                                                        flex flex-col justify-center overflow-hidden transition-all
                                                        ${readOnly ? '' : 'cursor-pointer hover:scale-[1.02] hover:shadow-md group'}
                                                        ${ev.color}
                                                    `}
                                                    style={{
                                                        top: `${(ev.start / (timeSlots.length)) * 100}%`,
                                                        height: `${(ev.duration / (timeSlots.length)) * 100}%`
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
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* SUPPLIES TAB */}
                {activeTab === 'supplies' && (
                    <div className="space-y-6">
                        {/* Banner */}
                        <div className="p-6 bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-600 rounded-[2rem] text-white shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 backdrop-blur-md">
                                    Classe : {selectedClass.name}
                                </span>
                                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                                    <ShoppingBag className="w-6 h-6 text-sky-200" />
                                    Liste des Fournitures Scolaires
                                </h2>
                                <p className="text-xs text-sky-100 mt-1 max-w-xl">
                                    Gérez la liste des manuels et fournitures exigés par matière. Les élèves de cette classe verront cette liste directement sur leur tableau de bord.
                                </p>
                            </div>
                            
                            <button
                                onClick={handleOpenAddSupply}
                                className="bg-white text-sky-700 hover:bg-sky-50 font-extrabold px-5 py-3 rounded-2xl shadow-md transition-all flex items-center gap-2 shrink-0 text-sm"
                            >
                                <Plus size={18} />
                                <span>Ajouter un matériel</span>
                            </button>
                        </div>

                        {/* Supplies List Grouped */}
                        {classSupplies.length === 0 ? (
                            <div className="bg-white rounded-[2rem] p-12 text-center shadow-sm border border-gray-100">
                                <div className="w-16 h-16 bg-sky-50 text-sky-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <ShoppingBag size={32} />
                                </div>
                                <h3 className="font-bold text-gray-800 text-lg">Aucune fourniture configurée</h3>
                                <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto mb-6">
                                    Cliquez sur "Ajouter un matériel" pour constituer la liste de matériel exigé pour la classe <span className="font-semibold text-gray-700">{selectedClass.name}</span>.
                                </p>
                                <button
                                    onClick={handleOpenAddSupply}
                                    className="bg-sky-600 text-white font-bold px-6 py-2.5 rounded-full hover:bg-sky-700 transition-colors text-sm inline-flex items-center gap-2"
                                >
                                    <Plus size={16} />
                                    <span>Créer le premier article</span>
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {classSupplies.map((supply) => (
                                    <div 
                                        key={supply.id} 
                                        className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-gray-100 hover:border-sky-200 transition-all flex flex-col justify-between group"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-100">
                                                    {supply.subject || 'Fournitures Communes'}
                                                </span>
                                                <div className="flex items-center gap-2">
                                                    <span className="bg-sky-100 text-sky-800 font-extrabold text-xs px-2.5 py-0.5 rounded-md">
                                                        x{supply.quantity}
                                                    </span>
                                                    {supply.isMandatory ? (
                                                        <span className="bg-red-50 text-red-600 border border-red-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                                            Obligatoire
                                                        </span>
                                                    ) : (
                                                        <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                                            Optionnel
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <h4 className="font-bold text-gray-900 text-base mb-1">
                                                {supply.item}
                                            </h4>

                                            {supply.notes && (
                                                <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-2 bg-gray-50 p-2 rounded-xl">
                                                    <AlertCircle size={14} className="text-sky-500 shrink-0" />
                                                    <span>{supply.notes}</span>
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-gray-50">
                                            <button
                                                onClick={() => handleOpenEditSupply(supply)}
                                                className="p-2 text-gray-400 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-colors text-xs font-semibold flex items-center gap-1"
                                            >
                                                <Edit3 size={15} />
                                                <span>Éditer</span>
                                            </button>
                                            <button
                                                onClick={() => handleDeleteSupply(supply.id)}
                                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors text-xs font-semibold flex items-center gap-1"
                                            >
                                                <Trash2 size={15} />
                                                <span>Supprimer</span>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

             {/* --- EDIT MODAL --- */}
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
                                    {SUBJECTS.map(s => <option key={s} value={s} disabled={currentUser?.role === "teacher" && currentUser?.subject && s !== currentUser.subject}>{s}</option>)}
                                </select>
                            </div>

                            {/* Salle */}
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
                                    onClick={handleDeleteSchedule}
                                    className="px-4 py-3 bg-sky-50 text-sky-600 rounded-xl font-bold hover:bg-sky-100 transition-colors flex items-center justify-center"
                                    title="Supprimer"
                                >
                                    <Trash2 size={20} />
                                </button>
                            )}
                            
                            <button 
                                onClick={handleSaveSchedule}
                                className="flex-1 py-3 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-700 shadow-lg shadow-sky-200 transition-colors flex items-center justify-center gap-2"
                            >
                                <Save size={18} />
                                Enregistrer
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- SUPPLY ADD/EDIT MODAL --- */}
            {showSupplyModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowSupplyModal(false)}></div>
                    
                    <div className="bg-white rounded-[2rem] w-full max-w-2xl p-6 relative z-10 shadow-2xl animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-sky-50 text-sky-600 rounded-2xl">
                                    <ShoppingBag size={22} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        {editingSupply ? 'Modifier le matériel' : 'Ajouter des fournitures'}
                                    </h2>
                                    <p className="text-xs text-gray-500">Pour la classe {selectedClass?.name}</p>
                                </div>
                            </div>
                            <button onClick={() => setShowSupplyModal(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSaveSupply} className="space-y-6">
                            <div className="space-y-5">
                                {supplyItemsList.map((row, index) => (
                                    <div 
                                        key={row.id} 
                                        className="bg-gray-50/90 rounded-2xl p-4 border border-gray-200/80 relative space-y-3"
                                    >
                                        <div className="flex items-center justify-between pb-2 border-b border-gray-200/60">
                                            <span className="text-xs font-black text-sky-800 bg-sky-100 px-3 py-1 rounded-full flex items-center gap-1.5">
                                                <Package size={14} />
                                                Section / Matériel #{index + 1}
                                            </span>

                                            {supplyItemsList.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveSupplyRow(index)}
                                                    className="text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-colors text-xs font-semibold flex items-center gap-1"
                                                    title="Supprimer cet article"
                                                >
                                                    <Trash2 size={15} />
                                                    <span>Retirer</span>
                                                </button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {/* Matière */}
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 mb-1 ml-1 flex items-center gap-1">
                                                    <BookOpen size={13} className="text-sky-600" />
                                                    <span>Matière / Discipline</span>
                                                </label>
                                                <CustomSubjectSelect 
                                                    value={row.subject} 
                                                    onChange={val => handleUpdateSupplyRow(index, 'subject', val)} 
                                                />
                                            </div>

                                            {/* Nom de l'article */}
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 mb-1 ml-1 flex items-center gap-1">
                                                    <Package size={13} className="text-sky-600" />
                                                    <span>Désignation du matériel *</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Ex: Cahier 200 pages grand format"
                                                    value={row.item}
                                                    onChange={e => handleUpdateSupplyRow(index, 'item', e.target.value)}
                                                    className="w-full bg-white border border-gray-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 rounded-xl px-3.5 py-2 outline-none font-semibold text-slate-800 text-sm transition-all shadow-sm"
                                                />
                                            </div>
                                        </div>

                                        {/* Quantité & Exigence */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Quantité requise</label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max="20"
                                                    required
                                                    value={row.quantity}
                                                    onChange={e => handleUpdateSupplyRow(index, 'quantity', parseInt(e.target.value) || 1)}
                                                    className="w-full bg-white border border-gray-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 rounded-xl px-3.5 py-2 outline-none font-bold text-slate-800 text-sm transition-all shadow-sm"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Exigence</label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpdateSupplyRow(index, 'isMandatory', true)}
                                                        className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                                            row.isMandatory
                                                                ? 'bg-rose-500 text-white shadow-md shadow-rose-200 ring-2 ring-rose-400'
                                                                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                                        }`}
                                                    >
                                                        <AlertCircle size={14} />
                                                        <span>Obligatoire</span>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpdateSupplyRow(index, 'isMandatory', false)}
                                                        className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                                            !row.isMandatory
                                                                ? 'bg-sky-600 text-white shadow-md shadow-sky-200 ring-2 ring-sky-400'
                                                                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                                        }`}
                                                    >
                                                        <Sparkles size={14} />
                                                        <span>Optionnel</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Notes */}
                                        <div>
                                            <label className="block text-xs font-bold text-gray-600 mb-1 ml-1">Remarques / Précisions (Optionnel)</label>
                                            <input
                                                type="text"
                                                placeholder="Ex: Couverture jaune plastifiée, Marque Casio..."
                                                value={row.notes}
                                                onChange={e => handleUpdateSupplyRow(index, 'notes', e.target.value)}
                                                className="w-full bg-white border border-gray-200 focus:border-sky-500 rounded-xl px-3.5 py-2 outline-none font-medium text-gray-800 text-sm transition-all"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Add another supply item button */}
                            <button
                                type="button"
                                onClick={handleAddSupplyRow}
                                className="w-full py-3 px-4 border-2 border-dashed border-sky-300 hover:border-sky-500 bg-sky-50/60 hover:bg-sky-50 text-sky-700 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-sm shadow-sm"
                            >
                                <Plus size={18} />
                                <span>Ajouter une autre section / fourniture</span>
                            </button>

                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                                <button
                                    type="button"
                                    onClick={() => setShowSupplyModal(false)}
                                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-sm transition-colors"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold text-sm transition-colors shadow-md shadow-sky-100 flex items-center gap-2"
                                >
                                    <Save size={16} />
                                    <span>
                                        {editingSupply 
                                            ? 'Enregistrer les modifications' 
                                            : `Enregistrer (${supplyItemsList.length} matériel${supplyItemsList.length > 1 ? 's' : ''})`}
                                    </span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE]  pt-12 md:pt-8">
             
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
                <h1 className="text-white text-[28px] font-bold tracking-tight">Classes</h1>
                <div className="flex space-x-3">
                   <button 
                       onClick={() => setShowMobileSearch(true)}
                       className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors"
                   >
                      <Search className="w-5 h-5 text-slate-900" strokeWidth={2} />
                   </button>
                   <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                      <BookOpen className="w-5 h-5 text-slate-900" strokeWidth={2} />
                   </button>
                </div>
            </div>
        )}

        {/* Desktop App Bar */}
        <div className="hidden md:flex justify-between items-center mt-5 mb-8 px-8 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight">Classes</h1>
                <p className="text-white/70 text-sm mt-1">Gestion des classes et emplois du temps</p>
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
                    <BookOpen className="w-5 h-5 text-slate-900" strokeWidth={2} />
                </button>
            </div>
        </div>

        <div className="flex-1 bg-white rounded-t-[40px] px-6 md:px-8 pt-8 overflow-y-auto pb-32 md:pb-24 shadow-2xl relative border-t border-white/50 md:border-none">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedClasses.filter(cls => {
                    if (!searchTerm.trim()) return true;
                    const term = searchTerm.toLowerCase();
                    return cls.name.toLowerCase().includes(term) || cls.code.toLowerCase().includes(term);
                }).map((cls) => (
                    <div 
                        key={cls.id} 
                        onClick={() => setSelectedClass(cls)}
                        className="bg-white p-6 rounded-[2rem] shadow-sm border border-transparent hover:border-sky-100 transition-all cursor-pointer group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cls.color} bg-opacity-10 text-opacity-100 font-bold text-lg`}>
                                {cls.code}
                            </div>
                            <button className="text-gray-400 hover:text-gray-600">
                                <MoreVertical size={20} />
                            </button>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-sky-600 transition-colors">{cls.name}</h3>
                        {(() => {
                            const pp = allTeachersList.find((t: any) => t.isPrincipal && t.principalClasses && Array.isArray(t.principalClasses) && t.principalClasses.includes(cls.name));
                            return pp ? (
                                <p className="text-sky-600 text-xs font-bold mb-4 flex items-center gap-1.5">
                                    <GraduationCap size={14} className="text-sky-500 shrink-0" />
                                    <span>PP: {pp.name} <span className="font-semibold text-sky-700">(Professeur Principal)</span></span>
                                </p>
                            ) : (
                                <p className="text-gray-500 text-sm mb-6">{cls.name.split(' ')[0]}</p>
                            );
                        })()}
                        
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Users size={16} />
                                <span className="font-medium">{allStudents.filter(s => s.class === cls.name).length} Élèves</span>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors">
                                <ArrowRight size={16} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {renderContent()}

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
                className="w-full py-4 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-base"
              >
                <Phone size={20} fill="currentColor" />
                <span>Appeler</span>
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Student Details Bottom Sheet */}
      <AnimatePresence>
        {selectedMobileStudent && (
          <div className="fixed inset-0 z-[500] flex items-end justify-center md:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMobileStudent(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative z-10 w-full bg-white rounded-t-[2.5rem] p-6 shadow-2xl flex flex-col max-h-[85vh]"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 shrink-0" />
              <button 
                onClick={() => setSelectedMobileStudent(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shrink-0"
              >
                <X size={18} />
              </button>
              
              <div className="flex flex-col items-center mb-6 shrink-0">
                <div className="w-24 h-24 rounded-3xl bg-gray-200 overflow-hidden shadow-lg border-4 border-white mb-4">
                   <img src={selectedMobileStudent.photoUrl} alt="" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 text-center">{selectedMobileStudent.name}</h3>
                <p className="text-sm font-semibold text-sky-600 mt-1">{selectedMobileStudent.studentId}</p>
                <div className="flex items-center gap-2 mt-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span> Actif
                    </span>
                    {selectedMobileStudent.assignedStatus === 'non_affecte' ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                            Non affecté
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">
                            Affecté
                        </span>
                    )}
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 pb-4">
                  <div className="bg-slate-50 rounded-2xl p-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Date de naissance</span>
                          <span className="text-sm font-semibold text-slate-800">{selectedMobileStudent.birthDate}</span>
                      </div>
                      <div className="w-full h-[1px] bg-slate-200/50" />
                      <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Classe</span>
                          <span className="text-sm font-semibold text-slate-800">{selectedClass?.name}</span>
                      </div>
                  </div>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-auto shrink-0">
                {(() => {
                    const isLevel1 = currentUser?.accessLevel === 1 || currentUser?.role === 'student' || currentUser?.role === 'parent';
                    const isSelfOrChild = currentUser && (
                        (currentUser?.matricule && selectedMobileStudent.studentId === currentUser.matricule) ||
                        (currentUser?.name && selectedMobileStudent.name.toLowerCase().includes(currentUser.name.toLowerCase())) ||
                        (currentUser?.name && currentUser.name.toLowerCase().includes(selectedMobileStudent.name.toLowerCase()))
                    );
                    if (!isLevel1 || isSelfOrChild) {
                        return (
                            <button 
                                onClick={() => {
                                    setSelectedMobileStudent(null);
                                    if (onAnalyzeStudent) onAnalyzeStudent(selectedMobileStudent);
                                }}
                                className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-base"
                            >
                                <BarChart2 size={20} />
                                <span>Analyser l'élève</span>
                            </button>
                        );
                    }
                    return (
                        <div className="w-full py-4 bg-gray-100 text-gray-400 font-bold rounded-2xl flex items-center justify-center gap-3 text-base">
                            <BarChart2 size={20} />
                            <span>Lecture seule</span>
                        </div>
                    );
                })()}
              </div>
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
    </>
  );
};
