const fs = require('fs');
const content = fs.readFileSync('src/main.tsx', 'utf-8');
console.log(content.substring(0, 1000));
