import fs from 'fs';
let code = fs.readFileSync('components/DailyScheduleMobileView.tsx', 'utf8');

const target = `        {/* Header */}
        <div className="pt-14 px-6 flex flex-shrink-0 items-center justify-between mb-6">`;

const replacement = `        {/* Header */}
        <div className="pt-14 px-6 flex flex-shrink-0 items-center justify-between mb-[27px] mt-0">`;

code = code.replace(target, replacement);

const target2 = `                {DAYS.map((dayName, index) => (
                  <div 
                    key={index} 
                    className={
                        selectedDayIndex === index
                        ? "flex flex-col items-center justify-start bg-white rounded-full w-[46px] h-[82px] pt-[14px] shadow-[0_8px_20px_rgba(0,0,0,0.1)] absolute z-10 transition-all duration-300 transform -translate-y-3"
                        : "flex flex-col items-center gap-3 cursor-pointer pt-3 transition-all duration-300"
                    }`;

const replacement2 = `                {DAYS.map((dayName, index) => (
                  <div 
                    key={index} 
                    className={
                        selectedDayIndex === index
                        ? "flex flex-col items-center justify-start bg-white rounded-full w-[46px] h-[82px] pt-[17px] mt-[13px] mb-0 mr-0 pb-0 pl-0 pr-0 shadow-[0_8px_20px_rgba(0,0,0,0.1)] absolute z-10 transition-all duration-300 transform -translate-y-3"
                        : "flex flex-col items-center gap-3 cursor-pointer pt-[17px] mt-[13px] mb-0 mr-0 pb-0 pl-0 pr-0 transition-all duration-300"
                    }`;

code = code.replace(target2, replacement2);

fs.writeFileSync('components/DailyScheduleMobileView.tsx', code);
