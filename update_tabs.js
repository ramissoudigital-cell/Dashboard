import fs from 'fs';
let code = fs.readFileSync('components/ClassesPage.tsx', 'utf8');

const regex = /\{\/\* Tabs - Scrollable on mobile \*\/\}\n\s*<div className="overflow-x-auto pb-1">\n\s*<div className="flex items-center gap-2 border-b border-white\/50 md:border-gray-200 min-w-max">([\s\S]*?)<\/div>\n\s*<\/div>/;

const replacement = `{/* Tabs - Scrollable on mobile */}
                <div className="overflow-x-auto pb-4">
                    <div className="flex items-center gap-3 min-w-max px-6 md:px-0">
                        <button 
                            onClick={() => setActiveTab('students')}
                            className={\`px-5 py-2 font-medium text-sm transition-all rounded-full border \${activeTab === 'students' ? 'border-sky-600 text-sky-600 bg-sky-50/50' : 'border-slate-300 md:border-gray-200 text-slate-600 md:text-gray-500 hover:border-slate-400 md:hover:border-gray-300 hover:text-slate-900 md:hover:text-gray-800'}\`}
                        >
                            <div className="flex items-center gap-2">
                                <Users size={18} />
                                Liste des Élèves
                            </div>
                        </button>
                        <button 
                            onClick={() => setActiveTab('teachers')}
                            className={\`px-5 py-2 font-medium text-sm transition-all rounded-full border \${activeTab === 'teachers' ? 'border-sky-600 text-sky-600 bg-sky-50/50' : 'border-slate-300 md:border-gray-200 text-slate-600 md:text-gray-500 hover:border-slate-400 md:hover:border-gray-300 hover:text-slate-900 md:hover:text-gray-800'}\`}
                        >
                            <div className="flex items-center gap-2">
                                <GraduationCap size={18} />
                                Professeurs
                            </div>
                        </button>
                        <button 
                            onClick={() => setActiveTab('schedule')}
                            className={\`px-5 py-2 font-medium text-sm transition-all rounded-full border \${activeTab === 'schedule' ? 'border-sky-600 text-sky-600 bg-sky-50/50' : 'border-slate-300 md:border-gray-200 text-slate-600 md:text-gray-500 hover:border-slate-400 md:hover:border-gray-300 hover:text-slate-900 md:hover:text-gray-800'}\`}
                        >
                            <div className="flex items-center gap-2">
                                <Calendar size={18} />
                                Emploi du temps
                            </div>
                        </button>
                    </div>
                </div>`;

code = code.replace(regex, replacement);
fs.writeFileSync('components/ClassesPage.tsx', code);
