const fs = require('fs');
let content = fs.readFileSync('components/BureauConseilDeleguesPage.tsx', 'utf-8');

// 1. Clear DEFAULT_BUREAU_MEMBERS
content = content.replace(/const DEFAULT_BUREAU_MEMBERS: BureauMember\[\] = \[[\s\S]*?\];/, 'const DEFAULT_BUREAU_MEMBERS: BureauMember[] = [];');

// 2. Clear DEFAULT_PROJECTS
content = content.replace(/const DEFAULT_PROJECTS: BureauProject\[\] = \[[\s\S]*?\];/, 'const DEFAULT_PROJECTS: BureauProject[] = [];');

// 3. Clear DEFAULT_MEETINGS
content = content.replace(/const DEFAULT_MEETINGS: BureauMeeting\[\] = \[[\s\S]*?\];/, 'const DEFAULT_MEETINGS: BureauMeeting[] = [];');

// 4. Update the effect hooks for local storage
const oldHooks = `  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('school_db_bureau_delegues', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_meetings', JSON.stringify(meetings));
  }, [meetings]);`;

const newHooks = `  // Init clear old mock data
  useEffect(() => {
    if (members.length > 0 && members[0].studentName === 'Gbocho Marc-Aurèle') setMembers([]);
    if (projects.length > 0 && projects[0].title === 'Tournoi Inter-Classes de Futsal') setProjects([]);
    if (meetings.length > 0 && meetings[0].title === 'Session Ordinaire d\\'Investiture') setMeetings([]);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('school_db_bureau_delegues', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_meetings', JSON.stringify(meetings));
  }, [meetings]);`;

content = content.replace(oldHooks, newHooks);
fs.writeFileSync('components/BureauConseilDeleguesPage.tsx', content);
