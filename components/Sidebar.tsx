import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, GraduationCap, Calendar, Settings, BookOpen, School, UserPlus, BarChart3, ClipboardCheck, Megaphone, X, MessageSquare, Bell, Building2, Crown, Award, HeartHandshake, FileText, UserCheck } from 'lucide-react';
import { User } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { getDefaultAvatar, getRoleLabel } from '../src/utils/userUtils';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  userRole?: string;
  userLevel?: number;
  userSection?: 'Primaire' | 'Secondaire';
  currentUser?: User | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate, userRole, userLevel, userSection, currentUser }) => {
    const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const handleHideNav = (e: CustomEvent) => {
      setIsHidden(e.detail.isHidden);
    };

    window.addEventListener('hide-bottom-nav', handleHideNav as EventListener);
    return () => {
      window.removeEventListener('hide-bottom-nav', handleHideNav as EventListener);
    };
  }, []);


  const isPrimaryUser = userSection === 'Primaire';

  // Navigation Items Config
  const navItems = [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { id: 'announcements', label: 'Annonces', icon: <Bell size={20} /> },
      ...(userLevel && userLevel >= 2 && userRole !== 'teacher' ? [{ id: 'communication', label: 'Diffusion', icon: <Megaphone size={20} /> }] : []),
      ...(userLevel && userLevel >= 2 && userRole !== 'teacher' ? [{ id: 'registration', label: 'Registre', icon: <UserPlus size={20} /> }] : []),
      ...(userLevel && userLevel >= 4 ? [{ id: 'insights', label: 'Croissance', icon: <BarChart3 size={20} /> }] : []),
      ...(userLevel && userLevel >= 2 ? [{ id: 'students', label: 'Présences', icon: <ClipboardCheck size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'teachers', label: 'Professeurs', icon: <GraduationCap size={20} /> }] : []),
      ...(!isPrimaryUser && userLevel && userLevel >= 1 && userRole !== 'student' && userRole !== 'parent' ? [{ id: 'conseil', label: "Conseil d'ens. (CE)", icon: <Users size={20} /> }] : []),
      ...(!isPrimaryUser && userLevel && userLevel >= 1 && userRole !== 'student' && userRole !== 'parent' ? [{ id: 'responsables_up', label: "Responsables UP", icon: <Building2 size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 && userRole !== 'parent' ? [{ id: 'chefs_de_classe', label: "Chefs de classe", icon: <Crown size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'bureau_delegues', label: "Bureau des délégués", icon: <Award size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'bureau_parents', label: "Parents d'élèves (APE)", icon: <HeartHandshake size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'classes', label: 'Classes', icon: <BookOpen size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'livret_scolaire', label: 'Livret Scolaire', icon: <FileText size={20} /> }] : []),
      ...(userLevel && userLevel >= 1 ? [{ id: 'fiche_identification', label: "Fiche d'identification", icon: <UserCheck size={20} /> }] : []),
      { id: 'schedule', label: 'Planning', icon: <Calendar size={20} /> },
      { id: 'settings', label: 'Paramètres', icon: <Settings size={20} /> },
  ];

  return (
    <AnimatePresence>
      {!isHidden && (
        <motion.div
          initial={{ width: 0, opacity: 0, x: -50 }}
          animate={{ width: 270, opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30, duration: 0.4 } }}
          exit={{ width: 0, opacity: 0, x: -50, transition: { type: "spring", stiffness: 300, damping: 30, duration: 0.3 } }}
          className="hidden md:flex print:hidden relative h-full shrink-0"
        >
    <>
      {/* Sidebar Container - HIDDEN on mobile (hidden md:flex) */}
      <div className="relative w-[270px] bg-[#BFDBFE] text-slate-900 h-full overflow-hidden overflow-x-hidden shrink-0 select-none">
        <div className="w-[270px] h-full py-8 pl-6 pr-0 flex flex-col shrink-0 overflow-x-hidden">
        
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
            <div 
              className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity" 
              onClick={() => onNavigate('settings')}
              title="Cliquer pour accéder aux paramètres"
            >
                <img 
                  src={currentUser?.photo || getDefaultAvatar(currentUser?.name || 'Utilisateur')} 
                  alt={currentUser?.name || 'Utilisateur'} 
                  className="w-11 h-11 rounded-xl object-cover border-2 border-white/40 shadow-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = getDefaultAvatar(currentUser?.name || 'Utilisateur');
                  }}
                />
                <div className="flex flex-col max-w-[150px]">
                  <span className="font-semibold text-sm leading-tight tracking-wide truncate">{currentUser?.name || 'Utilisateur'}</span>
                  <span className="text-[10px] text-slate-600 font-medium">{getRoleLabel(currentUser?.role)}</span>
                </div>
            </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex-1 flex flex-col gap-1.5 overflow-y-auto overflow-x-hidden touch-pan-y overscroll-x-contain pb-10 pr-0 custom-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {navItems.map((item) => (
                <React.Fragment key={item.id}>
                    {item.id === 'registration' && <div className="w-full h-px bg-white/40 my-2 shrink-0 mr-8"></div>}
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
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  id: string;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, id, onClick }) => {
  const isSpecialSelection = id === 'dashboard' || id === 'announcements';

  if (isSpecialSelection) {
    return (
      <div className="relative w-full px-2">
        <button
          onClick={onClick}
          className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs sm:text-sm transition-all relative z-20 cursor-pointer rounded-full ${
            active
              ? 'bg-white text-sky-600 font-bold shadow-md'
              : 'text-slate-600 hover:text-slate-900 font-medium hover:bg-white/30'
          }`}
        >
          <div className={`transition-all shrink-0 ${active ? 'text-sky-600 scale-110' : 'text-slate-500'}`}>
            {icon}
          </div>
          <span className={`tracking-wide whitespace-nowrap ${active ? 'font-bold' : ''}`}>{label}</span>
        </button>
      </div>
    );
  }

  return (
    <div 
      onClick={onClick}
      className={`relative flex items-center gap-3 cursor-pointer transition-colors px-4 py-3.5 rounded-l-[2rem] group ${
        active 
          ? 'bg-white text-sky-600 w-[calc(100%+16px)] -mr-4 before:pointer-events-none after:pointer-events-none before:absolute before:right-4 before:-top-8 before:w-8 before:h-8 before:bg-[radial-gradient(circle_at_0%_0%,#BFDBFE_32px,white_32.5px)] after:absolute after:right-4 after:-bottom-8 after:w-8 after:h-8 after:bg-[radial-gradient(circle_at_0%_100%,#BFDBFE_32px,white_32.5px)]' 
          : 'text-slate-600 hover:text-slate-900 hover:bg-white/30 w-full mr-0'
      }`}
    >
      <div className={`transition-all shrink-0 ${active ? 'text-sky-600 scale-110' : 'text-slate-500 group-hover:text-slate-900'}`}>
        {icon}
      </div>
      <span className={`font-medium text-xs sm:text-sm tracking-wide whitespace-nowrap ${active ? 'font-bold' : ''}`}>{label}</span>
    </div>
  );
};