import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

# Add Wifi and Eye to imports
content = content.replace("UserCheck } from 'lucide-react';", "UserCheck, Wifi, Eye } from 'lucide-react';")

# Find the start of the card content
old_card_content = """                {/* Background Styling */}
                <div className={`absolute inset-0 ${theme.bgMain}`}></div>
                <div
                  className={`absolute inset-y-0 right-0 w-[65%] ${theme.bgAccent}`}
                  style={{ borderTopLeftRadius: '200px', borderBottomLeftRadius: '40px' }}
                >
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border-[30px] ${theme.border1}`}></div>
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full border-[30px] ${theme.border2}`}></div>
                </div>

                {/* Content Layer */}
                <div className="relative z-10 w-full h-full p-5 flex flex-col justify-between text-white">"""

new_card_content = """                {(() => {
                  const isTerminale = (student.class || '').toLowerCase().includes('tle') || (student.class || '').toLowerCase().includes('terminale');
                  
                  if (isTerminale) {
                    return (
                      <div 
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
                      </div>
                    );
                  }

                  return (
                    <>
                      {/* Background Styling */}
                      <div className={`absolute inset-0 ${theme.bgMain}`}></div>
                      <div
                        className={`absolute inset-y-0 right-0 w-[65%] ${theme.bgAccent}`}
                        style={{ borderTopLeftRadius: '200px', borderBottomLeftRadius: '40px' }}
                      >
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border-[30px] ${theme.border1}`}></div>
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full border-[30px] ${theme.border2}`}></div>
                      </div>

                      {/* Content Layer */}
                      <div className="relative z-10 w-full h-full p-5 flex flex-col justify-between text-white">
"""

end_of_card_content = """                    </div>
                  </div>
                </div>
              </motion.div>"""

new_end_of_card_content = """                    </div>
                  </div>
                </div>
                </>
                  );
                })()}
              </motion.div>"""

if old_card_content in content and end_of_card_content in content:
    content = content.replace(old_card_content, new_card_content)
    content = content.replace(end_of_card_content, new_end_of_card_content, 1) # Only first occurrence to close CARD 1
    with open('components/StudentCardSlider.tsx', 'w') as f:
        f.write(content)
    print("Replaced successfully")
else:
    print("Failed to replace")
    if old_card_content not in content:
        print("old_card_content not found")
    if end_of_card_content not in content:
        print("end_of_card_content not found")

