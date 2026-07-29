const fs = require('fs');
let code = fs.readFileSync('types.ts', 'utf-8');
code = code.replace(
  '  subjects: AnalyticsData[];',
  '  subjects: AnalyticsData[];\n  trimesterData?: Record<string, { subjects: AnalyticsData[] }>;'
);
fs.writeFileSync('types.ts', code);
