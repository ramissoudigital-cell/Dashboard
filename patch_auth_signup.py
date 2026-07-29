import re

with open('src/screens/AuthView.tsx', 'r') as f:
    content = f.read()

# I want to add Accreditation code field in AuthView for sign up when role is directeur
old_signup_fields = """              {/* Form Input fields */}
              <div className="flex flex-col gap-3.5 mb-6">
                
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User size={18} className="text-slate-400 group-focus-within:text-[#4A90E2] transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Prénom"
                    className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-[14px] font-medium text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-[#4A90E2]/20 focus:border-[#4A90E2] outline-none transition-all shadow-sm"
                  />
                </div>"""

new_signup_fields = """              {/* Form Input fields */}
              <div className="flex flex-col gap-3.5 mb-6">

                {role === 'directeur' && (
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Briefcase size={18} className="text-slate-400 group-focus-within:text-amber-500 transition-colors" />
                    </div>
                    <input
                      type="text"
                      placeholder="Code d'Accréditation Établissement"
                      className="w-full bg-amber-50/50 border border-amber-200 rounded-xl pl-11 pr-4 py-3.5 text-[14px] font-bold text-amber-700 placeholder-amber-400 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all shadow-sm"
                    />
                  </div>
                )}
                
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User size={18} className="text-slate-400 group-focus-within:text-[#4A90E2] transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Prénom"
                    className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-[14px] font-medium text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-[#4A90E2]/20 focus:border-[#4A90E2] outline-none transition-all shadow-sm"
                  />
                </div>"""
content = content.replace(old_signup_fields, new_signup_fields)

with open('src/screens/AuthView.tsx', 'w') as f:
    f.write(content)

