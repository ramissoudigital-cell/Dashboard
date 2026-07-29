import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

# Replace hardcoded text colors with a dynamic one
# We will just inject `const textColor = isTerminale ? 'text-slate-800' : 'text-slate-800 md:text-white';`
# and use it.

old_content_start = """                      {/* Content Layer */}
                      <div className="relative z-10 w-full h-full p-5 flex flex-col justify-between text-white">

                  {/* Top Row */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-slate-800 md:text-white font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm">
                        {schoolName}
                      </h3>"""

new_content_start = """                      {/* Content Layer */}
                      <div className={`relative z-10 w-full h-full p-5 flex flex-col justify-between ${isTerminale ? 'text-slate-800' : 'text-white'}`}>

                  {/* Top Row */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className={`${isTerminale ? 'text-slate-800' : 'text-slate-800 md:text-white'} font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm`}>
                        {schoolName}
                      </h3>"""

content = content.replace(old_content_start, new_content_start)

# Replace other text-slate-800 md:text-white
old_sub = """text-slate-800 md:text-white/75"""
new_sub = """${isTerminale ? 'text-slate-800/80' : 'text-slate-800 md:text-white/75'}"""
content = content.replace(old_sub, new_sub)

old_sub2 = """text-slate-800 md:text-white font-mono"""
new_sub2 = """${isTerminale ? 'text-slate-800' : 'text-slate-800 md:text-white'} font-mono"""
content = content.replace(old_sub2, new_sub2)

old_sub3 = """text-slate-800 md:text-white font-bold text-xs md:text-sm drop-shadow-sm"""
new_sub3 = """${isTerminale ? 'text-slate-800' : 'text-slate-800 md:text-white'} font-bold text-xs md:text-sm drop-shadow-sm"""
content = content.replace(old_sub3, new_sub3)

old_sub4 = """text-slate-800 md:text-white font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight truncate max-w-[130px]"""
new_sub4 = """${isTerminale ? 'text-slate-800' : 'text-slate-800 md:text-white'} font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight truncate max-w-[130px]"""
content = content.replace(old_sub4, new_sub4)

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)

print("Replaced text colors")
