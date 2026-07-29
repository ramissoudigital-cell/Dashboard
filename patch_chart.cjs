const fs = require('fs');
let code = fs.readFileSync('components/SpendsChart.tsx', 'utf-8');
code = code.replace(
  '    data: ChartData[];',
  '    data?: ChartData[];\n    trimAverages?: { trim1: number, trim2: number, trim3: number };'
);
code = code.replace(
  'let t1Avg = data && data.length > 0 ? getAvg(data.slice(0, 3)) : 0;',
  'let t1Avg = trimAverages ? trimAverages.trim1 : (data && data.length > 0 ? getAvg(data.slice(0, 3)) : 0);'
);
code = code.replace(
  'let t2Avg = data && data.length > 3 ? getAvg(data.slice(3, 6)) : 0;',
  'let t2Avg = trimAverages ? trimAverages.trim2 : (data && data.length > 3 ? getAvg(data.slice(3, 6)) : 0);'
);
code = code.replace(
  'let t3Avg = data && data.length > 6 ? getAvg(data.slice(6, 9)) : 0;',
  'let t3Avg = trimAverages ? trimAverages.trim3 : (data && data.length > 6 ? getAvg(data.slice(6, 9)) : 0);'
);
fs.writeFileSync('components/SpendsChart.tsx', code);
