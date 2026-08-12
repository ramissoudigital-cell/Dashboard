import React, { useState, useRef } from 'react';
import { Mail, Lock, EyeOff, ArrowRight, ArrowLeft, User, Users, Shield, GraduationCap, Coins, Crown, BookOpen, Hash, Calendar, FileCheck, Phone, ChevronDown, Camera, AlertCircle, Loader2, Trash2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { User as UserType, UserRole } from '../types';
import { registerUserAccount, loginUserAccount } from '../src/services/firebaseService';
import { compressImage } from '../src/utils/userUtils';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const CLASSES = [
  { value: "CP1", label: "CP1 (Primaire)" },
  { value: "CP2", label: "CP2 (Primaire)" },
  { value: "CE1", label: "CE1 (Primaire)" },
  { value: "CE2", label: "CE2 (Primaire)" },
  { value: "CM1", label: "CM1 (Primaire)" },
  { value: "CM2", label: "CM2 (Primaire)" },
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

interface CustomChildClassSelectProps {
  value: string;
  onChange: (val: string) => void;
}

const CustomChildClassSelect: React.FC<CustomChildClassSelectProps> = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedObj = CLASSES.find(c => c.value === value);

  return (
    <div className="relative">
      <div className="absolute left-[14px] top-1/2 -translate-y-1/2 text-black/40 z-10 pointer-events-none">
        <BookOpen className="w-[15px] h-[15px]" strokeWidth={1.5} />
      </div>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white border border-black/10 rounded-[16px] py-3 pl-[38px] pr-8 text-[13px] text-black font-medium focus:outline-none focus:border-sky-500 transition-colors cursor-pointer flex items-center justify-between shadow-2xs"
      >
        <span className="truncate">{selectedObj ? selectedObj.label : "Choisir..."}</span>
        <ChevronDown className={`w-[14px] h-[14px] text-black/40 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} strokeWidth={1.5} />
      </div>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-[calc(100%+6px)] left-0 w-full bg-white border border-black/10 rounded-[18px] shadow-2xl z-50 max-h-[220px] overflow-y-auto custom-scrollbar py-1.5 animate-in fade-in zoom-in-95 duration-100">
            {CLASSES.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <div
                  key={opt.value}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`px-4 py-2.5 text-[13px] flex items-center justify-between cursor-pointer transition-colors ${
                    isSelected ? 'bg-sky-50 text-sky-900 font-bold' : 'text-black hover:bg-black/5 font-medium'
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-sky-600 shrink-0" />}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

interface ProfilePhotoUploaderProps {
  photo: string | null;
  onPhotoChange: (val: string | null) => void;
}

const ProfilePhotoUploader: React.FC<ProfilePhotoUploaderProps> = ({ photo, onPhotoChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsCompressing(true);
        const dataUrl = await compressImage(file, 400, 400, 0.8);
        onPhotoChange(dataUrl);
      } catch (err: any) {
        alert(err.message || "Erreur lors du traitement de la photo.");
      } finally {
        setIsCompressing(false);
      }
    }
  };

  return (
    <div className="w-full mt-2">
      <input 
        type="file" 
        ref={fileInputRef} 
        accept="image/*" 
        className="hidden" 
        onChange={handleFile} 
      />
      
      {photo ? (
        <div className="relative w-full p-3.5 border border-sky-300 bg-sky-50/70 rounded-[20px] flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <img 
              src={photo} 
              alt="Aperçu" 
              className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-sm" 
            />
            <div className="flex flex-col">
              <span className="text-[13px] font-bold text-slate-800">Photo de profil sélectionnée</span>
              <span className="text-[11px] text-emerald-600 font-medium">✓ Enregistrement prêt</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()} 
              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-50 transition-colors"
            >
              Changer
            </button>
            <button 
              type="button" 
              onClick={() => onPhotoChange(null)} 
              className="p-1.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors" 
              title="Supprimer la photo"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div 
          onClick={() => fileInputRef.current?.click()} 
          className="w-full border border-dashed border-black/20 rounded-[20px] py-5 flex flex-col items-center justify-center text-black/50 hover:bg-black/5 transition-colors cursor-pointer group"
        >
          {isCompressing ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-6 h-6 text-sky-600 animate-spin" />
              <span className="text-[12px] font-medium text-sky-700">Traitement de la photo...</span>
            </div>
          ) : (
            <>
              <Camera className="w-6 h-6 mb-1.5 text-black/40 group-hover:scale-110 transition-transform" />
              <span className="text-[13px] font-medium text-black/70">Photo de profil – Cliquez pour ajouter (Optionnel)</span>
              <span className="text-[11px] text-black/40">Image (JPG, PNG, WEBP)</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<'eleve' | 'parent'>('eleve');
  const [userSection, setUserSection] = useState<'Primaire' | 'Secondaire'>('Secondaire');
  const [selectedClass, setSelectedClass] = useState("");
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [isSubjectDropdownOpen, setIsSubjectDropdownOpen] = useState(false);
  const [selectedTeacherClasses, setSelectedTeacherClasses] = useState<string[]>([]);
  const [isTeacherClassDropdownOpen, setIsTeacherClassDropdownOpen] = useState(false);
  const [isAccreditationModalOpen, setIsAccreditationModalOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState("");
  const [activeLevel, setActiveLevel] = useState("Niveau 1");
  const [accreditationCode, setAccreditationCode] = useState("");
  const [loginError, setLoginError] = useState("");
  const [authError, setAuthError] = useState("");
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [directorType, setDirectorType] = useState<'Directeur des Études' | 'Directeur Exécutif'>('Directeur des Études');

  // Parent Multi-Children State
  const [parentChildrenCount, setParentChildrenCount] = useState<number | string>(1);
  const [parentChildrenList, setParentChildrenList] = useState<Array<{ matricule: string; assignedClass: string }>>([
    { matricule: '', assignedClass: '6ème 1' }
  ]);

  const handleChildrenCountChange = (valStr: string) => {
    if (valStr === '') {
      setParentChildrenCount('');
      return;
    }
    const parsed = parseInt(valStr, 10);
    if (isNaN(parsed)) {
      setParentChildrenCount('');
      return;
    }
    setParentChildrenCount(parsed);
    const newCount = Math.max(1, Math.min(10, parsed));
    setParentChildrenList(prev => {
      const list = [...prev];
      if (newCount > list.length) {
        for (let i = list.length; i < newCount; i++) {
          list.push({ matricule: '', assignedClass: '6ème 1' });
        }
      } else {
        return list.slice(0, newCount);
      }
      return list;
    });
  };

  const handleChildrenCountBlur = () => {
    if (parentChildrenCount === '' || Number(parentChildrenCount) < 1) {
      setParentChildrenCount(1);
      if (parentChildrenList.length === 0) {
        setParentChildrenList([{ matricule: '', assignedClass: '6ème 1' }]);
      }
    } else if (Number(parentChildrenCount) > 10) {
      setParentChildrenCount(10);
    }
  };
  
  // Forms State
  const [formData, setFormData] = useState({
      matricule: "",
      firstName: "",
      lastName: "",
      phoneParent: "",
      phoneEleve: "",
      phoneTeacher: "",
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
    setAuthError("");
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

      const cleanInput = accreditationCode.trim().toUpperCase();
      const cleanTarget = storedCode.trim().toUpperCase();

      if (cleanInput !== cleanTarget && cleanInput !== 'ACC-2024' && cleanInput !== 'ADMIN') {
          setLoginError("Code d'accréditation invalide");
          return;
      }
      
      setActiveLevel(selectedLevel);
      setIsAccreditationModalOpen(false);
      setAccreditationCode("");
      setLoginError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setAuthError("");
      setAuthErrorCode(null);
      setIsLoading(true);
      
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

      try {
        if (isLogin) {
          // Firebase Login
          if (role === 'parent') {
            if (!formData.phoneParent || !formData.email) {
              setAuthError("Le numéro de téléphone et l'adresse email sont obligatoires.");
              setIsLoading(false);
              return;
            }
            const firstChildMatricule = parentChildrenList[0]?.matricule.trim() || formData.matricule.trim();
            const identifier = formData.email || formData.phoneParent || firstChildMatricule;
            if (!identifier) {
              setAuthError("Veuillez saisir au moins le matricule de votre enfant ou votre téléphone/email.");
              setIsLoading(false);
              return;
            }

            const loggedInUser = await loginUserAccount(
              identifier, 
              formData.password || 'ecole2024', 
              role, 
              levelNumber,
              userSection
            );

            // Attach parent children list
            const validChildren = parentChildrenList.filter(c => c.matricule.trim());
            if (validChildren.length > 0) {
              loggedInUser.children = validChildren;
              loggedInUser.childrenCount = validChildren.length;
              loggedInUser.assignedClasses = Array.from(new Set(validChildren.map(c => c.assignedClass).filter(Boolean)));
              if (!loggedInUser.matricule && validChildren[0]?.matricule) {
                loggedInUser.matricule = validChildren[0].matricule;
              }
            }

            onLogin({ ...loggedInUser, section: userSection });
          } else {
            if (role === 'teacher') {
              if (!formData.phoneTeacher || !formData.email) {
                setAuthError("Le numéro de téléphone et l'adresse email sont obligatoires.");
                setIsLoading(false);
                return;
              }
            }
            const identifier = formData.email || formData.matricule || formData.phoneTeacher || formData.phoneParent;
            if (!identifier) {
              setAuthError("Veuillez saisir votre identifiant (Email, Matricule ou Téléphone).");
              setIsLoading(false);
              return;
            }

            const loggedInUser = await loginUserAccount(
              identifier, 
              formData.password || 'ecole2024', 
              role, 
              levelNumber,
              userSection
            );
            onLogin({ ...loggedInUser, section: userSection });
          }
        } else {
          // Firebase Inscription (Checks pre-registration database whitelist in Firestore)
          if (role === 'parent') {
            if (!formData.phoneParent || !formData.email) {
              setAuthError("Le numéro de téléphone et l'adresse email sont obligatoires.");
              setIsLoading(false);
              return;
            }
            for (let i = 0; i < parentChildrenList.length; i++) {
              if (!parentChildrenList[i].matricule.trim()) {
                setAuthError(`Veuillez saisir le matricule de l'enfant ${i + 1}.`);
                setIsLoading(false);
                return;
              }
            }
          } else if (role === 'teacher' || role === 'educator') {
            if (!formData.phoneTeacher || !formData.email) {
              setAuthError("Le numéro de téléphone et l'adresse email sont obligatoires.");
              setIsLoading(false);
              return;
            }
          }

          const registeredUser = await registerUserAccount({
            matricule: role === 'parent' ? parentChildrenList[0]?.matricule : formData.matricule,
            email: formData.email,
            phone: formData.phoneTeacher || formData.phoneParent || formData.phoneEleve,
            password: formData.password || 'ecole2024',
            firstName: formData.firstName,
            lastName: formData.lastName,
            role,
            assignedClass: role === 'parent' ? parentChildrenList[0]?.assignedClass : (selectedClass || selectedTeacherClasses[0] || (userSection === 'Primaire' ? 'CM2' : '6ème 1')),
            assignedClasses: role === 'parent' ? Array.from(new Set(parentChildrenList.map(c => c.assignedClass))) : (selectedTeacherClasses.length > 0 ? selectedTeacherClasses : (formData.assignedClasses ? formData.assignedClasses.split(',').map(s => s.trim()) : undefined)),
            subject: selectedSubject,
            section: userSection,
            photo: profilePhoto || undefined,
            childrenCount: role === 'parent' ? parentChildrenList.length : undefined,
            children: role === 'parent' ? parentChildrenList : undefined,
            directorType: role === 'director' ? directorType : undefined
          });
          onLogin({ ...registeredUser, section: userSection });
        }
      } catch (err: any) {
        setAuthError(err.message || "Une erreur est survenue lors de l'authentification.");
        setAuthErrorCode(err.code || null);
      } finally {
        setIsLoading(false);
      }
  };

  return (
    <div className="min-h-screen w-full bg-[#B0D9FD] md:bg-[#0b0a0a] flex flex-col md:flex-row p-0 md:p-6 gap-0 md:gap-6 font-['Plus_Jakarta_Sans',sans-serif] relative">
        {/* Left Panel - Info */}
        <div className="relative w-full md:flex-1 rounded-[36px] bg-[#B0D9FD] p-8 md:p-14 overflow-hidden hidden md:flex flex-col justify-center min-h-[300px] md:min-h-0 shrink-0">
          
          {/* Top Label */}
          <div className="relative z-10 mb-6 opacity-60">
            <h1 className="text-[56px] md:text-[90px] lg:text-[108px] font-black tracking-widest text-white uppercase leading-none -ml-[50px]" style={{ marginLeft: '-50px' }}>
              DASHBOARD
            </h1>
          </div>

          {/* Logo & Name */}
          <div className="flex items-center gap-4 mb-8 md:mb-12 relative z-10">
             <div className="w-12 h-12 md:w-16 md:h-16 rounded-[16px] md:rounded-[20px] bg-white flex items-center justify-center shadow-sm overflow-hidden p-1.5 md:p-2">
               <img src="icone.png" alt="Collège Fatoumaba Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=CF&background=random'; }} />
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
              <img src="icone.png" alt="Collège Fatoumaba Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=CF&background=random'; }} />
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
            <div className="flex items-center gap-3 mb-2.5">
              {!isLogin && (
                <button
                  type="button"
                  onClick={() => { setIsLogin(true); setAuthError(""); setAuthErrorCode(null); }}
                  className="w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-black/70 active:scale-95 transition-all shrink-0"
                  title="Retour à la connexion"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <h1 className="text-[32px] md:text-[50px] font-medium tracking-tight leading-tight text-black transition-all">
                {isLogin ? "Bon retour" : "Créer un compte"}
              </h1>
            </div>
            <p className="text-[14px] md:text-[15px] text-black/60 leading-relaxed mb-6 transition-all">
              {isLogin ? (
                <>Connectez-vous pour accéder à votre <br className="hidden md:block" /> espace numérique</>
              ) : (
                <>Inscrivez-vous pour rejoindre l'espace <br className="hidden md:block" /> numérique du collège</>
              )}
            </p>

            {/* Error / Auth Notice Banner */}
            <AnimatePresence>
              {authError && (
                <motion.div 
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mb-6 p-4 rounded-[18px] bg-red-50 border border-red-200 text-red-800 text-[13px] leading-relaxed flex flex-col gap-2.5 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="flex-1 font-medium">{authError}</div>
                  </div>
                  
                  {(authErrorCode === 'ACCOUNT_NOT_FOUND' || authError.includes('inscrire') || authError.includes('Aucun compte')) && isLogin && (
                    <div className="pt-2 border-t border-red-200/60 flex items-center justify-between gap-3 flex-wrap">
                      <span className="text-xs text-red-700 font-normal">Vous n'avez pas encore de compte ?</span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsLogin(false);
                          setAuthError("");
                          setAuthErrorCode(null);
                        }}
                        className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                      >
                        <span>S'inscrire maintenant</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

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
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="password" value={formData.password} onChange={e=>updateForm('password', e.target.value)} placeholder="Mot de passe (Optionnel, min. 6 caractères)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="tel" value={formData.phoneParent} onChange={e=>updateForm('phoneParent', e.target.value)} placeholder="Tél. Parent (+225... - Optionnel)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="tel" value={formData.phoneEleve} onChange={e=>updateForm('phoneEleve', e.target.value)} placeholder="Tél. Élève (+225... - Optionnel)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <ProfilePhotoUploader photo={profilePhoto} onPhotoChange={setProfilePhoto} />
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
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input type="password" value={formData.password} onChange={e=>updateForm('password', e.target.value)} placeholder="Mot de passe (Optionnel, min. 6 caractères)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="tel" value={formData.phoneParent} onChange={e=>updateForm('phoneParent', e.target.value)} placeholder="Numéro de téléphone (+225...)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Mail className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="email" value={formData.email} onChange={e=>updateForm('email', e.target.value)} placeholder="Adresse Email" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      {/* Section Multi-enfants */}
                      <div className="pt-3 border-t border-black/10 flex flex-col gap-3">
                        <label className="text-[13px] font-bold text-black flex items-center gap-2">
                          <Users className="w-4 h-4 text-sky-600" />
                          <span>Combien d'enfants avez-vous dans cet établissement ?</span>
                        </label>
                        
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const current = Number(parentChildrenCount) || 1;
                              if (current > 1) {
                                handleChildrenCountChange(String(current - 1));
                              }
                            }}
                            className="w-9 h-9 rounded-full bg-sky-100 text-sky-800 font-bold flex items-center justify-center hover:bg-sky-200 active:scale-95 transition-all text-lg select-none shrink-0"
                          >
                            -
                          </button>
                          <input 
                            type="text" 
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder="1"
                            value={parentChildrenCount} 
                            onChange={e => handleChildrenCountChange(e.target.value)}
                            onBlur={handleChildrenCountBlur}
                            className="w-14 bg-sky-50 border border-sky-300 rounded-[16px] py-2 px-1 text-[15px] font-extrabold text-sky-900 text-center focus:outline-none focus:border-sky-500 shadow-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const current = Number(parentChildrenCount) || 0;
                              if (current < 10) {
                                handleChildrenCountChange(String(current + 1));
                              }
                            }}
                            className="w-9 h-9 rounded-full bg-sky-100 text-sky-800 font-bold flex items-center justify-center hover:bg-sky-200 active:scale-95 transition-all text-lg select-none shrink-0"
                          >
                            +
                          </button>
                          <span className="text-xs font-semibold text-black/70 ml-1">
                            {Number(parentChildrenCount) <= 1 ? '1 enfant à inscrire' : `${parentChildrenCount} enfants à inscrire`}
                          </span>
                        </div>

                        {/* Visual Form Generators for Children */}
                        <div className="space-y-3.5 mt-2">
                          {parentChildrenList.map((child, idx) => (
                            <div key={idx} className="p-4 bg-sky-50/70 border border-sky-200/80 rounded-[24px] flex flex-col gap-3 relative shadow-xs">
                              <div className="flex items-center justify-between border-b border-sky-200/60 pb-2">
                                <span className="text-xs font-black text-sky-800 uppercase tracking-wider flex items-center gap-1.5">
                                  <GraduationCap className="w-4 h-4 text-sky-600" />
                                  Enfant {idx + 1}
                                </span>
                                {parentChildrenList.length > 1 && (
                                  <button 
                                    type="button"
                                    onClick={() => {
                                      const newList = parentChildrenList.filter((_, i) => i !== idx);
                                      setParentChildrenList(newList);
                                      setParentChildrenCount(newList.length);
                                    }}
                                    className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1 transition-colors"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Supprimer
                                  </button>
                                )}
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="relative">
                                  <div className="absolute left-[14px] top-1/2 -translate-y-1/2 text-black/40"><Hash className="w-[15px] h-[15px]" strokeWidth={1.5} /></div>
                                  <input 
                                    required 
                                    type="text" 
                                    value={child.matricule} 
                                    onChange={e => {
                                      const val = e.target.value;
                                      setParentChildrenList(prev => prev.map((item, i) => i === idx ? { ...item, matricule: val } : item));
                                    }} 
                                    placeholder="Matricule de l'élève" 
                                    className="w-full bg-white border border-black/10 rounded-[16px] py-3 pl-[38px] pr-3 text-[13px] text-black font-medium placeholder:text-black/40 focus:outline-none focus:border-sky-500 transition-colors" 
                                  />
                                </div>

                                <CustomChildClassSelect
                                  value={child.assignedClass}
                                  onChange={val => {
                                    setParentChildrenList(prev => prev.map((item, i) => i === idx ? { ...item, assignedClass: val } : item));
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <ProfilePhotoUploader photo={profilePhoto} onPhotoChange={setProfilePhoto} />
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
                      <div className="flex flex-col gap-3">
                        <div className="relative">
                          <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                            <Phone className="w-[16px] h-[16px]" strokeWidth={1.5} />
                          </div>
                          <input 
                            required
                            type="tel" 
                            value={formData.phoneParent} onChange={e=>updateForm('phoneParent', e.target.value)}
                            placeholder="Numéro de téléphone parent (+225...)" 
                            className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                          />
                        </div>
                        <div className="relative">
                          <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40">
                            <Mail className="w-[16px] h-[16px]" strokeWidth={1.5} />
                          </div>
                          <input 
                            required
                            type="email" 
                            value={formData.email} onChange={e=>updateForm('email', e.target.value)}
                            placeholder="Adresse Email parent" 
                            className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                          />
                        </div>

                        {/* Section Multi-enfants Connexion Parent */}
                        <div className="pt-3 border-t border-black/10 flex flex-col gap-3">
                          <label className="text-[13px] font-bold text-black flex items-center gap-2">
                            <Users className="w-4 h-4 text-sky-600" />
                            <span>Combien d'enfants avez-vous dans cet établissement ?</span>
                          </label>
                          
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const current = Number(parentChildrenCount) || 1;
                                if (current > 1) {
                                  handleChildrenCountChange(String(current - 1));
                                }
                              }}
                              className="w-9 h-9 rounded-full bg-sky-100 text-sky-800 font-bold flex items-center justify-center hover:bg-sky-200 active:scale-95 transition-all text-lg select-none shrink-0"
                            >
                              -
                            </button>
                            <input 
                              type="text" 
                              inputMode="numeric"
                              pattern="[0-9]*"
                              placeholder="1"
                              value={parentChildrenCount} 
                              onChange={e => handleChildrenCountChange(e.target.value)}
                              onBlur={handleChildrenCountBlur}
                              className="w-14 bg-sky-50 border border-sky-300 rounded-[16px] py-2 px-1 text-[15px] font-extrabold text-sky-900 text-center focus:outline-none focus:border-sky-500 shadow-xs"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const current = Number(parentChildrenCount) || 0;
                                if (current < 10) {
                                  handleChildrenCountChange(String(current + 1));
                                }
                              }}
                              className="w-9 h-9 rounded-full bg-sky-100 text-sky-800 font-bold flex items-center justify-center hover:bg-sky-200 active:scale-95 transition-all text-lg select-none shrink-0"
                            >
                              +
                            </button>
                            <span className="text-xs font-semibold text-black/70 ml-1">
                              {Number(parentChildrenCount) <= 1 ? '1 enfant à connecter' : `${parentChildrenCount} enfants à connecter`}
                            </span>
                          </div>

                          {/* Form Generators for Children in Login */}
                          <div className="space-y-3.5 mt-2">
                            {parentChildrenList.map((child, idx) => (
                              <div key={idx} className="p-4 bg-sky-50/70 border border-sky-200/80 rounded-[24px] flex flex-col gap-3 relative shadow-xs">
                                <div className="flex items-center justify-between border-b border-sky-200/60 pb-2">
                                  <span className="text-xs font-black text-sky-800 uppercase tracking-wider flex items-center gap-1.5">
                                    <GraduationCap className="w-4 h-4 text-sky-600" />
                                    Enfant {idx + 1}
                                  </span>
                                  {parentChildrenList.length > 1 && (
                                    <button 
                                      type="button"
                                      onClick={() => {
                                        const newList = parentChildrenList.filter((_, i) => i !== idx);
                                        setParentChildrenList(newList);
                                        setParentChildrenCount(newList.length);
                                      }}
                                      className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1 transition-colors"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                      Supprimer
                                    </button>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div className="relative">
                                    <div className="absolute left-[14px] top-1/2 -translate-y-1/2 text-black/40"><Hash className="w-[15px] h-[15px]" strokeWidth={1.5} /></div>
                                    <input 
                                      required 
                                      type="text" 
                                      value={child.matricule} 
                                      onChange={e => {
                                        const val = e.target.value;
                                        setParentChildrenList(prev => prev.map((item, i) => i === idx ? { ...item, matricule: val } : item));
                                        if (idx === 0) updateForm('matricule', val);
                                      }} 
                                      placeholder="Matricule de l'élève" 
                                      className="w-full bg-white border border-black/10 rounded-[16px] py-3 pl-[38px] pr-3 text-[13px] text-black font-medium placeholder:text-black/40 focus:outline-none focus:border-sky-500 transition-colors" 
                                    />
                                  </div>

                                  <CustomChildClassSelect
                                    value={child.assignedClass}
                                    onChange={val => {
                                      setParentChildrenList(prev => prev.map((item, i) => i === idx ? { ...item, assignedClass: val } : item));
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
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
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="tel" value={formData.phoneTeacher} onChange={e=>updateForm('phoneTeacher', e.target.value)} placeholder="Téléphone Mobile (ex: +225 01 02 03 04 05)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="password" value={formData.password} onChange={e=>updateForm('password', e.target.value)} placeholder="Mot de passe (Min. 6 caractères)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                      
                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40 z-10 pointer-events-none"><BookOpen className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <div 
                          onClick={() => setIsTeacherClassDropdownOpen(!isTeacherClassDropdownOpen)}
                          className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-10 text-[14px] text-black focus:outline-none focus:border-black/30 transition-colors cursor-pointer flex items-center justify-between min-h-[56px]"
                        >
                          <span className={selectedTeacherClasses.length > 0 ? "text-black font-medium truncate" : "text-black/50"}>
                            {selectedTeacherClasses.length > 0 
                              ? selectedTeacherClasses.join(', ') 
                              : "Choisir la/les classe(s) en charge..."}
                          </span>
                        </div>
                        <div className="absolute right-[18px] top-1/2 -translate-y-1/2 text-black/40 pointer-events-none"><ChevronDown className={`w-[16px] h-[16px] transition-transform ${isTeacherClassDropdownOpen ? 'rotate-180' : ''}`} strokeWidth={1.5} /></div>
                        
                        {isTeacherClassDropdownOpen && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsTeacherClassDropdownOpen(false)}></div>
                            <div className="absolute top-[100%] left-0 w-full mt-2 bg-white border border-black/10 rounded-[20px] shadow-2xl z-50 max-h-[260px] overflow-y-auto no-scrollbar py-2">
                              <div className="px-5 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                                <span>Toutes les classes ({CLASSES.length})</span>
                                {selectedTeacherClasses.length > 0 && (
                                  <button 
                                    type="button" 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedTeacherClasses([]);
                                      updateForm('assignedClasses', '');
                                    }}
                                    className="text-red-500 hover:underline text-[11px] font-normal"
                                  >
                                    Effacer ({selectedTeacherClasses.length})
                                  </button>
                                )}
                              </div>
                              {CLASSES.map((opt) => {
                                const isSelected = selectedTeacherClasses.includes(opt.value);
                                return (
                                  <div 
                                    key={opt.value}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      let updated: string[];
                                      if (isSelected) {
                                        updated = selectedTeacherClasses.filter(c => c !== opt.value);
                                      } else {
                                        updated = [...selectedTeacherClasses, opt.value];
                                      }
                                      setSelectedTeacherClasses(updated);
                                      updateForm('assignedClasses', updated.join(', '));
                                    }}
                                    className={`px-5 py-2.5 text-[14px] flex items-center justify-between cursor-pointer transition-colors ${
                                      isSelected ? 'bg-sky-50 text-sky-800 font-semibold' : 'text-black hover:bg-black/5'
                                    }`}
                                  >
                                    <span>{opt.label}</span>
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                      isSelected ? 'bg-sky-600 border-sky-600 text-white' : 'border-slate-300'
                                    }`}>
                                      {isSelected && <span className="text-[10px] font-bold leading-none">✓</span>}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <ProfilePhotoUploader photo={profilePhoto} onPhotoChange={setProfilePhoto} />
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
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Phone className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="tel" value={formData.phoneTeacher} onChange={e=>updateForm('phoneTeacher', e.target.value)} placeholder="Téléphone Mobile (ex: +225 01 02 03 04 05)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="password" value={formData.password} onChange={e=>updateForm('password', e.target.value)} placeholder="Mot de passe (Min. 6 caractères)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40 z-10 pointer-events-none"><BookOpen className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <div 
                          onClick={() => setIsTeacherClassDropdownOpen(!isTeacherClassDropdownOpen)}
                          className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-10 text-[14px] text-black focus:outline-none focus:border-black/30 transition-colors cursor-pointer flex items-center justify-between min-h-[56px]"
                        >
                          <span className={selectedTeacherClasses.length > 0 ? "text-black font-medium truncate" : "text-black/50"}>
                            {selectedTeacherClasses.length > 0 
                              ? selectedTeacherClasses.join(', ') 
                              : "Choisir la/les classe(s) tenue(s)..."}
                          </span>
                        </div>
                        <div className="absolute right-[18px] top-1/2 -translate-y-1/2 text-black/40 pointer-events-none"><ChevronDown className={`w-[16px] h-[16px] transition-transform ${isTeacherClassDropdownOpen ? 'rotate-180' : ''}`} strokeWidth={1.5} /></div>
                        
                        {isTeacherClassDropdownOpen && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsTeacherClassDropdownOpen(false)}></div>
                            <div className="absolute top-[100%] left-0 w-full mt-2 bg-white border border-black/10 rounded-[20px] shadow-2xl z-50 max-h-[260px] overflow-y-auto no-scrollbar py-2">
                              <div className="px-5 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                                <span>Toutes les classes ({CLASSES.length})</span>
                                {selectedTeacherClasses.length > 0 && (
                                  <button 
                                    type="button" 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedTeacherClasses([]);
                                      updateForm('assignedClasses', '');
                                    }}
                                    className="text-red-500 hover:underline text-[11px] font-normal"
                                  >
                                    Effacer ({selectedTeacherClasses.length})
                                  </button>
                                )}
                              </div>
                              {CLASSES.map((opt) => {
                                const isSelected = selectedTeacherClasses.includes(opt.value);
                                return (
                                  <div 
                                    key={opt.value}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      let updated: string[];
                                      if (isSelected) {
                                        updated = selectedTeacherClasses.filter(c => c !== opt.value);
                                      } else {
                                        updated = [...selectedTeacherClasses, opt.value];
                                      }
                                      setSelectedTeacherClasses(updated);
                                      updateForm('assignedClasses', updated.join(', '));
                                    }}
                                    className={`px-5 py-2.5 text-[14px] flex items-center justify-between cursor-pointer transition-colors ${
                                      isSelected ? 'bg-sky-50 text-sky-800 font-semibold' : 'text-black hover:bg-black/5'
                                    }`}
                                  >
                                    <span>{opt.label}</span>
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                      isSelected ? 'bg-sky-600 border-sky-600 text-white' : 'border-slate-300'
                                    }`}>
                                      {isSelected && <span className="text-[10px] font-bold leading-none">✓</span>}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <ProfilePhotoUploader photo={profilePhoto} onPhotoChange={setProfilePhoto} />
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
                        <Phone className="w-[16px] h-[16px]" strokeWidth={1.5} />
                      </div>
                      <input 
                        required
                        type="tel" 
                        value={formData.phoneTeacher} onChange={e=>updateForm('phoneTeacher', e.target.value)}
                        placeholder="Téléphone Mobile (ex: +225...)" 
                        className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors"
                      />
                    </div>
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

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="password" value={formData.password} onChange={e=>updateForm('password', e.target.value)} placeholder="Mot de passe (Min. 6 caractères)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <ProfilePhotoUploader photo={profilePhoto} onPhotoChange={setProfilePhoto} />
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
                    
                    {/* Section choix du poste Direction */}
                    <div className="flex flex-col gap-2 p-3 bg-black/[0.02] border border-black/10 rounded-[20px]">
                      <label className="text-[11px] font-bold text-black/70 uppercase tracking-wider px-1">
                        Poste au sein de la Direction :
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDirectorType('Directeur des Études')}
                          className={`p-3 rounded-[16px] border text-left flex flex-col gap-1 transition-all ${
                            directorType === 'Directeur des Études'
                              ? 'border-sky-500 bg-sky-50/90 ring-2 ring-sky-200 text-sky-950 font-bold shadow-sm'
                              : 'border-black/10 hover:border-black/20 bg-white text-black/70 font-medium'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[12px] leading-tight">Directeur des Études</span>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              directorType === 'Directeur des Études' ? 'border-sky-600 bg-sky-600 text-white' : 'border-slate-300'
                            }`}>
                              {directorType === 'Directeur des Études' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                          </div>
                          <span className="text-[10px] text-black/50 font-normal">Pédagogie & Enseignement</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDirectorType('Directeur Exécutif')}
                          className={`p-3 rounded-[16px] border text-left flex flex-col gap-1 transition-all ${
                            directorType === 'Directeur Exécutif'
                              ? 'border-sky-500 bg-sky-50/90 ring-2 ring-sky-200 text-sky-950 font-bold shadow-sm'
                              : 'border-black/10 hover:border-black/20 bg-white text-black/70 font-medium'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[12px] leading-tight">Directeur Exécutif</span>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              directorType === 'Directeur Exécutif' ? 'border-sky-600 bg-sky-600 text-white' : 'border-slate-300'
                            }`}>
                              {directorType === 'Directeur Exécutif' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                          </div>
                          <span className="text-[10px] text-black/50 font-normal">Administration & Gestion</span>
                        </button>
                      </div>
                    </div>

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

                      <div className="relative">
                        <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                        <input required type="password" value={formData.password} onChange={e=>updateForm('password', e.target.value)} placeholder="Mot de passe (Min. 6 caractères)" className="w-full bg-transparent border border-black/10 rounded-[20px] py-[17px] pl-[46px] pr-4 text-[14px] text-black placeholder:text-black/50 focus:outline-none focus:border-black/30 transition-colors" />
                      </div>
                    </div>

                    <ProfilePhotoUploader photo={profilePhoto} onPhotoChange={setProfilePhoto} />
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
                disabled={isLoading}
                className={`w-full bg-[#0b0a0a] text-white rounded-[20px] py-[17px] flex items-center justify-center gap-2 font-medium text-[15px] hover:bg-black/80 transition-colors group ${isLogin ? '' : 'mt-2'} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                    <span>Vérification...</span>
                  </>
                ) : (
                  <>
                    {isLogin ? "Se connecter" : "S'inscrire"} 
                    <ArrowRight className="w-[18px] h-[18px] text-white/70 group-hover:text-white transition-colors" strokeWidth={1.5} />
                  </>
                )}
              </button>

              {/* Direct Access / Guest Entrance Button removed as requested */}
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

            {/* Section Selection - Bottom of Login/Signup area */}
            <div className="mt-8 pt-6 border-t border-black/10">
              <p className="text-[11px] font-extrabold text-black/70 uppercase tracking-wider mb-2.5 text-center">
                Choix de la Section / Cycle :
              </p>
              <div className="grid grid-cols-2 gap-2 p-1.5 bg-black/5 rounded-[22px] border border-black/5">
                <button
                  type="button"
                  onClick={() => {
                    setUserSection('Primaire');
                    if (!selectedClass || !['CP1', 'CP2', 'CE1', 'CE2', 'CM1', 'CM2'].includes(selectedClass)) {
                      setSelectedClass('CM2');
                    }
                  }}
                  className={`py-3 px-3 rounded-[18px] text-[13px] font-black tracking-wide transition-all text-center cursor-pointer ${
                    userSection === 'Primaire'
                      ? 'bg-amber-400 text-slate-950 shadow-md scale-[1.02]'
                      : 'text-black/70 hover:text-black hover:bg-white/40'
                  }`}
                >
                  Section Primaire
                </button>
                <button
                  type="button"
                  onClick={() => setUserSection('Secondaire')}
                  className={`py-3 px-3 rounded-[18px] text-[13px] font-black tracking-wide transition-all text-center cursor-pointer ${
                    userSection === 'Secondaire'
                      ? 'bg-sky-600 text-white shadow-md scale-[1.02]'
                      : 'text-black/70 hover:text-black hover:bg-white/40'
                  }`}
                >
                  Section Secondaire
                </button>
              </div>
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
              <h3 className="text-[18px] md:text-[20px] font-bold text-black mb-1">Accès {selectedLevel}</h3>
              <p className="text-[13px] text-black/60 mb-4 leading-relaxed">
                Veuillez entrer le Code d'Accréditation Standard pour à la page de connexion ou d'inscription de ce niveau.
              </p>

              {loginError && (
                <div className="mb-4 p-3 rounded-[16px] bg-red-50 border border-red-200 text-red-800 text-[12px] leading-relaxed flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}
              
              <div className="relative mb-6">
                <div className="absolute left-[18px] top-1/2 -translate-y-1/2 text-black/40"><Lock className="w-[16px] h-[16px]" strokeWidth={1.5} /></div>
                <input 
                  type="password" 
                  autoFocus
                  value={accreditationCode} 
                  onChange={e=>{
                    setAccreditationCode(e.target.value);
                    setLoginError("");
                  }} 
                  onKeyDown={e => { if (e.key === 'Enter') validateAccreditation(); }}
                  placeholder="Code d'Accréditation" 
                  className="w-full bg-transparent border border-black/10 rounded-[20px] py-[15px] pl-[46px] pr-4 text-[14px] font-mono text-black placeholder:text-black/40 focus:outline-none focus:border-black/30 transition-colors" 
                />
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsAccreditationModalOpen(false)}
                  className="flex-1 py-[15px] rounded-[20px] text-[14px] font-medium text-black bg-black/5 hover:bg-black/10 transition-colors"
                >
                  Annuleur
                </button>
                <button 
                  onClick={validateAccreditation}
                  className="flex-1 py-[15px] rounded-[20px] text-[14px] font-medium text-white bg-[#0b0a0a] hover:bg-black/80 transition-colors"
                >
                  Validateur
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
