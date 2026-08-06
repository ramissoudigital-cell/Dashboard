import React, { useState } from 'react';
import { ChartData } from '../types';
import { motion } from 'framer-motion';
import { isTechnicalClass, calculateAnnualAverage } from '../src/utils/academicUtils';

interface SpendsChartProps {
    data: ChartData[];
    overallAverage?: string;
    studentClass?: string;
}

export const SpendsChart: React.FC<SpendsChartProps> = ({ data, overallAverage, studentClass }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const isTech = isTechnicalClass(studentClass);

  // Compute average from ChartData subset
  const getAvg = (arr: ChartData[]) => {
    if (!arr) return 0;
    const valid = arr.filter(a => a && typeof a.studentScore === 'number' && a.studentScore > 0);
    if (valid.length === 0) return 0;
    return valid.reduce((acc, curr) => acc + curr.studentScore, 0) / valid.length;
  };

  let t1Avg = 0;
  let t2Avg = 0;
  let t3Avg = 0;

  if (data && data.length > 0) {
    const trim1Item = data.find(item => 
      item && item.name && (
        item.name === '1er Trim' || 
        item.name === '1er Sem' || 
        item.name === '1er trim' || 
        item.name === '1er trim.' || 
        item.name === 'T1'
      )
    );
    const trim2Item = data.find(item => 
      item && item.name && (
        item.name === '2e Trim' || 
        item.name === '2ème Trim' || 
        item.name === '2e Sem' || 
        item.name === '2ème Sem' || 
        item.name === '2e trim' || 
        item.name === '2ème trim' || 
        item.name === '2ème trim.' || 
        item.name === 'T2'
      )
    );
    const trim3Item = data.find(item => 
      item && item.name && (
        item.name === '3e Trim' || 
        item.name === '3ème Trim' || 
        item.name === '3e trim' || 
        item.name === '3ème trim' || 
        item.name === '3ème trim.' || 
        item.name === 'T3'
      )
    );

    if (trim1Item || trim2Item || trim3Item) {
      t1Avg = trim1Item?.studentScore || 0;
      t2Avg = trim2Item?.studentScore || 0;
      t3Avg = trim3Item?.studentScore || 0;
    } else {
      t1Avg = getAvg(data.slice(0, 3));
      t2Avg = getAvg(data.slice(3, 6));
      t3Avg = getAvg(data.slice(6, 9));
    }
  }

  const parsedOverall = overallAverage ? parseFloat(overallAverage) : 0;

  const trimData = isTech ? [
    { label: '1er Sem', score: t1Avg },
    { label: '2e Sem', score: t2Avg || t3Avg }
  ] : [
    { label: '1er Trim', score: t1Avg },
    { label: '2e Trim', score: t2Avg },
    { label: '3e Trim', score: t3Avg }
  ];

  // Overall General Average calculation across trimesters using official coefficients (T1: 1, T2: 2, T3: 2)
  const computedAnnual = calculateAnnualAverage(
    t1Avg > 0 ? t1Avg : null,
    t2Avg > 0 ? t2Avg : null,
    t3Avg > 0 ? t3Avg : null,
    isTech
  );
  const generalAverage = computedAnnual !== null ? computedAnnual.toFixed(2) : "0.00";

  let displayAverage = generalAverage;
  let displayLabel = "Performance (Moyenne Générale Annuelle)";
  let displaySubtitle = "Moyenne Générale";

  if (hoveredIndex !== null && trimData[hoveredIndex]) {
      const selected = trimData[hoveredIndex];
      displayAverage = selected.score > 0 ? selected.score.toFixed(2) : "0.00";
      displayLabel = `Performance (${selected.label})`;
      displaySubtitle = `Moyenne ${selected.label}`;
  }

  const yAxisValues = [20, 15, 10, 5, 0];

  return (
    <div 
      className="bg-white md:bg-transparent p-6 md:p-0 rounded-[2rem] md:shadow-none w-full h-full flex flex-col min-h-[320px] select-none cursor-pointer"
      onClick={() => setHoveredIndex(null)}
    >
      {/* Header Info */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 leading-tight transition-all">
            {displayLabel}
          </h2>
          <p className="text-slate-500 text-sm font-medium mt-1 transition-all"> 
             {displaySubtitle}: <span className="font-bold text-sky-600 text-base">{displayAverage}/20</span>
          </p>
        </div>
      </div>

      <div className="flex-1 w-full flex pb-6 pt-2">
        {/* Chart + Y Axis Container */}
        <div className="flex-1 flex relative h-full">
          {/* Y Axis */}
          <div className="w-8 sm:w-12 relative flex-shrink-0 z-20 bg-transparent flex flex-col justify-between items-end pr-2 sm:pr-4 py-1">
            {yAxisValues.map((val) => (
              <div 
                 key={val} 
                 className="text-[10px] sm:text-[11px] font-semibold text-slate-400 whitespace-nowrap"
              >
                {val}
              </div>
            ))}
          </div>

          {/* Chart Area */}
          <div className="flex-1 relative flex items-end justify-around px-4 sm:px-12 overflow-visible border-l border-b border-slate-100">
            {/* Horizontal Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {yAxisValues.map((val, i) => (
                    <div key={i} className="w-full h-[1px] bg-slate-100/70"></div>
                ))}
            </div>

            {trimData.map((item, i) => {
              const isHovered = hoveredIndex === i;
              const heightPercent = item.score > 0 ? Math.max((item.score / 20) * 100, 4) : 0;
              
              return (
                <div 
                  key={i} 
                  className="relative flex flex-col items-center group cursor-pointer h-full justify-end w-16 sm:w-28 z-10"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    setHoveredIndex(hoveredIndex === i ? null : i); 
                  }}
                >
                  {/* Floating Tooltip Score Badge */}
                  {isHovered && (
                    <motion.div 
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className="absolute -top-11 bg-slate-900 text-white text-[11px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-xl whitespace-nowrap shadow-xl z-30"
                    >
                      {item.score.toFixed(2)} / 20
                      {/* Triangle Pointer */}
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45"></div>
                    </motion.div>
                  )}

                  {/* Vertical Bar */}
                  <div className="w-full flex justify-center relative items-end h-full">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercent}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                      className={`w-10 sm:w-16 rounded-t-2xl transition-all duration-300 relative overflow-hidden ${
                        isHovered 
                          ? 'bg-gradient-to-t from-sky-600 to-sky-400 shadow-[0_8px_20px_rgba(14,165,233,0.35)] scale-[1.02]' 
                          : 'bg-gradient-to-t from-sky-300 to-sky-200 hover:from-sky-400 hover:to-sky-300'
                      }`}
                    >
                      {/* Glossy top gradient */}
                      <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/30 to-transparent"></div>
                    </motion.div>
                  </div>

                  {/* X Axis Label */}
                  <div className="absolute -bottom-8 w-max">
                    <div className={`text-[11px] sm:text-[13px] font-bold px-2.5 py-1 rounded-xl transition-all duration-200 ${
                      isHovered 
                        ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20' 
                        : 'text-slate-600 bg-slate-50 border border-slate-100'
                    }`}>
                      {item.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
