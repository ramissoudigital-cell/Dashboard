import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

content = content.replace('className="${isTerminale ? \'text-slate-800/80\' : \'text-slate-800 md:text-white/75\'} text-[9px] font-bold tracking-widest uppercase mb-0.5"', 'className={`${isTerminale ? \'text-slate-800/80\' : \'text-slate-800 md:text-white/75\'} text-[9px] font-bold tracking-widest uppercase mb-0.5`}')
content = content.replace('className="${isTerminale ? \'text-slate-800\' : \'text-slate-800 md:text-white\'} font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm"', 'className={`${isTerminale ? \'text-slate-800\' : \'text-slate-800 md:text-white\'} font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm`}')
content = content.replace('className="${isTerminale ? \'text-slate-800/80\' : \'text-slate-800 md:text-white/75\'} text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5"', 'className={`${isTerminale ? \'text-slate-800/80\' : \'text-slate-800 md:text-white/75\'} text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5`}')
content = content.replace('className="${isTerminale ? \'text-slate-800\' : \'text-slate-800 md:text-white\'} font-bold text-xs md:text-sm drop-shadow-sm leading-tight"', 'className={`${isTerminale ? \'text-slate-800\' : \'text-slate-800 md:text-white\'} font-bold text-xs md:text-sm drop-shadow-sm leading-tight`}')
content = content.replace('className="${isTerminale ? \'text-slate-800\' : \'text-slate-800 md:text-white\'} font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight truncate max-w-[130px]"', 'className={`${isTerminale ? \'text-slate-800\' : \'text-slate-800 md:text-white\'} font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight truncate max-w-[130px]`}')

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)

