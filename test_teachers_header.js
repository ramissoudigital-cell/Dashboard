import fs from 'fs';
let code = fs.readFileSync('components/TeachersPage.tsx', 'utf8');

// Outer container
code = code.replace(
    /<div className="flex flex-col h-full w-full relative z-10 pt-12 md:pt-8 md:px-8 overflow-hidden bg-\[#BFDBFE\] md:bg-transparent animate-in fade-in duration-300">/g,
    '<div className="flex flex-col h-full w-full relative z-10 pt-12 md:pt-8 overflow-hidden bg-[#BFDBFE] animate-in fade-in duration-300">'
);

// Unified Header
const headerRegex = /\{\/\* Unified Header \*\/\}\n\s*<div className="flex justify-between items-center mb-8 px-6 md:px-0 shrink-0">([\s\S]*?)<\/div>\n\s*<\/div>\n\s*<div className="flex-1 bg-white md:bg-transparent/g;

const newHeader = `{/* Unified Header */}
        <div className="hidden md:flex justify-between items-center mb-8 px-8 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight">Professeurs</h1>
                <p className="text-white/70 text-sm mt-1">Gérez le corps enseignant et leurs emplois du temps.</p>
            </div>
            <div className="flex items-center space-x-3">
                <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl border border-white/30 w-full md:w-96 text-white">
                  <Search className="text-white" size={20} />
                  <input 
                    type="text" 
                    placeholder="Rechercher un professeur..." 
                    className="bg-transparent border-none outline-none text-white placeholder-white/70 font-medium w-full"
                  />
                </div>
                {currentUser?.role === 'admin' && (
                    <button className="bg-white text-[#0ea5e9] px-6 py-2 rounded-xl font-medium shadow-sm border border-white/50 hover:bg-white/90 transition-colors">
                        + Ajouter
                    </button>
                )}
            </div>
        </div>

        {/* Mobile App Bar */}
        <div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">
            <div>
                <h1 className="text-slate-900 text-[28px] font-bold tracking-tight">Professeurs</h1>
            </div>
            <div className="flex items-center space-x-3">
                <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                    <Search className="w-5 h-5 text-slate-900" strokeWidth={2} />
                </button>
            </div>
        </div>

      <div className="flex-1 bg-white rounded-t-[40px] px-6 pt-8 pb-32 md:px-8 md:pt-8 md:pb-24 shadow-2xl relative overflow-y-auto custom-scrollbar border-t border-white/50 md:border-none`;

code = code.replace(headerRegex, newHeader);

fs.writeFileSync('components/TeachersPage.tsx', code);
