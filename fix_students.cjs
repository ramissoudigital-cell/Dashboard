const fs = require('fs');
let file = fs.readFileSync('components/StudentsPage.tsx', 'utf8');

file = file.replace(
  /const neededFillers = Math\.max\(0, selectedClass\.students - realStudents\.length\);\s*const fillers = generateFillerStudents\(neededFillers, selectedClass\.name\);\s*const all = \[\.\.\.realStudents, \.\.\.fillers\];/g,
  `const all = realStudents;`
);

file = file.replace(
  /<span className="text-lg font-bold text-gray-800">\{cls\.students\}<\/span>/g,
  `<span className="text-lg font-bold text-gray-800">{students.filter(s => s.class === cls.name).length}</span>`
);

fs.writeFileSync('components/StudentsPage.tsx', file);
