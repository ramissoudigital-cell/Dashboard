const fs = require('fs');
let file = fs.readFileSync('components/AnalyticsChart.tsx', 'utf8');

file = file.replace(
  /const length = Math\.max\(0, \(sub\.chartWeight \/ totalWeight\) \* availableLength\);/g,
  `const length = totalWeight > 0 ? Math.max(0, (sub.chartWeight / totalWeight) * availableLength) : availableLength / safeData.length;`
);

fs.writeFileSync('components/AnalyticsChart.tsx', file);
