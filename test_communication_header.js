import fs from 'fs';
let code = fs.readFileSync('components/CommunicationPage.tsx', 'utf8');

// Outer container
code = code.replace(
    /<div className="flex flex-col h-full p-8 animate-in fade-in duration-300 overflow-y-auto relative">/g,
    '<div className="flex flex-col h-full w-full relative z-10 pt-12 md:pt-8 overflow-hidden bg-[#BFDBFE] animate-in fade-in duration-300">'
);

// Unified Header
const headerRegex = /<div className="flex justify-between items-center mb-8">([\s\S]*?)<\/div>\n\s*<\/div>\n\s*<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">/g;

const newHeader = `{/* Unified Header */}
        <div className="hidden md:flex justify-between items-center mb-8 px-8 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight flex items-center gap-3">
                    <MessageCircle className="text-white" />
                    Communication Parents
                </h1>
                <p className="text-white/70 text-sm mt-1">Diffusion de messages groupés en un clic.</p>
            </div>
            
            <div className="flex items-center space-x-3">
                <div className="hidden md:flex bg-white/20 px-4 py-2 rounded-xl border border-white/30 shadow-sm items-center gap-3 ml-2">
                    <Smartphone size={18} className="text-white" />
                    <span className="text-sm font-bold text-white capitalize">{validNumbers} / {totalRecipients} Contacts</span>
                </div>
            </div>
        </div>

        {/* Mobile App Bar */}
        <div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">
            <div>
                <h1 className="text-slate-900 text-[28px] font-bold tracking-tight">Messages</h1>
            </div>
            <div className="flex items-center space-x-3">
                <div className="flex bg-white/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/50 shadow-sm items-center gap-2">
                    <Smartphone size={16} className="text-slate-700" />
                    <span className="text-xs font-bold text-slate-700">{validNumbers}/{totalRecipients}</span>
                </div>
            </div>
        </div>

        <div className="flex-1 bg-white rounded-t-[40px] px-6 pt-8 pb-32 md:px-8 md:pt-8 md:pb-24 shadow-2xl relative overflow-y-auto custom-scrollbar border-t border-white/50 md:border-none">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">`;

code = code.replace(headerRegex, newHeader);

// We need to add one closing `</div>` at the end of the component since we introduced a new wrapper layer.
// Let's check the end of the file.
fs.writeFileSync('components/CommunicationPage.tsx', code);
