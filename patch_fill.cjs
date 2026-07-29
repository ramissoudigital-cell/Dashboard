const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');
code = code.replace(
  'defaultSubjects.map(s => ({...s, average: 0, grades: []}));',
  "defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || '#ccc', value: 10}));"
);
fs.writeFileSync('components/WalletDashboard.tsx', code);
