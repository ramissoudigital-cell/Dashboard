import re

with open('components/Dashboard.tsx', 'r') as f:
    content = f.read()

old_block = """            <div 
                onClick={() => setShowSuppliesModal(true)}
                className="p-3.5 flex items-center justify-between cursor-pointer transition-all group border border-sky-100 rounded-2xl bg-sky-50 hover:border-sky-200 hover:bg-sky-100/50 shadow-sm"
            >
                <div className="flex items-center gap-4">"""

new_block = """            <div 
                onClick={() => setShowSuppliesModal(true)}
                className="p-3.5 flex items-center justify-between cursor-pointer transition-all group border border-sky-100 rounded-2xl bg-sky-50 hover:border-sky-200 hover:bg-sky-100/50 shadow-sm gap-2"
            >
                <div className="flex items-center gap-3 sm:gap-4 shrink-1 min-w-0">"""

content = content.replace(old_block, new_block)

with open('components/Dashboard.tsx', 'w') as f:
    f.write(content)
