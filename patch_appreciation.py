with open('components/AppreciationCard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    'interface AppreciationCardProps {\n    rank: number;\n    totalSize: number;\n}',
    'interface AppreciationCardProps {\n    rank: number;\n    totalSize: number;\n    canEdit?: boolean;\n}'
)

content = content.replace(
    'export const AppreciationCard: React.FC<AppreciationCardProps> = ({ rank, totalSize }) => {',
    'export const AppreciationCard: React.FC<AppreciationCardProps> = ({ rank, totalSize, canEdit = true }) => {'
)

content = content.replace(
    'onClick={() => setSelectedAppreciation(app.label)}',
    'onClick={() => canEdit && setSelectedAppreciation(app.label)}'
)

content = content.replace(
    "className={`transition-all hover:scale-110 ${isSelected ? app.color : 'text-slate-400 hover:text-slate-600'}`}",
    "className={`transition-all ${canEdit ? 'cursor-pointer hover:scale-110' : 'cursor-default'} ${isSelected ? app.color : 'text-slate-400'} ${canEdit && !isSelected ? 'hover:text-slate-600' : ''}`}"
)

old_signature_logic = """                {!isSigned ? (
                    <div className="flex items-center gap-2">
                        <input 
                            type="text" 
                            value={teacherName} 
                            onChange={(e) => setTeacherName(e.target.value)} 
                            placeholder="Nom du professeur" 
                            className="text-sm px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-400 text-slate-800 placeholder-slate-400 w-40"
                        />
                        <button 
                            onClick={() => { if (teacherName.trim()) setIsSigned(true); }}
                            className="px-3 py-1.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors"
                        >
                            Signer
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center cursor-pointer group px-4" onClick={() => setIsSigned(false)}>
                        <span 
                            style={{ fontFamily: "'Brush Script MT', 'Caveat', 'Cedarville Cursive', cursive" }} 
                            className="text-4xl text-slate-800 -rotate-6 group-hover:opacity-80 py-2 pr-2"
                        >
                            {teacherName}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 border-t border-slate-300 pt-1">
                            {teacherName}
                        </span>
                    </div>
                )}"""

new_signature_logic = """                {!isSigned ? (
                    canEdit ? (
                        <div className="flex items-center gap-2">
                            <input 
                                type="text" 
                                value={teacherName} 
                                onChange={(e) => setTeacherName(e.target.value)} 
                                placeholder="Nom du professeur" 
                                className="text-sm px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-400 text-slate-800 placeholder-slate-400 w-40"
                            />
                            <button 
                                onClick={() => { if (teacherName.trim()) setIsSigned(true); }}
                                className="px-3 py-1.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors"
                            >
                                Signer
                            </button>
                        </div>
                    ) : (
                        <span className="text-sm font-medium text-slate-400 italic">Non signé</span>
                    )
                ) : (
                    <div className={`flex flex-col items-center px-4 ${canEdit ? 'cursor-pointer group' : ''}`} onClick={() => canEdit && setIsSigned(false)}>
                        <span 
                            style={{ fontFamily: "'Brush Script MT', 'Caveat', 'Cedarville Cursive', cursive" }} 
                            className={`text-4xl text-slate-800 -rotate-6 py-2 pr-2 ${canEdit ? 'group-hover:opacity-80' : ''}`}
                        >
                            {teacherName}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 border-t border-slate-300 pt-1">
                            {teacherName}
                        </span>
                    </div>
                )}"""

content = content.replace(old_signature_logic, new_signature_logic)

with open('components/AppreciationCard.tsx', 'w') as f:
    f.write(content)
print("done")
