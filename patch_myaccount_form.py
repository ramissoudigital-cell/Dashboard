import re

with open('src/screens/MyAccountSettingsView.tsx', 'r') as f:
    content = f.read()

# Add to editForm state
old_form_state = """  const [editForm, setEditForm] = useState({
    firstName: userProfile?.firstName || 'Jessica',
    lastName: userProfile?.lastName || 'Parker',
    profession: 'Digital Creator & Model',
    location: 'Paris, FR',
    website: 'jessicaparker.com'
  });"""
new_form_state = """  const [editForm, setEditForm] = useState({
    firstName: userProfile?.firstName || 'Jessica',
    lastName: userProfile?.lastName || 'Parker',
    profession: 'Digital Creator & Model',
    location: 'Paris, FR',
    website: 'jessicaparker.com',
    accreditationCode: userProfile?.accreditationCode || ''
  });"""
content = content.replace(old_form_state, new_form_state)

# Add to form UI
old_form_ui = """                <div>
                  <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-2 block ml-1">Site Web</label>
                  <input type="text" value={editForm.website} onChange={(e) => setEditForm({...editForm, website: e.target.value})} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-[15px] font-medium text-gray-900 focus:ring-2 focus:ring-[#4A90E2]/20 outline-none transition-all" />
                </div>"""
new_form_ui = """                <div>
                  <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-2 block ml-1">Site Web</label>
                  <input type="text" value={editForm.website} onChange={(e) => setEditForm({...editForm, website: e.target.value})} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-[15px] font-medium text-gray-900 focus:ring-2 focus:ring-[#4A90E2]/20 outline-none transition-all" />
                </div>
                {userProfile?.role === 'directeur' && (
                  <div>
                    <label className="text-[12px] font-bold text-[#4A90E2] uppercase tracking-wider mb-2 block ml-1">Code d'Accréditation</label>
                    <input type="text" value={editForm.accreditationCode} onChange={(e) => setEditForm({...editForm, accreditationCode: e.target.value})} placeholder="Ex: ACC-2026-XYZ" className="w-full bg-[#4A90E2]/5 border border-[#4A90E2]/20 rounded-2xl px-5 py-4 text-[15px] font-medium text-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/40 outline-none transition-all" />
                  </div>
                )}"""
content = content.replace(old_form_ui, new_form_ui)

# Add to save handler
old_save = """                      if (setUserProfile && userProfile) {
                        setUserProfile({...userProfile, firstName: editForm.firstName, lastName: editForm.lastName});
                      }"""
new_save = """                      if (setUserProfile && userProfile) {
                        setUserProfile({
                          ...userProfile, 
                          firstName: editForm.firstName, 
                          lastName: editForm.lastName,
                          accreditationCode: editForm.accreditationCode
                        });
                      }"""
content = content.replace(old_save, new_save)


# Add display of accreditation code in the view (below structure maybe)
old_display = """                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Structure</span>
                  <div className="mt-0.5">
                    {userProfile?.workStructure === 'company' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-indigo-50 border border-indigo-150 text-[10px] font-extrabold text-indigo-700 uppercase">
                        <Building2 size={10} />
                        Entreprise
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-150 text-[10px] font-extrabold text-emerald-700 uppercase">
                        <User size={10} />
                        Indépendant
                      </span>
                    )}
                  </div>
                </div>"""
new_display = """                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Structure</span>
                  <div className="mt-0.5">
                    {userProfile?.workStructure === 'company' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-indigo-50 border border-indigo-150 text-[10px] font-extrabold text-indigo-700 uppercase">
                        <Building2 size={10} />
                        Entreprise
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-150 text-[10px] font-extrabold text-emerald-700 uppercase">
                        <User size={10} />
                        Indépendant
                      </span>
                    )}
                  </div>
                </div>

                {userProfile?.role === 'directeur' && (
                  <div className="flex flex-col gap-1 col-span-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Code d'Accréditation</span>
                    <span className="text-[13.5px] font-extrabold text-slate-700">
                      {userProfile?.accreditationCode || <span className="text-slate-400 italic font-medium">Non défini</span>}
                    </span>
                  </div>
                )}"""
content = content.replace(old_display, new_display)

with open('src/screens/MyAccountSettingsView.tsx', 'w') as f:
    f.write(content)

