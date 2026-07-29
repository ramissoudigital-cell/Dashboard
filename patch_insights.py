import re

def update_insights():
    with open('components/InsightsPage.tsx', 'r') as f:
        content = f.read()

    # 1. Add X to imports
    if ' X,' not in content and 'X ' not in content:
        content = content.replace("import { Search,", "import { Search, X,")
        
    if ' AnimatePresence' not in content:
        content = content.replace("import { motion } from 'framer-motion';", "import { motion, AnimatePresence } from 'framer-motion';")
        content = content.replace("import { AreaChart", "import { motion, AnimatePresence } from 'framer-motion';\nimport { AreaChart")

    # 2. Add State
    state_decl = "  const [selectedStudentForAction, setSelectedStudentForAction] = useState<StudentFinancial | null>(null);"
    content = content.replace("  const [searchTerm, setSearchTerm] = useState('');", "  const [searchTerm, setSearchTerm] = useState('');\n" + state_decl)

    # 3. Add Modal at the end of the return statement
    modal_code = """      {/* Action Modal */}
      <AnimatePresence>
        {selectedStudentForAction && (
          <div className="fixed inset-0 z-[120] flex items-end md:items-center justify-center p-4 md:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSelectedStudentForAction(null)}
            />
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-2xl z-10 w-full max-w-sm flex flex-col relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                 <div className="flex items-center gap-4">
                     <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black bg-sky-100 text-sky-600 shadow-inner`}>
                          {selectedStudentForAction.name.charAt(0)}
                     </div>
                     <div>
                         <h3 className="text-xl font-bold text-gray-800 leading-tight">{selectedStudentForAction.name}</h3>
                         <span className="inline-block bg-sky-50 text-sky-600 text-xs font-bold px-3 py-1 rounded-lg mt-2">
                             {selectedStudentForAction.class}
                         </span>
                     </div>
                 </div>
                 <button onClick={() => setSelectedStudentForAction(null)} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors">
                     <X size={20} />
                 </button>
              </div>

              <div className="bg-gray-50/80 rounded-2xl p-5 mb-8 border border-gray-100">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Contact Parent</p>
                  <p className="text-base font-bold text-gray-800 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                          <Smartphone size={16} className="text-sky-500" />
                      </div>
                      {selectedStudentForAction.parentPhone}
                  </p>
                  <p className="text-sm text-gray-500 font-medium mt-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                      {selectedStudentForAction.parentName}
                  </p>
              </div>

              <div className="flex flex-col gap-3">
                  <button
                    onClick={() => {
                        handleReminder(selectedStudentForAction);
                        setSelectedStudentForAction(null);
                    }}
                    className="w-full py-4 rounded-2xl font-bold bg-sky-50 text-sky-600 hover:bg-sky-100 transition-colors flex items-center justify-center gap-2"
                  >
                      <Send size={18} />
                      Message aux parents
                  </button>
                  <button
                    onClick={() => {
                        alert(`ENCAISSEMENT pour ${selectedStudentForAction.name}\\n\\nL'élève est venu payer sa scolarité.`);
                        setSelectedStudentForAction(null);
                    }}
                    className="w-full py-4 rounded-2xl font-bold bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2"
                  >
                      <Wallet size={18} />
                      Encaisser
                  </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};"""

    content = content.replace("    </div>\n  );\n};", modal_code)

    # 4. Make row clickable
    # We find the row div and make it trigger the modal.
    # Note: we need to handle the nested button (Send) event propagation so it doesn't open the modal if we just click the send button.
    old_row = 'className="grid grid-cols-12 items-center px-6 md:px-8 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors group"'
    new_row = 'className="grid grid-cols-12 items-center px-6 md:px-8 py-4 border-b border-gray-50 hover:bg-sky-50 cursor-pointer transition-colors group" onClick={() => setSelectedStudentForAction(student)}'
    content = content.replace(old_row, new_row)
    
    # Handle stopPropagation on the inner button
    old_button = 'onClick={() => handleReminder(student)}'
    new_button = 'onClick={(e) => { e.stopPropagation(); handleReminder(student); }}'
    content = content.replace(old_button, new_button)

    with open('components/InsightsPage.tsx', 'w') as f:
        f.write(content)

update_insights()
