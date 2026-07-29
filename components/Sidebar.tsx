import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, GraduationCap, Calendar, Settings, BookOpen, School, UserPlus, BarChart3, ClipboardCheck, Megaphone, X, MessageSquare, Bell } from 'lucide-react';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  userRole?: string;
  userLevel?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate, userRole, userLevel }) => {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const handleModalState = (e: any) => {
      setIsHidden(e.detail.isOpen);
    };
    window.addEventListener('modal-state-change', handleModalState);
    return () => window.removeEventListener('modal-state-change', handleModalState);
  }, []);

    // Navigation Items Config
  const navItems = [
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
  ];

  return (
    <>
      {/* Sidebar Container - Now HIDDEN on mobile (hidden md:flex) */}
      <div className={`
          hidden md:flex
          fixed inset-y-0 left-0 z-50 bg-[#BFDBFE] text-slate-900 h-full shadow-2xl 
          transition-all duration-300 ease-in-out overflow-hidden
          md:static md:shadow-none relative
          ${isHidden ? 'w-0 md:w-0 opacity-0 pointer-events-none' : 'w-72 md:w-[260px] opacity-100'}
      `}>
        <div className="w-[260px] h-full py-8 pl-8 pr-0 flex flex-col shrink-0">
        
        {/* Decorative Background Blobs */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Top blob */}
            <div className="absolute -top-16 -left-16 w-56 h-56 bg-white/20 rounded-[4rem] rotate-12"></div>
            {/* Middle blob */}
            <div className="absolute top-[40%] -right-24 w-72 h-72 bg-white/20 rounded-[5rem] -rotate-12"></div>
            {/* Bottom blob */}
            <div className="absolute -bottom-20 -left-10 w-64 h-64 bg-white/20 rounded-[4rem] rotate-45"></div>
        </div>

        {/* Header inside Sidebar */}
        <div className="relative z-10 flex justify-between items-center mb-12 md:mb-12 pr-8"> 
            {/* User Profile */}
            <div className="flex items-center gap-3">
                <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                alt="Director" 
                className="w-11 h-11 rounded-xl object-cover border-2 border-white/20 shadow-sm"
                />
                <div className="flex flex-col">
                <span className="font-semibold text-sm leading-tight tracking-wide">Mr. Traoré</span>
                <span className="text-[10px] text-slate-600 font-medium">Directeur</span>
                </div>
            </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex-1 flex flex-col gap-1.5 overflow-y-auto pb-10 pr-0 custom-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {navItems.map((item) => (
                <React.Fragment key={item.id}>
                    {item.id === 'insights' && <div className="w-full h-px bg-white/40 my-2 shrink-0 mr-8"></div>}
                    <NavItem 
                        icon={item.icon} 
                        label={item.label} 
                        id={item.id}
                        active={activePage === item.id} 
                        onClick={() => onNavigate(item.id)}
                    />
                </React.Fragment>
            ))}
        </nav>
        </div>
      </div>
    </>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  id: string;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative flex items-center gap-4 cursor-pointer transition-colors px-6 py-4 rounded-l-[2rem] group ${
        active 
          ? 'bg-white text-sky-600 w-[calc(100%+16px)] -mr-4 before:pointer-events-none after:pointer-events-none before:absolute before:right-4 before:-top-8 before:w-8 before:h-8 before:bg-[radial-gradient(circle_at_0%_0%,#BFDBFE_32px,white_32.5px)] after:absolute after:right-4 after:-bottom-8 after:w-8 after:h-8 after:bg-[radial-gradient(circle_at_0%_100%,#BFDBFE_32px,white_32.5px)]' 
          : 'text-slate-600 hover:text-slate-900 hover:bg-white/30 w-full mr-0'
      }`}
    >
      <div className={`transition-all ${active ? 'text-sky-600 scale-110' : 'text-slate-500 group-hover:text-slate-900'}`}>
        {icon}
      </div>
      <span className={`font-medium text-sm tracking-wide ${active ? 'font-bold' : ''}`}>{label}</span>
    </div>
  );
};