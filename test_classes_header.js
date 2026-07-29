import fs from 'fs';
let code = fs.readFileSync('components/ClassesPage.tsx', 'utf8');

// 1. Outer container (List View)
code = code.replace(
    /<div className="flex flex-col h-full md:p-8 animate-in fade-in duration-300 relative z-10 md:bg-transparent bg-\[#BFDBFE\] pt-12 md:pt-0">/g,
    '<div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] pt-12 md:pt-8">'
);

// 2. Desktop App Bar
const desktopAppBarRegex = /\{\/\* Desktop App Bar \*\/\}\n\s*<div className="hidden md:flex justify-between items-end mb-8( px-6 md:px-8)?">\n\s*<div>\n\s*<h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Classes<\/h1>\n\s*<p className="text-gray-500">Gestion des classes et emplois du temps<\/p>\n\s*<\/div>\n\s*<\/div>/g;

const newDesktopAppBar = `{/* Desktop App Bar */}
        <div className="hidden md:flex justify-between items-center mb-8 px-8 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight">Classes</h1>
                <p className="text-white/70 text-sm mt-1">Gestion des classes et emplois du temps</p>
            </div>
            <div className="flex items-center space-x-3">
                <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl border border-white/30 w-full md:w-96 text-white">
                  <Search className="text-white" size={20} />
                  <input 
                    type="text" 
                    placeholder="Rechercher une classe..." 
                    className="bg-transparent border-none outline-none text-white placeholder-white/70 font-medium w-full"
                  />
                </div>
                <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                    <BookOpen className="w-5 h-5 text-slate-900" strokeWidth={2} />
                </button>
            </div>
        </div>`;

code = code.replace(desktopAppBarRegex, newDesktopAppBar);

// 3. Inner Container (List View)
const innerContainerRegex = /<div className="flex-1 md:bg-transparent bg-white md:rounded-none rounded-t-\[40px\] md:px-0 px-6 md:pt-0 pt-8 shadow-2xl md:shadow-none overflow-y-auto pb-32 md:pb-8 border-t border-white\/50 md:border-none">/g;

code = code.replace(
    innerContainerRegex,
    '<div className="flex-1 bg-white rounded-t-[40px] px-6 md:px-8 pt-8 overflow-y-auto pb-32 md:pb-24 shadow-2xl relative border-t border-white/50 md:border-none">'
);

fs.writeFileSync('components/ClassesPage.tsx', code);
