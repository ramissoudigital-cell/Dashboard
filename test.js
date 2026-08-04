const fs = require('fs');
const content = fs.readFileSync('components/TeachersPage.tsx', 'utf-8');
console.log("length: " + content.length);
