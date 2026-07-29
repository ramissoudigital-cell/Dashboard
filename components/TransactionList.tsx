import React from 'react';
import { AnalyticsData } from '../types';
import { BookOpen, ChevronRight, GraduationCap, Lock } from 'lucide-react';

interface TransactionListProps {
    subjects: AnalyticsData[];
    onSelectSubject: (subject: AnalyticsData) => void;
    currentUser?: any;
    studentClass?: string;
}

const coefs6eme: Record<string, number> = {
  'Mathématiques': 3,
  'Français': 3,
  'Anglais': 2,
  'Histoire-Geo': 2,
  'Histoire-Géographie': 2,
  'Physique-Chimie': 2,
  'SVT': 2,
  'Sciences de la Vie et de la Terre': 2,
  'E.D.H.C': 1,
  'EDHC': 1,
  'Conduite': 1,
  'EPS': 1,
  'Informatique': 0
};


const coefs4eme: Record<string, number> = {
  'Mathématiques': 3,
  'Français': 4,
  'Anglais': 2,
  'Histoire-Geo': 2,
  'Histoire-Géographie': 2,
  'Physique-Chimie': 2,
  'SVT': 2,
  'Sciences de la Vie et de la Terre': 2,
  'E.D.H.C': 1,
  'EDHC': 1,
  'L.V.2 (Allemand / Espagnol)': 1,
  'Conduite': 1,
  'EPS': 1,
  'Informatique': 0
};


const coefs2A: Record<string, number> = {
  'Mathématiques': 3,
  'Français': 4,
  'Anglais': 3,
  'Histoire-Geo': 3,
  'Histoire-Géographie': 3,
  'Physique-Chimie': 2,
  'SVT': 2,
  'Sciences de la Vie et de la Terre': 2,
  'L.V.2 (Allemand / Espagnol)': 3,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

const coefs2C: Record<string, number> = {
  'Mathématiques': 5,
  'Physique-Chimie': 4,
  'Français': 3,
  'Anglais': 3,
  'Histoire-Geo': 2,
  'Histoire-Géographie': 2,
  'SVT': 2,
  'Sciences de la Vie et de la Terre': 2,
  'L.V.2 (Allemand / Espagnol)': 1,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

const coefs1A1: Record<string, number> = {
  'Mathématiques': 3,
  'Français': 4,
  'Anglais': 4,
  'Histoire-Geo': 3,
  'Histoire-Géographie': 3,
  'Philosophie': 3,
  'Physique-Chimie': 1,
  'SVT': 1,
  'Sciences de la Vie et de la Terre': 1,
  'L.V.2 (Allemand / Espagnol)': 3,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

const coefs1A2: Record<string, number> = {
  'Mathématiques': 2,
  'Français': 4,
  'Anglais': 4,
  'Histoire-Geo': 3,
  'Histoire-Géographie': 3,
  'Philosophie': 3,
  'Physique-Chimie': 1,
  'SVT': 1,
  'Sciences de la Vie et de la Terre': 1,
  'L.V.2 (Allemand / Espagnol)': 3,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

const coefs1D: Record<string, number> = {
  'Mathématiques': 4,
  'Physique-Chimie': 4,
  'SVT': 4,
  'Sciences de la Vie et de la Terre': 4,
  'Français': 3,
  'Anglais': 2,
  'Histoire-Geo': 2,
  'Histoire-Géographie': 2,
  'Philosophie': 2,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

const coefsTA1: Record<string, number> = {
  'Mathématiques': 4,
  'Français': 4,
  'Anglais': 4,
  'Histoire-Geo': 3,
  'Histoire-Géographie': 3,
  'Philosophie': 5,
  'SVT': 2,
  'Sciences de la Vie et de la Terre': 2,
  'L.V.2 (Allemand / Espagnol)': 3,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

const coefsTA2: Record<string, number> = {
  'Mathématiques': 2,
  'Français': 4,
  'Anglais': 4,
  'Histoire-Geo': 3,
  'Histoire-Géographie': 3,
  'Philosophie': 5,
  'SVT': 2,
  'Sciences de la Vie et de la Terre': 2,
  'L.V.2 (Allemand / Espagnol)': 3,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

const coefsTD: Record<string, number> = {
  'Mathématiques': 4,
  'Physique-Chimie': 4,
  'SVT': 4,
  'Sciences de la Vie et de la Terre': 4,
  'Français': 3,
  'Histoire-Geo': 2,
  'Histoire-Géographie': 2,
  'Philosophie': 2,
  'Anglais': 1,
  'Conduite': 1,
  'EPS': 1,
  'E.P.S.': 1,
  'Informatique': 0
};

export const getSubjectCoef = (studentClass: string | undefined, subjectName: string) => {
      if (subjectName.toLowerCase().includes('informatique')) return 0;
      if (studentClass && studentClass?.match(/(Tle D|T°D|TD|Terminale D|TerminaleD)/i)) return coefsTD[subjectName] || 1;
      if (studentClass && studentClass?.match(/(Tle A1|T°A1|TA1|Terminale A1|TerminaleA1)/i)) return coefsTA1[subjectName] || 1;
      if (studentClass && studentClass?.match(/(Tle A2|T°A2|TA2|Terminale A2|TerminaleA2)/i)) return coefsTA2[subjectName] || 1;
      if (studentClass && studentClass?.match(/(1ère D|1ere D|1°D|1D|Première D|Premiere D)/i)) return coefs1D[subjectName] || 1;
      if (studentClass && studentClass?.match(/(1ère A1|1ere A1|1°A1|1A1|Première A1|Premiere A1)/i)) return coefs1A1[subjectName] || 1;
      if (studentClass && studentClass?.match(/(1ère A2|1ere A2|1°A2|1A2|Première A2|Premiere A2)/i)) return coefs1A2[subjectName] || 1;
      if (studentClass && studentClass?.match(/(2nde C|Seconde C|2°C)/)) return coefs2C[subjectName] || 1;
      if (studentClass && studentClass?.match(/(2nde A|Seconde A|2°A)/)) return coefs2A[subjectName] || 1;
      if (studentClass && (studentClass.includes('4ème') || studentClass.includes('3ème'))) return coefs4eme[subjectName] || 1;
      if (studentClass && (studentClass.includes('6ème') || studentClass.includes('5ème'))) return coefs6eme[subjectName] || 1;
      return (subjectName.charCodeAt(0) % 3) + 2;
};

export const TransactionList: React.FC<TransactionListProps> = ({ subjects, onSelectSubject, currentUser, studentClass }) => {
  // Safety check if subjects is undefined
  const safeSubjects = subjects || [];
  
  const isTeacher = currentUser?.role === 'teacher';
  const teacherSubject = currentUser?.subject;

  return (
    <div className="w-full mt-4 flex-1 flex flex-col relative h-full">
      <div className="flex justify-between items-center mb-4 px-2">
        <h2 className="text-xl font-bold text-gray-800">Matières & Résultats</h2>
      </div>

      {safeSubjects.length > 0 ? (
        <div className="flex flex-col gap-3 pr-2">
            {safeSubjects.map((subject, index) => {
                const isRestricted = isTeacher && teacherSubject && subject.name.toLowerCase() !== teacherSubject.toLowerCase();
                const subjCoef = getSubjectCoef(studentClass, subject.name);
                return (
                <div 
                    key={index} 
                    onClick={() => !isRestricted && onSelectSubject(subject)}
                    className={`flex items-center justify-between p-3 rounded-2xl transition-all ${isRestricted ? 'opacity-50 cursor-not-allowed bg-gray-50' : 'cursor-pointer group hover:bg-white bg-gray-50/50 border border-transparent hover:border-sky-100 hover:shadow-sm'}`}
                >
                    <div className="flex items-center gap-4">
                    <div 
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm transition-transform ${isRestricted ? '' : 'group-hover:scale-110'}`}
                        style={{ background: isRestricted ? '#e5e7eb' : (subject.name.includes('L.V.2') ? 'linear-gradient(135deg, #f59e0b, #10b981)' : (subject.fill || '#ccc')) }}
                    >
                        {isRestricted ? <Lock size={20} className="text-gray-400" /> : <BookOpen size={20} />}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-gray-800 text-sm">{subject.name}</span>
                        {subjCoef === 0 ? (
                          <span className="inline-flex items-center w-fit px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-200 mt-0.5">
                            Bonus
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400 font-medium">Coef. {subjCoef}</span>
                        )}
                    </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col items-end">
                            <span className={`font-bold text-lg ${isRestricted ? 'text-gray-400' : 'text-gray-800'}`}>{Number(subject.average || 0).toFixed(2)}</span>
                            <span className="text-[10px] text-gray-400 font-medium">/ 20</span>
                        </div>
                        {!isRestricted && <ChevronRight size={18} className="text-gray-300 group-hover:text-sky-500 transition-colors" />}
                    </div>
                </div>
                );
            })}
        </div>
      ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400 text-sm italic">
              Aucune matière enregistrée.
          </div>
      )}
    </div>
  );
};