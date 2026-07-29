import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

old_theme = """    if (c.includes('tle') || c.includes('terminale')) {
      return {
        bgMain: 'bg-indigo-500',
        bgAccent: 'bg-white',
        border1: 'border-indigo-50',
        border2: 'border-indigo-50/50',
        textRight: 'text-[#38BDF8]',
        pillBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        photoBorder: 'border-slate-200',
        genderBg: 'bg-slate-100 border-slate-200 text-slate-700'
      };
    }"""

new_theme = """    if (c.includes('tle') || c.includes('terminale')) {
      return {
        bgMain: 'bg-indigo-500',
        bgAccent: 'bg-white',
        border1: 'border-indigo-50',
        border2: 'border-indigo-50/50',
        textRight: 'text-white',
        pillBg: 'bg-white/25 text-white border-white/20 backdrop-blur-md',
        photoBorder: 'border-white/40',
        genderBg: 'bg-white/20 text-white border-white/30 backdrop-blur-md'
      };
    }"""

content = content.replace(old_theme, new_theme)

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)
