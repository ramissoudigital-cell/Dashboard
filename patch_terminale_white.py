import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

old_theme = """    if (c.includes('tle') || c.includes('terminale')) {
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

new_theme = """    if (c.includes('tle') || c.includes('terminale')) {
      return {
        bgMain: 'bg-indigo-500',
        bgAccent: 'bg-white',
        border1: 'border-indigo-50',
        border2: 'border-indigo-50/50',
        textRight: 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]',
        pillBg: 'bg-white/40 text-white border-white/50 backdrop-blur-md drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]',
        photoBorder: 'border-white/50',
        genderBg: 'bg-white/40 text-white border-white/50 backdrop-blur-md'
      };
    }"""

content = content.replace(old_theme, new_theme)

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)
