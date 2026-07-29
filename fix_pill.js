import fs from 'fs';
let code = fs.readFileSync('components/ClassesPage.tsx', 'utf8');

const regex = /<button \n\s*onClick=\{\(\) => \{ setSelectedClass\(null\); setActiveTab\('students'\); \}\}\n\s*className="hidden md:flex items-center gap-2 text-gray-500 hover:text-sky-600 transition-colors w-fit"\n\s*>\n\s*<ArrowLeft size=\{20\} \/>\n\s*<span className="font-medium">Retour aux classes<\/span>\n\s*<\/button>/g;

const replacement = `<button 
                    onClick={() => { setSelectedClass(null); setActiveTab('students'); }}
                    className="hidden md:flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-100 transition-all w-fit font-bold text-sm"
                >
                    <ArrowLeft size={18} />
                    <span>Retour aux classes</span>
                </button>`;

code = code.replace(regex, replacement);
fs.writeFileSync('components/ClassesPage.tsx', code);
