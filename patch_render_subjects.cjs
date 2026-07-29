const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

const oldInitial = `      let initialSubjects = activeSubjects && activeSubjects.length > 0 ? [...activeSubjects] : defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || '#ccc', value: 10}));`;

const newInitial = `      let initialSubjects = activeSubjects && activeSubjects.length > 0 ? [...activeSubjects] : (student?.subjects && student.subjects.length > 0 ? student.subjects.map(s => ({...s, average: 0, grades: []})) : defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || '#ccc', value: 10})));`;

if (code.includes(oldInitial)) {
    code = code.replace(oldInitial, newInitial);
} else {
    console.log("oldInitial not found!");
}

fs.writeFileSync('components/WalletDashboard.tsx', code);
