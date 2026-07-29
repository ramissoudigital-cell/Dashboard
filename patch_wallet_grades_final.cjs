const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

const oldUpdate = `      const updatedSubjects = activeSubjects.map(sub => {
          if (sub.name === subjectName) {
              return { ...sub, average: newAverage, grades: updatedGrades };
          }
          return sub;
      });`;

const newUpdate = `      let found = false;
      const updatedSubjects = activeSubjects.map(sub => {
          if (sub.name === subjectName) {
              found = true;
              return { ...sub, average: newAverage, grades: updatedGrades };
          }
          return sub;
      });
      
      if (!found && selectedSubject) {
          updatedSubjects.push({ 
              name: subjectName, 
              average: newAverage, 
              grades: updatedGrades, 
              fill: selectedSubject.fill || selectedSubject.hex || '#ccc', 
              value: selectedSubject.value || 10 
          });
      }`;

if (code.includes(oldUpdate)) {
    code = code.replace(oldUpdate, newUpdate);
} else {
    console.log("oldUpdate not found!");
}

// Fix activeSubjects initialization to use student?.subjects fallback correctly for 2eme trim too
const oldActiveInit = `      if (!activeSubjects) {
          activeSubjects = defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || '#ccc', value: 10}));
      }`;

const newActiveInit = `      if (!activeSubjects) {
          activeSubjects = student?.subjects && student.subjects.length > 0 ? student.subjects.map(s => ({...s, average: 0, grades: []})) : defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || '#ccc', value: 10}));
      }`;

if (code.includes(oldActiveInit)) {
    code = code.replace(oldActiveInit, newActiveInit);
} else {
    console.log("oldActiveInit not found!");
}

fs.writeFileSync('components/WalletDashboard.tsx', code);
