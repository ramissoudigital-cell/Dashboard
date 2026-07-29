import fs from 'fs';
let code = fs.readFileSync('components/StudentsPage.tsx', 'utf8');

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
                    <h1 className="text-white text-[28px] font-bold tracking-tight">Présences</h1>
                    <p className="text-white/70 text-sm mt-1">Sélectionnez une classe pour commencer l'appel.</p>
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
                        <FileText className="w-5 h-5 text-slate-900" strokeWidth={2} />
                    </button>
                    <div className="hidden md:flex bg-white/20 px-4 py-2 rounded-xl border border-white/30 shadow-sm items-center gap-3 ml-2">
                        <Calendar size={18} className="text-white" />
                        <span className="text-sm font-bold text-white capitalize">{currentDate}</span>
                    </div>
                </div>
            </div>

            {/* Mobile App Bar */}
            <div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">
                <div>
                    <h1 className="text-slate-900 text-[28px] font-bold tracking-tight">Présences</h1>
                </div>
                <div className="flex space-x-3">
                    <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                        <Search className="w-5 h-5 text-slate-900" strokeWidth={2} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors">
                        <FileText className="w-5 h-5 text-slate-900" strokeWidth={2} />
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-t-[40px] px-6 pt-8 pb-32 md:px-8 md:pt-8 md:pb-24 shadow-2xl relative overflow-y-auto custom-scrollbar border-t border-white/50 md:border-none`;

code = code.replace(headerRegex, newHeader);

fs.writeFileSync('components/StudentsPage.tsx', code);
