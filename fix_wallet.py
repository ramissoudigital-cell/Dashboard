with open('components/WalletDashboard.tsx', 'r') as f:
    lines = f.readlines()

new_lines = []
skip = False
for i, line in enumerate(lines):
    if "const teachers = JSON.parse(localStorage.getItem('school_db_teachers')" in line and i > 700:
        skip = True
    if skip:
        if "return (" in line:
            skip = False
            new_lines.append("                return (\n")
        continue
    new_lines.append(line)

with open('components/WalletDashboard.tsx', 'w') as f:
    f.writelines(new_lines)

print("Cleaned WalletDashboard.tsx")
