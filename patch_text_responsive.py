import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

old_code = """                  {/* Top Row */}
                  <div className="flex justify-between items-start">
                    <div className="relative">
                      {/* Invisible placeholder */}
                      <div className="invisible">
                        <h3 className="font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm">
                          {schoolName}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full mt-1">
                          <span className="w-1.5 h-1.5"></span>
                          {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                        </span>
                      </div>
                      
                      {/* Black layer */}
                      <div className="absolute inset-0">
                        <h3 className="text-[#38BDF8] font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm whitespace-nowrap">
                          {schoolName}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-200 text-[#38BDF8] border border-slate-300 mt-1 shadow-sm whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                          {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                        </span>
                      </div>

                      {/* White layer */}
                      <div className="absolute inset-0 overflow-hidden w-[130px] md:w-[150px]">
                        <h3 className="text-white font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm whitespace-nowrap">
                          {schoolName}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-600/90 text-white border border-white/20 mt-1 shadow-sm whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse"></span>
                          {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shadow-sm ${theme.genderBg}`}>
                        {student.gender || 'M'}
                      </div>
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 overflow-hidden bg-white shrink-0 shadow-md ${theme.photoBorder}`}>
                        <img
                          src={student.photoUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80'}
                          alt={student.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Middle / Bottom Row */}
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="mb-2 relative">
                        {/* MATRICULE block */}
                        <div className="invisible">
                          <p className="text-[9px] font-bold tracking-widest uppercase mb-0.5">MATRICULE</p>
                          <p className="font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm">
                            {student.studentId}
                          </p>
                        </div>
                        <div className="absolute inset-0">
                          <p className="text-[#38BDF8] text-[9px] font-bold tracking-widest uppercase mb-0.5">MATRICULE</p>
                          <p className="text-[#38BDF8] font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm whitespace-nowrap">
                            {student.studentId}
                          </p>
                        </div>
                        <div className="absolute inset-0 overflow-hidden w-[100px] md:w-[120px]">
                          <p className="text-white/80 text-[9px] font-bold tracking-widest uppercase mb-0.5">MATRICULE</p>
                          <p className="text-white font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm whitespace-nowrap">
                            {student.studentId}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 relative">
                        {/* Birth block */}
                        <div className="invisible">
                          <p className="text-[9px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                          <p className="font-bold text-xs md:text-sm drop-shadow-sm leading-tight">{student.birthDate}</p>
                          <p className="text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5">LIEU DE NAISSANCE</p>
                          <p className="font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight">{student.birthPlace || 'Abidjan'}</p>
                        </div>
                        <div className="absolute inset-0">
                          <p className="text-[#38BDF8] text-[9px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                          <p className="text-[#38BDF8] font-bold text-xs md:text-sm drop-shadow-sm leading-tight whitespace-nowrap">{student.birthDate}</p>
                          <p className="text-[#38BDF8] text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5">LIEU DE NAISSANCE</p>
                          <p className="text-[#38BDF8] font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight whitespace-nowrap">{student.birthPlace || 'Abidjan'}</p>
                        </div>
                        <div className="absolute inset-0 overflow-hidden w-[105px] md:w-[125px]">
                          <p className="text-white/80 text-[9px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                          <p className="text-white font-bold text-xs md:text-sm drop-shadow-sm leading-tight whitespace-nowrap">{student.birthDate}</p>
                          <p className="text-white/80 text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5">LIEU DE NAISSANCE</p>
                          <p className="text-white font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight whitespace-nowrap">{student.birthPlace || 'Abidjan'}</p>
                        </div>
                      </div>
                    </div>"""

new_code = """                  {/* Top Row */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-slate-800 md:text-white font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm">
                        {schoolName}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-200 md:bg-emerald-600/90 text-slate-800 md:text-white border border-slate-300 md:border-white/20 mt-1 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 md:bg-emerald-200 md:animate-pulse"></span>
                        {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shadow-sm ${theme.genderBg}`}>
                        {student.gender || 'M'}
                      </div>
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 overflow-hidden bg-white shrink-0 shadow-md ${theme.photoBorder}`}>
                        <img
                          src={student.photoUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80'}
                          alt={student.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Middle / Bottom Row */}
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="mb-2">
                        <p className="text-slate-800 md:text-white/75 text-[9px] font-bold tracking-widest uppercase mb-0.5">MATRICULE</p>
                        <p className="text-slate-800 md:text-white font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm">
                          {student.studentId}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <div>
                          <p className="text-slate-800 md:text-white/75 text-[9px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                          <p className="text-slate-800 md:text-white font-bold text-xs md:text-sm drop-shadow-sm leading-tight">{student.birthDate}</p>
                          <p className="text-slate-800 md:text-white/75 text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5">LIEU DE NAISSANCE</p>
                          <p className="text-slate-800 md:text-white font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight truncate max-w-[130px]">
                            {student.birthPlace || 'Abidjan'}
                          </p>
                        </div>
                      </div>
                    </div>"""

if old_code in content:
    content = content.replace(old_code, new_code)
    with open('components/StudentCardSlider.tsx', 'w') as f:
        f.write(content)
    print("Replaced successfully")
else:
    print("Did not find the exact old_code block. Attempting a more flexible replacement...")
    # fallback
