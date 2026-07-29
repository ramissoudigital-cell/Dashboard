import fs from 'fs';
let code = fs.readFileSync('components/ClassesPage.tsx', 'utf8');

const regex = /<button\s*onClick=\{\(\) => \{ setSelectedClass\(null\); setActiveTab\('students'\); \}\}\s*className="flex items-center gap-2 text-slate-700 md:text-gray-500 hover:text-sky-600 transition-colors w-fit"\s*>\s*<ArrowLeft size=\{20\} \/>\s*<span className="font-medium">Retour aux classes<\/span>\s*<\/button>/g;

code = code.replace(regex, '');
fs.writeFileSync('components/ClassesPage.tsx', code);
