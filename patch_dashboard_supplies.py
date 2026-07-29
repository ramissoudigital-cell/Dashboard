import re

with open('components/Dashboard.tsx', 'r') as f:
    content = f.read()

old_text = """<h3 className="font-bold text-lg text-slate-900">Fournitures Scolaires</h3>
                        <p className="text-xs font-medium text-sky-700">Manuels & fournitures exigés ({currentStudent?.class})</p>"""
new_text = """<h3 className="font-bold text-[15px] sm:text-lg text-slate-900 leading-tight">Fournitures Scolaires</h3>
                        <p className="text-[11px] sm:text-xs font-medium text-sky-700">Fournitures ({currentStudent?.class})</p>"""
content = content.replace(old_text, new_text)

old_btn = """<span className="font-bold text-xs bg-sky-600 text-white px-3.5 py-2 rounded-full shadow-sm group-hover:bg-sky-700 transition-colors">
                    Voir la liste
                </span>"""
new_btn = """<span className="font-bold text-[10px] sm:text-xs bg-sky-600 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:bg-sky-700 transition-colors whitespace-nowrap">
                    Voir la liste
                </span>"""
content = content.replace(old_btn, new_btn)

with open('components/Dashboard.tsx', 'w') as f:
    f.write(content)
