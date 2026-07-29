const fs = require('fs');

// 1. Update StudentsPageProps and component signature
let studentsPage = fs.readFileSync('components/StudentsPage.tsx', 'utf8');

studentsPage = studentsPage.replace(
  /interface StudentsPageProps \{([\s\S]*?)readOnly\?: boolean;\n\}/m,
  `interface StudentsPageProps {$1readOnly?: boolean;\n  onNavigate?: (page: string) => void;\n}`
);

studentsPage = studentsPage.replace(
  /export const StudentsPage: React\.FC<StudentsPageProps> = \(\{ students = \[\], onUpdateAttendance, readOnly = false \}\) => \{/,
  `export const StudentsPage: React.FC<StudentsPageProps> = ({ students = [], onUpdateAttendance, readOnly = false, onNavigate }) => {`
);

// 2. Add back arrow in desktop header
studentsPage = studentsPage.replace(
  /<div>\s*<h1 className="text-white text-\[28px\] font-bold tracking-tight">Présences<\/h1>/m,
  `<div className="flex items-center gap-4">
                    {onNavigate && (
                        <button 
                            onClick={() => onNavigate('dashboard')}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white transition-colors shrink-0"
                        >
                            <ArrowLeft size={20} />
                        </button>
                    )}
                    <div>
                        <h1 className="text-white text-[28px] font-bold tracking-tight">Présences</h1>`
);
studentsPage = studentsPage.replace(
  /<p className="text-white\/70 text-sm mt-1">Sélectionnez une classe pour commencer l'appel\.<\/p>\s*<\/div>/m,
  `<p className="text-white/70 text-sm mt-1">Sélectionnez une classe pour commencer l'appel.</p>
                    </div>
                </div>`
);

// 3. Add back arrow in mobile header (view 1)
studentsPage = studentsPage.replace(
  /<div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">\s*<div>\s*<h1 className="text-white text-\[28px\] font-bold tracking-tight">Présences<\/h1>\s*<\/div>/m,
  `<div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">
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
                    </div>`
);

fs.writeFileSync('components/StudentsPage.tsx', studentsPage);

// 4. Update App.tsx to pass onNavigate
let appTsx = fs.readFileSync('App.tsx', 'utf8');
appTsx = appTsx.replace(
  /<StudentsPage\s*students=\{students\}\s*onUpdateAttendance=\{handleUpdateAttendance\}\s*readOnly=\{currentUser\.accessLevel < 2\}\s*\/>/m,
  `<StudentsPage 
                          students={students} 
                          onUpdateAttendance={handleUpdateAttendance}
                          readOnly={currentUser.accessLevel < 2}
                          onNavigate={handleNavigate}
                      />`
);
fs.writeFileSync('App.tsx', appTsx);

