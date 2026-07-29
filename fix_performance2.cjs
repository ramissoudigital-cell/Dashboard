const fs = require('fs');

function fixFile(path) {
  let content = fs.readFileSync(path, 'utf8');
  
  if (path === 'components/RegistrationPage.tsx') {
    content = content.replace(
      /performance:\s*\[\s*\{\s*name:\s*'Sep'.*?\],\s*subjects:/s,
      `performance: [
        { name: 'Sep', studentScore: 0, classAverage: 14 },
        { name: 'Oct', studentScore: 0, classAverage: 14 },
        { name: 'Nov', studentScore: 0, classAverage: 13.5 },
        { name: 'Déc', studentScore: 0, classAverage: 14.2 },
        { name: 'Jan', studentScore: 0, classAverage: 13.8 },
        { name: 'Fév', studentScore: 0, classAverage: 14.5 },
        { name: 'Mar', studentScore: 0, classAverage: 14.1 },
        { name: 'Avr', studentScore: 0, classAverage: 13.9 },
        { name: 'Mai', studentScore: 0, classAverage: 14.3 }
      ],
      subjects:`
    );
  }
  
  if (path === 'data/mockData.ts') {
    content = content.replace(
      /performance:\s*\[\s*\{\s*name:\s*'Sep'.*?\],\s*subjects:/s,
      `performance: [
            { name: 'Sep', studentScore: 10 + Math.random() * 5, classAverage: 14 },
            { name: 'Oct', studentScore: 10 + Math.random() * 5, classAverage: 14.5 },
            { name: 'Nov', studentScore: 10 + Math.random() * 5, classAverage: 13.5 },
            { name: 'Déc', studentScore: 10 + Math.random() * 5, classAverage: 14.2 },
            { name: 'Jan', studentScore: 10 + Math.random() * 5, classAverage: 13.8 },
            { name: 'Fév', studentScore: 10 + Math.random() * 5, classAverage: 14.5 },
            { name: 'Mar', studentScore: 10 + Math.random() * 5, classAverage: 14.1 },
            { name: 'Avr', studentScore: 10 + Math.random() * 5, classAverage: 13.9 },
            { name: 'Mai', studentScore: 10 + Math.random() * 5, classAverage: 14.3 }
        ],
        subjects:`
    );
  }
  
  fs.writeFileSync(path, content);
}

fixFile('components/RegistrationPage.tsx');
fixFile('data/mockData.ts');
