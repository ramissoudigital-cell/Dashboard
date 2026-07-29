const fs = require('fs');
let file = fs.readFileSync('components/StudentsPage.tsx', 'utf8');

file = file.replace(
  /className="hidden md:flex flex-col gap-6 mb-6 -mt-8"/g,
  'className="hidden md:flex flex-col gap-6 mb-6"'
);

fs.writeFileSync('components/StudentsPage.tsx', file);
