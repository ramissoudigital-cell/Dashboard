import fs from 'fs';
let code = fs.readFileSync('components/ClassesPage.tsx', 'utf8');

const regex = /\{\/\* Mobile App Bar \*\/\}\n\s*<div className="md:hidden flex justify-between items-center w-full">\n\s*<div className="flex items-center gap-3">\n\s*<button \n\s*onClick=\{\(\) => \{ setSelectedClass\(null\); setActiveTab\('students'\); \}\}\n\s*className="w-10 h-10 flex items-center justify-center rounded-full bg-white\/40 backdrop-blur-md border border-white\/50 text-slate-900 transition-colors shrink-0"\n\s*>\n\s*<ArrowLeft size=\{20\} \/>\n\s*<\/button>\n\s*<h1 className="text-slate-900 text-\[28px\] font-bold tracking-tight">\n\s*\{selectedClass\.name\}\n\s*<\/h1>\n\s*<\/div>\n\s*<\/div>/g;

const replacement = `{/* Mobile App Bar */}
                <div className="md:hidden flex justify-between items-center w-full">
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => { setSelectedClass(null); setActiveTab('students'); }}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-md border border-white/50 text-slate-900 transition-colors shrink-0"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <div className="flex flex-col">
                            <h1 className="text-slate-900 text-[24px] font-bold tracking-tight leading-none mb-1">
                                {selectedClass.name}
                            </h1>
                            <span className="text-xs font-semibold text-slate-700 bg-white/50 px-2 py-0.5 rounded-md w-fit border border-white/60">
                                {selectedClass.students} élèves
                            </span>
                        </div>
                    </div>
                </div>`;

code = code.replace(regex, replacement);
fs.writeFileSync('components/ClassesPage.tsx', code);
