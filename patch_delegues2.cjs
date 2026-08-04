const fs = require('fs');
let content = fs.readFileSync('components/BureauConseilDeleguesPage.tsx', 'utf-8');

const hookRegex = /  useEffect\(\(\) => \{\s*localStorage\.setItem\('school_db_bureau_delegues'[\s\S]*?\}, \[meetings\]\);/;

const newHooks = `  useEffect(() => {
    if (members.length > 0 && members[0].studentName === 'Gbocho Marc-Aurèle') setMembers([]);
    if (projects.length > 0 && projects[0].title === 'Tournoi Inter-Classes de Futsal') setProjects([]);
    if (meetings.length > 0 && meetings[0].title === 'Session Ordinaire d\\'Investiture') setMeetings([]);
  }, []);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_delegues', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_meetings', JSON.stringify(meetings));
  }, [meetings]);`;

content = content.replace(hookRegex, newHooks);
fs.writeFileSync('components/BureauConseilDeleguesPage.tsx', content);
