const fs = require('fs');
const filePath = 'components/WalletDashboard.tsx';
let content = fs.readFileSync(filePath, 'utf-8');

// Replace the line: `const subjects = initialSubjects.map(s => ({`
// With filtering logic
content = content.replace(
    /const subjects = initialSubjects\.map\(s => \(\{/,
    `let filteredSubjects = initialSubjects;
  if (currentUser?.role === 'teacher' && currentUser?.subject) {
      filteredSubjects = initialSubjects.filter(s => s.name === currentUser.subject);
  }
  
  const subjects = filteredSubjects.map(s => ({`
);

// We should also filter `safeChartData` so the pie chart doesn't show all subjects for the teacher!
content = content.replace(
    /const safeChartData = initialSubjects && initialSubjects\.length > 0 \? initialSubjects : \[\{ name: 'Aucune donnée', value: 1, average: 0, fill: '#e5e7eb' \}\];/,
    `const safeChartData = filteredSubjects && filteredSubjects.length > 0 ? filteredSubjects : [{ name: 'Aucune donnée', value: 1, average: 0, fill: '#e5e7eb' }];`
);

fs.writeFileSync(filePath, content);
console.log("Patched teacher subjects filtering!");
