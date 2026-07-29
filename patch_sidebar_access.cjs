const fs = require('fs');

const sidebarPath = 'components/Sidebar.tsx';
let sidebarContent = fs.readFileSync(sidebarPath, 'utf-8');

// Update SidebarProps
sidebarContent = sidebarContent.replace(
    /interface SidebarProps \{[\s\S]*?\}/,
    `interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  userRole?: string;
  userLevel?: number;
}`
);

// Update Component signature
sidebarContent = sidebarContent.replace(
    /export const Sidebar: React\.FC<SidebarProps> = \(\{ activePage, onNavigate \}\) => \{/,
    `export const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate, userRole, userLevel }) => {`
);

// Update Nav Items
sidebarContent = sidebarContent.replace(
    /const navItems = \[[\s\S]*?\];/,
    `const navItems = [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { id: 'announcements', label: 'Annonces', icon: <Bell size={20} /> },
      ...(userLevel && userLevel >= 2 && userRole !== 'teacher' ? [{ id: 'communication', label: 'Diffusion', icon: <Megaphone size={20} /> }] : []),
      ...(userLevel && userLevel >= 4 ? [{ id: 'insights', label: 'Croissance', icon: <BarChart3 size={20} /> }] : []),
      ...(userLevel && userLevel >= 2 && userRole !== 'teacher' ? [{ id: 'registration', label: 'Inscriptions', icon: <UserPlus size={20} /> }] : []),
      ...(userLevel && userLevel >= 2 ? [{ id: 'students', label: 'Présences', icon: <ClipboardCheck size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'teachers', label: 'Professeurs', icon: <GraduationCap size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'classes', label: 'Classes', icon: <BookOpen size={20} /> }] : []),
      { id: 'schedule', label: 'Planning', icon: <Calendar size={20} /> },
      { id: 'settings', label: 'Paramètres', icon: <Settings size={20} /> },
  ];`
);

fs.writeFileSync(sidebarPath, sidebarContent);

const appPath = 'App.tsx';
let appContent = fs.readFileSync(appPath, 'utf-8');
appContent = appContent.replace(
    /<Sidebar activePage=\{activePage\} onNavigate=\{handleNavigate\} \/>/g,
    `<Sidebar activePage={activePage} onNavigate={handleNavigate} userRole={currentUser.role} userLevel={currentUser.accessLevel} />`
);
fs.writeFileSync(appPath, appContent);

console.log("Patched Sidebar and App.tsx!");
