import fs from 'fs';
let code = fs.readFileSync('components/InsightsPage.tsx', 'utf8');

code = code.replace(/      \);\n};\n$/g, "    </div>\n  );\n};\n\nexport default InsightsPage;");
fs.writeFileSync('components/InsightsPage.tsx', code);
