import fs from 'fs';
let code = fs.readFileSync('components/InsightsPage.tsx', 'utf8');

// List view outer container:
code = code.replace(
    /<div className="flex flex-col h-full p-4 md:p-8 animate-in fade-in duration-300">/g,
    '<div className="flex flex-col h-full w-full relative z-10 pt-12 md:pt-8 overflow-hidden bg-[#BFDBFE] animate-in fade-in duration-300">'
);

// List view header:
const headerRegex = /\{\/\* Header \*\/\}\n\s*<div className="flex justify-between items-center mb-8 shrink-0">([\s\S]*?)<\/div>\n\s*<\/div>\n\s*\{\/\* Classes Grid \*\/\}/g;

const newHeader = `{/* Unified Header */}
        <div className="hidden md:flex justify-between items-center mb-8 px-8 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight">Finances & Scolarité</h1>
                <p className="text-white/70 text-sm mt-1">Suivi des paiements par classe.</p>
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
            </div>
        </div>

        {/* Mobile App Bar */}
        <div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">
            <div>
                <h1 className="text-slate-900 text-[28px] font-bold tracking-tight">Finances</h1>
            </div>
        </div>

        <div className="flex-1 bg-white rounded-t-[40px] px-6 pt-8 pb-32 md:px-8 md:pt-8 md:pb-24 shadow-2xl relative overflow-y-auto custom-scrollbar border-t border-white/50 md:border-none">
            {/* Classes Grid */}`;

code = code.replace(headerRegex, newHeader);

if (code.endsWith("</div>\n  );\n};")) {
    code = code.replace("</div>\n  );\n};", "</div>\n    </div>\n  );\n};");
} else if (code.endsWith("</div>\n  ); \n};")) {
    code = code.replace("</div>\n  ); \n};", "</div>\n    </div>\n  ); \n};");
} else {
    code = code.substring(0, code.lastIndexOf('</div>')) + '</div>\n</div>\n  );\n};\n';
}

fs.writeFileSync('components/InsightsPage.tsx', code);
