const fs = require('fs');

let content = fs.readFileSync('App.tsx', 'utf8');

content = content.replace(
  /performance: \(s\.performance \|\| \[\]\)\.map\(p => \(\{ \.\.\.p, studentScore: 0 \}\)\),/g,
  `performance: (s.performance || []).map(p => ({ ...p, studentScore: 0, classAverage: 0 })),`
);

fs.writeFileSync('App.tsx', content);
