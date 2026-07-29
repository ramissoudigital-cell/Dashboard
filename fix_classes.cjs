const fs = require('fs');
let file = fs.readFileSync('components/ClassesPage.tsx', 'utf8');

file = file.replace(
  /const neededFillers = Math\.max\(0, 10 - realStudents\.length\);\s*const fillerStudents = generateFillerStudents\(neededFillers, selectedClass\.name\);\s*return \[\.\.\.realStudents, \.\.\.fillerStudents\];/g,
  `return realStudents;`
);

file = file.replace(
  /<span className="font-medium">\{cls\.students \|\| 0\} Élèves<\/span>/g,
  `<span className="font-medium">{allStudents.filter(s => s.class === cls.name).length} Élèves</span>`
);

fs.writeFileSync('components/ClassesPage.tsx', file);
