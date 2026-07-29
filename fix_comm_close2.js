import fs from 'fs';
let code = fs.readFileSync('components/CommunicationPage.tsx', 'utf8');

code = code.replace(/    <\/div>\n        <\/div>\n    <\/div>\n  \);\n};\n\nexport default CommunicationPage;/g, 
"    </div>\n    </div>\n  );\n};\n\nexport default CommunicationPage;");
code = code.replace(/    <\/div>\n  \);\n};\n\nexport default CommunicationPage;/g, 
"    </div>\n    </div>\n    </div>\n  );\n};\n\nexport default CommunicationPage;");
fs.writeFileSync('components/CommunicationPage.tsx', code);
