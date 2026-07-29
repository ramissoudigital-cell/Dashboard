const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /{[/][*] Euro Card [*][/]}[\s\S]*Add<br[/]>Currency<[/]span>\s*<[/]button>/;

const newSection = `
              <AnimatePresence>
                 {activeCurrencies.map((c) => (
                   <motion.div 
                     key={c.id}
                     layout
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     exit={{ scale: 0.8, opacity: 0 }}
                     onClick={() => handleCurrencyClick(c)}
                     className="bg-white w-[110px] h-[135px] rounded-[1.6rem] p-[0.875rem] flex flex-col justify-between shadow-[0_4px_14px_rgba(0,0,0,0.03)] snap-start shrink-0 cursor-pointer hover:shadow-md transition-shadow"
                   >
                     <div className={\`w-[2.35rem] h-[2.35rem] rounded-full flex items-center justify-center \${c.bg}\`}>
                       <span className={\`font-medium text-[19px] \${c.color}\`}>{c.symbol}</span>
                     </div>
                     <div className="flex flex-col mt-2">
                       <p className="text-[12.5px] text-[#9a9e9b] font-medium leading-none mb-[0.35rem] whitespace-nowrap overflow-hidden text-ellipsis">{c.name}</p>
                       <p className="font-medium text-[16.5px] leading-none text-gray-900">{c.rate.toFixed(2)}</p>
                     </div>
                   </motion.div>
                 ))}
               </AnimatePresence>

               {/* Add Currency Card */}
               {AVAILABLE_CURRENCIES.length > activeCurrencies.length + 1 && (
                 <button 
                   onClick={() => setShowCurrencyModal(true)} 
                   className="bg-[#121413] w-[110px] h-[135px] rounded-[1.6rem] p-[0.875rem] flex flex-col items-center justify-center text-white snap-start shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.05)] hover:bg-black transition-colors"
                 >
                   <div className="mb-2.5">
                     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                       <path d="M12 5v14M5 12h14"/>
                     </svg>
                   </div>
                   <span className="text-[13px] font-normal text-center leading-[1.3] text-[#f8f9f8] tracking-wide">Add<br/>Currency</span>
                 </button>
               )}`;

code = code.replace(regex, newSection.trim());
fs.writeFileSync('src/App.tsx', code);
