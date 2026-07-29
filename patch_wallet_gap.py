import re

with open('components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace('className="flex items-center space-x-4"', 'className="flex items-center gap-3 sm:gap-4"')

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(content)
