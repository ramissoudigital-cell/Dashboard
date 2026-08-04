const fs = require('fs');
let content = fs.readFileSync('App.tsx', 'utf-8');

const hookStr = `  useEffect(() => {
      localStorage.setItem('school_db_students', JSON.stringify(students));
  }, [students]);`;

const clearStr = `  useEffect(() => {
      if (teachers.length === 6 && teachers[0].name === 'Sarah Dubois') {
          setTeachers([]);
      }
  }, []);

  useEffect(() => {
      localStorage.setItem('school_db_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
      localStorage.setItem('school_db_students', JSON.stringify(students));
  }, [students]);`;

content = content.replace(hookStr, clearStr);
fs.writeFileSync('App.tsx', content);
