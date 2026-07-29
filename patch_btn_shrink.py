import re

with open('components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<span className="font-bold text-[10px] sm:text-xs bg-sky-600 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm whitespace-nowrap">',
    '<span className="font-bold text-[10px] sm:text-xs bg-sky-600 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm whitespace-nowrap shrink-0">'
)

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(content)

with open('components/Dashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<span className="font-bold text-[10px] sm:text-xs bg-sky-600 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:bg-sky-700 transition-colors whitespace-nowrap">',
    '<span className="font-bold text-[10px] sm:text-xs bg-sky-600 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0">'
)

with open('components/Dashboard.tsx', 'w') as f:
    f.write(content)

