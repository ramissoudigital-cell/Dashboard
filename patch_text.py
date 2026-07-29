import re
with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

old_top_row = """                  {/* Top Row */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-white font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm">
                        {schoolName}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-600/90 text-white border border-white/20 mt-1 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse"></span>
                        {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                      </span>
                    </div>"""

new_top_row = """                  {/* Top Row */}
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
                        <h3 className="text-slate-800 font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm whitespace-nowrap">
                          {schoolName}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 border border-slate-300 mt-1 shadow-sm whitespace-nowrap">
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
                    </div>"""

old_mid_bottom = """                  {/* Middle / Bottom Row */}
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="mb-2">
                        <p className="text-white/75 text-[9px] font-bold tracking-widest uppercase mb-0.5">MATRICULE</p>
                        <p className="text-white font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm">
                          {student.studentId}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <div>
                          <p className="text-white/75 text-[9px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                          <p className="text-white font-bold text-xs md:text-sm drop-shadow-sm leading-tight">{student.birthDate}</p>
                          <p className="text-white/75 text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5">LIEU DE NAISSANCE</p>
                          <p className="text-white font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight truncate max-w-[130px]">
                            {student.birthPlace || 'Abidjan'}
                          </p>
                        </div>
                      </div>
                    </div>"""

new_mid_bottom = """                  {/* Middle / Bottom Row */}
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
                          <p className="text-slate-800 text-[9px] font-bold tracking-widest uppercase mb-0.5">MATRICULE</p>
                          <p className="text-slate-800 font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm whitespace-nowrap">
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
                          <p className="text-slate-800 text-[9px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                          <p className="text-slate-800 font-bold text-xs md:text-sm drop-shadow-sm leading-tight whitespace-nowrap">{student.birthDate}</p>
                          <p className="text-slate-800 text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5">LIEU DE NAISSANCE</p>
                          <p className="text-slate-800 font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight whitespace-nowrap">{student.birthPlace || 'Abidjan'}</p>
                        </div>
                        <div className="absolute inset-0 overflow-hidden w-[95px] md:w-[115px]">
                          <p className="text-white/80 text-[9px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                          <p className="text-white font-bold text-xs md:text-sm drop-shadow-sm leading-tight whitespace-nowrap">{student.birthDate}</p>
                          <p className="text-white/80 text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5">LIEU DE NAISSANCE</p>
                          <p className="text-white font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight whitespace-nowrap">{student.birthPlace || 'Abidjan'}</p>
                        </div>
                      </div>
                    </div>"""

content = content.replace(old_top_row, new_top_row)
content = content.replace(old_mid_bottom, new_mid_bottom)

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)

