import re

with open('components/RegistrationPage.tsx', 'r') as f:
    content = f.read()

start_idx = content.find('{/* Schedule Editor Full Panel */}')
end_idx = content.find('      {/* Edit Modal (Nested) */}', start_idx)

if start_idx == -1 or end_idx == -1:
    print("Could not find boundaries")
else:
    # We want to replace the container up to the Edit Modal (Nested) part
    # Wait, the end of the container is after Edit Modal, but Edit Modal stays inside the main modal.
    # Let's just use string replacement for specific chunks.

    # 1. Replace the outer container and header
    old_header = """      {/* Schedule Editor Full Panel */}
      {showScheduleEditor && (
          <div className="fixed inset-0 z-50 bg-[#BFDBFE] flex flex-col animate-in slide-in-from-bottom-full duration-300">
                <div className="bg-white rounded-b-3xl shadow-sm px-4 py-4 md:px-8 md:py-6 flex items-center justify-between shrink-0 sticky top-0 z-10">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setShowScheduleEditor(false)}
                            className="w-10 h-10 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold text-slate-800">Emploi du temps</h2>
                            <p className="text-sm text-slate-500 font-medium">Configuration pour le nouveau professeur</p>
                        </div>
                    </div>
                </div>"""

    new_header = """      {/* Schedule Editor Full Panel */}
      {showScheduleEditor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowScheduleEditor(false)}></div>
              
              <div className="bg-white rounded-[2rem] w-full max-w-5xl h-[90vh] flex flex-col relative z-50 shadow-2xl animate-in zoom-in-95 overflow-hidden">
                <div className="bg-white px-6 py-5 flex items-center justify-between shrink-0 border-b border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 border border-gray-200">
                            {previewImage ? (
                                <img src={previewImage} alt="Teacher" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400"><Users size={24}/></div>
                            )}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">{teacherForm.firstName || 'Nouveau'} {teacherForm.lastName || 'Professeur'}</h2>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-sky-500">{teacherForm.subject || 'Matière non définie'}</span>
                                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-200">Mode Édition</span>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={() => setShowScheduleEditor(false)}
                        className="w-10 h-10 bg-white border border-gray-200 text-gray-500 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>"""

    content = content.replace(old_header, new_header)

    # 2. Replace Footer
    old_footer = """                {/* Footer */}
                <div className="p-4 bg-white border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 px-6 md:px-8 shrink-0">
                    <span>Cliquez sur une case pour modifier.</span>
                    <button onClick={() => setShowScheduleEditor(false)} className="px-6 py-2.5 rounded-xl font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-500/30 transition-all active:scale-95">Terminer</button>
                </div>"""

    new_footer = """                {/* Footer */}
                <div className="p-5 bg-white flex justify-between items-center text-sm font-medium text-gray-500 px-6 md:px-8 shrink-0">
                    <span>Cliquez sur une case pour modifier.</span>
                    <button onClick={() => setShowScheduleEditor(false)} className="font-bold text-slate-600 hover:text-slate-900 transition-colors">Fermer</button>
                </div>"""
                
    content = content.replace(old_footer, new_footer)

    with open('components/RegistrationPage.tsx', 'w') as f:
        f.write(content)
    
    print("Done")
