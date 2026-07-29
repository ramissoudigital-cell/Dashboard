import re

def update_file(filename):
    with open(filename, 'r') as f:
        content = f.read()

    # 1. Add State
    state_code = """  const [gradeToDelete, setGradeToDelete] = useState<number | string | null>(null);
  const [bonusMinusConfig, setBonusMinusConfig] = useState<{isOpen: boolean, type: 'plus' | 'minus', value: string}>({ isOpen: false, type: 'plus', value: '1' });"""
    content = content.replace("  const [gradeToDelete, setGradeToDelete] = useState<number | string | null>(null);", state_code)

    # 2. Add confirmBonusMinus and modify handlers
    handlers_code = """  const handleAddMinus = () => {
      setBonusMinusConfig({ isOpen: true, type: 'minus', value: '1' });
  };

  const handleAddBonus = () => {
      setBonusMinusConfig({ isOpen: true, type: 'plus', value: '1' });
  };

  const confirmBonusMinus = () => {
      const points = parseFloat(bonusMinusConfig.value);
      if (isNaN(points) || points <= 0) return;
      
      const newGrade = {
          id: Date.now(),
          title: `Participation (${bonusMinusConfig.type === 'plus' ? '+' : '-'}${points} pts)`,
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
          score: bonusMinusConfig.type === 'plus' ? 20 : 0,
          coef: points * 0.1, // Coef proportionnel aux points
          classAvg: 10
      };
      
      const updatedGrades = [newGrade, ...currentGrades];
      setCurrentGrades(updatedGrades);
      
      if (selectedSubject) {
          const totalPoints = updatedGrades.reduce((acc, g) => acc + (g.score * g.coef), 0);
          const totalCoef = updatedGrades.reduce((acc, g) => acc + g.coef, 0);
          const newAverage = totalCoef > 0 ? totalPoints / totalCoef : 0;
          const updatedSubject = { ...selectedSubject, average: newAverage, grades: updatedGrades };
          setSelectedSubject(updatedSubject);
          updateStudentSubjectGrades(selectedSubject.name, updatedGrades);
      }
      setBonusMinusConfig(prev => ({ ...prev, isOpen: false }));
  };"""

    # We need to replace the old handleAddMinus and handleAddBonus
    old_handlers_pattern = re.compile(r"  const handleAddMinus = \(\) => \{.*?(?=  const handleEditGrade = )", re.DOTALL)
    content = old_handlers_pattern.sub(handlers_code + "\n\n", content)

    # 3. Add Modal in JSX
    # we'll place it right after Grade Error Modal or Delete Grade Modal
    modal_code = """      {/* Bonus/Minus Confirmation Modal */}
      <AnimatePresence>
        {bonusMinusConfig.isOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setBonusMinusConfig(prev => ({ ...prev, isOpen: false }))}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-2xl z-10 w-full max-w-sm text-center flex flex-col relative overflow-hidden"
            >
              <div className={`w-16 h-16 ${bonusMinusConfig.type === 'plus' ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  {bonusMinusConfig.type === 'plus' ? <Plus size={32} /> : <Minus size={32} />}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Donner un {bonusMinusConfig.type === 'plus' ? 'Bonus (+)' : 'Malus (-)'}
              </h3>
              <p className="text-gray-500 mb-6 font-medium text-sm">
                  Combien de points voulez-vous {bonusMinusConfig.type === 'plus' ? 'ajouter' : 'retirer'} ?
              </p>
              
              <div className="mb-6">
                  <input 
                      type="number" 
                      value={bonusMinusConfig.value}
                      onChange={(e) => setBonusMinusConfig(prev => ({ ...prev, value: e.target.value }))}
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-2xl font-bold text-center focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                      min="0.5"
                      step="0.5"
                  />
              </div>

              <div className="flex w-full gap-3">
                <button
                  onClick={() => setBonusMinusConfig(prev => ({ ...prev, isOpen: false }))}
                  className="flex-1 py-3.5 rounded-2xl font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmBonusMinus}
                  className={`flex-1 py-3.5 rounded-2xl font-bold text-white transition-colors shadow-lg ${bonusMinusConfig.type === 'plus' ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200' : 'bg-red-500 hover:bg-red-600 shadow-red-200'}`}
                >
                  Confirmer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Grade Confirmation Modal */}"""
      
    content = content.replace("      {/* Delete Grade Confirmation Modal */}", modal_code)
    
    with open(filename, 'w') as f:
        f.write(content)

update_file('components/Dashboard.tsx')
update_file('components/WalletDashboard.tsx')
