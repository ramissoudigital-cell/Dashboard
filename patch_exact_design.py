import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

old_term_block = """                      <div 
                        className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden text-white"
                        style={{ 
                          background: 'linear-gradient(132deg, #9CB7F5 0%, #D2D5F8 48%, #F7E4FA 100%)',
                          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.4)',
                        }}
                      >
                         {/* Inner shine for glass-like premium feel */}
                         <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                         {/* Top Row: Contactless Icon & School */}
                         <div className="w-full flex justify-between items-start">
                           <div className="flex flex-col">
                             <h3 className="text-slate-800 font-bold text-xs md:text-sm tracking-wider uppercase drop-shadow-sm">
                               {schoolName}
                             </h3>
                             <span className="inline-flex items-center gap-1 text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-800/10 text-slate-800 border border-slate-800/20 mt-1 shadow-sm w-fit">
                               {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                             </span>
                           </div>
                           <Wifi size={24} className="rotate-90 text-slate-700 opacity-90" strokeWidth={2.5} />
                         </div>

                         {/* Middle Row: Chip and Class */}
                         <div className="w-full flex justify-between items-center mt-2 px-0.5">
                           {/* EMV Chip */}
                           <svg width="36" height="28" viewBox="0 0 40 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-90">
                             <path d="M6 2H34C36.2091 2 38 3.79086 38 6V24C38 26.2091 36.2091 28 34 28H6C3.79086 28 2 26.2091 2 24V6C2 3.79086 3.79086 2 6 2Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
                             <path d="M14 10.5C14 9.11929 15.1193 8 16.5 8H23.5C24.8807 8 26 9.11929 26 10.5V19.5C26 20.8807 24.8807 22 23.5 22H16.5C15.1193 22 14 20.8807 14 19.5V10.5Z" stroke="#94A3B8" strokeWidth="1" />
                             <path d="M2 11H14M26 11H38M2 19H14M26 19H38M18 2V8M22 2V8M18 22V28M22 22V28" stroke="#94A3B8" strokeWidth="1" />
                           </svg>

                           {/* Class Label */}
                           <div className="flex items-center space-x-2 text-slate-800">
                             <span className="text-lg font-bold uppercase tracking-widest bg-white/30 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/40 shadow-sm">{student.class}</span>
                           </div>
                         </div>

                         {/* Bottom Row: Info and Visa Logo-like decoration */}
                         <div className="w-full flex justify-between items-end mb-1 px-1 mt-3">
                           <div className="flex flex-col text-slate-800 font-medium">
                             <div className="flex items-baseline gap-2 mb-1">
                               <span className="text-[9px] font-bold tracking-widest uppercase opacity-70">MATRICULE</span>
                               <span className="text-sm font-mono tracking-wider drop-shadow-sm font-bold">{student.studentId}</span>
                             </div>
                             <div className="text-sm font-bold tracking-wide drop-shadow-sm uppercase">
                               {student.name}
                             </div>
                           </div>
                           
                           {/* A stylized M logo instead of Visa */}
                           <div className="flex items-center gap-1 opacity-90 drop-shadow-sm">
                             <div className="text-slate-800 font-black italic text-xl tracking-tighter">MATRICULE</div>
                           </div>
                         </div>
                      </div>"""


new_term_block = """                      <div 
                        className="w-full h-full p-6 flex flex-col justify-between relative overflow-hidden"
                        style={{ 
                          background: 'linear-gradient(132deg, #9CB7F5 0%, #D2D5F8 48%, #F7E4FA 100%)',
                          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.4)',
                        }}
                      >
                         {/* Inner shine for glass-like premium feel */}
                         <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                         {/* Top Row: Contactless Icon */}
                         <div className="w-full flex justify-end">
                           <Wifi size={24} className="rotate-90 text-white opacity-95" strokeWidth={2.5} />
                         </div>

                         {/* Middle Row: Chip and Balance */}
                         <div className="w-full flex justify-between items-center mt-3 px-0.5">
                           {/* EMV Chip */}
                           <svg width="42" height="32" viewBox="0 0 40 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-95">
                             <path d="M6 2H34C36.2091 2 38 3.79086 38 6V24C38 26.2091 36.2091 28 34 28H6C3.79086 28 2 26.2091 2 24V6C2 3.79086 3.79086 2 6 2Z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="2.5" strokeOpacity="0.9"/>
                             <path d="M14 10.5C14 9.11929 15.1193 8 16.5 8H23.5C24.8807 8 26 9.11929 26 10.5V19.5C26 20.8807 24.8807 22 23.5 22H16.5C15.1193 22 14 20.8807 14 19.5V10.5Z" stroke="white" strokeWidth="1.5" strokeOpacity="0.7"/>
                             <path d="M2 11H14M26 11H38M2 19H14M26 19H38M18 2V8M22 2V8M18 22V28M22 22V28" stroke="white" strokeWidth="1.5" strokeOpacity="0.7"/>
                           </svg>

                           {/* Info */}
                           <div className="flex items-center space-x-2.5">
                             <div className="w-[26px] h-[26px] rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm shadow-sm border border-white/10">
                               <Eye size={13} className="text-white" strokeWidth={2.5} />
                             </div>
                             <div className="flex flex-col text-white items-end text-right">
                               <span className="text-[14px] font-medium leading-tight">{student.name}</span>
                               <span className="text-[12px] font-semibold opacity-90">{student.class}</span>
                             </div>
                           </div>
                         </div>

                         {/* Bottom Row: Card Ending and Visa Logo */}
                         <div className="w-full flex justify-between items-end mb-1 px-1 mt-auto pt-4">
                           <div className="flex flex-col text-white font-medium">
                             <span className="text-[11px] tracking-wider mb-0.5 leading-none opacity-90 uppercase">Matricule</span>
                             <span className="text-[16px] tracking-wider leading-none">{student.studentId}</span>
                           </div>
                           
                           {/* Visa Logo SVG */}
                           <svg viewBox="0 0 256 83" width="55" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-100 drop-shadow-sm">
                             <path d="M110.12 80.957H92.68L103.541 2.052H120.98L110.12 80.957ZM184.28 2.21C184.28 2.21 161.854 1.157 149.333 13.997C149.333 13.997 137.914 25.101 138.071 43.15C138.071 43.15 138.86 63.882 153.28 73.195C153.28 73.195 163.698 79.51 176.702 79.668C176.702 79.668 196.277 79.51 210.169 66.882L204.643 42.676C204.643 42.676 193.75 49.938 181.752 49.307C181.752 49.307 167.387 48.201 166.755 35.257C166.755 35.257 165.492 21.05 183.017 19.314C183.017 19.314 191.067 18.682 201.328 22.313L206.854 2.21C206.854 2.21 197.382 -0.315 184.28 2.21ZM254.912 80.957H237.551L225.869 36.362L217.187 80.957H199.825L215.135 2.052H236.446L254.912 80.957ZM245.914 59.804L234.394 17.681L227.448 59.804H245.914ZM79.1037 80.957H60.4764L41.3756 22.155L38.3763 36.362L27.6419 80.957H9.1724L0 2.052H18.9431L23.0475 29.89L25.4154 18.997L31.1 2.052H49.894L79.1037 80.957Z" fill="white"/>
                           </svg>
                         </div>
                      </div>"""

content = content.replace(old_term_block, new_term_block)

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)

