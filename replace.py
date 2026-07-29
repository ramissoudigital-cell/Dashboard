import sys
import re

with open('/app/applet/components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

# Add subjects array after chartData
chart_data_end = r"    \{ type: 'up', bottom: 60, height: 20, wickBottom: 55, wickHeight: 30 \},\n  ];"

subjects_str = """
  const subjects = [
    { name: 'Mathématiques', coef: 2, grade: '17.50', color: 'bg-[#3b82f6]', active: false },
    { name: 'Physique-Chimie', coef: 2, grade: '16.00', color: 'bg-[#eab308]', active: false },
    { name: 'SVT', coef: 3, grade: '15.50', color: 'bg-[#22c55e]', active: false },
    { name: 'Anglais', coef: 2, grade: '16.50', color: 'bg-[#ef4444]', active: false },
    { name: 'Informatique', coef: 3, grade: '18.00', color: 'bg-[#475569]', active: true },
    { name: 'Français', coef: 2, grade: '15.00', color: 'bg-[#a855f7]', active: false },
  ];"""

if "const subjects =" not in content:
    content = re.sub(chart_data_end, "    { type: 'up', bottom: 60, height: 20, wickBottom: 55, wickHeight: 30 },\n  ];\n" + subjects_str, content)


subjects_render_str = """         {/* Matières & Résultats */}
         <div className="mt-8 mb-6">
            <h2 className="text-slate-900 text-[20px] font-bold tracking-wide px-1">Matières & Résultats</h2>
         </div>
         
         <div className="space-y-4">
            {subjects.map((subject, idx) => (
                <div key={idx} className={`bg-white rounded-[24px] p-4 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer hover:scale-[1.02] transition-transform ${subject.active ? 'border border-[#0ea5e9]/30' : 'border border-slate-100'}`}>
                    <div className="flex items-center space-x-4">
                        <div className={`w-[52px] h-[52px] rounded-[18px] ${subject.color} flex items-center justify-center text-white shadow-sm`}>
                            <BookOpen className="w-[26px] h-[26px]" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h3 className="text-slate-900 font-bold text-[16px]">{subject.name}</h3>
                            <p className="text-slate-400 text-[13px] font-medium mt-0.5">Coef. {subject.coef}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="text-right">
                            <span className="text-slate-900 font-bold text-[18px]">{subject.grade}</span>
                            <span className="text-slate-400 text-[12px] font-medium ml-1">/ 20</span>
                        </div>
                        <ChevronRight className={`w-5 h-5 ${subject.active ? 'text-[#0ea5e9]' : 'text-slate-300'}`} />
                    </div>
                </div>
            ))}
         </div>"""

# insert after Assiduité Widget
# Assiduité widget ends right before: "      </div>\n    </div>\n  );\n}"

content = content.replace("      </div>\n    </div>\n  );\n}", subjects_render_str + "\n      </div>\n    </div>\n  );\n}")

with open('/app/applet/components/WalletDashboard.tsx', 'w') as f:
    f.write(content)
