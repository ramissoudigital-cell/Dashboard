const fs = require('fs');
let code = fs.readFileSync('components/TeachersPage.tsx', 'utf-8');

code = code.replace(
    /\{SUBJECTS\.map\(s => <option key=\{s\} value=\{s\}>\{s\}<\/option>\)\}/g,
    '{SUBJECTS.map(s => <option key={s} value={s} disabled={currentUser?.role === "teacher" && currentUser?.subject && s !== currentUser.subject}>{s}</option>)}'
);

fs.writeFileSync('components/TeachersPage.tsx', code);
