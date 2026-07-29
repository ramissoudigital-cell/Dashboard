import React, { useState, useMemo } from 'react';
import { Calculator, BookOpen, GraduationCap, Award } from 'lucide-react';
import { coefficients6eme } from './data/coefficients';

export default function App() {
  const [grades, setGrades] = useState<Record<string, string>>({});

  const handleGradeChange = (subjectName: string, value: string) => {
    // Allow empty or numbers up to 20
    if (value === '' || (Number(value) >= 0 && Number(value) <= 20)) {
      setGrades(prev => ({ ...prev, [subjectName]: value }));
    }
  };

  const results = useMemo(() => {
    let totalPoints = 0;
    let totalCoefs = 0;
    let completedCount = 0;

    coefficients6eme.forEach(subject => {
      const grade = grades[subject.name];
      if (grade !== undefined && grade !== '') {
        totalPoints += Number(grade) * subject.coefficient;
        totalCoefs += subject.coefficient;
        completedCount++;
      }
    });

    const average = totalCoefs > 0 ? (totalPoints / totalCoefs).toFixed(2) : '0.00';
    
    return {
      average,
      totalPoints: totalPoints.toFixed(2),
      totalCoefs,
      completedCount,
      totalSubjects: coefficients6eme.length
    };
  }, [grades]);

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center py-8 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col border border-slate-100">
        
        {/* Header */}
        <div className="bg-indigo-600 px-8 py-10 text-white text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-500/50 p-4 rounded-2xl">
              <GraduationCap className="w-10 h-10 text-indigo-50" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Calculateur de Moyenne</h1>
          <p className="text-indigo-200 font-medium text-lg">Classe de 6ème</p>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              Saisie des Notes (sur 20)
            </h2>
            
            <div className="space-y-4">
              {coefficients6eme.map((subject) => (
                <div key={subject.name} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors">
                  <div className="mb-3 sm:mb-0">
                    <p className="font-semibold text-slate-800">{subject.name}</p>
                    <p className="text-sm text-slate-500 font-medium">Coefficient {subject.coefficient}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.25"
                      value={grades[subject.name] || ''}
                      onChange={(e) => handleGradeChange(subject.name, e.target.value)}
                      placeholder="Note /20"
                      className="w-28 px-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900 font-medium shadow-sm transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Results Summary */}
          <div className="bg-indigo-50 rounded-2xl p-6 sm:p-8 border border-indigo-100">
            <h3 className="text-lg font-semibold text-indigo-900 flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-indigo-600" />
              Résultats
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-indigo-50 flex flex-col justify-center items-center">
                <span className="text-sm text-slate-500 font-medium mb-1">Total Points</span>
                <span className="text-2xl font-bold text-slate-800">{results.totalPoints}</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-indigo-50 flex flex-col justify-center items-center">
                <span className="text-sm text-slate-500 font-medium mb-1">Total Coefs</span>
                <span className="text-2xl font-bold text-slate-800">{results.totalCoefs}</span>
              </div>
              <div className={`p-4 rounded-xl shadow-sm flex flex-col justify-center items-center text-white ${Number(results.average) >= 10 ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                <span className="text-sm font-medium mb-1 opacity-90">Moyenne</span>
                <span className="text-3xl font-bold flex items-center gap-1">
                  {results.average}
                  {Number(results.average) >= 10 && results.totalCoefs > 0 && <Award className="w-6 h-6" />}
                </span>
              </div>
            </div>
            
            <div className="mt-6 text-center text-sm font-medium text-indigo-600/80 bg-indigo-100/50 py-2 rounded-lg">
              {results.completedCount} sur {results.totalSubjects} matières renseignées
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
