const fs = require('fs');

const filesToUpdate = ['components/RegistrationPage.tsx', 'data/mockData.ts', 'App.tsx'];

for (const file of filesToUpdate) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/classAverage:\s*\d+(\.\d+)?/g, 'classAverage: 0');
  fs.writeFileSync(file, content);
}
