const fs = require('fs');
let code = fs.readFileSync('src/utils/capacitor.ts', 'utf-8');

code = code.replace(
/style: isLightBackground \? 'LIGHT' : 'DARK'/g,
"style: isLightBackground ? 'DARK' : 'LIGHT'"
);

fs.writeFileSync('src/utils/capacitor.ts', code);
