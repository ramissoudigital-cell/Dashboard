const fs = require('fs');
let file = fs.readFileSync('components/StudentsPage.tsx', 'utf8');

file = file.replace(
  /<div className="flex items-center gap-4">\s*<div className={`w-14 h-14 rounded-2xl flex items-center justify-center/g,
  `<div className="flex items-center gap-4">
                <button 
                    onClick={() => setSelectedClass(null)}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors shrink-0"
                    title="Retour aux classes"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className={\`w-14 h-14 rounded-2xl flex items-center justify-center`
);

fs.writeFileSync('components/StudentsPage.tsx', file);
