import re

def update_wallet():
    with open('components/WalletDashboard.tsx', 'r') as f:
        content = f.read()

    new_dob = """                       <div className="flex gap-4">
                           <div>
                               <p className="text-white/70 text-[10px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                               <p className="text-white font-bold text-[14px] drop-shadow-sm">{studentInfo.dob}</p>
                           </div>
                           <div className="border-l border-white/20 pl-4">
                               <p className="text-white/70 text-[10px] font-bold tracking-widest uppercase mb-0.5">SEXE</p>
                               <p className="text-white font-black text-[18px] drop-shadow-sm leading-none">{student?.gender || 'M'}</p>
                           </div>
                       </div>"""
                       
    old_dob = """                       <div>
                           <p className="text-white/70 text-[10px] font-bold tracking-widest uppercase mb-0.5">NÉ(E) LE</p>
                           <p className="text-white font-bold text-[14px] drop-shadow-sm">{studentInfo.dob}</p>
                       </div>"""
                       
    content = content.replace(old_dob, new_dob)
    
    with open('components/WalletDashboard.tsx', 'w') as f:
        f.write(content)

update_wallet()
