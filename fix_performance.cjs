const fs = require('fs');
const filesToUpdate = ['components/RegistrationPage.tsx', 'data/mockData.ts'];

for (const file of filesToUpdate) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(
    /performance:\s*\[\s*\{\s*name:\s*'Sep'.*?classAverage:\s*14\.5\s*\},?\s*\]/gs,
    match => {
      // It's easier to just replace the specific array. 
      return match;
    }
  );
  fs.writeFileSync(file, content);
}
