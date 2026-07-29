import re

def update_file():
    with open('components/InsightsPage.tsx', 'r') as f:
        content = f.read()

    # 1. State changes
    content = content.replace("const [financials] = useState<StudentFinancial[]>(generateFinancialData());", "const [financials, setFinancials] = useState<StudentFinancial[]>(generateFinancialData());")
    
    state_decl_old = "  const [selectedStudentForAction, setSelectedStudentForAction] = useState<StudentFinancial | null>(null);"
    state_decl_new = """  const [selectedStudentForAction, setSelectedStudentForAction] = useState<StudentFinancial | null>(null);
  const [modalMode, setModalMode] = useState<'details' | 'payment' | 'message'>('details');
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [messageContent, setMessageContent] = useState<string>('');

  const openActionModal = (student: StudentFinancial) => {
      setSelectedStudentForAction(student);
      setModalMode('details');
      setPaymentAmount('');
      const reste = student.tuitionTotal - student.tuitionPaid;
      setMessageContent(`Bonjour M/Mme ${student.parentName},\\n\\nSauf erreur de notre part, le solde de la scolarité de ${student.name} est débiteur de ${reste.toLocaleString()} FCFA.\\n\\nMerci de bien vouloir régulariser cette situation dans les plus brefs délais.\\n\\nCordialement,\\nLa Direction.`);
  };

  const openMessageModal = (student: StudentFinancial) => {
      setSelectedStudentForAction(student);
      setModalMode('message');
      const reste = student.tuitionTotal - student.tuitionPaid;
      setMessageContent(`Bonjour M/Mme ${student.parentName},\\n\\nSauf erreur de notre part, le solde de la scolarité de ${student.name} est débiteur de ${reste.toLocaleString()} FCFA.\\n\\nMerci de bien vouloir régulariser cette situation dans les plus brefs délais.\\n\\nCordialement,\\nLa Direction.`);
  };

  const handlePayment = () => {
      if (!selectedStudentForAction) return;
      const amount = parseFloat(paymentAmount);
      if (isNaN(amount) || amount <= 0) return;
      
      setFinancials(prev => prev.map(s => {
          if (s.id === selectedStudentForAction.id) {
              const newPaid = s.tuitionPaid + amount;
              return {
                  ...s,
                  tuitionPaid: newPaid,
                  status: newPaid >= s.tuitionTotal ? 'paid' : (newPaid > 0 ? 'partial' : 'unpaid')
              };
          }
          return s;
      }));
      setSelectedStudentForAction(null);
  };
  
  const handleSendMessage = () => {
      if (!selectedStudentForAction) return;
      alert(`Message envoyé à ${selectedStudentForAction.parentPhone}:\\n\\n${messageContent}`);
      setSelectedStudentForAction(null);
  };"""
    
    content = content.replace(state_decl_old, state_decl_new)

    # 2. Remove old handleReminder definition
    old_handle_reminder = r"  const handleReminder = \(student: StudentFinancial\) => \{.*?  \};\n"
    content = re.sub(old_handle_reminder, "", content, flags=re.DOTALL)

    # 3. Update row click to use openActionModal
    content = content.replace("onClick={() => setSelectedStudentForAction(student)}", "onClick={() => openActionModal(student)}")
    content = content.replace("onClick={(e) => { e.stopPropagation(); handleReminder(student); }}", "onClick={(e) => { e.stopPropagation(); openMessageModal(student); }}")
    
    # 4. Replace Modal JSX
    old_modal_start = "      {/* Action Modal */}"
    old_modal_end = "      </AnimatePresence>\n    </div>"
    
    modal_regex = re.compile(f"{re.escape(old_modal_start)}.*?{re.escape(old_modal_end)}", re.DOTALL)
    
    new_modal = """      {/* Action Modal */}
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
              
              <AnimatePresence mode="wait">
                  {modalMode === 'details' && (
                    <motion.div 
                        key="details"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex flex-col w-full"
                    >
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
                        
                        <div className="flex items-center justify-between p-4 bg-sky-50/50 rounded-2xl border border-sky-100 mb-8">
                            <div>
                                <p className="text-[10px] text-sky-500 font-bold uppercase tracking-wider mb-1">Reste à payer</p>
                                <p className="text-xl font-bold text-sky-700">
                                    {(selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid).toLocaleString()} FCFA
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-sky-100">
                                <AlertCircle size={18} className="text-sky-500" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setModalMode('message')}
                                className="w-full py-4 rounded-2xl font-bold bg-sky-50 text-sky-600 hover:bg-sky-100 transition-colors flex items-center justify-center gap-2"
                            >
                                <Send size={18} />
                                Message aux parents
                            </button>
                            <button
                                onClick={() => setModalMode('payment')}
                                disabled={selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid <= 0}
                                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                                    selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid <= 0
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-200'
                                }`}
                            >
                                {selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid <= 0 ? (
                                    <>
                                        <CheckCircle size={18} />
                                        Soldé
                                    </>
                                ) : (
                                    <>
                                        <Wallet size={18} />
                                        Encaisser
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                  )}
                  
                  {modalMode === 'payment' && (
                    <motion.div 
                        key="payment"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex flex-col w-full"
                    >
                        <button 
                            onClick={() => setModalMode('details')}
                            className="flex items-center gap-2 text-sm text-gray-500 font-bold mb-6 hover:text-gray-800 transition-colors w-fit"
                        >
                            <ArrowLeft size={16} /> Retour
                        </button>
                        <h4 className="font-bold text-gray-800 text-lg mb-2">Nouvel encaissement</h4>
                        <p className="text-sm text-gray-500 mb-6">Montant restant : <span className="font-bold text-sky-600">{(selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid).toLocaleString()} FCFA</span></p>
                        
                        <div className="mb-8 relative">
                            <input
                                type="number"
                                value={paymentAmount}
                                onChange={(e) => setPaymentAmount(e.target.value)}
                                placeholder="0"
                                className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-500 rounded-2xl px-6 py-4 text-2xl font-bold text-gray-800 outline-none transition-all pr-20"
                            />
                            <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-gray-400">FCFA</span>
                        </div>
                        
                        <button
                            onClick={handlePayment}
                            disabled={!paymentAmount || parseFloat(paymentAmount) <= 0}
                            className="w-full py-4 rounded-2xl font-bold bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <CheckCircle size={18} />
                            Valider l'encaissement
                        </button>
                    </motion.div>
                  )}
                  
                  {modalMode === 'message' && (
                    <motion.div 
                        key="message"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex flex-col w-full"
                    >
                        <button 
                            onClick={() => setModalMode('details')}
                            className="flex items-center gap-2 text-sm text-gray-500 font-bold mb-6 hover:text-gray-800 transition-colors w-fit"
                        >
                            <ArrowLeft size={16} /> Retour
                        </button>
                        <h4 className="font-bold text-gray-800 text-lg mb-2">Message au parent</h4>
                        <p className="text-sm text-gray-500 mb-6">Personnalisez le message avant l'envoi.</p>
                        
                        <div className="mb-8">
                            <textarea
                                value={messageContent}
                                onChange={(e) => setMessageContent(e.target.value)}
                                className="w-full h-48 bg-gray-50 border border-gray-200 focus:bg-white focus:border-sky-500 rounded-2xl p-4 text-sm font-medium text-gray-700 outline-none transition-all resize-none custom-scrollbar"
                            />
                        </div>
                        
                        <button
                            onClick={handleSendMessage}
                            disabled={!messageContent.trim()}
                            className="w-full py-4 rounded-2xl font-bold bg-sky-500 text-white hover:bg-sky-600 shadow-lg shadow-sky-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send size={18} />
                            Envoyer le message
                        </button>
                    </motion.div>
                  )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>"""
    
    content = modal_regex.sub(new_modal, content)

    with open('components/InsightsPage.tsx', 'w') as f:
        f.write(content)

update_file()
