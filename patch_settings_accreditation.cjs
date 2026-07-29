const fs = require('fs');
let content = fs.readFileSync('components/SettingsPage.tsx', 'utf8');

const oldSwitch = `      default:
        return <div>Select a setting</div>;`;

const newSwitch = `      case 'accreditation':
        return (
          <div className="animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Code d'Accréditation</h2>
                <p className="text-sm text-gray-500">Gérez le code d'accès pour l'inscription du personnel (Niveau 2 à 5).</p>
              </div>
            </div>

            <div className="space-y-6 max-w-xl">
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <p className="text-sm text-amber-800 font-medium leading-relaxed">
                  Ce code est exigé lors de l'inscription pour tous les niveaux supérieurs au Niveau 1 (Élèves et Parents). Partagez ce code uniquement avec le personnel autorisé.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Code d'Accréditation Actuel</label>
                <div className="flex items-center gap-3">
                    <input 
                        type="text"
                        value={accreditationCode}
                        onChange={(e) => setAccreditationCode(e.target.value)}
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-800 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                        placeholder="Entrez un code robuste"
                    />
                </div>
              </div>

              <button 
                onClick={() => {
                    localStorage.setItem('school_accreditation_code', accreditationCode);
                    handleSave('Code d\\'Accréditation');
                }}
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-all active:scale-95 w-fit"
              >
                <Save size={18} />
                Sauvegarder le code
              </button>
            </div>
          </div>
        );
      default:
        return <div>Select a setting</div>;`;

if (content.includes(oldSwitch)) {
    content = content.replace(oldSwitch, newSwitch);
    fs.writeFileSync('components/SettingsPage.tsx', content);
    console.log("Patched SettingsPage.tsx for Accreditation code content");
} else {
    console.log("Could not find default switch");
}
