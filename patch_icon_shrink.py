import re

with open('components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<div className="w-12 h-12 rounded-[16px] bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">',
    '<div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-[16px] bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">'
)

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(content)


with open('components/Dashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">',
    '<div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">'
)

with open('components/Dashboard.tsx', 'w') as f:
    f.write(content)

