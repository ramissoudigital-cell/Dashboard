import { Student, Teacher, ClassItem } from '../types';

export const mockTeachers: Teacher[] = [
  { id: 1, name: 'Sarah Dubois', subject: 'Mathématiques', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', email: 's.dubois@ecole.edu', isPrincipal: true, principalClasses: ['6ème 1', '6ème 2'] },
  { id: 2, name: 'Julien Roux', subject: 'Physique-Chimie', photo: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=150&q=80', email: 'j.roux@ecole.edu', isPrincipal: true, principalClasses: ['3ème 1'] },
  { id: 3, name: 'Émilie Petit', subject: 'Histoire-Géo', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80', email: 'e.petit@ecole.edu' },
  { id: 4, name: 'Michel Brun', subject: 'EPS', photo: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=150&q=80', email: 'm.brun@ecole.edu' },
  { id: 5, name: 'Jessica Tessier', subject: 'Français', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', email: 'j.tessier@ecole.edu' },
  { id: 6, name: 'David Legrand', subject: 'Informatique', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80', email: 'd.legrand@ecole.edu' },
];

export const mockClasses: ClassItem[] = [
  // Collège - 6ème
  { id: 1, name: '6ème 1', code: '6ème 1', students: 45, time: '07:30 - 13:30', color: 'bg-sky-100 text-sky-600' },
  { id: 2, name: '6ème 2', code: '6ème 2', students: 42, time: '07:30 - 13:30', color: 'bg-sky-100 text-sky-600' },
  
  // Collège - 5ème
  { id: 3, name: '5ème 1', code: '5ème 1', students: 40, time: '07:30 - 13:30', color: 'bg-yellow-100 text-yellow-600' },
  { id: 4, name: '5ème 2', code: '5ème 2', students: 43, time: '07:30 - 13:30', color: 'bg-yellow-100 text-yellow-600' },

  // Collège - 4ème
  { id: 5, name: '4ème 1', code: '4ème 1', students: 38, time: '07:30 - 13:30', color: 'bg-cyan-100 text-cyan-600' },
  { id: 6, name: '4ème 2', code: '4ème 2', students: 39, time: '07:30 - 13:30', color: 'bg-cyan-100 text-cyan-600' },

  // Collège - 3ème
  { id: 7, name: '3ème 1', code: '3ème 1', students: 35, time: '07:30 - 13:30', color: 'bg-purple-100 text-purple-600' },
  { id: 8, name: '3ème 2', code: '3ème 2', students: 36, time: '07:30 - 13:30', color: 'bg-purple-100 text-purple-600' },

  // Lycée - Seconde
  { id: 9, name: 'Seconde C1', code: '2nde C1', students: 34, time: '07:30 - 17:00', color: 'bg-pink-100 text-pink-600' },
  { id: 10, name: 'Seconde C2', code: '2nde C2', students: 32, time: '07:30 - 17:00', color: 'bg-pink-100 text-pink-600' },
  { id: 11, name: 'Seconde A1', code: '2nde A1', students: 38, time: '07:30 - 17:00', color: 'bg-orange-100 text-orange-600' },
  { id: 12, name: 'Seconde A2', code: '2nde A2', students: 37, time: '07:30 - 17:00', color: 'bg-orange-100 text-orange-600' },

  // Lycée - Première
  { id: 13, name: 'Première D1', code: '1ère D1', students: 30, time: '07:30 - 18:00', color: 'bg-indigo-100 text-indigo-600' },
  { id: 14, name: 'Première D2', code: '1ère D2', students: 31, time: '07:30 - 18:00', color: 'bg-indigo-100 text-indigo-600' },
  { id: 15, name: 'Première A1', code: '1ère A1', students: 33, time: '07:30 - 18:00', color: 'bg-teal-100 text-teal-600' },
  { id: 16, name: 'Première A2', code: '1ère A2', students: 32, time: '07:30 - 18:00', color: 'bg-teal-100 text-teal-600' },

  // Lycée - Terminale
  { id: 17, name: 'Terminale D1', code: 'Tle D1', students: 28, time: '07:30 - 18:00', color: 'bg-rose-100 text-rose-600' },
  { id: 18, name: 'Terminale D2', code: 'Tle D2', students: 29, time: '07:30 - 18:00', color: 'bg-rose-100 text-rose-600' },
  { id: 19, name: 'Terminale A1', code: 'Tle A1', students: 30, time: '07:30 - 18:00', color: 'bg-emerald-100 text-emerald-600' },
  { id: 20, name: 'Terminale A2', code: 'Tle A2', students: 31, time: '07:30 - 18:00', color: 'bg-emerald-100 text-emerald-600' },
];

// Helper to generate a large list of students to simulate a real database
const generateBulkStudents = (count: number): Student[] => {
  const firstNames = ['Lucas', 'Léa', 'Enzo', 'Manon', 'Louis', 'Chloé', 'Gabriel', 'Julie', 'Adam', 'Sarah', 'Kofi', 'Awa', 'Moussa', 'Fatou', 'Yao', 'Aminata', 'Kouassi', 'Grace'];
  const lastNames = ['Kone', 'Toure', 'Kouame', 'Diop', 'Traore', 'Bakayoko', 'Coulibaly', 'Ouattara', 'Cisse', 'Fofana', 'Diallo', 'Soro'];
  
  const students: Student[] = [];
  const classNames = mockClasses.map(c => c.name);

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const className = classNames[i % classNames.length]; // Distribute evenly among classes
    
    // Random performance data
    const average = 8 + Math.random() * 10;
    
      const classNameLower = className.toLowerCase();
      const isSeniorClass = classNameLower.includes('première') || classNameLower.includes('premiere') || classNameLower.includes('terminal');
      
      const baseSubjects = [
        { name: 'Mathématiques', value: 20, average: 0, fill: '#3b82f6' },
        { name: 'Physique-Chimie', value: 15, average: 0, fill: '#fbbf24' },
        { name: 'SVT', value: 15, average: 0, fill: '#4ade80' },
        { name: 'Français', value: 15, average: 0, fill: '#a855f7' },
        { name: 'Histoire-Geo', value: 10, average: 0, fill: '#22d3ee' },
        { name: 'Anglais', value: 10, average: 0, fill: '#f43f5e' },
        { name: 'EDHC', value: 5, average: 0, fill: '#f97316' },
        { name: 'EPS', value: 10, average: 0, fill: '#f472b6' }
      ];

      if (isSeniorClass) {
          baseSubjects.push({ name: 'Philosophie', value: 15, average: 0, fill: '#7c3aed' });
      }

    students.push({
      id: `gen-${i}`,
      name: `${firstName} ${lastName}`,
      class: className,
      photoUrl: `https://i.pravatar.cc/150?u=${i + 100}`,
      studentId: `2024-${className.substring(0,3).toUpperCase()}-${1000 + i}`,
      parentPhone: `07${Math.floor(10000000 + Math.random() * 90000000)}`, // Realistic IVC fake number
      birthDate: `01/01/${2005 + Math.floor(Math.random() * 5)}`,
      absences: Math.random() > 0.7 ? Math.floor(Math.random() * 10) : 0, // 30% have absences
      assignedStatus: i % 4 === 1 ? 'non_affecte' : 'affecte',
      attendanceHistory: [],
      performance: [
            { name: 'Sep', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Oct', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Nov', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Déc', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Jan', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Fév', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Mar', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Avr', studentScore: 10 + Math.random() * 5, classAverage: 0 },
            { name: 'Mai', studentScore: 10 + Math.random() * 5, classAverage: 0 }
        ],
        subjects: baseSubjects,
      activities: []
    });
  }
  return students;
};

// Base manual students (High detail)
const manualStudents: Student[] = [
  {
    id: '1',
    name: 'Alice Martin',
    class: 'Seconde C1',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    studentId: '2023-MAT-0012',
    parentPhone: '07 08 09 10 11',
    birthDate: '14 Mai 2008',
    absences: 4,
    assignedStatus: 'affecte',
    attendanceHistory: [
        { id: 'att-1', date: '20 Oct 2023', type: 'absent', hours: 2, justified: false },
        { id: 'att-2', date: '15 Oct 2023', type: 'late', hours: 1, justified: true }
    ],
    performance: [
      { name: 'Sep', studentScore: 16, classAverage: 0 },
      { name: 'Oct', studentScore: 15, classAverage: 0 },
      { name: 'Nov', studentScore: 18, classAverage: 0 },
      { name: 'Dec', studentScore: 17, classAverage: 0 },
      { name: 'Jan', studentScore: 19, classAverage: 0 },
      { name: 'Fév', studentScore: 18, classAverage: 0 },
      { name: 'Mar', studentScore: 17, classAverage: 0 },
    ],
    subjects: [
      { name: 'Mathématiques', value: 30, average: 0, fill: '#3b82f6' }, 
      { name: 'Physique-Chimie', value: 20, average: 0, fill: '#fbbf24' },
      { name: 'SVT', value: 15, average: 0, fill: '#4ade80' },
      { name: 'Anglais', value: 15, average: 0, fill: '#f43f5e' },
      { name: 'Informatique', value: 10, average: 0, fill: '#475569' },
      { name: 'Français', value: 10, average: 0, fill: '#a855f7' }, 
    ],
    activities: [
      { id: '1', name: 'Examen Math', date: 'Aujourd\'hui, 10:00', amount: '18/20', type: 'positive', icon: 'exam', categoryColor: 'bg-indigo-50 text-indigo-600' },
      { id: '2', name: 'Retard Bibliothèque', date: 'Hier, 14:00', amount: '-2 pts', type: 'negative', icon: 'alert', categoryColor: 'bg-indigo-50 text-indigo-600' },
      { id: '3', name: 'Projet Sciences', date: '24 Oct 2023', amount: 'Rendu', type: 'positive', icon: 'complete', categoryColor: 'bg-indigo-50 text-indigo-600' },
      { id: '4', name: 'Absence', date: '20 Oct 2023', amount: '2h', type: 'negative', icon: 'attendance', categoryColor: 'bg-sky-50 text-sky-600' },
    ]
  },
  {
    id: '2',
    name: 'Jean Dupont',
    class: '6ème 1',
    photoUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    studentId: '2024-SCI-0892',
    parentPhone: '01 02 03 04 05',
    birthDate: '22 Aout 2009',
    absences: 12,
    assignedStatus: 'non_affecte',
    attendanceHistory: [],
    performance: [
      { name: 'Sep', studentScore: 12, classAverage: 0 },
      { name: 'Oct', studentScore: 13, classAverage: 0 },
      { name: 'Nov', studentScore: 13.5, classAverage: 0 },
      { name: 'Dec', studentScore: 11, classAverage: 0 },
      { name: 'Jan', studentScore: 14, classAverage: 0 },
      { name: 'Fév', studentScore: 14.5, classAverage: 0 },
      { name: 'Mar', studentScore: 15, classAverage: 0 },
    ],
    subjects: [
      { name: 'Mathématiques', value: 20, average: 0, fill: '#3b82f6' }, 
      { name: 'Français', value: 20, average: 0, fill: '#a855f7' }, 
      { name: 'Histoire-Geo', value: 15, average: 0, fill: '#22d3ee' }, 
      { name: 'Anglais', value: 15, average: 0, fill: '#f43f5e' },
      { name: 'EDHC', value: 10, average: 0, fill: '#f97316' },
      { name: 'SVT', value: 10, average: 0, fill: '#4ade80' },
      { name: 'EPS', value: 10, average: 0, fill: '#f472b6' }, 
    ],
    activities: [
      { id: '1', name: 'Dissertation Hist', date: 'Aujourd\'hui, 09:00', amount: '13/20', type: 'positive', icon: 'grade', categoryColor: 'bg-indigo-50 text-indigo-600' },
      { id: '2', name: 'Sport', date: 'Lundi, 11:00', amount: 'Présent', type: 'neutral', icon: 'complete', categoryColor: 'bg-indigo-50 text-indigo-600' },
      { id: '3', name: 'Cantine', date: '15 Oct 2023', amount: 'Payé', type: 'positive', icon: 'alert', categoryColor: 'bg-indigo-50 text-indigo-600' },
    ]
  },
   {
    id: '3',
    name: 'Emma Bertrand',
    class: 'Terminale D1',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    studentId: '2023-ART-5510',
    parentPhone: '05 06 07 08 09',
    birthDate: '03 Fév 2006',
    absences: 0,
    assignedStatus: 'affecte',
    attendanceHistory: [],
    performance: [
      { name: 'Sep', studentScore: 18, classAverage: 0 },
      { name: 'Oct', studentScore: 19, classAverage: 0 },
      { name: 'Nov', studentScore: 18.5, classAverage: 0 },
      { name: 'Dec', studentScore: 19, classAverage: 0 },
      { name: 'Jan', studentScore: 19.5, classAverage: 0 },
      { name: 'Fév', studentScore: 18, classAverage: 0 },
      { name: 'Mar', studentScore: 19, classAverage: 0 },
    ],
    subjects: [
      { name: 'Mathématiques', value: 15, average: 0, fill: '#3b82f6' }, 
      { name: 'Physique-Chimie', value: 15, average: 0, fill: '#fbbf24' },
      { name: 'SVT', value: 15, average: 0, fill: '#4ade80' },
      { name: 'Philosophie', value: 15, average: 0, fill: '#7c3aed' }, // Terminale Only
      { name: 'Anglais', value: 10, average: 0, fill: '#f43f5e' },
      { name: 'Espagnol', value: 10, average: 0, fill: '#eab308' },
      { name: 'Histoire-Geo', value: 10, average: 0, fill: '#22d3ee' }, 
      { name: 'EPS', value: 10, average: 0, fill: '#f472b6' }, 
    ],
    activities: [
      { id: '1', name: 'Club Théâtre', date: 'Aujourd\'hui, 16:00', amount: 'Lead', type: 'positive', icon: 'grade', categoryColor: 'bg-purple-50 text-purple-600' },
      { id: '2', name: 'Quiz Physique', date: 'Hier', amount: '20/20', type: 'positive', icon: 'exam', categoryColor: 'bg-indigo-50 text-indigo-600' },
    ]
  }
];

// Base students
export const mockStudents: Student[] = [
    ...manualStudents
];
