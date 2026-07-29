const fs = require('fs');

const injectionDash = `
    if (!subjects.find(s => s.name.toLowerCase().includes('informatique'))) {
        subjects.push({ name: 'Informatique', value: 10, average: 0, fill: '#475569', grades: [] });
    }
    return subjects;
`;

let dash = fs.readFileSync('components/Dashboard.tsx', 'utf-8');
dash = dash.replace(
  /return subjects;\n  \};\n  \n  const augmentedSubjects = getAugmentedSubjects\(\);/,
  injectionDash + '\n  };\n  \n  const augmentedSubjects = getAugmentedSubjects();'
);
fs.writeFileSync('components/Dashboard.tsx', dash);

const injectionWd = `
  if (!initialSubjects.find(s => s.name.toLowerCase().includes('informatique'))) {
      initialSubjects.push({ name: 'Informatique', value: 10, average: 0, fill: '#475569', grades: [] });
  }

  const subjects = initialSubjects.map`;

let wd = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');
wd = wd.replace(
  /const subjects = initialSubjects\.map/,
  injectionWd
);
fs.writeFileSync('components/WalletDashboard.tsx', wd);

console.log("Success Informatique Injection");
