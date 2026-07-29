const fs = require('fs');
let file = fs.readFileSync('components/ClassesPage.tsx', 'utf8');

// Fix displayedStudents
file = file.replace(
  /const neededFillers = Math\.max\(0, 10 - realStudents\.length\);\s*const fillerStudents = generateFillerStudents\(neededFillers, selectedClass\.name\);\s*return \[\.\.\.realStudents, \.\.\.fillerStudents\];/g,
  `return realStudents;`
);

// Fix class cards count
file = file.replace(
  /<span className="font-medium">\{cls\.students \|\| 0\} Élèves<\/span>/g,
  `{(() => {\n                                    const count = allStudents.filter(s => s.class === cls.name).length;\n                                    return <span className="font-medium">{count} Élèves</span>;\n                                })()}`
);

fs.writeFileSync('components/ClassesPage.tsx', file);
