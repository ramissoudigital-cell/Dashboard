const fs = require('fs');
let content = fs.readFileSync('components/ChefsDeClassePage.tsx', 'utf-8');

// Clear DEFAULT_CHEFS_DE_CLASSE
content = content.replace(/const DEFAULT_CHEFS_DE_CLASSE: ClassDelegate\[\] = \[[\s\S]*?\];/, 'const DEFAULT_CHEFS_DE_CLASSE: ClassDelegate[] = [];');

const hookStr = `  useEffect(() => {
    localStorage.setItem('school_db_chefs_de_classe', JSON.stringify(delegates));
  }, [delegates]);`;

const clearStr = `  useEffect(() => {
    if (delegates.length > 0 && delegates[0].className === '6ème 1' && delegates[0].mainDelegate?.name === 'Kouassi Jean-Emmanuel') {
        setDelegates([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('school_db_chefs_de_classe', JSON.stringify(delegates));
  }, [delegates]);`;

content = content.replace(hookStr, clearStr);

fs.writeFileSync('components/ChefsDeClassePage.tsx', content);
