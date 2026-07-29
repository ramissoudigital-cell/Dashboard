const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

const regex = /const defaultSubjects = \[[\s\S]*?return totalCoefs > 0 \? totalPts \/ totalCoefs : 0;\n  };/g;

let extracted = '';
code = code.replace(regex, (match) => {
    extracted = match;
    return '';
});

// We need to modify computeWeightedAverage to accept studentClass
extracted = extracted.replace('const computeWeightedAverage = (subjs: any[]) => {', 'const computeWeightedAverage = (subjs: any[], studentClass?: string) => {');
extracted = extracted.replace('getCoef(student?.class, sub.name)', 'getCoef(studentClass, sub.name)');

// Now we insert `extracted` before `export default function WalletDashboard`
code = code.replace('export default function WalletDashboard', extracted + '\n\nexport default function WalletDashboard');

// We also need to update calls to computeWeightedAverage
code = code.replace(/computeWeightedAverage\(activeSubjectsForAvg\)/g, 'computeWeightedAverage(activeSubjectsForAvg, student?.class)');
code = code.replace(/computeWeightedAverage\(s\)/g, 'computeWeightedAverage(s, student?.class)');

fs.writeFileSync('components/WalletDashboard.tsx', code);
