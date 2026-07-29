import re

with open('components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

old_block = """         <div 
            onClick={() => setShowSuppliesModal(true)}
            className="mt-4 rounded-[24px] p-4 flex items-center justify-between bg-sky-50 border border-sky-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] cursor-pointer hover:scale-[1.02] transition-transform"
         >
            <div className="flex items-center gap-3 sm:gap-4">"""

new_block = """         <div 
            onClick={() => setShowSuppliesModal(true)}
            className="mt-4 rounded-[24px] p-4 flex items-center justify-between bg-sky-50 border border-sky-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] cursor-pointer hover:scale-[1.02] transition-transform gap-2"
         >
            <div className="flex items-center gap-3 sm:gap-4 shrink-1 min-w-0">"""

content = content.replace(old_block, new_block)

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(content)
