import fs from 'fs';
let code = fs.readFileSync('components/InsightsPage.tsx', 'utf8');

code = code.replace(/<\/div>\n<\/div>\n  \);\n};\n$/g, "  );\n};\n");
fs.writeFileSync('components/InsightsPage.tsx', code);
