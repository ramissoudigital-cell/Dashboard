const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf-8');

code = code.replace(
    "const getPagePermission = (page: string, level: number): boolean => {",
    "const getPagePermission = (page: string, level: number, role?: string): boolean => {"
);

code = code.replace(
    "case 'communication': return level >= 2; // Educator +",
    "case 'communication': return level >= 2 && role !== 'teacher'; // Not for teacher"
);

code = code.replace(
    "case 'registration': return level >= 2; // Educator +",
    "case 'registration': return level >= 2 && role !== 'teacher'; // Not for teacher"
);

code = code.replace(
    "const isAllowed = getPagePermission(activePage, currentUser.accessLevel);",
    "const isAllowed = getPagePermission(activePage, currentUser.accessLevel, currentUser.role);"
);

fs.writeFileSync('App.tsx', code);
