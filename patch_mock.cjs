const fs = require('fs');
let content = fs.readFileSync('data/mockData.ts', 'utf-8');

// Replace mockTeachers content with empty array
content = content.replace(/export const mockTeachers: Teacher\[\] = \[[\s\S]*?\];/, 'export const mockTeachers: Teacher[] = [];');

fs.writeFileSync('data/mockData.ts', content);
