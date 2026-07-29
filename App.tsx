import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { StudentsPage } from './components/StudentsPage';
import { TeachersPage } from './components/TeachersPage';
import { ClassesPage } from './components/ClassesPage';
import { SchedulePage } from './components/SchedulePage';
import { SettingsPage } from './components/SettingsPage';
import { RegistrationPage } from './components/RegistrationPage';
import { InsightsPage } from './components/InsightsPage';
import { CommunicationPage } from './components/CommunicationPage';
import { AnnouncementsPage } from './components/AnnouncementsPage';
import { LoginPage } from './components/LoginPage';
import { BottomNavigation } from './components/BottomNavigation';
import { Student, Teacher, User, AttendanceRecord } from './types';
import { mockStudents, mockTeachers } from './data/mockData';
import { Settings, School, Lock } from 'lucide-react';
import { initCapacitorImmersive } from './src/utils/capacitor';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedStudentToAnalyze, setSelectedStudentToAnalyze] = useState<Student | null>(null);
  
  // --- REAL DATA PERSISTENCE & TRIMESTER AVERAGES ---
  const [selectedTrimester, setSelectedTrimester] = useState<string>('1er trim');
  
  const [trimesterAverages, setTrimesterAverages] = useState<Record<string, Record<string, number>>>(() => {
      const saved = localStorage.getItem('school_db_trimester_averages');
      if (saved) {
          try {
              return JSON.parse(saved);
          } catch (e) {
              return {};
          }
      }
      return {};
  });

  const [students, setStudents] = useState<Student[]>(() => {
      const savedStudents = localStorage.getItem('school_db_students');
      if (savedStudents) {
          const parsed = JSON.parse(savedStudents);
          const filtered = parsed.filter((s: any) => !s.id || (!s.id.toString().startsWith('gen-') && !s.id.toString().startsWith('fin-') && !s.id.toString().startsWith('filler-')));
          return filtered.map((s: any) => ({
              ...s,
              performance: s.performance || [],
              subjects: (s.subjects || []).map((sub: any) => {
                  let filteredGrades = sub.grades;
                  if (Array.isArray(filteredGrades)) {
                      filteredGrades = filteredGrades.filter((g: any) => typeof g.id === 'string');
                  }
                  return { ...sub, grades: filteredGrades };
              })
          }));
      }
      return mockStudents;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
      const savedTeachers = localStorage.getItem('school_db_teachers');
      if (savedTeachers) {
          return JSON.parse(savedTeachers);
      }
      return mockTeachers;
  });

  useEffect(() => {
      localStorage.setItem('school_db_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
      localStorage.setItem('school_db_trimester_averages', JSON.stringify(trimesterAverages));
  }, [trimesterAverages]);

  useEffect(() => {
      initCapacitorImmersive();
  }, []);

  const handleAnalyzeStudent = (student: Student) => {
    setSelectedStudentToAnalyze(student);
    setActivePage('dashboard');
  };

  const handleNavigate = (page: string) => {
      setActivePage(page);
      if (page === 'dashboard') setSelectedStudentToAnalyze(null);
  };

  const handleAddStudent = (newStudent: Student) => {
      setStudents(prev => [newStudent, ...prev]); 
  };

  const handleAddTeacher = (newTeacher: Teacher) => {
      setTeachers(prev => [newTeacher, ...prev]); 
  };

  // Updated handler for detailed attendance with SUBJECT and TIME context
  const handleUpdateAttendance = (
      updates: { id: string; type: 'absent' | 'late'; hours: number }[],
      context?: { subject: string; time: string }
  ) => {
    setStudents(prevStudents => {
      return prevStudents.map(student => {
        const update = updates.find(u => u.id === student.id);
        if (update) {
            const newRecord: AttendanceRecord = {
                id: Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9),
                date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
                type: update.type,
                hours: update.hours,
                justified: false,
                subject: context?.subject, // Save Subject
                timeSlot: context?.time    // Save Time Slot
            };
            return {
                ...student,
                absences: student.absences + update.hours,
                attendanceHistory: [newRecord, ...(student.attendanceHistory || [])]
            };
        }
        return student;
      });
    });
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
      if (updatedStudent.trimesters) {
          setTrimesterAverages(prev => {
              const studentTrims = prev[updatedStudent.id] || {};
              const newTrims = { ...studentTrims };
              Object.entries(updatedStudent.trimesters || {}).forEach(([trimKey, trimVal]) => {
                  if (typeof trimVal?.average === 'number') {
                      newTrims[trimKey] = trimVal.average;
                  }
              });
              return {
                  ...prev,
                  [updatedStudent.id]: newTrims
              };
          });
      }

      setStudents(prevStudents => {
          return prevStudents.map(student => 
              student.id === updatedStudent.id ? updatedStudent : student
          );
      });
      if (selectedStudentToAnalyze?.id === updatedStudent.id) {
          setSelectedStudentToAnalyze(updatedStudent);
      }
  };

  const handleDeleteStudent = (studentId: string) => {
      setStudents(prevStudents => prevStudents.filter(student => student.id !== studentId));
      if (selectedStudentToAnalyze?.id === studentId) {
          setSelectedStudentToAnalyze(null);
          handleNavigate('students');
      }
  };

  const handleLogin = (user: User) => {
      setCurrentUser(user);
      
      // Auto-create student record if they are a student/parent and don't exist yet
      if (user.role === 'student' || user.role === 'parent') {
          setStudents(prev => {
              const exists = prev.find(s => s.studentId === user.matricule || s.name.toLowerCase() === user.name.toLowerCase());
              if (exists) return prev;
              
              // Create a fresh student record based on user registration info
              const newStudent: Student = {
                  id: `student-${Date.now()}`,
                  name: user.name,
                  class: user.assignedClass || 'Non Assigné',
                  photoUrl: user.photo || `https://i.pravatar.cc/150?u=${Date.now()}`,
                  studentId: user.matricule || `STU-${Math.floor(1000 + Math.random() * 9000)}`,
                  parentPhone: user.parentPhone || '',
                  birthDate: user.birthDate || '',
                  absences: 0,
                  assignedStatus: (user.assignedStatus as 'affecte' | 'non_affecte') || 'affecte',
                  attendanceHistory: [],
                  performance: [
                      { name: 'Sep', studentScore: 0, classAverage: 0 },
                      { name: 'Oct', studentScore: 0, classAverage: 0 },
                      { name: 'Nov', studentScore: 0, classAverage: 0 },
                      { name: 'Dec', studentScore: 0, classAverage: 0 },
                  ],
                  subjects: [
                      { name: 'Mathématiques', value: 20, average: 0, fill: '#3b82f6', grades: [] },
                      { name: 'Français', value: 15, average: 0, fill: '#a855f7', grades: [] },
                      { name: 'Anglais', value: 15, average: 0, fill: '#f43f5e', grades: [] },
                      { name: 'Histoire-Geo', value: 10, average: 0, fill: '#22d3ee', grades: [] }
                  ],
                  activities: []
              };
              return [newStudent, ...prev];
          });
      }
  };

  const handleLogout = () => {
      setCurrentUser(null);
      setActivePage('dashboard');
  };

  // --- ACCESS CONTROL LOGIC ---
  const getPagePermission = (page: string, level: number, role?: string): boolean => {
      if (level === 5) return true; // Director/Admin sees everything
      
      switch(page) {
          case 'dashboard': return level >= 1;
          case 'announcements': return level >= 1; // Available for all levels (Students, Parents, Teachers, Admin)
          case 'students': return level >= 2; // Educator +
          case 'teachers': return level >= 1; // Level 1 (Élève/Parent) + Educator/Director
          case 'classes': return level >= 1; // Level 1 (Élève/Parent) + Educator/Director
          case 'schedule': return level >= 1; // Everyone (Students see theirs)
          case 'communication': return level >= 2 && role !== 'teacher'; // Not for teacher
          case 'registration': return level >= 2 && role !== 'teacher'; // Not for teacher
          case 'insights': return level >= 4; // Cashier/Admin
          case 'settings': return true;
          default: return true;
      }
  };

  if (!currentUser) {
      return (
        <AnimatePresence mode="wait">
          <motion.div 
            key="login-page"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="min-h-screen w-full"
          >
            <LoginPage onLogin={handleLogin} />
          </motion.div>
        </AnimatePresence>
      );
  }

  const isAllowed = getPagePermission(activePage, currentUser.accessLevel, currentUser.role);

  const getPreSelectedStudent = () => {
      if (currentUser?.role === 'student' || currentUser?.role === 'parent') {
          // Find student by matricule or name
          let student = students.find(s => s.studentId === currentUser.matricule);
          if (!student) {
              student = students.find(s => s.name.toLowerCase() === currentUser.name.toLowerCase());
          }
          return student || null;
      }
      return selectedStudentToAnalyze;
  };

  const getStudentClass = () => {
    if (currentUser?.assignedClass) return currentUser.assignedClass;
    if (currentUser?.role === 'student' || currentUser?.role === 'parent' || currentUser?.accessLevel === 1) {
      let student = students.find(s => s.studentId === currentUser.matricule);
      if (!student) {
        student = students.find(s => s.name.toLowerCase() === currentUser.name.toLowerCase());
      }
      if (student) return student.class;
    }
    return undefined;
  };

  const restrictedClass = (currentUser?.role === 'student' || currentUser?.role === 'parent' || currentUser?.accessLevel === 1) ? (getStudentClass() || '6ème 1') : undefined;

  const canEditData = currentUser.accessLevel === 5 || currentUser.accessLevel === 2 || currentUser.role === 'director' || currentUser.role === 'educator';
  const isReadOnly = !canEditData;

  return (
    <div className="flex h-screen bg-[#BFDBFE] font-sans overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={handleNavigate} userRole={currentUser.role} userLevel={currentUser.accessLevel} />
      
      <main className="flex-1 flex flex-col relative h-full overflow-hidden w-full bg-white md:rounded-tl-[2.5rem] shadow-[-10px_0_20px_-10px_rgba(0,0,0,0.1)]">
        <AnimatePresence mode="wait" initial={false}>
          {isAllowed ? (
              <motion.div 
                key={activePage}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 flex flex-col overflow-hidden relative pb-0 h-full w-full"
              >
                  {activePage === 'dashboard' && (
                      <Dashboard 
                          preSelectedStudent={getPreSelectedStudent()} 
                          allStudents={students}
                          onUpdateStudent={handleUpdateStudent}
                          onDeleteStudent={handleDeleteStudent}
                          readOnly={isReadOnly}
                          onNavigate={handleNavigate}
                          currentUser={currentUser}
                          selectedTrimester={selectedTrimester}
                          onTrimesterChange={setSelectedTrimester}
                          trimesterAverages={trimesterAverages}
                      />
                  )}
                  {activePage === 'students' && (
                      <StudentsPage 
                          students={students} 
                          onUpdateAttendance={handleUpdateAttendance}
                          readOnly={isReadOnly}
                          onNavigate={handleNavigate}
                          currentUser={currentUser}
                      />
                  )}
                  {activePage === 'teachers' && <TeachersPage teachers={teachers} currentUser={currentUser} restrictedClass={restrictedClass} allStudents={students} />}
                  {activePage === 'classes' && <ClassesPage onAnalyzeStudent={handleAnalyzeStudent} allStudents={students} readOnly={isReadOnly} restrictedClass={restrictedClass} currentUser={currentUser} />}
                  {activePage === 'schedule' && <SchedulePage readOnly={isReadOnly} restrictedClass={restrictedClass} currentUser={currentUser} onNavigate={handleNavigate} />}
                  {activePage === 'announcements' && <AnnouncementsPage currentUser={currentUser} onNavigate={handleNavigate} />}
                  {activePage === 'settings' && <SettingsPage onLogout={handleLogout} />}
                  {activePage === 'registration' && <RegistrationPage onAddStudent={handleAddStudent} onAddTeacher={handleAddTeacher} currentUserLevel={currentUser.accessLevel} onNavigate={handleNavigate} />}
                  {activePage === 'insights' && <InsightsPage currentUser={currentUser} allStudents={students} />}
                  {activePage === 'communication' && <CommunicationPage students={students} />}
              </motion.div>
          ) : (
              <motion.div 
                key="restricted"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 pb-[100px]"
              >
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Lock size={40} />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Accès Restreint</h2>
                  <p className="text-center max-w-md">
                      Votre niveau d'accréditation (Niveau {currentUser.accessLevel}) ne vous permet pas d'accéder à cette section.
                  </p>
                  <button onClick={() => setActivePage('dashboard')} className="mt-6 px-6 py-2 bg-sky-600 text-white rounded-xl font-bold">
                      Retour au Dashboard
                  </button>
              </motion.div>
          )}
        </AnimatePresence>

        <BottomNavigation activePage={activePage} onNavigate={handleNavigate} />
      </main>
    </div>
  );
};

export default App;