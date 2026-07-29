import re

with open('components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

content = content.replace("<SpendsChart data={[]} overallAverage={overallAverage} />", "<SpendsChart data={student?.performance || []} overallAverage={overallAverage} />")

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(content)
