const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

const minusFunc = `
  const handleAddMinus = () => {
      const newGrade = {
          id: Date.now(),
          title: 'Participation (-)',
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
          score: 0,
          coef: 0.5,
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
  };
`;

code = code.replace(
    '  const handleAddBonus = () => {',
    minusFunc + '\n  const handleAddBonus = () => {'
);

const buttonsTopRegex = /<div className="flex items-center gap-2">[\s\S]*?<button[\s\S]*?onClick=\{handleAddBonus\}[\s\S]*?>[\s\S]*?Donner un \+[\s\S]*?<\/button>[\s\S]*?<button[\s\S]*?onClick=\{\(\) => setShowAddGrade\(!showAddGrade\)\}[\s\S]*?>[\s\S]*?Ajouter[\s\S]*?<\/button>[\s\S]*?<\/div>/;

const replacementTop = `<button 
                                onClick={() => setShowAddGrade(!showAddGrade)}
                                className="flex items-center gap-1 text-sm font-semibold text-sky-600 bg-sky-50 px-3 py-1.5 rounded-xl hover:bg-sky-100 whitespace-nowrap"
                            >
                                <Plus size={16} /> Ajouter
                            </button>`;

code = code.replace(buttonsTopRegex, replacementTop);

const bottomFooter = `                </div>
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
            </motion.div>`;

code = code.replace(/<\/div>\s*<\/motion\.div>/, bottomFooter);

fs.writeFileSync('components/WalletDashboard.tsx', code);
