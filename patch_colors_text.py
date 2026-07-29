import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

content = content.replace('text-slate-800', 'text-[#38BDF8]')

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)
