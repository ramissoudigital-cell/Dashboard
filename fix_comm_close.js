import fs from 'fs';
let code = fs.readFileSync('components/CommunicationPage.tsx', 'utf8');

// Find the last </div> before );
const lastIndex = code.lastIndexOf('</div>\n    </div>\n  );');

if (lastIndex !== -1) {
    // Actually the outer container is `<div className="flex flex-col...`
    // And we added `<div className="flex-1...`
    // So there should be 2 closing divs. Let's make sure there are enough.
    code = code.replace(/    <\/div>\n  \);\n};\n\nexport default CommunicationPage;/g, "        </div>\n    </div>\n  );\n};\n\nexport default CommunicationPage;");
    fs.writeFileSync('components/CommunicationPage.tsx', code);
}
