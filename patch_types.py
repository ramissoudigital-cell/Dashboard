import re

with open('src/types.ts', 'r') as f:
    content = f.read()

content = content.replace("role: 'client' | 'freelancer';", "role: 'client' | 'freelancer' | 'directeur';\n  accreditationCode?: string;")

with open('src/types.ts', 'w') as f:
    f.write(content)

