const fs = require('fs');

let content = fs.readFileSync('data/mockData.ts', 'utf8');

content = content.replace(/average:\s*Number\(\(average \+ \(Math\.random\(\) \* 4 - 2\)\)\.toFixed\(2\)\)/g, 'average: 0');
content = content.replace(/average:\s*\d+\.\d+/g, 'average: 0');
content = content.replace(/average:\s*\d+/g, 'average: 0');

fs.writeFileSync('data/mockData.ts', content);
