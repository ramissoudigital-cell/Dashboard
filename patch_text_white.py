import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

content = content.replace("isTerminale ? 'text-slate-800' : 'text-white'", "isTerminale ? 'text-white' : 'text-white'")
content = content.replace("isTerminale ? 'text-slate-800' : 'text-slate-800 md:text-white'", "isTerminale ? 'text-white' : 'text-slate-800 md:text-white'")
content = content.replace("isTerminale ? 'text-slate-800/80' : 'text-slate-800 md:text-white/75'", "isTerminale ? 'text-white/80' : 'text-slate-800 md:text-white/75'")

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)
