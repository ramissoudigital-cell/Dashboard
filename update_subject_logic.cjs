const fs = require('fs');
let code = fs.readFileSync('components/StudentsPage.tsx', 'utf-8');

code = code.replace(
    'const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);',
    'const [selectedSubject, setSelectedSubject] = useState(currentUser?.role === "teacher" && currentUser?.subject ? currentUser.subject : SUBJECTS[0]);'
);

code = code.replace(
    /items=\{SUBJECTS\.map\(sub => \(\{\s*label:\s*sub,\s*value:\s*sub\s*\}\)\)\}/g,
    'items={SUBJECTS.map(sub => ({ label: sub, value: sub, disabled: currentUser?.role === "teacher" && currentUser?.subject && sub !== currentUser.subject }))}'
);

fs.writeFileSync('components/StudentsPage.tsx', code);
