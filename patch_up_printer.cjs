const fs = require('fs');
let content = fs.readFileSync('components/ResponsablesUPPage.tsx', 'utf-8');

content = content.replace("import { \n  Users", "import { \n  Users, Printer");

fs.writeFileSync('components/ResponsablesUPPage.tsx', content);
