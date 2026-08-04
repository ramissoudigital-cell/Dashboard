const fs = require('fs');
let content = fs.readFileSync('components/ResponsablesUPPage.tsx', 'utf-8');

// 1. Clear DEFAULT_RESPONSABLES_UP
content = content.replace(/const DEFAULT_RESPONSABLES_UP: ResponsableUP\[\] = \[[\s\S]*?\];/, 'const DEFAULT_RESPONSABLES_UP: ResponsableUP[] = [];');

// 2. Add clear logic in useEffect
const useEffectStr = `  // Save to LocalStorage
  useEffect(() => {
    localStorage.getItem('school_db_responsables_up');
    localStorage.setItem('school_db_responsables_up', JSON.stringify(responsables));
  }, [responsables]);`;

const clearEffectStr = `  useEffect(() => {
    if (responsables.length === 8 && responsables[0].name === 'M. Bamba Lassana') {
        setResponsables([]);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('school_db_responsables_up', JSON.stringify(responsables));
  }, [responsables]);`;

content = content.replace(useEffectStr, clearEffectStr);

fs.writeFileSync('components/ResponsablesUPPage.tsx', content);
