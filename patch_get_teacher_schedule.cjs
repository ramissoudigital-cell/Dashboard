const fs = require('fs');
let content = fs.readFileSync('components/TeachersPage.tsx', 'utf-8');
content = content.replace(
    /const getTeacherSchedule = \(teacher: Teacher\) => \{/,
    `const getTeacherSchedule = (teacher: Teacher) => {
    if (teacher.scheduleData) return teacher.scheduleData;`
);
fs.writeFileSync('components/TeachersPage.tsx', content);
console.log("Patched getTeacherSchedule!");
