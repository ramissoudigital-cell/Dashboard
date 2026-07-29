import re

with open('src/screens/AuthView.tsx', 'r') as f:
    content = f.read()

old_block = """                {/* 2. Nom & Prénom */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-bold text-slate-600 tracking-wide px-1">
                      Nom"""

new_block = """                {/* Code d'Accréditation (Directeur uniquement) */}
                {role === 'directeur' && (
                  <div className="flex flex-col gap-1.5 mb-2">
                    <label className="text-[12px] font-bold text-amber-600 tracking-wide px-1 flex items-center gap-1.5">
                      <Briefcase size={12} /> Code d'Accréditation Établissement
                    </label>
                    <input 
                      type="text" 
                      placeholder="Ex: ACC-2026-XYZ"
                      className="w-full h-11.5 px-4 bg-amber-50/50 border border-amber-200/80 rounded-2xl text-[13px] focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 font-bold text-amber-800 placeholder:text-amber-400/80 shadow-sm"
                    />
                  </div>
                )}

                {/* 2. Nom & Prénom */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-bold text-slate-600 tracking-wide px-1">
                      Nom"""

if old_block in content:
    content = content.replace(old_block, new_block)
    with open('src/screens/AuthView.tsx', 'w') as f:
        f.write(content)
    print("Patched AuthView.tsx with accreditation code!")
else:
    print("Could not find the block in AuthView.tsx")

