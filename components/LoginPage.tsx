import React, { useState } from 'react';
import { Mail, Lock, EyeOff, ArrowRight, User, Users, Shield, GraduationCap, Coins, Crown, BookOpen, Hash, Calendar, FileCheck, Phone, ChevronDown, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { User as UserType, UserRole } from '../types';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const CLASSES = [
  { value: "6ème 1", label: "6ème 1" },
  { value: "6ème 2", label: "6ème 2" },
  { value: "5ème 1", label: "5ème 1" },
  { value: "5ème 2", label: "5ème 2" },
  { value: "4ème 1", label: "4ème 1" },
  { value: "4ème 2", label: "4ème 2" },
  { value: "3ème 1", label: "3ème 1" },
  { value: "3ème 2", label: "3ème 2" },
  { value: "2nde C1", label: "Seconde C1" },
  { value: "2nde C2", label: "Seconde C2" },
  { value: "2nde A1", label: "Seconde A1" },
  { value: "2nde A2", label: "Seconde A2" },
  { value: "1ère D1", label: "Première D1" },
  { value: "1ère D2", label: "Première D2" },
  { value: "1ère A1", label: "Première A1" },
  { value: "1ère A2", label: "Première A2" },
  { value: "Tle D1", label: "Terminale D1" },
  { value: "Tle D2", label: "Terminale D2" },
  { value: "Tle A1", label: "Terminale A1" },
  { value: "Tle A2", label: "Terminale A2" },
];

const SUBJECTS = [
  { value: "math", label: "Mathématiques" },
  { value: "fr", label: "Français" },
  { value: "en", label: "Anglais" },
  { value: "hg", label: "Histoire-Géographie" },
  { value: "pc", label: "Physique-Chimie" },
  { value: "svt", label: "SVT" },
  { value: "eps", label: "EPS" },
  { value: "art", label: "Arts Plastiques" },
  { value: "mus", label: "Éducation Musicale" }
];

const INITIAL_USERS: UserType[] = [
    { id: 'lvl5-admin', name: 'M. Traoré (Directeur)', role: 'director', accessLevel: 5, pinCode: '9999', faceIdEnabled: true, email: 'admin@ecole.com' },
    { id: 'lvl4-cashier', name: 'Mme. Koffi (Caisse)', role: 'cashier', accessLevel: 4, pinCode: '4444', faceIdEnabled: false, email: 'caisse@ecole.com' },
    { id: 'lvl3-teacher', name: 'Sarah Dubois (Prof)', role: 'teacher', accessLevel: 3, pinCode: '3333', faceIdEnabled: false, subject: 'Mathématiques', email: 'prof@ecole.com' },
    { id: 'lvl2-educator', name: 'M. Koné (Éducateur)', role: 'educator', accessLevel: 2, pinCode: '2222', faceIdEnabled: false, email: 'educateur@ecole.com' },
    { id: 'lvl1-parent', name: 'Famille Kouassi', role: 'parent', accessLevel: 1, pinCode: '1111', faceIdEnabled: false, matricule: '20242543', parentPhone: '0102030405' },
    { id: 'lvl1-student', name: 'Jean Dupont', role: 'student', accessLevel: 1, pinCode: '5555', faceIdEnabled: false, assignedClass: '6ème 1', matricule: '20242543' }
];

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<'eleve' | 'parent'>('eleve');
  const [selectedClass, setSelectedClass] = useState("");
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [isSubjectDropdownOpen, setIsSubjectDropdownOpen] = useState(false);
  const [isAccreditationModalOpen, setIsAccreditationModalOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState("");
  const [activeLevel, setActiveLevel] = useState("Niveau 1");
  const [accreditationCode, setAccreditationCode] = useState("");
  const [loginError, setLoginError] = useState("");
  
  // Forms State
  const [formData, setFormData] = useState({
      matricule: "",
      firstName: "",
      lastName: "",
      phoneParent: "",
      phoneEleve: "",
      email: "",
      password: "",
      assignedClasses: ""
  });

  const updateForm = (field: string, value: string) => {
      setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLevelClick = (level: string) => {
    setSelectedLevel(level);
    setAccreditationCode("");
    setLoginError("");
    if (level === "Niveau 1") {
        setActiveLevel(level);
    } else {
        setIsAccreditationModalOpen(true);
    }
  };
  
  const validateAccreditation = () => {
      let storedCode = 'ACC-2024';
      if (selectedLevel === "Niveau 2") {
          storedCode = localStorage.getItem('acc_niv2') || 'EDU-2024';
      } else if (selectedLevel === "Niveau 3") {
          storedCode = localStorage.getItem('acc_niv3') || 'PROF-2024';
      } else if (selectedLevel === "Niveau 4") {
          storedCode = localStorage.getItem('acc_niv4') || 'CAIS-2024';
      } else if (selectedLevel === "Niveau 5") {
          storedCode = localStorage.getItem('acc_niv5') || 'DIR-2024';
      }

      if (accreditationCode !== storedCode) {
          setLoginError("Code d'accréditation invalide");
          return;
      }
      
      setActiveLevel(selectedLevel);
      setIsAccreditationModalOpen(false);
      setAccreditationCode("");
      setLoginError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      let levelNumber = 1;
      let role: UserRole = 'student';
      
      switch(activeLevel) {
          case "Niveau 1": 
             role = userType === 'eleve' ? 'student' : 'parent';
             levelNumber = 1;
             break;
          case "Niveau 2": role = 'educator'; levelNumber = 2; break;
          case "Niveau 3": role = 'teacher'; levelNumber = 3; break;
          case "Niveau 4": role = 'cashier'; levelNumber = 4; break;
          case "Niveau 5": role = 'director'; levelNumber = 5; break;
      }

      if (isLogin) {
          // Login
          if (activeLevel === "Niveau 1") {
              const demoUser = INITIAL_USERS.find(u => u.role === role && u.matricule === formData.matricule);
              if (demoUser) {
                  onLogin(demoUser);
              } else {
                  // Fallback create fake user to not block
                  onLogin({
                      id: `${role}-${Date.now()}`,
                      name: role === 'student' ? 'Élève Démo' : 'Parent Démo',
                      role,
                      accessLevel: levelNumber,
                      pinCode: '0000',
                      matricule: formData.matricule,
                      parentPhone: formData.phoneParent
                  });
              }
          } else {
              const demoUser = INITIAL_USERS.find(u => u.role === role && u.email === formData.email);
              if (demoUser) {
                  onLogin(demoUser);
              } else {
                  onLogin({
                      id: `${role}-${Date.now()}`,
                      name: formData.email.split('@')[0] || 'Staff Démo',
                      role,
                      accessLevel: levelNumber,
                      pinCode: '0000',
                      email: formData.email
                  });
              }
          }
      } else {
          // Register
          const name = `${formData.firstName} ${formData.lastName}`.trim() || formData.email.split('@')[0] || 'Nouvel Utilisateur';
          const newUser: UserType = {
              id: `${role}-${Date.now()}`,
              name,
              role,
              accessLevel: levelNumber,
              pinCode: '0000',
              matricule: formData.matricule,
              parentPhone: formData.phoneParent,
              studentPhone: formData.phoneEleve,
              assignedClass: selectedClass,
              email: formData.email,
              subject: selectedSubject,
              assignedClasses: formData.assignedClasses.split(',').map(s=>s.trim()).filter(Boolean)
          };
          onLogin(newUser);
      }
  };

  return (
    <div className="min-h-screen w-full bg-[#B0D9FD] md:bg-[#0b0a0a] flex flex-col md:flex-row p-0 md:p-6 gap-0 md:gap-6 font-['Plus_Jakarta_Sans',sans-serif] relative">
        {/* Left Panel - Info */}
        <div className="relative w-full md:flex-1 rounded-[36px] bg-[#B0D9FD] p-8 md:p-14 overflow-hidden hidden md:flex flex-col justify-center min-h-[300px] md:min-h-0 shrink-0">
          
          {/* Logo & Name */}
          <div className="flex items-center gap-4 mb-8 md:mb-12 relative z-10">
             <div className="w-12 h-12 md:w-16 md:h-16 rounded-[16px] md:rounded-[20px] bg-white flex items-center justify-center shadow-sm overflow-hidden p-1.5 md:p-2">
               <img src="/logo.png" alt="Collège Fatoumaba Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=CF&background=random'; }} />
             </div>
             <span className="text-[18px] md:text-[20px] font-bold text-white">Collège Fatoumaba</span>
          </div>
          
          {/* Headings */}
          <div className="relative z-10">
            <h2 className="text-[36px] md:text-[56px] font-bold tracking-tight text-white leading-tight mb-2 md:mb-4">
              Espace Numérique.
            </h2>
            <p className="text-[15px] md:text-[17px] text-white/80 font-medium mb-0 md:mb-12">
              Gestion sécurisée par niveaux d'accréditation. ({activeLevel})
            </p>
          </div>

          {/* Grid */}
          <div className="grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4 relative z-10 hidden md:grid mt-8 md:mt-0">
            <div className="flex items-center gap-3">
              <User className="w-[18px] h-[18px] text-white/80" strokeWidth={2} />
              <span className="text-[14px] font-bold text-white">Niveau 1: Élève / Étudiant</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-[18px] h-[18px] text-white/80" strokeWidth={2} />
              <span className="text-[14px] font-bold text-white">Niveau 1: Parent d'élève</span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-[18px] h-[18px] text-white/80" strokeWidth={2} />
              <span className="text-[14px] font-bold text-white">Niveau 2: Éducateur</span>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-[18px] h-[18px] text-white/80" strokeWidth={2} />
              <span className="text-[14px] font-bold text-white">Niveau 3: Professeur</span>
            </div>
            <div className="flex items-center gap-3">
              <Coins className="w-[18px] h-[18px] text-white/80" strokeWidth={2} />
              <span className="text-[14px] font-bold text-white">Niveau 4: Caissier</span>
            </div>
            <div className="flex items-center gap-3">
              <Crown className="w-[18px] h-[18px] text-white/80" strokeWidth={2} />
              <span className="text-[14px] font-bold text-white">Niveau 5: Direction</span>
            </div>
          </div>

          {/* Watermark text */}
          <div className="absolute -bottom-4 left-0 right-0 overflow-hidden pointer-events-none flex justify-center opacity-[0.04]">
            <span className="text-[80px] md:text-[110px] font-black tracking-tighter text-[#0f172a] whitespace-nowrap leading-none">
              LA SOURCE DU SAVOIR
            </span>
          </div>
        </div>

        {/* Mobile Top Bar */}
        <div className="md:hidden w-full flex items-center justify-center pt-10 pb-8 px-6 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-white flex items-center justify-center shadow-sm overflow-hidden p-1.5">
              <img src="/logo.png" alt="Collège Fatoumaba Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=CF&background=random'; }} />
            </div>
            <span className="text-[22px] font-bold text-white tracking-wide">Collège Fatoumaba</span>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="w-full md:flex-1 rounded-t-[32px] md:rounded-[36px] bg-white p-6 md:p-14 flex flex-col justify-between relative overflow-y-auto min-h-screen md:min-h-0 shrink-0 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] md:shadow-none">
          
          {/* Top Right Toggle Link */}
          <div className="flex justify-end w-full">
            <p className="text-[13px] text-black/60">
              {isLogin ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"} {' '}
              <button 
                onClick={() => { setIsLogin(!isLogin); setFormData({matricule: "", firstName: "", lastName: "", phoneParent: "", phoneEleve: "", email: "", password: "", assignedClasses: ""}); }} 
                className="text-black font-semibold hover:underline"
              >
                {isLogin ? "S'inscrire" : "Se connecter"}
              </button>
            </p>
          </div>

          <div className="max-w-[420px] mx-auto w-full flex-1 flex flex-col justify-center mt-6 md:mt-0">
            <h1 className="text-[32px] md:text-[50px] font-medium tracking-tight leading-tight text-black mb-2.5 transition-all">
              {isLogin ? "Bon retour" : "Créer un compte"}
            </h1>
            <p className="text-[14px] md:text-[15px] text-black/60 leading-relaxed mb-6 transition-all">
              {isLogin ? (
                <>Connectez-vous pour accéder à votre <br className="hidden md:block" /> espace numérique</>
              ) : (
                <>Inscrivez-vous pour rejoindre l'espace <br className="hidden md:block" /> numérique du collège</>
              )}
            </p>

            {/* User Type Toggle */}
            <AnimatePresence>
              {activeLevel === "Niveau 1" && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="flex items-center gap-2 bg-black/5 p-1.5 rounded-[20px] w-full overflow-hidden"
                >
                  <button 
                    type="button"
                    onClick={() => setUserType('eleve')}
                    className={`flex-1 py-2.5 rounded-[16px] text-[14px] font-semibold transition-all ${userType === 'eleve' ? 'bg-white shadow-sm text-black' : 'text-black/60 hover:text-black'}`}
                  >
                    Section Élève
                  </button>
                  <button 
                    type="button"
                    onClick={() => setUserType('parent')}
                    className={`flex-1 py-2.5 rounded-[16px] text-[14px] font-semibold transition-all ${userType === 'parent' ? 'bg-white shadow-sm text-black' : 'text-black/60 hover:text-black'}`}
                  >
                    Section Parent
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
              {activeLevel === "Niveau 1" ? (
                !isLogin ? (
                  userType === 'eleve' ? (
                  <motion.div 
                    key="eleve"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 "
                  >
                    <h3 className="text-[13px] font-bold text-black uppercase tracking-wider mt-1">Informations Élève</h3>
                    
                    <div className="flex flex-col gap-4">
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Hash className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.matricule} onChange={e=>updateForm('matricule', e.target.value)} placeholder="Matricule (Ex: 2024-2543)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.lastName} onChange={e=>updateForm('lastName', e.target.value)} placeholder="Nom" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.firstName} onChange={e=>updateForm('firstName', e.target.value)} placeholder="Prénom" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40 z-10 pointer-events-none"><BookOpen className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <div 
                          onClick={() => setIsClassDropdownOpen(!isClassDropdownOpen)}
                          className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-10 text-[14px] text-black focus:outline-none focus:border-black/30 transition-colors cursor-pointer flex items-center justify-between"
                        >
                          <span className={selectedClass ? "text-black" : "text-black/50"}>
                            {selectedClass ? CLASSES.find(c => c.value === selectedClass)?.label : "Choisir une classe..."}
                          </span>
                        </div>
                        <div className="absolute right-[18px] top-1/2 -translate-y-1/2 text-black/40 pointer-events-none"><ChevronDown className={`w-[16px] h-[16px] transition-transform ${isClassDropdownOpen ? 'rotate-180' : ''}`} strokeWidth={1.5} /></div>
                        
                        {isClassDropdownOpen && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsClassDropdownOpen(false)}></div>
                            <div className="absolute top-[100%] left-0 w-full mt-2 bg-white border border-black/10 rounded-[20px] shadow-xl z-50 max-h-[250px] overflow-y-auto no-scrollbar py-2">
                              {CLASSES.map((opt) => (
                                <div 
                                  key={opt.value}
                                  onClick={() => {
                                    setSelectedClass(opt.value);
                                    setIsClassDropdownOpen(false);
                                  }}
                                  className="px-6 py-3 text-[14px] text-black hover:bg-black/5 cursor-pointer transition-colors"
                                >
                                  {opt.label}
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="tel" value={formData.phoneParent} onChange={e=>updateForm('phoneParent', e.target.value)} placeholder="Tél. Parent (+225 01...)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="tel" value={formData.phoneEleve} onChange={e=>updateForm('phoneEleve', e.target.value)} placeholder="Tél. Élève (+225 05...)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <div className="w-full border border-dashed border-black/20 rounded-[20px] py-6 flex flex-col items-center justify-center text-black/50 hover:bg-black/5 transition-colors cursor-pointer mt-2">
                      <Camera className="w-7 h-7 mb-2 text-black/40" />
                      <span className="text-[14px] font-medium text-black/70">Photo de profil</span>
                      <span className="text-[12px]">Cliquez pour ajouter (Optionnel)</span>
                    </div>
                  </motion.div>
                  ) : (
                  <motion.div 
                    key="parent"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 "
                  >
                    <h3 className="text-[13px] font-bold text-black uppercase tracking-wider mt-1">Informations Parent</h3>
                    
                    <div className="flex flex-col gap-4">
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.lastName} onChange={e=>updateForm('lastName', e.target.value)} placeholder="Nom et prénom" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="tel" value={formData.phoneParent} onChange={e=>updateForm('phoneParent', e.target.value)} placeholder="Numéro de téléphone (+225...)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Mail className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="email" value={formData.email} onChange={e=>updateForm('email', e.target.value)} placeholder="Adresse Email (Optionnel)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Hash className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.matricule} onChange={e=>updateForm('matricule', e.target.value)} placeholder="Matricule de l'enfant (Ex: 2024-2543)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <div className="w-full border border-dashed border-black/20 rounded-[20px] py-6 flex flex-col items-center justify-center text-black/50 hover:bg-black/5 transition-colors cursor-pointer mt-2">
                      <Camera className="w-7 h-7 mb-2 text-black/40" />
                      <span className="text-[14px] font-medium text-black/70">Photo de profil</span>
                      <span className="text-[12px]">Cliquez pour ajouter (Optionnel)</span>
                    </div>
                  </motion.div>
                  )
                ) : (
                  <motion.div 
                    key="login"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3"
                  >
                    {userType === 'eleve' ? (
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                          <Hash className="w-[16px] h-[16px]" strokeWidth={1.5} />
                        </div>
                        <input 
                          required
                          type="text" 
                          value={formData.matricule} onChange={e=>updateForm('matricule', e.target.value)}
                          placeholder="Matricule de l'élève (Ex: 2024-2543)" 
                          className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="relative">
                          <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                            <Hash className="w-[16px] h-[16px]" strokeWidth={1.5} />
                          </div>
                          <input 
                            required
                            type="text" 
                            value={formData.matricule} onChange={e=>updateForm('matricule', e.target.value)}
                            placeholder="Matricule de l'enfant (Ex: 2024-2543)" 
                            className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                          />
                        </div>
                        <div className="relative">
                          <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                            <Phone className="w-[16px] h-[16px]" strokeWidth={1.5} />
                          </div>
                          <input 
                            type="tel" 
                            value={formData.phoneParent} onChange={e=>updateForm('phoneParent', e.target.value)}
                            placeholder="Numéro de téléphone parent (+225...)" 
                            className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                          />
                        </div>
                      </>
                    )}
                  </motion.div>
                )
              ) : activeLevel === "Niveau 2" ? (
                !isLogin ? (
                  <motion.div 
                    key="educateur-register"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 "
                  >
                    <h3 className="text-[13px] font-bold text-black uppercase tracking-wider mt-1">Informations Éducateur</h3>
                    
                    <div className="flex flex-col gap-4">
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.firstName} onChange={e=>updateForm('firstName', e.target.value)} placeholder="Prénom (Ex: Jean)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.lastName} onChange={e=>updateForm('lastName', e.target.value)} placeholder="Nom (Ex: Dupont)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Mail className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="email" value={formData.email} onChange={e=>updateForm('email', e.target.value)} placeholder="Email Professionnel" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><BookOpen className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="text" value={formData.assignedClasses} onChange={e=>updateForm('assignedClasses', e.target.value)} placeholder="Classes en charge (ex: 6ème 1, 5ème 1)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <div className="w-full border border-dashed border-black/20 rounded-[20px] py-6 flex flex-col items-center justify-center text-black/50 hover:bg-black/5 transition-colors cursor-pointer mt-2">
                      <Camera className="w-7 h-7 mb-2 text-black/40" />
                      <span className="text-[14px] font-medium text-black/70">Photo de profil</span>
                      <span className="text-[12px]">Cliquez pour ajouter (Optionnel)</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="educateur-login"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3"
                  >
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Mail className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="email" 
                        value={formData.email} onChange={e=>updateForm('email', e.target.value)}
                        placeholder="Adresse Email" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Lock className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="password" 
                        value={formData.password} onChange={e=>updateForm('password', e.target.value)}
                        placeholder="Mot de passe" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-12 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                  </motion.div>
                )
              ) : activeLevel === "Niveau 3" ? (
                !isLogin ? (
                  <motion.div 
                    key="professeur-register"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 "
                  >
                    <h3 className="text-[13px] font-bold text-black uppercase tracking-wider mt-1">Informations Professeur</h3>
                    
                    <div className="flex flex-col gap-4">
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.firstName} onChange={e=>updateForm('firstName', e.target.value)} placeholder="Prénom (Ex: Jean)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.lastName} onChange={e=>updateForm('lastName', e.target.value)} placeholder="Nom (Ex: Dupont)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40 z-10 pointer-events-none"><BookOpen className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <div 
                          onClick={() => setIsSubjectDropdownOpen(!isSubjectDropdownOpen)}
                          className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-10 text-[14px] text-black focus:outline-none focus:border-black/30 transition-colors cursor-pointer flex items-center justify-between"
                        >
                          <span className={selectedSubject ? "text-black" : "text-black/50"}>
                            {selectedSubject ? SUBJECTS.find(c => c.value === selectedSubject)?.label : "Choisir une matière..."}
                          </span>
                        </div>
                        <div className="absolute right-[18px] top-1/2 -translate-y-1/2 text-black/40 pointer-events-none"><ChevronDown className={`w-[16px] h-[16px] transition-transform ${isSubjectDropdownOpen ? 'rotate-180' : ''}`} strokeWidth={1.5} /></div>
                        
                        {isSubjectDropdownOpen && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsSubjectDropdownOpen(false)}></div>
                            <div className="absolute top-[100%] left-0 w-full mt-2 bg-white border border-black/10 rounded-[20px] shadow-xl z-50 max-h-[250px] overflow-y-auto no-scrollbar py-2">
                              {SUBJECTS.map((opt) => (
                                <div 
                                  key={opt.value}
                                  onClick={() => {
                                    setSelectedSubject(opt.value);
                                    setIsSubjectDropdownOpen(false);
                                  }}
                                  className="px-6 py-3 text-[14px] text-black hover:bg-black/5 cursor-pointer transition-colors"
                                >
                                  {opt.label}
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Mail className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="email" value={formData.email} onChange={e=>updateForm('email', e.target.value)} placeholder="Courriel Professionnel (jean.dupont@ecole.com)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><BookOpen className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="text" value={formData.assignedClasses} onChange={e=>updateForm('assignedClasses', e.target.value)} placeholder="Classes Assignées (ex: 6ème 1, 5ème 1)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <div className="w-full border border-dashed border-black/20 rounded-[20px] py-6 flex flex-col items-center justify-center text-black/50 hover:bg-black/5 transition-colors cursor-pointer mt-2">
                      <Camera className="w-7 h-7 mb-2 text-black/40" />
                      <span className="text-[14px] font-medium text-black/70">Photo de profil</span>
                      <span className="text-[12px]">Cliquez pour ajouter (Optionnel)</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="professeur-login"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3"
                  >
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Mail className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="email" 
                        value={formData.email} onChange={e=>updateForm('email', e.target.value)}
                        placeholder="Courriel Professionnel" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Lock className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="password" 
                        value={formData.password} onChange={e=>updateForm('password', e.target.value)}
                        placeholder="Mot de passe" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-12 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                  </motion.div>
                )
              ) : activeLevel === "Niveau 4" ? (
                !isLogin ? (
                  <motion.div 
                    key="caissier-register"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 "
                  >
                    <h3 className="text-[13px] font-bold text-black uppercase tracking-wider mt-1">Informations Caissier</h3>
                    
                    <div className="flex flex-col gap-4">
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.firstName} onChange={e=>updateForm('firstName', e.target.value)} placeholder="Prénom (Ex: Jean)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.lastName} onChange={e=>updateForm('lastName', e.target.value)} placeholder="Nom" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Mail className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="email" value={formData.email} onChange={e=>updateForm('email', e.target.value)} placeholder="Adresse Email" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <div className="w-full border border-dashed border-black/20 rounded-[20px] py-6 flex flex-col items-center justify-center text-black/50 hover:bg-black/5 transition-colors cursor-pointer mt-2">
                      <Camera className="w-7 h-7 mb-2 text-black/40" />
                      <span className="text-[14px] font-medium text-black/70">Photo de profil</span>
                      <span className="text-[12px]">Cliquez pour ajouter (Optionnel)</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="caissier-login"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3"
                  >
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Mail className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="email" 
                        value={formData.email} onChange={e=>updateForm('email', e.target.value)}
                        placeholder="Adresse Email" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Lock className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="password" 
                        value={formData.password} onChange={e=>updateForm('password', e.target.value)}
                        placeholder="Mot de passe" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-12 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                  </motion.div>
                )
              ) : activeLevel === "Niveau 5" ? (
                !isLogin ? (
                  <motion.div 
                    key="direction-register"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 "
                  >
                    <h3 className="text-[13px] font-bold text-black uppercase tracking-wider mt-1">Informations Direction</h3>
                    
                    <div className="flex flex-col gap-4">
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.firstName} onChange={e=>updateForm('firstName', e.target.value)} placeholder="Prénom (Ex: Jean)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><User className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="text" value={formData.lastName} onChange={e=>updateForm('lastName', e.target.value)} placeholder="Nom" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Mail className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="email" value={formData.email} onChange={e=>updateForm('email', e.target.value)} placeholder="Adresse Email" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <div className="w-full border border-dashed border-black/20 rounded-[20px] py-6 flex flex-col items-center justify-center text-black/50 hover:bg-black/5 transition-colors cursor-pointer mt-2">
                      <Camera className="w-7 h-7 mb-2 text-black/40" />
                      <span className="text-[14px] font-medium text-black/70">Photo de profil</span>
                      <span className="text-[12px]">Cliquez pour ajouter (Optionnel)</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="direction-login"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3"
                  >
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Mail className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="email" 
                        value={formData.email} onChange={e=>updateForm('email', e.target.value)}
                        placeholder="Adresse Email" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                        <Lock className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="password" 
                        value={formData.password} onChange={e=>updateForm('password', e.target.value)}
                        placeholder="Mot de passe" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-12 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
                  </motion.div>
                )
              ) : (
                <motion.div 
                  key="other-levels"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-3"
                >
                  <p className="text-[14px] text-black/60 text-center py-8">
                    L'interface d'authentification pour ce niveau est en cours de configuration.
                  </p>
                </motion.div>
              )}
              </AnimatePresence>

              <button 
                type="submit"
                className={`w-full bg-[#0b0a0a] text-white rounded-[20px] py-[17px] flex items-center justify-center gap-2 font-medium text-[15px] hover:bg-black/80 transition-colors group ${isLogin ? '' : 'mt-2'}`}
              >
                {isLogin ? "Se connecter" : "S'inscrire"} 
                <ArrowRight className="w-[18px] h-[18px] text-white/70 group-hover:text-white transition-colors" strokeWidth={1.5} />
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 mt-12 mb-8">
              <div className="h-[1px] flex-1 bg-black/[0.08]"></div>
              <span className="text-[12px] text-black/40">autres niveaux</span>
              <div className="h-[1px] flex-1 bg-black/[0.08]"></div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 md:gap-3">
              {[
                { name: "Niveau 1", icon: Users },
                { name: "Niveau 2", icon: Shield },
                { name: "Niveau 3", icon: GraduationCap },
                { name: "Niveau 4", icon: Coins },
                { name: "Niveau 5", icon: Crown }
              ].filter(l => l.name !== activeLevel).map((level) => (
                <button 
                  key={level.name}
                  onClick={() => level.name === "Niveau 1" ? handleLevelClick("Niveau 1") : handleLevelClick(level.name)} 
                  type="button" 
                  className="flex items-center justify-center gap-1 md:gap-2 h-[44px] md:h-[48px] rounded-[16px] border border-black/10 hover:bg-black/5 transition-colors px-2 md:px-0"
                >
                  <level.icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-black/60 shrink-0" strokeWidth={2} />
                  <span className="text-[12px] md:text-[13px] font-medium text-black/80 truncate">{level.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Text */}
          <p className="text-center text-[12px] text-black/50 mt-12 md:mt-0">
            By signing up, you agree to our<br />
            <a href="#" className="text-black font-medium hover:underline">Terms of Service</a> and <a href="#" className="text-black font-medium hover:underline">Privacy Policy</a>
          </p>
        </div>

      {/* Accreditation Modal */}
      <AnimatePresence>
        {isAccreditationModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[24px] p-6 md:p-8 w-full max-w-sm shadow-2xl relative"
            >
              <h3 className="text-[18px] md:text-[20px] font-bold text-black mb-2">Accès {selectedLevel}</h3>
              <p className="text-[14px] text-black/60 mb-6 leading-relaxed">
                Veuillez entrer le Code d'Accréditation Standard pour accéder à la page de connexion ou d'inscription de ce niveau.
              </p>
              
              <div className="relative mb-6">
                <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                <input type="password" value={accreditationCode} onChange={e=>setAccreditationCode(e.target.value)} placeholder="Code d'Accréditation" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsAccreditationModalOpen(false)}
                  className="flex-1 py-[15px] rounded-[20px] text-[14px] font-medium text-black bg-black/5 hover:bg-black/10 transition-colors"
                >
                  Annuler
                </button>
                <button 
                  onClick={validateAccreditation}
                  className="flex-1 py-[15px] rounded-[20px] text-[14px] font-medium text-white bg-[#0b0a0a] hover:bg-black/80 transition-colors"
                >
                  Valider
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
