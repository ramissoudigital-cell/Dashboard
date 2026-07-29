const fs = require('fs');
const filePath = 'components/WalletDashboard.tsx';
let content = fs.readFileSync(filePath, 'utf-8');

// We need to filter subjects that the teacher is not assigned to.
// Find `const subjects = student.subjects || [];` or where subjects is defined.
content = content.replace(
    /const subjects = student\.subjects \|\| \[\];/,
    `let subjects = student.subjects || [];
    if (currentUser?.role === 'teacher' && currentUser?.subject) {
        subjects = subjects.filter(sub => sub.name === currentUser.subject);
    }`
);

fs.writeFileSync(filePath, content);
console.log("Patched WalletDashboard subjects!");
