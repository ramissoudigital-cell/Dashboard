import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

old_badge = """                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-200 md:bg-emerald-600/90 text-slate-800 md:text-white border border-slate-300 md:border-white/20 mt-1 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 md:bg-emerald-200 md:animate-pulse"></span>
                        {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                      </span>"""

new_badge = """                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-600/90 text-white border border-white/20 mt-1 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse"></span>
                        {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                      </span>"""

if old_badge in content:
    content = content.replace(old_badge, new_badge)
    with open('components/StudentCardSlider.tsx', 'w') as f:
        f.write(content)
    print("Reverted badge successfully")
else:
    print("Failed to find badge")
