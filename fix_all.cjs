const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

const regex = /\{\/\* Carte Étudiant Section \*\/\}[\s\S]*?\{\/\* Grade Details Bottom Sheet \*\/\}/;

const replacement = `{/* Carte Étudiant Section */}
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
            className={\`rounded-[24px] p-4 flex items-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04)] border cursor-pointer hover:scale-[1.02] transition-transform \${unjustifiedAbsenceHours > 0 ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'}\`}
         >
             <div className="flex items-center gap-4">
                 <div className={\`w-12 h-12 rounded-2xl flex items-center justify-center \${unjustifiedAbsenceHours > 0 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}\`}>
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
                   className={\`bg-white rounded-[24px] p-4 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] \${isSubjectDisabled ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer hover:scale-[1.02] transition-transform'}\`}
                    style={{ border: subject.active ? \`1.5px solid \${subject.hex}\` : '1.5px solid #f1f5f9' }}
                >
                    <div className="flex items-center space-x-4">
                        <div className={\`w-[52px] h-[52px] rounded-[18px] \${subject.color} flex items-center justify-center text-white shadow-sm\`}>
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
                               style={{ transform: \`rotate(\${i * (360 / subjects.length)}deg)\` }}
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
                           <span className={\`w-2.5 h-2.5 rounded-full \${sub.color} shrink-0\`}></span>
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

      {/* Grade Details Bottom Sheet */}`;

code = code.replace(regex, replacement);

fs.writeFileSync('components/WalletDashboard.tsx', code);
