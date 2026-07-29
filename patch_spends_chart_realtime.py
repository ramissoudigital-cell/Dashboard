import re

with open('components/SpendsChart.tsx', 'r') as f:
    content = f.read()

old_display = """  const displayAverage = (overallAverage && overallAverage !== "0.00") ? overallAverage : calcAvg;

  const yAxisValues = [20, 15, 10, 5, 0];

  return (
    <div className="bg-white md:bg-transparent p-6 md:p-0 rounded-[2rem] md:shadow-none w-full h-full flex flex-col min-h-[300px]">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 leading-tight">Performance (Moyenne Générale Annuelle)</h2>
          <p className="text-slate-500 text-sm font-medium mt-1"> 
             Moyenne: <span className="font-bold text-slate-900">{displayAverage}/20</span>
          </p>
        </div>
      </div>"""

new_display = """  const generalAverage = (overallAverage && overallAverage !== "0.00") ? overallAverage : calcAvg;

  let displayAverage = generalAverage;
  let displayLabel = "Performance (Moyenne Générale Annuelle)";
  let displaySubtitle = "Moyenne";

  if (hoveredIndex !== null) {
      displayAverage = trimData[hoveredIndex].score > 0 ? trimData[hoveredIndex].score.toFixed(2) : "0.00";
      displayLabel = `Performance (${trimData[hoveredIndex].label})`;
      displaySubtitle = `Moyenne ${trimData[hoveredIndex].label}`;
  }

  const yAxisValues = [20, 15, 10, 5, 0];

  return (
    <div className="bg-white md:bg-transparent p-6 md:p-0 rounded-[2rem] md:shadow-none w-full h-full flex flex-col min-h-[300px]" onClick={() => setHoveredIndex(null)}>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 leading-tight transition-all">{displayLabel}</h2>
          <p className="text-slate-500 text-sm font-medium mt-1 transition-all"> 
             {displaySubtitle}: <span className="font-bold text-slate-900">{displayAverage}/20</span>
          </p>
        </div>
      </div>"""

content = content.replace(old_display, new_display)

# Change onClick so clicking the bar sets hoveredIndex, but we need to stop propagation
old_bar = """                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setHoveredIndex(i)}"""

new_bar = """                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={(e) => { e.stopPropagation(); setHoveredIndex(i); }}"""

content = content.replace(old_bar, new_bar)

with open('components/SpendsChart.tsx', 'w') as f:
    f.write(content)
