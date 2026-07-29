const fs = require('fs');
let code = fs.readFileSync('components/SpendsChart.tsx', 'utf-8');
code = code.replace(
  '({ data, overallAverage })',
  '({ data, overallAverage, trimAverages })'
);
fs.writeFileSync('components/SpendsChart.tsx', code);
