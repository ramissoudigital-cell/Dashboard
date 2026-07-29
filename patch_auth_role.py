import re

with open('src/screens/AuthView.tsx', 'r') as f:
    content = f.read()

content = content.replace("role: 'client' | 'freelancer'", "role: 'client' | 'freelancer' | 'directeur'")
content = content.replace("initialRole: 'client' | 'freelancer'", "initialRole: 'client' | 'freelancer' | 'directeur'")
content = content.replace("useState<'client' | 'freelancer'>(initialRole)", "useState<'client' | 'freelancer' | 'directeur'>(initialRole)")

# The role toggle
old_toggle = "setRole(prev => prev === 'client' ? 'freelancer' : 'client');"
new_toggle = "setRole(prev => prev === 'client' ? 'freelancer' : prev === 'freelancer' ? 'directeur' : 'client');"
content = content.replace(old_toggle, new_toggle)

with open('src/screens/AuthView.tsx', 'w') as f:
    f.write(content)
