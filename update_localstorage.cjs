const fs = require('fs');

let content = fs.readFileSync('App.tsx', 'utf8');

content = content.replace(
  /return JSON\.parse\(savedStudents\);/g,
  `const parsed = JSON.parse(savedStudents);
          return parsed.map(s => ({
              ...s,
              performance: (s.performance || []).map(p => ({ ...p, studentScore: 0 })),
              subjects: (s.subjects || []).map(sub => ({ ...sub, average: 0 }))
          }));`
);

fs.writeFileSync('App.tsx', content);
