const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

const getCoefRegex = /const getCoef = \([^)]*\) => {[\s\S]*?return 1;\n  };/;
const match = code.match(getCoefRegex);
if (!match) {
    console.log("Could not find getCoef");
    process.exit(1);
}

const computeFunction = `
  const computeWeightedAverage = (subjs: any[]) => {
      if (!subjs || subjs.length === 0) return 0;
      let totalPts = 0;
      let totalCoefs = 0;
      for (const sub of subjs) {
          if ((sub.grades && sub.grades.length > 0) || (sub.average && sub.average > 0)) {
              const coef = getCoef(student?.class, sub.name);
              if (coef > 0) {
                  totalPts += (sub.average || 0) * coef;
                  totalCoefs += coef;
              }
          }
      }
      return totalCoefs > 0 ? totalPts / totalCoefs : 0;
  };
`;

code = code.replace(match[0], match[0] + computeFunction);

const oldOverallAvg = `  const overallAverage = activeSubjectsForAvg && activeSubjectsForAvg.length > 0 ? (activeSubjectsForAvg.reduce((acc, sub) => acc + (sub.average || 0), 0) / activeSubjectsForAvg.length).toFixed(2) : "0.00";`;
const newOverallAvg = `  const overallAverage = activeSubjectsForAvg && activeSubjectsForAvg.length > 0 ? computeWeightedAverage(activeSubjectsForAvg).toFixed(2) : "0.00";`;
if (code.includes(oldOverallAvg)) {
    code = code.replace(oldOverallAvg, newOverallAvg);
} else {
    console.log("Could not find overallAverage");
}

const oldChartTrim = `                    trimAverages={{
                        trim1: (() => {
                            let s = student?.trimesterData?.['1er trim']?.subjects || student?.subjects;
                            return s && s.length > 0 ? s.reduce((acc, sub) => acc + (sub.average || 0), 0) / s.length : 0;
                        })(),
                        trim2: (() => {
                            let s = student?.trimesterData?.['2ème trim']?.subjects;
                            return s && s.length > 0 ? s.reduce((acc, sub) => acc + (sub.average || 0), 0) / s.length : 0;
                        })(),
                        trim3: (() => {
                            let s = student?.trimesterData?.['3ème trim']?.subjects;
                            return s && s.length > 0 ? s.reduce((acc, sub) => acc + (sub.average || 0), 0) / s.length : 0;
                        })()
                    }}`;
const newChartTrim = `                    trimAverages={{
                        trim1: (() => {
                            let s = student?.trimesterData?.['1er trim']?.subjects || student?.subjects;
                            return s && s.length > 0 ? computeWeightedAverage(s) : 0;
                        })(),
                        trim2: (() => {
                            let s = student?.trimesterData?.['2ème trim']?.subjects;
                            return s && s.length > 0 ? computeWeightedAverage(s) : 0;
                        })(),
                        trim3: (() => {
                            let s = student?.trimesterData?.['3ème trim']?.subjects;
                            return s && s.length > 0 ? computeWeightedAverage(s) : 0;
                        })()
                    }}`;
if (code.includes(oldChartTrim)) {
    code = code.replace(oldChartTrim, newChartTrim);
} else {
    console.log("Could not find chart trim");
}

fs.writeFileSync('components/WalletDashboard.tsx', code);
