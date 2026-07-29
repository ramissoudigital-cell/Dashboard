import re

with open('components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '               <div>\n                  <h3 className="font-bold text-[15px] sm:text-[18px] leading-tight text-slate-900">Fournitures Scolaires</h3>',
    '               <div className="min-w-0">\n                  <h3 className="font-bold text-[14px] sm:text-[18px] leading-tight text-slate-900 truncate">Fournitures Scolaires</h3>'
)
content = content.replace(
    '                  <p className="text-[12px] sm:text-[13px] font-medium mt-0.5 text-sky-700">Fournitures ({student?.class || \'Classe\'})</p>',
    '                  <p className="text-[11px] sm:text-[13px] font-medium mt-0.5 text-sky-700 truncate">Fournitures ({student?.class || \'Classe\'})</p>'
)

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(content)

with open('components/Dashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '                    <div>\n                        <h3 className="font-bold text-[15px] sm:text-lg text-slate-900 leading-tight">Fournitures Scolaires</h3>',
    '                    <div className="min-w-0">\n                        <h3 className="font-bold text-[14px] sm:text-lg text-slate-900 leading-tight truncate">Fournitures Scolaires</h3>'
)
content = content.replace(
    '                        <p className="text-[11px] sm:text-xs font-medium text-sky-700">Fournitures ({currentStudent?.class})</p>',
    '                        <p className="text-[11px] sm:text-xs font-medium text-sky-700 truncate">Fournitures ({currentStudent?.class})</p>'
)

with open('components/Dashboard.tsx', 'w') as f:
    f.write(content)

