import re

with open('components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

# Replace text content
old_text = """<h3 className="font-bold text-[18px] text-slate-900">Fournitures Scolaires</h3>
                  <p className="text-[13px] font-medium mt-0.5 text-sky-700">Liste des manuels & matériel ({student?.class || 'Classe'})</p>"""
new_text = """<h3 className="font-bold text-[15px] sm:text-[18px] leading-tight text-slate-900">Fournitures Scolaires</h3>
                  <p className="text-[12px] sm:text-[13px] font-medium mt-0.5 text-sky-700">Fournitures ({student?.class || 'Classe'})</p>"""
content = content.replace(old_text, new_text)

# Replace button
old_btn = """<span className="font-bold text-xs bg-sky-600 text-white px-3.5 py-2 rounded-full shadow-sm">
               Voir la liste
            </span>"""
new_btn = """<span className="font-bold text-[10px] sm:text-xs bg-sky-600 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm whitespace-nowrap">
               Voir la liste
            </span>"""
content = content.replace(old_btn, new_btn)

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(content)
