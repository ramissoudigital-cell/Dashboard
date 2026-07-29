

import React, { useState, useEffect } from 'react';
import { SpendsChart } from './SpendsChart';
import { AnalyticsChart } from './AnalyticsChart';
import { CreditCard } from './CreditCard';
import { TransactionList, getSubjectCoef } from './TransactionList';
import { AppreciationCard } from './AppreciationCard';
import { MentionCard } from './MentionCard';
import { ClassResultsCard } from './ClassResultsCard';
import WalletDashboard from './WalletDashboard';
import { StudentSuppliesModal } from './StudentSuppliesModal';
import { Search, HelpCircle, Clock, CheckCircle, X, AlertOctagon, FileText, Calendar, GraduationCap, TrendingUp, User, Phone, Send, Save, PenLine, Plus, Minus, Smartphone, School, Printer, Share2, Download, XCircle, BookOpen, Trash2, ShoppingBag, ChevronDown, Check } from 'lucide-react';
import { Student, AnalyticsData } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface DashboardProps {
  preSelectedStudent?: Student | null;
  allStudents?: Student[];
  onUpdateStudent?: (updatedStudent: Student) => void;
  onDeleteStudent?: (studentId: string) => void;
  readOnly?: boolean; // NEW PROP
  onNavigate?: (page: string) => void;
  currentUser?: any;
  selectedTrimester?: string;
  onTrimesterChange?: (trim: string) => void;
  trimesterAverages?: Record<string, Record<string, number>>;
}

interface GradeItem {
    id: number | string;
    title: string;
    date: string;
    score: number;
    coef: number;
    classAvg: number;
}

// ... (Helper functions omitted for brevity if not used directly in modified sections) ...


export const Dashboard: React.FC<DashboardProps> = ({ preSelectedStudent, allStudents = [], onUpdateStudent, onDeleteStudent, readOnly = false, onNavigate, currentUser, selectedTrimester, onTrimesterChange, trimesterAverages }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  
  const [selectedTrim, setSelectedTrim] = useState<string>(selectedTrimester || '1er trim');

  useEffect(() => {
    if (selectedTrimester) {
      setSelectedTrim(selectedTrimester);
    }
  }, [selectedTrimester]);

  const handleTrimSelect = (trim: string) => {
    setSelectedTrim(trim);
    if (onTrimesterChange) {
      onTrimesterChange(trim);
    }
  };
  
  // Modals State
  const [showAbsenceModal, setShowAbsenceModal] = useState(false);
  
  // Subject & Grades State
  const [selectedSubject, setSelectedSubject] = useState<AnalyticsData | null>(null);
  const [currentGrades, setCurrentGrades] = useState<GradeItem[]>([]);
  const [showAddGrade, setShowAddGrade] = useState(false);
  const [newGradeForm, setNewGradeForm] = useState({ title: '', score: '', coef: '1', type: 'devoir', interroMax: '20' });
  const [showGradeTypeDropdown, setShowGradeTypeDropdown] = useState(false);
  const [editingGradeId, setEditingGradeId] = useState<number | string | null>(null);
  const [editGradeForm, setEditGradeForm] = useState({ title: '', score: '' });
  const [gradeToDelete, setGradeToDelete] = useState<number | string | null>(null);
  const [bonusMinusConfig, setBonusMinusConfig] = useState<{
    isOpen: boolean;
    type: 'plus' | 'minus';
    step: 'target' | 'value';
    target: 'moyenne' | 'note';
    value: string;
  }>({ isOpen: false, type: 'plus', step: 'target', target: 'moyenne', value: '1' });
  const [gradeError, setGradeError] = useState<string | null>(null);
  const [showSuppliesModal, setShowSuppliesModal] = useState(false);

  // Student Edit State
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', school: '', matricule: '', className: '', dob: '', birthPlace: '', phone: '' });

  useEffect(() => {
    if (currentStudent && onUpdateStudent && !readOnly) {
      const classNameLower = currentStudent.class.toLowerCase();
      const isSenior = classNameLower.includes('première') || classNameLower.includes('premiere') || classNameLower.includes('terminal');
      const hasPhilo = currentStudent.subjects.some(s => s.name.toLowerCase() === 'philosophie');
      
      if (isSenior && !hasPhilo) {
        onUpdateStudent({
          ...currentStudent,
          subjects: [...currentStudent.subjects, { name: 'Philosophie', value: 15, average: 0, fill: '#7c3aed' }]
        });
      }
    }
  }, [currentStudent, onUpdateStudent, readOnly]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: showAbsenceModal || !!selectedSubject || showEditModal || showSuppliesModal } }));
  }, [showAbsenceModal, selectedSubject, showEditModal, showSuppliesModal]);

  useEffect(() => {
    if (preSelectedStudent) {
        const freshData = allStudents?.find(s => s.id === preSelectedStudent.id) || preSelectedStudent;
        setCurrentStudent(freshData);
    } else if (allStudents && allStudents.length > 0) {
        setCurrentStudent(prev => {
            if (prev) {
                 return allStudents.find(s => s.id === prev.id) || allStudents[0];
            }
            return allStudents[0];
        });
    } else {
        setCurrentStudent(null);
    }
  }, [preSelectedStudent, allStudents]);

  useEffect(() => {
    if (searchTerm.trim() === '') return;
    if (!allStudents) return;
    const found = allStudents.find(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
    if (found) {
        setCurrentStudent(found);
    }
  }, [searchTerm, allStudents]);

  const handleEditClick = () => {
    if (readOnly) return; 
    if (currentStudent) {
        setEditForm({
            name: currentStudent.name,
            school: "Collège Fatoumaba",
            matricule: currentStudent.studentId,
            className: currentStudent.class,
            dob: currentStudent.birthDate,
            birthPlace: currentStudent.birthPlace || 'Abidjan',
            phone: currentStudent.parentPhone || ''
        });
        setShowEditModal(true);
    }
  };

  const handleSaveEdit = () => {
      if (currentStudent && onUpdateStudent) {
          const updated = {
              ...currentStudent,
              name: editForm.name,
              studentId: editForm.matricule,
              class: editForm.className,
              birthDate: editForm.dob,
              birthPlace: editForm.birthPlace,
              parentPhone: editForm.phone
          };
          onUpdateStudent(updated);
          setShowEditModal(false);
      }
  };

  const calculateSubjectAverage = (grades: GradeItem[] = []): number => {
      if (!grades || grades.length === 0) return 0;
      let totalExamScore = 0;
      let totalExamCoef = 0;
      let netBonus = 0;

      for (const g of grades) {
          const isPlus = g.type === 'plus' || g.isBonus || (g.title && (g.title.includes('Participation (+') || g.title.includes('Bonus/Malus (+')) );
          const isMinus = g.type === 'minus' || (g.title && (g.title.includes('Participation (-') || g.title.includes('Bonus/Malus (-')) );

          if (isPlus) {
              const pts = g.points !== undefined ? Number(g.points) : (parseFloat(g.title?.match(/\+([\d.]+)/)?.[1] || '1'));
              netBonus += pts;
          } else if (isMinus) {
              const pts = g.points !== undefined ? Number(g.points) : (parseFloat(g.title?.match(/-([\d.]+)/)?.[1] || '1'));
              netBonus -= pts;
          } else {
              const score = typeof g.score === 'number' ? g.score : parseFloat(g.score as any || 0);
              const coef = typeof g.coef === 'number' ? g.coef : parseFloat(g.coef as any || 1);
              const maxScore = (g as any).maxScore || (coef === 2 ? 40 : 20);

              if (maxScore === 40) {
                  totalExamScore += score;
                  totalExamCoef += 2;
              } else if (maxScore === 10) {
                  totalExamScore += (score / 10) * 20 * coef;
                  totalExamCoef += coef;
              } else {
                  totalExamScore += score * coef;
                  totalExamCoef += coef;
              }
          }
      }

      if (totalExamCoef === 0) {
          if (netBonus > 0) return Math.min(20, Math.max(0, netBonus));
          return 0;
      }

      const baseAverage = totalExamScore / totalExamCoef;
      return Math.min(20, Math.max(0, baseAverage + netBonus));
  };

  const updateStudentSubjectGrades = (subjectName: string, updatedGrades: GradeItem[]) => {
      if (!currentStudent || !onUpdateStudent) return;
      
      const newAverage = calculateSubjectAverage(updatedGrades);
      const augSubjects = getAugmentedSubjects();
      
      let subjectExists = false;
      const updatedSubjects = augSubjects.map(sub => {
          if (sub.name === subjectName) {
              subjectExists = true;
              return { ...sub, average: newAverage, grades: updatedGrades };
          }
          return sub;
      });
      
      if (!subjectExists) {
          updatedSubjects.push({
              name: subjectName,
              value: 10,
              average: newAverage,
              fill: subjectName.includes('L.V.2') ? '#10b981' : '#ccc',
              grades: updatedGrades
          });
      }
      
      const pts = updatedSubjects.reduce((acc, sub) => {
          const coef = getSubjectCoef(currentStudent.class, sub.name);
          if (coef === 0) {
              const g = Number(sub.average || 0);
              return acc + (g > 10 ? g - 10 : 0);
          }
          return acc + (Number(sub.average || 0) * coef);
      }, 0);
      const cfs = updatedSubjects.reduce((acc, sub) => acc + getSubjectCoef(currentStudent.class, sub.name), 0);
      const trimAvgNum = cfs > 0 ? parseFloat((pts / cfs).toFixed(2)) : 0;

      const updatedTrimesters = {
          ...(currentStudent.trimesters || {}),
          [selectedTrim]: {
              subjects: updatedSubjects,
              average: trimAvgNum
          }
      };

      const t1Avg = updatedTrimesters['1er trim']?.average || (selectedTrim === '1er trim' ? trimAvgNum : (trimesterAverages?.[currentStudent.id]?.['1er trim'] || 0));
      const t2Avg = updatedTrimesters['2ème trim']?.average || (selectedTrim === '2ème trim' ? trimAvgNum : (trimesterAverages?.[currentStudent.id]?.['2ème trim'] || 0));
      const t3Avg = updatedTrimesters['3ème trim']?.average || (selectedTrim === '3ème trim' ? trimAvgNum : (trimesterAverages?.[currentStudent.id]?.['3ème trim'] || 0));

      const updatedPerformance: ChartData[] = [
          { name: '1er Trim', studentScore: t1Avg, classAverage: 0 },
          { name: '2e Trim', studentScore: t2Avg, classAverage: 0 },
          { name: '3e Trim', studentScore: t3Avg, classAverage: 0 }
      ];

      onUpdateStudent({ 
          ...currentStudent, 
          trimesters: updatedTrimesters,
          performance: updatedPerformance,
          subjects: updatedSubjects 
      });
  };

  const handleSelectSubject = (subject: AnalyticsData) => {
      let grades = subject.grades;
      if (!grades) {
          grades = [];
      }
      setSelectedSubject(subject);
      setCurrentGrades(grades);
      setShowAddGrade(false);
  };

  const handleAddGrade = () => {
      if (!newGradeForm.score) return;
      const scoreNum = parseFloat(newGradeForm.score);
      const isDevoirCoef2 = newGradeForm.type === 'devoir' && newGradeForm.coef === '2';
      const isInterro10 = newGradeForm.type === 'interrogation' && newGradeForm.interroMax === '10';
      const maxLimit = isDevoirCoef2 ? 40 : (isInterro10 ? 10 : 20);

      if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > maxLimit) {
          setGradeError(`La note doit être entre 0 et ${maxLimit}`);
          return;
      }

      let finalScore = scoreNum;
      if (isDevoirCoef2 && scoreNum <= 20) {
          finalScore = scoreNum * 2;
      }

      const titleToUse = newGradeForm.title.trim() || (newGradeForm.type === 'interrogation' ? `Interrogation N°${currentGrades.length + 1}` : `Devoir N°${currentGrades.length + 1}`);
      const newGrade: GradeItem = {
          id: Date.now(),
          title: titleToUse,
          score: finalScore,
          coef: isDevoirCoef2 ? 2 : 1,
          maxScore: isDevoirCoef2 ? 40 : (isInterro10 ? 10 : 20),
          date: 'Aujourd\'hui',
          classAvg: isDevoirCoef2 ? 24 : (isInterro10 ? 6 : 12)
      };
      const updatedGrades = [newGrade, ...currentGrades];
      setCurrentGrades(updatedGrades);
      if (selectedSubject) {
          const newAverage = calculateSubjectAverage(updatedGrades);
          const updatedSubject = { ...selectedSubject, average: newAverage, grades: updatedGrades };
          setSelectedSubject(updatedSubject);
          updateStudentSubjectGrades(selectedSubject.name, updatedGrades);
      }
      setNewGradeForm({ title: '', score: '', coef: '1', type: 'devoir', interroMax: '20' });
      setShowAddGrade(false);
      setShowGradeTypeDropdown(false);
      setGradeError(null);
  };

  const handleAddMinus = () => {
      setBonusMinusConfig({ isOpen: true, type: 'minus', step: 'target', target: 'moyenne', value: '1' });
  };

  const handleAddBonus = () => {
      setBonusMinusConfig({ isOpen: true, type: 'plus', step: 'target', target: 'moyenne', value: '1' });
  };

  const confirmBonusMinus = () => {
      const points = parseFloat(bonusMinusConfig.value);
      if (isNaN(points) || points <= 0) return;
      
      const isMoyenne = bonusMinusConfig.target === 'moyenne';
      const isPlus = bonusMinusConfig.type === 'plus';

      const newGrade: GradeItem = {
          id: Date.now(),
          title: isMoyenne 
              ? `Bonus sur moyenne (${isPlus ? '+' : '-'}${points} pt${points > 1 ? 's' : ''})`
              : `Note Bonus (${isPlus ? '+' : '-'}${points} pt${points > 1 ? 's' : ''})`,
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
          score: 0,
          coef: 0,
          classAvg: 10,
          type: bonusMinusConfig.type,
          points: points,
          isBonus: true
      };
      
      const updatedGrades = [newGrade, ...currentGrades];
      setCurrentGrades(updatedGrades);
      
      if (selectedSubject) {
          const newAverage = calculateSubjectAverage(updatedGrades);
          const updatedSubject = { ...selectedSubject, average: newAverage, grades: updatedGrades };
          setSelectedSubject(updatedSubject);
          updateStudentSubjectGrades(selectedSubject.name, updatedGrades);
      }
      setBonusMinusConfig(prev => ({ ...prev, isOpen: false }));
  };

  const handleEditGrade = (grade: GradeItem) => {
      setEditingGradeId(grade.id);
      setEditGradeForm({ title: grade.title, score: (grade.points || grade.score).toString() });
  };

  const handleSaveEditGrade = () => {
      if (!editGradeForm.title || !editGradeForm.score) return;
      const scoreNum = parseFloat(editGradeForm.score);
      
      const updatedGrades = currentGrades.map(g => {
          if (g.id === editingGradeId) {
              if (g.type === 'plus' || g.type === 'minus' || g.isBonus) {
                  return { ...g, title: editGradeForm.title, points: scoreNum };
              }
              return { ...g, title: editGradeForm.title, score: scoreNum };
          }
          return g;
      });
      setCurrentGrades(updatedGrades);
      
      if (selectedSubject) {
          const newAverage = calculateSubjectAverage(updatedGrades);
          const updatedSubject = { ...selectedSubject, average: newAverage, grades: updatedGrades };
          setSelectedSubject(updatedSubject);
          updateStudentSubjectGrades(selectedSubject.name, updatedGrades);
      }
      setEditingGradeId(null);
  };

  const handleDeleteGrade = (id: number | string) => {
      setGradeToDelete(id);
  };

  const confirmDeleteGrade = () => {
      if (gradeToDelete === null) return;
      const updatedGrades = currentGrades.filter(g => g.id !== gradeToDelete);
      setCurrentGrades(updatedGrades);
      
      if (selectedSubject) {
          const newAverage = calculateSubjectAverage(updatedGrades);
          const updatedSubject = { ...selectedSubject, average: newAverage, grades: updatedGrades };
          setSelectedSubject(updatedSubject);
          updateStudentSubjectGrades(selectedSubject.name, updatedGrades);
      }
      setGradeToDelete(null);
  };

  const totalAbsenceHours = currentStudent?.attendanceHistory?.reduce((acc, curr) => acc + curr.hours, 0) || 0;
  const unjustifiedAbsenceHours = currentStudent?.attendanceHistory?.filter(a => !a.justified)?.reduce((acc, curr) => acc + curr.hours, 0) || 0;

  
    const getAugmentedSubjects = () => {
    const trimSubjectsFromStudent = currentStudent?.trimesters?.[selectedTrim]?.subjects;
    let subjects = trimSubjectsFromStudent && trimSubjectsFromStudent.length > 0 
        ? trimSubjectsFromStudent.map(s => ({ ...s }))
        : (currentStudent?.subjects ? currentStudent.subjects.map(s => ({ ...s, average: 0, grades: [] })) : []);
    
  if (currentStudent?.class?.match(/(2nde|Seconde|2°|1ère|1ere|1er|1°|Première|Premiere|Terminale|Tle|T°)/i)) {
      subjects = subjects.filter(s => !s.name.includes('EDHC') && !s.name.includes('E.D.H.C'));
  }

  if (currentStudent?.class?.match(/(Tle A|T°A|TA|Terminale A)/i)) {
      subjects = subjects.filter(s => !s.name.includes('Physique'));
  }

    if (currentStudent?.class && (currentStudent.class.includes('4ème') || currentStudent.class.includes('3ème') || currentStudent.class?.match(/(2nde|Seconde|2°|1ère|1ere|1er|1°|Première|Premiere|Terminale|Tle|T°)/i))) {
      subjects = subjects.filter(s => s.name !== 'Allemand' && s.name !== 'Espagnol' && s.name !== 'L.V.2 (Allemand)' && s.name !== 'L.V.2 (Espagnol)');
      if (currentStudent.class.match(/(1ère D|1ere D|1°D|1D|Première D|Premiere D|Tle D|T°D|TD|Terminale D|TerminaleD)/i)) {
          subjects = subjects.filter(s => !s.name.includes('L.V.2'));
      } else if (!subjects.find(s => s.name.includes('L.V.2'))) {
          subjects.push({ name: 'L.V.2 (Allemand / Espagnol)', value: 10, average: 0, fill: '#10b981', grades: [] });
      }
    }

    if (currentStudent?.class?.match(/(1ère|1ere|1er|1°|Première|Premiere|Terminale|Tle)/i)) {
      if (!subjects.find(s => s.name.toLowerCase().includes('philosophie'))) {
          subjects.push({ name: 'Philosophie', value: 10, average: 0, fill: '#7c3aed', grades: [] });
      }
    }
    
    if (!subjects.find(s => s.name.toLowerCase().includes('informatique'))) {
        subjects.push({ name: 'Informatique', value: 10, average: 0, fill: '#475569', grades: [] });
    }
    if (!subjects.find(s => s.name.toLowerCase().includes('conduite'))) {
        subjects.push({ name: 'Conduite', value: 10, average: 0, fill: '#059669', grades: [] });
    }
    return subjects;

  };
  
  const augmentedSubjects = getAugmentedSubjects();

  const totalPoints = augmentedSubjects.reduce((acc, sub) => {
      const coef = getSubjectCoef(currentStudent?.class, sub.name);
      if (coef === 0) {
          const g = Number(sub.average || 0);
          return acc + (g > 10 ? g - 10 : 0);
      }
      return acc + (Number(sub.average || 0) * coef);
  }, 0);

  const totalCoef = augmentedSubjects.reduce((acc, sub) => acc + getSubjectCoef(currentStudent?.class, sub.name), 0);
  const calculatedAverage = totalCoef > 0 ? (totalPoints / totalCoef).toFixed(2) : '0.00';

  const classStudents = allStudents.filter(s => s.class === currentStudent?.class);
  const totalClassSize = classStudents.length;

  const computeStudentAverage = (student: Student) => {
      let augSubjects = student.subjects || [];
      if (student.trimesters && student.trimesters[selectedTrim]?.subjects) {
          augSubjects = student.trimesters[selectedTrim].subjects;
      } else {
          augSubjects = augSubjects.map(s => ({ ...s, average: 0, grades: [] }));
      }
      
      const pts = augSubjects.reduce((acc, sub) => {
          const coef = getSubjectCoef(student.class, sub.name);
          if (coef === 0) {
              const g = Number(sub.average || 0);
              return acc + (g > 10 ? g - 10 : 0);
          }
          return acc + (Number(sub.average || 0) * coef);
      }, 0);
      const cfs = augSubjects.reduce((acc, sub) => acc + getSubjectCoef(student.class, sub.name), 0);
      return cfs > 0 ? (pts / cfs) : 0;
  };

  const rankedStudents = classStudents.map(s => ({
      id: s.id,
      average: computeStudentAverage(s)
  })).sort((a, b) => b.average - a.average);

  const studentRank = rankedStudents.findIndex(s => s.id === currentStudent?.id) + 1;
  const minAverage = rankedStudents.length > 0 ? rankedStudents[rankedStudents.length - 1].average : 0;
  const maxAverage = rankedStudents.length > 0 ? rankedStudents[0].average : 0;
  const classAverage = rankedStudents.length > 0 ? rankedStudents.reduce((acc, s) => acc + s.average, 0) / rankedStudents.length : 0;

  const teachers = JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
  let isPrincipalForClass = false;
  if (currentUser?.role === 'teacher') {
      const teacherProfile = teachers.find((t: any) => 
         t.id == currentUser.id || (t.name && currentUser.name && t.name.toLowerCase() === currentUser.name.toLowerCase())
      );
      if (teacherProfile?.isPrincipal && teacherProfile.principalClasses?.includes(currentStudent?.class)) {
          isPrincipalForClass = true;
      }
  }
  const canEditAppreciation = currentUser?.accessLevel === 5 || currentUser?.accessLevel === 2 || isPrincipalForClass;
  const canEditDirectorSection = currentUser?.accessLevel === 5 || currentUser?.role === 'director';

  if (!currentStudent) return <div>Chargement...</div>;

  return (
    <>
    {/* MOBILE DASHBOARD CONTENT */}
    <div className="md:hidden flex flex-col h-full relative z-10 w-full bg-[#1C1B2E]">
       <WalletDashboard 
            readOnly={readOnly} 
            onNavigate={onNavigate} 
            student={currentStudent} 
            onDelete={readOnly || currentUser?.role === 'teacher' || !onDeleteStudent ? undefined : () => onDeleteStudent(currentStudent.id)}
            onUpdateStudent={onUpdateStudent}
            currentUser={currentUser}
            studentRank={studentRank}
            totalClassSize={totalClassSize}
            minAverage={minAverage}
            maxAverage={maxAverage}
            classAverage={classAverage}
            selectedTrimester={selectedTrim}
            onTrimesterChange={handleTrimSelect}
       />
    </div>

    {/* DESKTOP DASHBOARD CONTENT */}
    <div className="hidden md:flex flex-col h-full animate-in fade-in duration-300 relative print:hidden z-10 bg-[#BFDBFE] pt-8">
      {/* Header */}
      <div className="flex justify-between items-center mt-5 mb-8 px-8 shrink-0">
          <div>
              <h1 className="text-white text-[28px] font-bold tracking-tight">Dashboard</h1>
          </div>
          <div className="flex items-center space-x-3">
              {!readOnly && (
                  <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl border border-white/30 w-full md:w-96 text-white">
                    <Search className="text-white" size={20} />
                    <input 
                      type="text" 
                      placeholder="Rechercher..." 
                      className="bg-transparent border-none outline-none text-white placeholder-white/70 font-medium w-full"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
              )}
              {currentUser && (currentUser.role === 'educator' || currentUser.role === 'cashier' || currentUser.role === 'director' || currentUser.role === 'admin' || [2, 4, 5].includes(currentUser.accessLevel)) && (
                  <button 
                      onClick={() => window.print()}
                      title="Imprimer"
                      className="hidden md:flex w-10 h-10 rounded-full bg-white/40 items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors"
                  >
                      <FileText className="w-5 h-5 text-slate-900" strokeWidth={2} />
                  </button>
              )}
          </div>
      </div>

      <main className="flex-1 bg-white rounded-t-[40px] px-8 pt-8 pb-24 overflow-y-auto custom-scrollbar shadow-2xl relative">
        <div className="grid grid-cols-12 gap-6 md:gap-8 pb-8">
          
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-6 md:gap-8">
            <div className="flex-1 min-h-[300px] md:min-h-[350px]">
              <SpendsChart data={currentStudent.performance} overallAverage={calculatedAverage} />
            </div>

            <div className="w-full">
              <AnalyticsChart data={augmentedSubjects} gpa={3.8} totalPoints={totalPoints} totalCoef={totalCoef} selectedTrim={selectedTrim} onTrimChange={handleTrimSelect} />
            </div>

            <AppreciationCard rank={studentRank} totalSize={totalClassSize} canEdit={canEditAppreciation} />
            <MentionCard canEdit={canEditAppreciation} />
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <CreditCard 
                student={currentStudent} 
                onEdit={!readOnly && currentUser?.role !== 'teacher' ? handleEditClick : undefined} 
                onDelete={!readOnly && currentUser?.role !== 'teacher' && onDeleteStudent ? () => onDeleteStudent(currentStudent.id) : undefined}
            />
            
            {/* Absences Widget - Now Clickable with Real Data */}
            <div 
                onClick={() => setShowAbsenceModal(true)}
                className={`p-2 flex items-center justify-between cursor-pointer transition-all group border rounded-2xl ${unjustifiedAbsenceHours > 0 ? 'bg-red-50 border-red-100 hover:border-red-200' : 'bg-emerald-50 border-emerald-100 hover:border-emerald-200'}`}
            >
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${unjustifiedAbsenceHours > 0 ? 'bg-red-100 text-red-500' : 'bg-white text-emerald-500'}`}>
                        <Clock size={24} />
                    </div>
                    <div>
                        <h3 className={`font-bold text-lg ${unjustifiedAbsenceHours > 0 ? 'text-red-900' : 'text-emerald-900'}`}>Assiduité</h3>
                        <p className={`text-xs font-medium ${unjustifiedAbsenceHours > 0 ? 'text-red-500' : 'text-emerald-600'}`}>Cliquer pour voir le détail</p>
                    </div>
                </div>
                <div className={`text-2xl font-bold ${unjustifiedAbsenceHours > 0 ? 'text-red-500' : 'text-emerald-500'}`}>{totalAbsenceHours}h</div>
            </div>

            {/* Fournitures Scolaires Widget */}
            <div 
                onClick={() => setShowSuppliesModal(true)}
                className="p-3.5 flex items-center justify-between cursor-pointer transition-all group border border-sky-100 rounded-2xl bg-sky-50 hover:border-sky-200 hover:bg-sky-100/50 shadow-sm gap-2"
            >
                <div className="flex items-center gap-3 sm:gap-4 shrink-1 min-w-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">
                        <ShoppingBag size={24} />
                    </div>
                    <div className="min-w-0">
                        <h3 className="font-bold text-[14px] sm:text-lg text-slate-900 leading-tight truncate">Fournitures Scolaires</h3>
                        <p className="text-[11px] sm:text-xs font-medium text-sky-700 truncate">Fournitures ({currentStudent?.class})</p>
                    </div>
                </div>
                <span className="font-bold text-[10px] sm:text-xs bg-sky-600 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0">
                    Voir la liste
                </span>
            </div>

            <div className="flex-1 flex flex-col gap-4">
               <TransactionList
                    subjects={augmentedSubjects}
                    onSelectSubject={handleSelectSubject}
                   currentUser={currentUser}
                   studentClass={currentStudent.class}
               />
               <ClassResultsCard 
                   minAverage={minAverage} 
                   maxAverage={maxAverage} 
                   classAverage={classAverage} 
                   canEditDirectorSection={canEditDirectorSection}
               />
            </div>
          </div>
        </div>
      </main>

      {/* Edit Modal */}
      <AnimatePresence>
      {showEditModal && !readOnly && (
          <div className="fixed inset-0 z-[100] flex flex-col justify-end items-center">
              <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
                 onClick={() => setShowEditModal(false)}
              ></motion.div>
              <motion.div 
                 initial={{ y: "100%" }}
                 animate={{ y: 0 }}
                 exit={{ y: "100%" }}
                 transition={{ type: "spring", damping: 25, stiffness: 200 }}
                 className="bg-white rounded-t-[2.5rem] md:rounded-[2.5rem] p-6 md:p-8 pb-safe relative z-50 w-full max-h-[90vh] md:h-auto md:max-w-md shadow-2xl flex flex-col"
              >
                  <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 shrink-0 md:hidden" />
                  <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold text-gray-800">Modifier la Carte</h2>
                      <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={20}/></button>
                  </div>

                  <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2 pb-6">
                      <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1">Nom Complet</label>
                          <input 
                              type="text" 
                              value={editForm.name} 
                              onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 outline-none transition-all font-medium"
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1">École</label>
                          <input 
                              type="text" 
                              value={editForm.school} 
                              onChange={(e) => setEditForm({...editForm, school: e.target.value})}
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 outline-none transition-all font-medium"
                          />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Matricule</label>
                              <input 
                                  type="text" 
                                  value={editForm.matricule} 
                                  onChange={(e) => setEditForm({...editForm, matricule: e.target.value})}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 outline-none transition-all font-medium"
                              />
                          </div>
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Classe</label>
                              <input 
                                  type="text" 
                                  value={editForm.className} 
                                  onChange={(e) => setEditForm({...editForm, className: e.target.value})}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 outline-none transition-all font-medium"
                              />
                          </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Date de Naissance</label>
                              <input 
                                  type="text" 
                                  value={editForm.dob} 
                                  onChange={(e) => setEditForm({...editForm, dob: e.target.value})}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 outline-none transition-all font-medium"
                              />
                          </div>
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Lieu de Naissance</label>
                              <input 
                                  type="text" 
                                  value={editForm.birthPlace} 
                                  onChange={(e) => setEditForm({...editForm, birthPlace: e.target.value})}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 outline-none transition-all font-medium"
                              />
                          </div>
                      </div>
                      <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1">Téléphone Parent</label>
                          <input 
                              type="text" 
                              value={editForm.phone} 
                              onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 outline-none transition-all font-medium"
                          />
                      </div>
                  </div>
                  
                  <button 
                      onClick={handleSaveEdit} 
                      className="mt-2 w-full py-3.5 bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-xl font-bold transition-colors shadow-lg shadow-sky-200 shrink-0 flex items-center justify-center gap-2"
                  >
                      <Save size={18} />
                      Enregistrer
                  </button>
              </motion.div>
          </div>
      )}
      </AnimatePresence>

      {/* Grade Details Bottom Sheet */}
      <AnimatePresence>
      {selectedSubject && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end items-center">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
               onClick={() => setSelectedSubject(null)}
            ></motion.div>
            <motion.div 
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               exit={{ y: "100%" }}
               transition={{ type: "spring", damping: 25, stiffness: 200 }}
               className="bg-white rounded-t-[2.5rem] md:rounded-[2.5rem] md:mb-8 w-full md:max-w-2xl h-[85vh] md:h-auto md:max-h-[85vh] shadow-2xl relative flex flex-col p-6 pb-safe"
            >
                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 shrink-0 md:hidden" />
                <div className="flex justify-between items-center mb-6 shrink-0">
                    <h2 className="text-2xl font-bold">{selectedSubject.name}</h2>
                    <button onClick={() => setSelectedSubject(null)} className="p-2 hover:bg-gray-100 rounded-full"><X size={24}/></button>
                </div>

                <div className="flex justify-between items-center mb-4 shrink-0">
                    <h3 className="font-bold text-gray-800">Notes & Devoirs</h3>
                    {!readOnly && (
                        <button 
                            onClick={() => setShowAddGrade(!showAddGrade)}
                            className="text-xs font-bold bg-sky-50 text-sky-600 px-3 py-1.5 rounded-lg hover:bg-sky-600 hover:text-white transition-all flex items-center gap-1"
                        >
                            <Plus size={14} />
                            Nouvelle Note
                        </button>
                    )}
                </div>

                {/* Add Grade Form (Only if not ReadOnly) */}
                {showAddGrade && !readOnly && (
                    <div className="mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 animate-in slide-in-from-top-2 shrink-0">
                        <div className="flex flex-col gap-3">
                            {/* Styled Dropdown for Grade Type */}
                            <div className="relative">
                                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">Type d'évaluation</label>
                                <button
                                    type="button"
                                    onClick={() => setShowGradeTypeDropdown(!showGradeTypeDropdown)}
                                    className="w-full flex items-center justify-between bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 shadow-sm hover:border-sky-300 transition-colors"
                                >
                                    <span className="flex items-center gap-2">
                                        {newGradeForm.type === 'interrogation' ? (
                                            <>
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                                                <span>Interrogation (Sur {newGradeForm.interroMax || '20'})</span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block"></span>
                                                <span>Devoir (Coef {newGradeForm.coef || '1'})</span>
                                            </>
                                        )}
                                    </span>
                                    <ChevronDown size={16} className={`text-slate-400 transition-transform ${showGradeTypeDropdown ? 'rotate-180' : ''}`} />
                                </button>

                                {showGradeTypeDropdown && (
                                    <div className="absolute left-0 right-0 mt-1 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-50 animate-in fade-in slide-in-from-top-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setNewGradeForm({ ...newGradeForm, type: 'interrogation', coef: '1' });
                                                setShowGradeTypeDropdown(false);
                                            }}
                                            className={`w-full text-left px-4 py-2.5 hover:bg-slate-50 transition-colors flex items-center justify-between ${newGradeForm.type === 'interrogation' ? 'bg-sky-50/60 text-sky-700 font-bold' : 'text-slate-700 font-medium'}`}
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                                                <div>
                                                    <div className="text-xs font-bold">Interrogation</div>
                                                    <div className="text-[10px] text-slate-400 font-normal">Coefficient 1 automatique</div>
                                                </div>
                                            </div>
                                            {newGradeForm.type === 'interrogation' && <Check size={14} className="text-sky-600" />}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setNewGradeForm({ ...newGradeForm, type: 'devoir', coef: newGradeForm.coef || '2' });
                                                setShowGradeTypeDropdown(false);
                                            }}
                                            className={`w-full text-left px-4 py-2.5 hover:bg-slate-50 transition-colors flex items-center justify-between ${newGradeForm.type === 'devoir' ? 'bg-sky-50/60 text-sky-700 font-bold' : 'text-slate-700 font-medium'}`}
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-sky-500"></span>
                                                <div>
                                                    <div className="text-xs font-bold">Devoir</div>
                                                    <div className="text-[10px] text-slate-400 font-normal">Devoir surveillé / de synthèse</div>
                                                </div>
                                            </div>
                                            {newGradeForm.type === 'devoir' && <Check size={14} className="text-sky-600" />}
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Option selector if Interrogation is selected */}
                            {newGradeForm.type === 'interrogation' && (
                                <div className="bg-white p-2.5 rounded-xl border border-slate-200/70">
                                    <label className="text-[11px] font-bold text-slate-600 mb-1.5 block">Barème de l'interrogation :</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setNewGradeForm({ ...newGradeForm, interroMax: '10' })}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                                newGradeForm.interroMax === '10'
                                                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                            }`}
                                        >
                                            <span>Note sur 10 (/ 10)</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setNewGradeForm({ ...newGradeForm, interroMax: '20' })}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                                newGradeForm.interroMax === '20' || !newGradeForm.interroMax
                                                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                            }`}
                                        >
                                            <span>Note sur 20 (/ 20)</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Coefficient selector if Devoir is selected */}
                            {newGradeForm.type === 'devoir' && (
                                <div className="bg-white p-2.5 rounded-xl border border-slate-200/70">
                                    <label className="text-[11px] font-bold text-slate-600 mb-1.5 block">Multiplier le devoir par :</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setNewGradeForm({ ...newGradeForm, coef: '1' })}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                                newGradeForm.coef === '1'
                                                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                            }`}
                                        >
                                            <span>Multiplié par 1 (Coef 1)</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setNewGradeForm({ ...newGradeForm, coef: '2' })}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                                newGradeForm.coef === '2'
                                                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                            }`}
                                        >
                                            <span>Multiplié par 2 (Coef 2)</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Title and Score Inputs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <div>
                                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">Titre (optionnel)</label>
                                    <input
                                        placeholder={newGradeForm.type === 'interrogation' ? 'Interrogation N°1' : 'Devoir N°1'}
                                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                                        value={newGradeForm.title}
                                        onChange={e => setNewGradeForm({ ...newGradeForm, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">
                                        {newGradeForm.type === 'devoir' && newGradeForm.coef === '2'
                                            ? 'Note (sur 20 x2 = sur 40)'
                                            : newGradeForm.type === 'interrogation' && newGradeForm.interroMax === '10'
                                            ? 'Note sur 10'
                                            : 'Note sur 20'}
                                    </label>
                                    <input
                                        placeholder={
                                            newGradeForm.type === 'devoir' && newGradeForm.coef === '2'
                                                ? 'Note / 20 ou / 40'
                                                : newGradeForm.type === 'interrogation' && newGradeForm.interroMax === '10'
                                                ? 'Note / 10'
                                                : 'Note / 20'
                                        }
                                        type="number"
                                        min="0"
                                        max={
                                            newGradeForm.type === 'devoir' && newGradeForm.coef === '2'
                                                ? '40'
                                                : newGradeForm.type === 'interrogation' && newGradeForm.interroMax === '10'
                                                ? '10'
                                                : '20'
                                        }
                                        step="0.25"
                                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                                        value={newGradeForm.score}
                                        onChange={e => setNewGradeForm({ ...newGradeForm, score: e.target.value })}
                                    />
                                </div>
                            </div>

                            {gradeError && (
                                <p className="text-xs text-red-500 font-semibold">{gradeError}</p>
                            )}

                            <button
                                type="button"
                                onClick={handleAddGrade}
                                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5 rounded-xl shadow-md transition-colors text-xs mt-1"
                            >
                                Ajouter la note
                            </button>
                        </div>
                    </div>
                )}

                <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    {currentGrades.length === 0 ? (
                        <div className="text-center py-8 text-gray-500 text-sm">
                            Aucune note enregistrée.
                        </div>
                    ) : (
                        currentGrades.map((grade) => (
                            <div key={grade.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shrink-0 group">
                            {editingGradeId === grade.id ? (
                                <div className="flex items-center gap-2 w-full">
                                    <div className="flex flex-col gap-2 flex-1">
                                        <input className="p-2 text-sm rounded border border-gray-200" value={editGradeForm.title} onChange={e => setEditGradeForm({...editGradeForm, title: e.target.value})} />
                                        <input type="number" className="p-2 text-sm rounded border border-gray-200" value={editGradeForm.score} onChange={e => setEditGradeForm({...editGradeForm, score: e.target.value})} />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button onClick={handleSaveEditGrade} className="p-2 bg-sky-100 text-sky-600 rounded-lg hover:bg-sky-200 transition-colors">
                                            <Save size={16} />
                                        </button>
                                        <button onClick={() => setEditingGradeId(null)} className="p-2 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors">
                                            <X size={16} />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-gray-800">{grade.title}</span>
                                        <span className="text-xs text-gray-400">{grade.date}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        {grade.type === 'plus' || grade.isBonus || (grade.title && (grade.title.includes('Participation (+') || grade.title.includes('Bonus/Malus (+')) ) ? (
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-xl font-bold text-sm">
                                                +{grade.points || parseFloat(grade.title?.match(/\+([\d.]+)/)?.[1] || '1')} pt{(grade.points || 1) > 1 ? 's' : ''}
                                            </div>
                                        ) : grade.type === 'minus' || (grade.title && (grade.title.includes('Participation (-') || grade.title.includes('Bonus/Malus (-')) ) ? (
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 rounded-xl font-bold text-sm">
                                                -{grade.points || parseFloat(grade.title?.match(/-([\d.]+)/)?.[1] || '1')} pt{(grade.points || 1) > 1 ? 's' : ''}
                                            </div>
                                        ) : (
                                            <span className="text-lg font-bold text-sky-600">{grade.score}/{(grade as any).maxScore || (grade.coef === 2 ? 40 : 20)}</span>
                                        )}
                                        {!readOnly && (
                                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleEditGrade(grade)} className="p-1.5 text-gray-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">
                                                    <PenLine size={16} />
                                                </button>
                                                <button onClick={() => handleDeleteGrade(grade.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    ))
                )}
                </div>
                {!readOnly && (
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-2 shrink-0">
                        <button 
                            onClick={handleAddMinus}
                            className="flex items-center gap-1 text-sm font-semibold text-red-600 bg-red-50 px-4 py-2 rounded-xl hover:bg-red-100 whitespace-nowrap transition-colors"
                        >
                            <Minus size={16} /> Donner un -
                        </button>
                        <button 
                            onClick={handleAddBonus}
                            className="flex items-center gap-1 text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 whitespace-nowrap transition-colors"
                        >
                            <Plus size={16} /> Donner un +
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
      )}
      </AnimatePresence>

      {/* Absence Bottom Sheet - NOW SHOWS REAL HISTORY WITH SUBJECT/TIME */}
      <AnimatePresence>
      {showAbsenceModal && currentStudent && (
          <div className="fixed inset-0 z-[100] flex flex-col justify-end items-center">
              <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
                 onClick={() => setShowAbsenceModal(false)}
              ></motion.div>
              <motion.div 
                 initial={{ y: "100%" }}
                 animate={{ y: 0 }}
                 exit={{ y: "100%" }}
                 transition={{ type: "spring", damping: 25, stiffness: 200 }}
                 className="bg-white rounded-t-[2.5rem] md:rounded-[2.5rem] md:mb-8 w-full md:max-w-xl h-[85vh] md:h-auto md:max-h-[85vh] p-6 pb-safe relative shadow-2xl flex flex-col"
              >
                  <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 shrink-0 md:hidden" />
                  <div className="flex justify-between items-center mb-6 shrink-0">
                      <h2 className="text-xl font-bold text-gray-800">Historique d'Assiduité</h2>
                      <button onClick={() => setShowAbsenceModal(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={20}/></button>
                  </div>

                  <div className={`${unjustifiedAbsenceHours > 0 ? 'bg-red-50' : 'bg-emerald-50'} p-4 rounded-2xl flex items-center gap-4 mb-6 shrink-0`}>
                      <div className={`text-3xl font-black ${unjustifiedAbsenceHours > 0 ? 'text-red-500' : 'text-emerald-500'}`}>{totalAbsenceHours}h</div>
                      <div>
                          <p className={`font-bold ${unjustifiedAbsenceHours > 0 ? 'text-red-900' : 'text-emerald-900'}`}>Total d'absence</p>
                          <p className={`text-xs ${unjustifiedAbsenceHours > 0 ? 'text-red-700' : 'text-emerald-700'} opacity-80`}>Cumul sur l'année scolaire</p>
                      </div>
                  </div>

                  <div className="space-y-3 mt-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
                       {currentStudent.attendanceHistory && currentStudent.attendanceHistory.length > 0 ? (
                           currentStudent.attendanceHistory.map((record) => (
                               <div key={record.id} className="p-4 bg-gray-50 rounded-2xl flex justify-between items-center border border-gray-100 shrink-0">
                                   <div className="flex items-center gap-3">
                                       <div className={`p-3 rounded-xl flex items-center justify-center ${record.type === 'absent' ? 'bg-sky-100 text-[#0ea5e9]' : 'bg-orange-100 text-orange-500'}`}>
                                           {record.type === 'absent' ? <XCircle size={20}/> : <Clock size={20}/>}
                                       </div>
                                       <div>
                                           <p className="font-bold text-gray-800 text-sm">{record.type === 'absent' ? 'Absence' : 'Retard'}</p>
                                           <p className="text-xs text-gray-400 font-medium">{record.date}</p>
                                           
                                           {/* Display Subject and Time if available */}
                                           <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-500 bg-white px-2 py-0.5 rounded border border-gray-200 w-fit">
                                               <BookOpen size={10} />
                                               <span>{record.subject || 'Matière non spécifiée'} • {record.timeSlot || 'Heure non spécifiée'}</span>
                                           </div>
                                       </div>
                                   </div>
                                   <div className="text-right">
                                       <span className="font-black text-gray-800 block text-lg">{record.hours}h</span>
                                       <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${record.justified ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-red-50 border-red-200 text-red-600'}`}>
                                           {record.justified ? 'Justifié' : 'Non justifié'}
                                       </span>
                                   </div>
                               </div>
                           ))
                       ) : (
                           <div className="text-center py-12 text-gray-300 shrink-0">
                               <CheckCircle size={48} className="mx-auto mb-2 opacity-20"/>
                               <p className="font-medium">Aucune absence ou retard.</p>
                               <p className="text-xs mt-1">L'élève est exemplaire !</p>
                           </div>
                       )}
                  </div>
                  
                  <button onClick={() => setShowAbsenceModal(false)} className="mt-6 w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-colors shrink-0">Fermer</button>
              </motion.div>
          </div>
      )}
      </AnimatePresence>

      {/* Grade Error Modal */}
      <AnimatePresence>
        {gradeError && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setGradeError(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-2xl z-10 w-full max-w-sm text-center flex flex-col items-center relative overflow-hidden"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                  <AlertOctagon size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Erreur</h3>
              <p className="text-gray-500 mb-8 font-medium">
                  {gradeError}
              </p>
              <button
                onClick={() => setGradeError(null)}
                className="w-full py-3.5 rounded-2xl font-bold bg-sky-600 text-white hover:bg-sky-700 transition-colors shadow-lg shadow-sky-200"
              >
                Compris
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bonus/Minus Confirmation Modal */}
      <AnimatePresence>
        {bonusMinusConfig.isOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setBonusMinusConfig(prev => ({ ...prev, isOpen: false }))}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl z-10 w-full max-w-md text-center flex flex-col relative overflow-hidden"
            >
              <div className={`w-14 h-14 ${bonusMinusConfig.type === 'plus' ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner`}>
                  {bonusMinusConfig.type === 'plus' ? <Plus size={28} /> : <Minus size={28} />}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                  Donner un {bonusMinusConfig.type === 'plus' ? 'Bonus (+)' : 'Malus (-)'}
              </h3>

              {bonusMinusConfig.step === 'target' ? (
                <div className="mt-2 text-left">
                  <p className="text-gray-500 mb-4 text-center font-medium text-sm">
                    Où souhaitez-vous appliquer ce {bonusMinusConfig.type === 'plus' ? 'bonus' : 'malus'} ?
                  </p>

                  <div className="space-y-3 mb-6">
                    <button
                      onClick={() => setBonusMinusConfig(prev => ({ ...prev, target: 'moyenne', step: 'value' }))}
                      className="w-full p-4 rounded-2xl border-2 border-gray-100 hover:border-sky-500 bg-gray-50 hover:bg-sky-50/50 transition-all flex items-start gap-3 text-left group"
                    >
                      <div className="p-2.5 rounded-xl bg-sky-100 text-sky-600 group-hover:scale-110 transition-transform">
                        <TrendingUp size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-800 text-sm">Sur la moyenne</span>
                          <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 bg-sky-100 text-sky-700 rounded-md">Moyenne</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                          S'ajoute ou se retire directement sur la moyenne de la matière.
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={() => setBonusMinusConfig(prev => ({ ...prev, target: 'note', step: 'value' }))}
                      className="w-full p-4 rounded-2xl border-2 border-gray-100 hover:border-purple-500 bg-gray-50 hover:bg-purple-50/50 transition-all flex items-start gap-3 text-left group"
                    >
                      <div className="p-2.5 rounded-xl bg-purple-100 text-purple-600 group-hover:scale-110 transition-transform">
                        <FileText size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-800 text-sm">Note / Devoir Bonus</span>
                          <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 bg-purple-100 text-purple-700 rounded-md">Devoir</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                          Compté comme une évaluation / note de participation dans la liste.
                        </p>
                      </div>
                    </button>
                  </div>

                  <button
                    onClick={() => setBonusMinusConfig(prev => ({ ...prev, isOpen: false }))}
                    className="w-full py-3 rounded-2xl font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors text-sm"
                  >
                    Annuler
                  </button>
                </div>
              ) : (
                <div className="mt-2 text-left">
                  <div className="flex items-center justify-between bg-gray-100 px-3 py-1.5 rounded-xl mb-4 text-xs">
                    <span className="font-medium text-gray-600">
                      Option : <strong className="text-gray-900">{bonusMinusConfig.target === 'moyenne' ? 'Sur la moyenne' : 'Note / Devoir Bonus'}</strong>
                    </span>
                    <button 
                      onClick={() => setBonusMinusConfig(prev => ({ ...prev, step: 'target' }))}
                      className="text-sky-600 hover:underline font-bold text-[11px]"
                    >
                      Changer
                    </button>
                  </div>

                  <p className="text-gray-500 mb-3 text-center font-medium text-xs sm:text-sm">
                    Combien de points voulez-vous {bonusMinusConfig.type === 'plus' ? 'ajouter' : 'retirer'} ?
                  </p>

                  <div className="grid grid-cols-5 gap-1.5 mb-4">
                    {['0.5', '1', '1.5', '2', '3'].map((pts) => (
                      <button
                        key={pts}
                        onClick={() => setBonusMinusConfig(prev => ({ ...prev, value: pts }))}
                        className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                          bonusMinusConfig.value === pts
                            ? bonusMinusConfig.type === 'plus' 
                              ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                              : 'bg-red-500 text-white border-red-500 shadow-sm'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {bonusMinusConfig.type === 'plus' ? '+' : '-'}{pts}
                      </button>
                    ))}
                  </div>

                  <div className="mb-5">
                    <input 
                      type="number" 
                      value={bonusMinusConfig.value}
                      onChange={(e) => setBonusMinusConfig(prev => ({ ...prev, value: e.target.value }))}
                      className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-2xl font-bold text-center focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                      min="0.25"
                      step="0.25"
                      placeholder="Nombre de points"
                    />
                  </div>

                  <div className="flex w-full gap-2.5">
                    <button
                      onClick={() => setBonusMinusConfig(prev => ({ ...prev, step: 'target' }))}
                      className="flex-1 py-3 rounded-2xl font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors text-sm"
                    >
                      Retour
                    </button>
                    <button
                      onClick={confirmBonusMinus}
                      className={`flex-1 py-3 rounded-2xl font-bold text-white transition-colors shadow-lg text-sm ${
                        bonusMinusConfig.type === 'plus' 
                          ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200' 
                          : 'bg-red-500 hover:bg-red-600 shadow-red-200'
                      }`}
                    >
                      Confirmer ({bonusMinusConfig.type === 'plus' ? '+' : '-'}{bonusMinusConfig.value || '0'} pt)
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Grade Confirmation Modal */}
      <AnimatePresence>
        {gradeToDelete !== null && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setGradeToDelete(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-2xl z-10 w-full max-w-sm text-center flex flex-col items-center relative overflow-hidden"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                  <Trash2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Supprimer la note ?</h3>
              <p className="text-gray-500 mb-8 font-medium">
                  Êtes-vous sûr de vouloir supprimer cette note ? La moyenne sera recalculée.
              </p>
              <div className="flex w-full gap-3">
                <button
                  onClick={() => setGradeToDelete(null)}
                  className="flex-1 py-3.5 rounded-2xl font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmDeleteGrade}
                  className="flex-1 py-3.5 rounded-2xl font-bold bg-red-500 text-white hover:bg-red-600 transition-colors shadow-lg shadow-red-200"
                >
                  Supprimer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <StudentSuppliesModal
        isOpen={showSuppliesModal}
        onClose={() => setShowSuppliesModal(false)}
        className={currentStudent?.class || 'Seconde C1'}
        studentId={currentStudent?.id || 'default'}
        studentName={currentStudent?.name}
      />
    </div>
    </>
  );
};
