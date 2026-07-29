const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

// 1. Update state
code = code.replace(
    'const [newGradeForm, setNewGradeForm] = useState({ title: \'\', score: \'\', coef: \'1\' });',
    'const [newGradeForm, setNewGradeForm] = useState({ title: \'\', score: \'\', coef: \'1\', type: \'devoir\' });'
);

// 2. Add handleAddBonus function right after handleAddGrade
const addBonusFunc = `
  const handleAddBonus = () => {
      const newGrade = {
          id: Date.now(),
          title: 'Participation (+)',
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
          score: 20,
          coef: 0.5,
          classAvg: 20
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
    '  const handleAddGrade = () => {',
    addBonusFunc + '\n  const handleAddGrade = () => {'
);

// 3. Update UI buttons
const buttonsRegex = /\{!readOnly && \([\s\S]*?<button[\s\S]*?onClick=\{\(\) => setShowAddGrade\(!showAddGrade\)\}[\s\S]*?className="flex items-center gap-1 text-sm font-semibold text-sky-600 bg-sky-50 px-3 py-1\.5 rounded-xl hover:bg-sky-100"[\s\S]*?>[\s\S]*?<Plus size=\{16\} \/> Ajouter[\s\S]*?<\/button>[\s\S]*?\)\}/;

const replacementButtons = `{!readOnly && (
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={handleAddBonus}
                                className="flex items-center gap-1 text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl hover:bg-emerald-100"
                            >
                                <Plus size={16} /> Donner un +
                            </button>
                            <button 
                                onClick={() => setShowAddGrade(!showAddGrade)}
                                className="flex items-center gap-1 text-sm font-semibold text-sky-600 bg-sky-50 px-3 py-1.5 rounded-xl hover:bg-sky-100"
                            >
                                <Plus size={16} /> Ajouter
                            </button>
                        </div>
                    )}`;

code = code.replace(buttonsRegex, replacementButtons);

// 4. Update the form
const formRegex = /<div className="grid grid-cols-2 gap-2 mb-2">[\s\S]*?<input placeholder="Titre" className="p-2 rounded border" value=\{newGradeForm\.title\} onChange=\{e => setNewGradeForm\(\{\.\.\.newGradeForm, title: e\.target\.value\}\)\} \/>[\s\S]*?<input type="number" placeholder="Note \/20" className="p-2 rounded border" value=\{newGradeForm\.score\} onChange=\{e => setNewGradeForm\(\{\.\.\.newGradeForm, score: e\.target\.value\}\)\} \/>[\s\S]*?<\/div>/;

const replacementForm = `<div className="grid grid-cols-2 gap-2 mb-2">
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
                         </div>`;

code = code.replace(formRegex, replacementForm);

fs.writeFileSync('components/WalletDashboard.tsx', code);
