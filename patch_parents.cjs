const fs = require('fs');
let content = fs.readFileSync('components/BureauParentsElevesPage.tsx', 'utf-8');

// 1. Clear DEFAULT_PARENTS_MEMBERS
content = content.replace(/const DEFAULT_PARENTS_MEMBERS: ParentBureauMember\[\] = \[[\s\S]*?\];/, 'const DEFAULT_PARENTS_MEMBERS: ParentBureauMember[] = [];');

// 2. Clear DEFAULT_PARENTS_PROJECTS
content = content.replace(/const DEFAULT_PARENTS_PROJECTS: ParentProject\[\] = \[[\s\S]*?\];/, 'const DEFAULT_PARENTS_PROJECTS: ParentProject[] = [];');

// 3. Clear DEFAULT_PARENTS_MEETINGS
content = content.replace(/const DEFAULT_PARENTS_MEETINGS: ParentMeeting\[\] = \[[\s\S]*?\];/, 'const DEFAULT_PARENTS_MEETINGS: ParentMeeting[] = [];');

const hookRegex = /  useEffect\(\(\) => \{\s*localStorage\.setItem\('school_db_bureau_parents'[\s\S]*?\}, \[meetings\]\);/;

const newHooks = `  useEffect(() => {
    if (members.length > 0 && members[0].parentName === 'M. Kouassi Jean-Claude') setMembers([]);
    if (projects.length > 0 && projects[0].title === 'Réhabilitation des Sanitaires') setProjects([]);
    if (meetings.length > 0 && meetings[0].title === 'Assemblée Générale de Rentrée') setMeetings([]);
  }, []);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_parents', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_parents_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('school_db_bureau_parents_meetings', JSON.stringify(meetings));
  }, [meetings]);`;

content = content.replace(hookRegex, newHooks);
fs.writeFileSync('components/BureauParentsElevesPage.tsx', content);
