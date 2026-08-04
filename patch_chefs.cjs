const fs = require('fs');
let content = fs.readFileSync('components/ChefsDeClassePage.tsx', 'utf-8');

content = content.replace(/const DEFAULT_CHEFS_DE_CLASSE: ClassDelegate\[\] = \[[\s\S]*?\];/, 'const DEFAULT_CHEFS_DE_CLASSE: ClassDelegate[] = [];');

// Search for useEffect that saves to local storage to insert the clear logic for old mock data
const hookStr = `  // Save to LocalStorage
  useEffect(() => {
    localStorage.getItem('school_db_chefs_classe');
    localStorage.setItem('school_db_chefs_classe', JSON.stringify(chefs));
  }, [chefs]);`;

const clearStr = `  useEffect(() => {
    if (chefs.length === 12 && chefs[0].name === 'Traoré Ousmane') {
        setChefs([]);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('school_db_chefs_classe', JSON.stringify(chefs));
  }, [chefs]);`;

content = content.replace(hookStr, clearStr);
// What if it is not matching the exact string? Let's check first.
fs.writeFileSync('patch_chefs_temp.js', content);
