with open('components/ClassesPage.tsx', 'r') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if i > 500 and "bg-[#BFDBFE] md:bg-white" in line:
        lines[i] = line.replace("md:bg-white", "")

with open('components/ClassesPage.tsx', 'w') as f:
    f.writelines(lines)
