import re

with open('components/StudentCardSlider.tsx', 'r') as f:
    content = f.read()

theme_func = """  const getCardTheme = (className: string) => {
    const c = (className || '').toLowerCase();
    
    if (c.includes('6ème') || c.includes('5ème')) {
      return {
        bgMain: 'bg-emerald-400',
        bgAccent: 'bg-white',
        border1: 'border-emerald-50',
        border2: 'border-emerald-50/50',
        textRight: 'text-slate-800',
        pillBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        photoBorder: 'border-slate-200',
        genderBg: 'bg-slate-100 border-slate-200 text-slate-700'
      };
    }
    if (c.includes('4ème') || c.includes('3ème')) {
      return {
        bgMain: 'bg-[#0ea5e9]',
        bgAccent: 'bg-[#eab308]',
        border1: 'border-[#ca8a04]/10',
        border2: 'border-[#ca8a04]/5',
        textRight: 'text-white',
        pillBg: 'bg-white/25 text-white border-white/20 backdrop-blur-md',
        photoBorder: 'border-white/40',
        genderBg: 'bg-white/20 text-white border-white/30 backdrop-blur-md'
      };
    }
    if (c.includes('2nde') || c.includes('seconde') || c.includes('1ère') || c.includes('première')) {
      return {
        bgMain: 'bg-sky-400',
        bgAccent: 'bg-white',
        border1: 'border-sky-50',
        border2: 'border-sky-50/50',
        textRight: 'text-slate-800',
        pillBg: 'bg-sky-100 text-sky-800 border-sky-200',
        photoBorder: 'border-slate-200',
        genderBg: 'bg-slate-100 border-slate-200 text-slate-700'
      };
    }
    if (c.includes('tle') || c.includes('terminale')) {
      return {
        bgMain: 'bg-indigo-500',
        bgAccent: 'bg-white',
        border1: 'border-indigo-50',
        border2: 'border-indigo-50/50',
        textRight: 'text-slate-800',
        pillBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        photoBorder: 'border-slate-200',
        genderBg: 'bg-slate-100 border-slate-200 text-slate-700'
      };
    }
    return {
      bgMain: 'bg-[#0ea5e9]',
      bgAccent: 'bg-[#eab308]',
      border1: 'border-[#ca8a04]/10',
      border2: 'border-[#ca8a04]/5',
      textRight: 'text-white',
      pillBg: 'bg-white/25 text-white border-white/20 backdrop-blur-md',
      photoBorder: 'border-white/40',
      genderBg: 'bg-white/20 text-white border-white/30 backdrop-blur-md'
    };
  };

  const theme = getCardTheme(student.class);

  const getCardTitle = () => {"""

content = content.replace("  const getCardTitle = () => {", theme_func)


old_bg = """                {/* Background Styling */}
                <div className="absolute inset-0 bg-[#0ea5e9]"></div>
                <div
                  className="absolute inset-y-0 right-0 w-[65%] bg-[#eab308]"
                  style={{ borderTopLeftRadius: '200px', borderBottomLeftRadius: '40px' }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border-[30px] border-[#ca8a04]/10"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full border-[30px] border-[#ca8a04]/5"></div>
                </div>"""
                
new_bg = """                {/* Background Styling */}
                <div className={`absolute inset-0 ${theme.bgMain}`}></div>
                <div
                  className={`absolute inset-y-0 right-0 w-[65%] ${theme.bgAccent}`}
                  style={{ borderTopLeftRadius: '200px', borderBottomLeftRadius: '40px' }}
                >
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border-[30px] ${theme.border1}`}></div>
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full border-[30px] ${theme.border2}`}></div>
                </div>"""

content = content.replace(old_bg, new_bg)


old_right1 = """                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-xs font-black shadow-sm">
                        {student.gender || 'M'}
                      </div>
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-white/40 overflow-hidden bg-white shrink-0 shadow-md">"""
                      
new_right1 = """                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shadow-sm ${theme.genderBg}`}>
                        {student.gender || 'M'}
                      </div>
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 overflow-hidden bg-white shrink-0 shadow-md ${theme.photoBorder}`}>"""

content = content.replace(old_right1, new_right1)


old_right2 = """                    <div className="text-right">
                      <h2 className="text-white font-bold text-base md:text-lg mb-1 drop-shadow-sm leading-tight">
                        {student.name}
                      </h2>
                      <span className="inline-block bg-white/25 text-white text-xs font-semibold px-3 py-1 rounded-lg backdrop-blur-md border border-white/20">
                        {student.class}
                      </span>
                    </div>"""
                    
new_right2 = """                    <div className="text-right">
                      <h2 className={`font-bold text-base md:text-lg mb-1 drop-shadow-sm leading-tight ${theme.textRight}`}>
                        {student.name}
                      </h2>
                      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-lg border ${theme.pillBg}`}>
                        {student.class}
                      </span>
                    </div>"""

content = content.replace(old_right2, new_right2)

with open('components/StudentCardSlider.tsx', 'w') as f:
    f.write(content)

