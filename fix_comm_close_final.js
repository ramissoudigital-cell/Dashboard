import fs from 'fs';
let code = fs.readFileSync('components/CommunicationPage.tsx', 'utf8');
code = code.trim();

if (code.endsWith("</div>\n  );\n};")) {
    code = code.replace("</div>\n  );\n};", "</div>\n    </div>\n  );\n};");
} else if (code.endsWith("</div>\n  ); \n};")) {
    code = code.replace("</div>\n  ); \n};", "</div>\n    </div>\n  ); \n};");
} else {
    code = code.substring(0, code.lastIndexOf('</div>')) + '</div>\n</div>\n  );\n};\n';
}

fs.writeFileSync('components/CommunicationPage.tsx', code);
