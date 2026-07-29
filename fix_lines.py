import sys

def main():
    with open('components/WalletDashboard.tsx', 'r') as f:
        lines = f.readlines()
        
    start_idx = -1
    end_idx = -1
    
    for i, line in enumerate(lines):
        if '{/* Carte Étudiant Section */}' in line:
            start_idx = i
            break
            
    for i in range(start_idx, len(lines)):
        if '{/* Absence Bottom Sheet */}' in line:
            end_idx = i
            break
            
    # wait, end_idx might be tricky. Let's just find exactly 
    # the index of '{/* Absence Bottom Sheet */}'.
    for i in range(len(lines)):
        if '{/* Absence Bottom Sheet */}' in lines[i]:
            end_idx = i
            break
            
    if start_idx != -1 and end_idx != -1:
        replacement = """         {/* Carte Étudiant Section */}
         <div className="flex justify-between items-center mb-4 px-1">
            <h2 className="text-slate-900 text-[18px] font-semibold tracking-wide">Carte Étudiant</h2>
            <div className="flex items-center gap-2">
                {(!readOnly || currentUser?.role === 'educator') && currentUser?.role !== 'teacher' && (
                    <button 
                        onClick={() => {
                            setEditStudentForm(studentInfo);
                            setShowEditStudentModal(true);
                        }}
                        className="w-8 h-8 rounded-full bg-[#f8fafc] flex items-center justify-center hover:bg-slate-100 transition-colors border border-slate-100"
                    >
                        <PenLine size={14} className="text-slate-400" />
                    </button>
                )}
                {onDelete && (
                    <button 
                        onClick={() => setShowDeleteStudentConfirm(true)}
                        className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors"
                    >
                        <Trash2 size={14} className="text-red-500" />
                    </button>
                )}
            </div>
         </div>
         
         <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-[32px] p-6 text-white shadow-[0_20px_40px_-15px_rgba(15,23,42,0.6)] relative overflow-hidden mb-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 flex items-center space-x-5">
                <img src={studentInfo.photo} alt={studentInfo.name} className="w-[72px] h-[72px] rounded-2xl object-cover border-2 border-white/20 shadow-xl" />
                <div>
                    <h3 className="font-bold text-[22px] tracking-wide leading-tight">{studentInfo.name}</h3>
                    <p className="text-sky-300 font-medium mt-1">{studentInfo.className}</p>
                    <p className="text-slate-400 text-[13px] mt-1 font-mono">{studentInfo.matricule}</p>
                </div>
            </div>
         </div>

         {/* Assiduité Widget */}
         <div 
            onClick={() => setShowAbsenceModal(true)}
            className={`rounded-[24px] p-4 flex items-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04)] border cursor-pointer hover:scale-[1.02] transition-transform ${unjustifiedAbsenceHours > 0 ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'}`}
         >
             <div className="flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${unjustifiedAbsenceHours > 0 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                     <Clock size={24} />
                 </div>
                 <div>
                     <p className="text-slate-900 font-bold">{totalAbsences + totalLates} Événements</p>
                     <p className="text-slate-500 text-xs mt-0.5">Assiduité</p>
                 </div>
             </div>
             <ChevronRight className="text-slate-400" />
         </div>

         {/* Matières & Résultats */}
         <div className="mt-8 mb-6">
            <h2 className="text-slate-900 text-[20px] font-bold tracking-wide px-1">Matières & Résultats</h2>
         </div>
         
         <div className="space-y-4">
            {subjects.map((subject, idx) => {
                const isTeacher = currentUser?.role === "teacher";
                const isSubjectDisabled = isTeacher && currentUser?.subject && subject.name !== currentUser.subject;
                return (
                <div
                    key={idx}
                    onClick={() => !isSubjectDisabled && handleSelectSubject(subject)}
                   className={`bg-white rounded-[24px] p-4 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] ${isSubjectDisabled ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer hover:scale-[1.02] transition-transform'}`}
                    style={{ border: subject.active ? `1.5px solid ${subject.hex}` : '1.5px solid #f1f5f9' }}
                >
                    <div className="flex items-center space-x-4">
                        <div className={`w-[52px] h-[52px] rounded-[18px] ${subject.color} flex items-center justify-center text-white shadow-sm`}>
                            <BookOpen className="w-[26px] h-[26px]" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h3 className="text-slate-900 font-bold text-[16px]">{subject.name}</h3>
                            <p className="text-slate-400 text-[13px] font-medium mt-0.5">Coef. {subject.coef}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="text-right">
                            <span className="text-slate-900 font-bold text-[18px]">{subject.grade}</span>
                            <span className="text-slate-400 text-[12px] font-medium ml-1">/ 20</span>
                        </div>
                    </div>
                </div>
            );})}
         </div>

         {/* Moyennes par Matière Widget */}
         <div className="mt-8">
               <h2 className="text-slate-900 text-[18px] font-bold tracking-wide mb-4">Moyennes par Matière (trimestrielle)</h2>
               <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-50 flex items-center gap-6">
               <div className="relative w-[120px] h-[120px] shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                     <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                     {subjects.map((sub, i) => {
                         const dasharray = 2 * Math.PI * 40;
                         const offset = dasharray - (sub.grade / 20 * dasharray);
                         return (
                            <circle 
                               key={i}
                               cx="50" cy="50" r="40" 
                               fill="none" 
                               stroke={sub.hex} 
                               strokeWidth="12"
                               strokeDasharray={dasharray}
                               strokeDashoffset={offset}
                               className="transition-all duration-1000 ease-out origin-center"
                               style={{ transform: `rotate(${i * (360 / subjects.length)}deg)` }}
                            />
                         );
                     })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className="text-2xl font-bold text-slate-900">{studentInfo.average}</span>
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">/ 20</span>
                  </div>
               </div>
               
               {/* Subjects Breakdown List */}
               <div className="flex-1 w-full space-y-3">
                  {subjects.map((sub, i) => (
                     <div key={i} className="flex items-center justify-between text-[13px]">
                        <div className="flex items-center space-x-2.5">
                           <span className={`w-2.5 h-2.5 rounded-full ${sub.color} shrink-0`}></span>
                           <span className="text-slate-600 font-medium">{sub.name}</span>
                        </div>
                        <div className="text-right">
                           <span className="text-slate-900 font-bold">{sub.grade}</span>
                           <span className="text-slate-400 text-[11px] font-medium ml-1">/20</span>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* Grade Details Bottom Sheet */}
      <AnimatePresence>
      {selectedSubject && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
                onClick={() => {
                    setSelectedSubject(null);
                    setShowAddGrade(false);
                }}
            ></motion.div>
            <motion.div 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="bg-white rounded-t-[2.5rem] p-6 pb-safe relative w-full h-[85vh] shadow-2xl flex flex-col"
            >
                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 shrink-0" />
                <div className="flex justify-between items-center mb-6 shrink-0">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">{selectedSubject?.name}</h2>
                        <p className="text-slate-500 font-medium mt-1">Notes & Devoirs</p>
                    </div>
                    {!readOnly && (
                            <button 
                                onClick={() => setShowAddGrade(!showAddGrade)}
                                className="flex items-center gap-1 text-sm font-semibold text-sky-600 bg-sky-50 px-3 py-1.5 rounded-xl hover:bg-sky-100 whitespace-nowrap"
                            >
                                <Plus size={16} /> Ajouter
                            </button>
                    )}
                </div>

                {/* Add Grade Form (Only if not ReadOnly) */}
                {showAddGrade && !readOnly && (
                    <div className="mb-6 bg-gray-50 p-4 rounded-2xl border border-gray-100 animate-in slide-in-from-top-2 shrink-0">
                         <div className="grid grid-cols-2 gap-2 mb-2">
                            <select 
                                className="col-span-2 p-2 rounded border bg-white" 
                                value={newGradeForm.type} 
                                onChange={e => setNewGradeForm({...newGradeForm, type: e.target.value, coef: e.target.value === 'interrogation' ? '1' : newGradeForm.coef})}
                            >
                                <option value="devoir">Devoir</option>
                                <option value="interrogation">Interrogation</option>
                            </select>
                            <input placeholder="Titre" className={newGradeForm.type === 'devoir' ? 'col-span-2 p-2 rounded border' : 'p-2 rounded border'} value={newGradeForm.title} onChange={e => setNewGradeForm({...newGradeForm, title: e.target.value})} />
                            <input type="number" placeholder="Note /20" className="p-2 rounded border" value={newGradeForm.score} onChange={e => setNewGradeForm({...newGradeForm, score: e.target.value})} />
                            {newGradeForm.type === 'devoir' && (
                                <input type="number" placeholder="Coefficient (ex: 2)" className="p-2 rounded border" value={newGradeForm.coef} onChange={e => setNewGradeForm({...newGradeForm, coef: e.target.value})} />
                            )}
                         </div>
                         <button onClick={handleAddGrade} className="w-full bg-sky-600 text-white font-bold py-2 rounded-xl mt-2">Valider</button>
                    </div>
                )}

                <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2 custom-scrollbar pb-12">
                    {currentGrades.length === 0 ? (
                        <div className="text-center py-8 text-gray-500 text-sm">
                            Aucune note enregistrée.
                        </div>
                    ) : (
                        currentGrades.map((grade) => (
                            <div key={grade.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shrink-0 group">
                            {editingGradeId === grade.id ? (
                                <div className="flex items-center gap-2 w-full">
                                    <div className="flex flex-col gap-2 flex-1">
                                        <input className="p-2 text-sm rounded border border-gray-200" value={editGradeForm.title} onChange={e => setEditGradeForm({...editGradeForm, title: e.target.value})} />
                                        <input type="number" className="p-2 text-sm rounded border border-gray-200" value={editGradeForm.score} onChange={e => setEditGradeForm({...editGradeForm, score: e.target.value})} />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button onClick={handleSaveEditGrade} className="p-2 bg-sky-100 text-sky-600 rounded-lg hover:bg-sky-200 transition-colors">
                                            <Save size={16} />
                                        </button>
                                        <button onClick={() => setEditingGradeId(null)} className="p-2 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors">
                                            <X size={16} />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-gray-800">{grade.title}</span>
                                        <span className="text-xs text-gray-400">{grade.date}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-lg font-bold text-sky-600">{grade.score}/20</span>
                                        {!readOnly && (
                                            <div className="flex items-center gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleEditGrade(grade)} className="p-1.5 text-gray-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">
                                                    <PenLine size={16} />
                                                </button>
                                                <button onClick={() => handleDeleteGrade(grade.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    ))
                )}
                
                </div>
                {!readOnly && (
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-2 shrink-0">
                        <button 
                            onClick={handleAddMinus}
                            className="flex items-center gap-1 text-sm font-semibold text-red-600 bg-red-50 px-4 py-2 rounded-xl hover:bg-red-100 whitespace-nowrap transition-colors"
                        >
                            <Minus size={16} /> Donner un -
                        </button>
                        <button 
                            onClick={handleAddBonus}
                            className="flex items-center gap-1 text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 whitespace-nowrap transition-colors"
                        >
                            <Plus size={16} /> Donner un +
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
      )}
      </AnimatePresence>
"""
        new_lines = lines[:start_idx] + [replacement + "\n"] + lines[end_idx:]
        with open('components/WalletDashboard.tsx', 'w') as f:
            f.writelines(new_lines)
        print(f"Replaced {end_idx - start_idx} lines.")
    else:
        print(f"Failed to find indices. start: {start_idx}, end: {end_idx}")

if __name__ == '__main__':
    main()
