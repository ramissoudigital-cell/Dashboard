import React, { useState, useRef, useEffect } from 'react';
import { Save, User, Bell, Lock, Camera, CheckCircle, Shield, Smartphone, Mail, Eye, EyeOff, LogOut, Info, Sparkles, GraduationCap, ShieldCheck, Heart, HelpCircle, Globe, Code, CheckCircle2, Zap, Loader2, Trash2, ArrowLeft } from 'lucide-react';
import { User as UserType } from '../types';
import { compressImage, getDefaultAvatar, getRoleLabel } from '../src/utils/userUtils';
import { BilanFinAnnee } from "./BilanFinAnnee";
import { useNotifications } from '../src/hooks/useNotifications';

interface SettingsPageProps {
    onLogout?: () => void;
    currentUser?: UserType | null;
    allStudents?: any[];
    onUpdateAllStudents?: (students: any[]) => void;
    onUpdateUser?: (updated: UserType) => void;
    onNavigate?: (page: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onLogout, currentUser, onUpdateUser, allStudents, onUpdateAllStudents, onNavigate }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isBilanOpen, setIsBilanOpen] = useState(false);

  const { permissionStatus, requestPermissionAndGetToken } = useNotifications();

  // --- PROFILE STATE ---
  const [profile, setProfile] = useState({
    name: currentUser?.name || 'Utilisateur',
    email: currentUser?.email || '',
    phone: currentUser?.phone || currentUser?.parentPhone || currentUser?.studentPhone || '',
    bio: currentUser?.bio !== undefined ? currentUser.bio : (currentUser?.subject ? `Enseignant de ${currentUser.subject}` : (currentUser?.assignedClass ? `Classe : ${currentUser.assignedClass}` : 'Membre du Dashboard')),
    photo: currentUser?.photo || getDefaultAvatar(currentUser?.name || 'Utilisateur')
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentUser) {
      setProfile({
        name: currentUser.name || 'Utilisateur',
        email: currentUser.email || '',
        phone: currentUser.phone || currentUser.parentPhone || currentUser.studentPhone || '',
        bio: currentUser.bio !== undefined ? currentUser.bio : (currentUser.subject ? `Enseignant de ${currentUser.subject}` : (currentUser.assignedClass ? `Classe : ${currentUser.assignedClass}` : 'Membre du Dashboard')),
        photo: currentUser.photo || getDefaultAvatar(currentUser.name || 'Utilisateur')
      });
    }
  }, [currentUser]);

  const isDirector = currentUser?.role === 'director' || currentUser?.accessLevel === 5;
  const isEducator = currentUser?.role === 'educator' || 
                     currentUser?.role === 'éducateur' || 
                     (currentUser?.accessLevel === 2 && currentUser?.role !== 'director' && currentUser?.role !== 'admin' && currentUser?.role !== 'teacher');
  const isStudentOrParent = currentUser?.role === 'student' || 
                            currentUser?.role === 'élève' || 
                            currentUser?.role === 'eleve' || 
                            currentUser?.role === 'parent' || 
                            currentUser?.accessLevel === 1;

  const userLevel = Number(currentUser?.accessLevel || 0);
  const isTeacherRole = currentUser?.role === 'teacher' || 
                        currentUser?.role === 'professeur' || 
                        currentUser?.role === 'prof' || 
                        currentUser?.role === 'enseignant' || 
                        Boolean(currentUser?.isTeacher);
  const isLevel5 = userLevel === 5 || currentUser?.role === 'admin' || currentUser?.role === 'superadmin' || currentUser?.role === 'fondateur';
  const isLevel1To4 = userLevel >= 1 && userLevel <= 4;
  const canLaunchClotureInSettings = isLevel5 && !isLevel1To4 && !isTeacherRole;

  // --- ACCREDITATION STATE ---
  const [accreditationCodes, setAccreditationCodes] = useState({
      niveau2: localStorage.getItem('acc_niv2') || 'EDU-2024',
      niveau3: localStorage.getItem('acc_niv3') || 'PROF-2024',
      niveau4: localStorage.getItem('acc_niv4') || 'CAIS-2024',
      niveau5: localStorage.getItem('acc_niv5') || 'DIR-2024'
  });

  // --- NOTIFICATION STATE ---
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('school_notification_prefs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      emailAlerts: true,
      pushNotifications: true,
      weeklyDigest: false,
      studentReports: true
    };
  });

  // --- SECURITY STATE ---
  const [security, setSecurity] = useState(() => {
    const saved2FA = localStorage.getItem('school_2fa_enabled');
    return {
      currentPassword: '',
      newPassword: '',
      twoFactor: saved2FA !== null ? JSON.parse(saved2FA) === true : true
    };
  });
  const [showPassword, setShowPassword] = useState(false);

  // --- HANDLERS ---

  const handleSave = (categoryName: string) => {
    setToastMessage(`${categoryName} enregistré(e)s avec succès !`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSaveProfile = () => {
    if (currentUser && onUpdateUser) {
      const updatedUser: UserType = {
        ...currentUser,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        parentPhone: currentUser.role === 'parent' ? profile.phone : currentUser.parentPhone,
        studentPhone: currentUser.role === 'student' ? profile.phone : currentUser.studentPhone,
        photo: profile.photo,
        bio: profile.bio
      };
      onUpdateUser(updatedUser);

      // Synchronize in school_db_teachers if user is a teacher
      try {
        const teachers = JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
        if (teachers.length > 0) {
          let updated = false;
          const updatedTeachers = teachers.map((t: any) => {
            if (t.id === currentUser.id || (t.email && t.email === currentUser.email) || (t.name && t.name === currentUser.name)) {
              updated = true;
              return {
                ...t,
                name: profile.name,
                email: profile.email,
                phone: profile.phone,
                photo: profile.photo,
                bio: profile.bio
              };
            }
            return t;
          });
          if (updated) {
            localStorage.setItem('school_db_teachers', JSON.stringify(updatedTeachers));
          }
        }
      } catch (e) {
        console.error('Error updating teachers DB:', e);
      }

      // Synchronize in school_registered_users
      try {
        const regUsers = JSON.parse(localStorage.getItem('school_registered_users') || '[]');
        if (regUsers.length > 0) {
          let updated = false;
          const updatedUsers = regUsers.map((u: any) => {
            if (u.id === currentUser.id || (u.email && u.email === currentUser.email)) {
              updated = true;
              return {
                ...u,
                name: profile.name,
                email: profile.email,
                phone: profile.phone,
                photo: profile.photo,
                bio: profile.bio
              };
            }
            return u;
          });
          if (updated) {
            localStorage.setItem('school_registered_users', JSON.stringify(updatedUsers));
          }
        }
      } catch (e) {
        console.error('Error updating registered users DB:', e);
      }
    }
    handleSave('Profil');
  };

  const handleSaveNotifications = () => {
    localStorage.setItem('school_notification_prefs', JSON.stringify(notifications));
    handleSave('Préférences de notification');
  };

  const handleSaveSecurity = () => {
    localStorage.setItem('school_2fa_enabled', JSON.stringify(security.twoFactor));
    if (security.newPassword) {
      if (currentUser && onUpdateUser) {
        const updated = { ...currentUser, pinCode: security.newPassword };
        onUpdateUser(updated);
      }
      try {
        const regUsers = JSON.parse(localStorage.getItem('school_registered_users') || '[]');
        if (regUsers.length > 0) {
          const updatedUsers = regUsers.map((u: any) => {
            if (u.id === currentUser?.id || (u.email && u.email === currentUser?.email)) {
              return { ...u, pinCode: security.newPassword };
            }
            return u;
          });
          localStorage.setItem('school_registered_users', JSON.stringify(updatedUsers));
        }
      } catch (e) {
        console.error('Error updating password:', e);
      }
      setSecurity(prev => ({ ...prev, currentPassword: '', newPassword: '' }));
    }
    handleSave('Paramètres de sécurité');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsCompressing(true);
        const dataUrl = await compressImage(file, 400, 400, 0.8);
        setProfile(prev => ({ ...prev, photo: dataUrl }));
        if (currentUser && onUpdateUser) {
          onUpdateUser({
            ...currentUser,
            photo: dataUrl
          });
        }
        setToastMessage("Photo de profil mise à jour avec succès !");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } catch (err: any) {
        alert(err.message || "Erreur de traitement de la photo.");
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Modifier le profil</h2>
            
            <div className="flex items-center gap-6 mb-8 bg-sky-50/50 p-4 rounded-2xl border border-sky-100">
                <div className="relative group cursor-pointer shrink-0" onClick={() => fileInputRef.current?.click()}>
                    <img 
                        src={profile.photo} 
                        alt="Profil" 
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md group-hover:opacity-80 transition-opacity"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = getDefaultAvatar(profile.name);
                        }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 rounded-full">
                        <Camera className="text-white drop-shadow-md" size={24} />
                    </div>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800 text-lg">{profile.name}</h3>
                    <p className="text-sky-700 text-xs font-semibold uppercase tracking-wider mb-2">
                      {getRoleLabel(currentUser?.role)} {currentUser?.assignedClass ? `• ${currentUser.assignedClass}` : ''}
                    </p>
                    <div className="flex items-center gap-2">
                      <button 
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isCompressing}
                          className="px-4 py-2 bg-sky-600 text-white font-semibold rounded-xl hover:bg-sky-700 transition-colors text-xs flex items-center gap-1.5 shadow-sm"
                      >
                          {isCompressing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Camera className="w-3.5 h-3.5" />}
                          Changer la photo
                      </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="col-span-1 sm:col-span-2 flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-600">Nom et prénom(s)</label>
                    <input 
                        type="text" 
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        className="bg-gray-50 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/20 border border-gray-200 focus:border-sky-300 transition-all text-sm" 
                    />
                </div>
                <div className="col-span-1 sm:col-span-2 flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-600">Adresse Email</label>
                    <input 
                        type="email" 
                        value={profile.email}
                        onChange={(e) => setProfile({...profile, email: e.target.value})}
                        className="bg-gray-50 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/20 border border-gray-200 focus:border-sky-300 transition-all text-sm" 
                    />
                </div>
                <div className="col-span-1 sm:col-span-2 flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-600">Numéro de Téléphone</label>
                    <input 
                        type="tel" 
                        value={profile.phone}
                        onChange={(e) => setProfile({...profile, phone: e.target.value})}
                        placeholder="Ex: +225 01 02 03 04 05"
                        className="bg-gray-50 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/20 border border-gray-200 focus:border-sky-300 transition-all text-sm" 
                    />
                </div>
                <div className="col-span-1 sm:col-span-2 flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-600">Bio / Description</label>
                    <textarea 
                        rows={3} 
                        value={profile.bio}
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        className="bg-gray-50 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/20 border border-gray-200 focus:border-sky-300 transition-all resize-none text-sm" 
                    />
                </div>
            </div>

            <div className="mt-8 flex justify-end gap-4">
                <button 
                    onClick={handleSaveProfile}
                    className="px-8 py-3 bg-[#0ea5e9] text-white font-bold rounded-xl shadow-lg shadow-sky-200 hover:bg-sky-600 transition-all text-sm"
                >
                    Enregistrer les modifications
                </button>
            </div>
          </div>
        );
      
      case 'notifications':
        return (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Notifications & Alertes</h2>
                
                <div className="bg-sky-50 p-5 rounded-2xl border border-sky-100 mb-6 space-y-3">
                    <div className="flex items-center gap-3">
                        <Bell className="text-sky-600" size={24} />
                        <h3 className="font-bold text-sky-900 text-lg">Notifications App & PWA</h3>
                    </div>
                    <p className="text-sm text-sky-800">
                        Activez les notifications pour recevoir les alertes en temps réel, même lorsque l'application est fermée (sur le Web et sur mobile).
                    </p>
                    <div className="flex items-center justify-between pt-2">
                        <span className="text-sm font-semibold text-sky-900">Statut: <span className="font-bold uppercase">{permissionStatus === 'granted' ? 'Autorisé' : permissionStatus === 'denied' ? 'Refusé' : 'Non demandé'}</span></span>
                        
                        {permissionStatus !== 'granted' && (
                            <button 
                                onClick={requestPermissionAndGetToken}
                                className="px-5 py-2.5 bg-sky-600 text-white font-bold rounded-xl shadow hover:bg-sky-700 transition-all text-sm"
                            >
                                Activer les notifications
                            </button>
                        )}
                        {permissionStatus === 'granted' && (
                            <div className="px-5 py-2.5 bg-emerald-100 text-emerald-700 font-bold rounded-xl shadow-sm border border-emerald-200 text-sm flex items-center gap-2">
                                <CheckCircle2 size={18} />
                                Activé
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-4">
                    <ToggleItem 
                        title="Alertes Email" 
                        description="Recevoir des mises à jour sur les performances de la classe par email."
                        icon={<Mail size={20} />}
                        active={notifications.emailAlerts}
                        onToggle={() => toggleNotification('emailAlerts')}
                    />
                    <ToggleItem 
                        title="Bilan Hebdomadaire" 
                        description="Un résumé des statistiques scolaires chaque lundi."
                        icon={<Bell size={20} />}
                        active={notifications.weeklyDigest}
                        onToggle={() => toggleNotification('weeklyDigest')}
                    />
                </div>
                
                <div className="mt-8 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2"><Smartphone size={16}/> Comment ça marche sur mobile et PC ?</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                        • <b>Sur Web / PWA :</b> Le navigateur demandera l'autorisation. Les notifications arriveront via le Service Worker.<br/>
                        • <b>Sur iOS / Android (Capacitor) :</b> L'application native gère les push notifications silencieusement en arrière-plan.<br/>
                        • <b>Sur Windows / Mac (Electron) :</b> Le système de notification natif de votre ordinateur sera utilisé.
                    </p>
                </div>

                <div className="mt-6 flex justify-end">
                    <button 
                        onClick={handleSaveNotifications}
                        className="px-8 py-3 bg-[#0ea5e9] text-white font-bold rounded-xl shadow-lg shadow-sky-200 hover:bg-sky-600 transition-all cursor-pointer"
                    >
                        Sauvegarder les préférences
                    </button>
                </div>
            </div>
        );

      case 'security':
        return (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Sécurité & Mot de passe</h2>
                
                <div className="mb-8">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Changer le mot de passe</h3>
                    <div className="space-y-4">
                        <div className="relative">
                            <input 
                                type={showPassword ? "text" : "password"}
                                placeholder="Mot de passe actuel"
                                value={security.currentPassword}
                                onChange={(e) => setSecurity({...security, currentPassword: e.target.value})}
                                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/20 border border-gray-200"
                            />
                        </div>
                        <div className="relative">
                            <input 
                                type={showPassword ? "text" : "password"}
                                placeholder="Nouveau mot de passe"
                                value={security.newPassword}
                                onChange={(e) => setSecurity({...security, newPassword: e.target.value})}
                                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/20 border border-gray-200"
                            />
                             <button 
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mb-8 border-t border-gray-100 pt-8">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Authentification à deux facteurs</h3>
                    <ToggleItem 
                        title="Activer la 2FA" 
                        description="Sécurisez votre compte avec une couche de protection supplémentaire."
                        icon={<Shield size={20} />}
                        active={security.twoFactor}
                        onToggle={() => setSecurity(prev => ({...prev, twoFactor: !prev.twoFactor}))}
                    />
                </div>

                <div className="mt-8 flex justify-end">
                    <button 
                        onClick={handleSaveSecurity}
                        className="px-8 py-3 bg-[#0ea5e9] text-white font-bold rounded-xl shadow-lg shadow-sky-200 hover:bg-sky-600 transition-all cursor-pointer"
                    >
                        Enregistrer les paramètres de sécurité
                    </button>
                </div>
            </div>
        );

      case 'about':
        return (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-8">
                {/* Header Banner */}
                <div className="bg-gradient-to-br from-sky-600 via-sky-500 to-indigo-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
                    
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg border border-white/30 ring-4 ring-white/10">
                        <GraduationCap size={44} />
                    </div>

                    <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                            <span className="bg-white/20 backdrop-blur-md text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider border border-white/30">
                                Version 1.0.0
                            </span>
                            <span className="bg-emerald-400/20 text-emerald-100 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300/30 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                Système Opérationnel
                            </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                            Dashboard
                        </h2>
                        <p className="text-sky-100 text-sm leading-relaxed max-w-xl">
                            La plateforme intégrée de gestion scolaire moderne pour la direction, les enseignants, les étudiants et les parents.
                        </p>
                    </div>
                </div>

                {/* Key Pillars Grid */}
                <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Sparkles size={20} className="text-sky-500" />
                        <span>Fonctionnalités Principales</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2 hover:bg-sky-50/50 hover:border-sky-100 transition-all">
                            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
                                📈
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">Tableau de Bord & Statistiques</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Vue d'ensemble interactive de l'établissement : effectifs, moyennes générales, planning des cours du jour et accès rapide aux fonctionnalités clés.
                            </p>
                        </div>

                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2 hover:bg-sky-50/50 hover:border-sky-100 transition-all">
                            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                                👨‍🏫
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">Gestion des Professeurs & Principaux</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Annuaire complet de l'ensemble des enseignants par matière, désignation des professeurs principaux par classe et contact direct par téléphone et e-mail.
                            </p>
                        </div>

                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2 hover:bg-sky-50/50 hover:border-sky-100 transition-all">
                            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                                📊
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">Bulletins & Notes</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Saisie des notes, calcul automatique des moyennes de classe, appréciations pédagogiques et génération des bulletins scolaires en PDF.
                            </p>
                        </div>

                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2 hover:bg-sky-50/50 hover:border-sky-100 transition-all">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                                📅
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">Emplois du temps & Présences</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Emploi du temps hebdomadaire interactif, gestion de l'appel quotidien et suivi rigoureux des retards et absences.
                            </p>
                        </div>

                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2 hover:bg-sky-50/50 hover:border-sky-100 transition-all">
                            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                                📢
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">Annonces & Communication</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Diffusion d'informations officielles, fil d'actualités de l'école, pièces jointes et notifications pour toute la communauté éducative.
                            </p>
                        </div>

                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2 hover:bg-sky-50/50 hover:border-sky-100 transition-all">
                            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
                                🎓
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">Inscriptions & Suivi des Élèves</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Formulaire d'inscription des nouveaux élèves, répartition par classe, fiches individuelles complètes et suivi de la scolarité.
                            </p>
                        </div>

                        <div className="bg-gradient-to-br from-sky-50 via-indigo-50/50 to-white p-5 rounded-2xl border border-sky-200/60 space-y-2 hover:border-sky-300 transition-all sm:col-span-2 lg:col-span-3 flex sm:flex-row flex-col items-start sm:items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md shrink-0">
                                ✨
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-base">Et bien plus encore...</h4>
                                <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                                    Assistant vocal intelligent, messagerie directe, personnalisation du profil et de la sécurité, recherche globale dynamique, et de nouvelles évolutions déployées régulièrement.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Technical Specifications */}
                <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-2">
                            <Code size={18} className="text-sky-400" />
                            <span className="font-bold text-sm">Spécifications Techniques</span>
                        </div>
                        <span className="text-xs text-slate-400 font-mono">Build 2026.07</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-300">
                        <div>
                            <span className="block text-slate-500 text-[10px] font-bold uppercase tracking-wider">Version</span>
                            <span className="font-semibold text-white">1.0.0</span>
                        </div>
                        <div>
                            <span className="block text-slate-500 text-[10px] font-bold uppercase tracking-wider">Synchronisation</span>
                            <span className="font-semibold text-white">Temps Réel</span>
                        </div>
                        <div>
                            <span className="block text-slate-500 text-[10px] font-bold uppercase tracking-wider">Sécurité</span>
                            <span className="font-semibold text-white">Chiffrement SSL</span>
                        </div>
                        <div>
                            <span className="block text-slate-500 text-[10px] font-bold uppercase tracking-wider">Plateforme</span>
                            <span className="font-semibold text-white">Web & Mobile</span>
                        </div>
                    </div>
                </div>

                {/* Support & Legal Footer */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={16} className="text-emerald-500" />
                        <span>Dashboard &copy; 2026. Tous droits réservés.</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <a href="mailto:support@edugestion.com" className="hover:text-sky-600 transition-colors flex items-center gap-1 font-medium">
                            <Mail size={14} />
                            <span>Assistance & Support</span>
                        </a>
                        <span className="text-slate-300">|</span>
                        <span className="text-slate-400">Version 1.0.0</span>
                    </div>
                </div>
            </div>
        );

      case 'accreditation':
        if (!isDirector) return null;
        return (
          <div className="animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Code d'Accréditation</h2>
                <p className="text-sm text-gray-500">Gérez le code d'accès pour l'inscription du personnel (Niveau 2 à 5).</p>
              </div>
            </div>

            <div className="space-y-6 max-w-xl">
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <p className="text-sm text-amber-800 font-medium leading-relaxed">
                  Ce code est exigé lors de l'inscription pour tous les niveaux supérieurs au Niveau 1 (Élèves et Parents). Partagez ce code uniquement avec le personnel autorisé.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Niveau 2 : Éducateur</label>
                  <input 
                      type="text"
                      value={accreditationCodes.niveau2}
                      onChange={(e) => setAccreditationCodes({...accreditationCodes, niveau2: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-800 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                      placeholder="Code Éducateur"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Niveau 3 : Professeur</label>
                  <input 
                      type="text"
                      value={accreditationCodes.niveau3}
                      onChange={(e) => setAccreditationCodes({...accreditationCodes, niveau3: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-800 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                      placeholder="Code Professeur"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Niveau 4 : Caissier</label>
                  <input 
                      type="text"
                      value={accreditationCodes.niveau4}
                      onChange={(e) => setAccreditationCodes({...accreditationCodes, niveau4: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-800 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                      placeholder="Code Caissier"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Niveau 5 : Direction</label>
                  <input 
                      type="text"
                      value={accreditationCodes.niveau5}
                      onChange={(e) => setAccreditationCodes({...accreditationCodes, niveau5: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-800 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
                      placeholder="Code Direction"
                  />
                </div>
              </div>

              <button 
                onClick={() => {
                    localStorage.setItem('acc_niv2', accreditationCodes.niveau2);
                    localStorage.setItem('acc_niv3', accreditationCodes.niveau3);
                    localStorage.setItem('acc_niv4', accreditationCodes.niveau4);
                    localStorage.setItem('acc_niv5', accreditationCodes.niveau5);
                    handleSave('Codes d\'Accréditation');
                }}
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-all active:scale-95 w-fit"
              >
                <Save size={18} />
                Sauvegarder les codes
              </button>
            </div>
            {canLaunchClotureInSettings && (
              <div className="mt-12 pt-8 border-t border-slate-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">Gestion de Fin d'Année</h2>
                      <p className="text-sm text-gray-500">Clôturer l'année scolaire, calculer les moyennes annuelles et appliquer les décisions (Passage / Redoublement).</p>
                    </div>
                  </div>
                  <button
                      onClick={() => setIsBilanOpen(true)}
                      className="flex items-center gap-2 px-6 py-3 bg-[#BFDBFE] hover:bg-[#93c5fd] text-blue-950 rounded-xl font-extrabold text-sm transition-all shadow-md shadow-blue-300/30 active:scale-95 w-fit border border-blue-300/60"
                  >
                      <Sparkles size={18} className="text-amber-500" />
                      Lancer la Clôture de l'Année
                  </button>
              </div>
            )}

          </div>
        );
      default:
        return <div>Select a setting</div>;
    }
  };

  return (
    <div className="flex flex-col h-full w-full p-4 sm:p-8 relative overflow-y-auto pb-32 md:pb-8">
      <div className="flex items-center gap-3 mb-6 sm:mb-8">
        <button 
          onClick={() => {
            if (window.history.length > 1) {
              window.history.back();
            } else if (onNavigate) {
              onNavigate('dashboard');
            }
          }}
          className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-sky-100 text-gray-700 hover:text-sky-700 border border-gray-200 flex items-center justify-center active:scale-95 transition-all shadow-sm shrink-0"
          title="Retour au Tableau de Bord"
          aria-label="Retour"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Paramètres</h1>
      </div>

      {/* Toast Notification */}
      {showToast && (
          <div className="fixed sm:absolute top-4 sm:top-8 right-4 sm:right-8 bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 z-50 text-sm">
            <CheckCircle className="text-green-400 shrink-0" size={20} />
            <span className="font-medium">{toastMessage}</span>
          </div>
      )}

      <div className="grid grid-cols-12 gap-6 md:gap-8">
        {/* Settings Menu */}
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
             <div className="bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-4 shadow-sm flex flex-row md:flex-col gap-1.5 sm:gap-2 overflow-x-auto md:overflow-visible no-scrollbar">
                 <SettingsItem 
                    icon={<User size={18} />} 
                    label="Mon Profil" 
                    active={activeTab === 'profile'} 
                    onClick={() => setActiveTab('profile')}
                />
                 <SettingsItem 
                    icon={<Bell size={18} />} 
                    label="Notifications" 
                    active={activeTab === 'notifications'}
                    onClick={() => setActiveTab('notifications')}
                />
                 <SettingsItem 
                    icon={<Lock size={18} />} 
                    label="Sécurité" 
                    active={activeTab === 'security'}
                    onClick={() => setActiveTab('security')}
                />

                 {isDirector && (
                   <SettingsItem 
                      icon={<ShieldCheck size={18} />} 
                      label="Accréditation" 
                      active={activeTab === 'accreditation'}
                      onClick={() => setActiveTab('accreditation')}
                   />
                 )}
                 <SettingsItem 
                    icon={<Info size={18} />} 
                    label="À propos de l'application" 
                    active={activeTab === 'about'}
                    onClick={() => setActiveTab('about')}
                />
                <div className="hidden md:block w-full h-px bg-gray-100 my-2"></div>
                <button 
                    onClick={() => setShowLogoutConfirm(true)}
                    className="hidden md:flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all text-red-600 hover:bg-red-50 hover:text-red-700 font-bold border border-red-100/60 mt-2 w-full"
                >
                    <LogOut size={18} />
                    <span className="text-sm">Déconnexion</span>
                </button>
             </div>
        </div>

        {/* Settings Content */}
        <div className="col-span-12 md:col-span-8 lg:col-span-9">
            <div className="bg-white rounded-2xl sm:rounded-[2rem] p-4 sm:p-8 shadow-sm relative min-h-[300px]">
                {renderContent()}
            </div>

            {/* Mobile Logout Button */}
            <div className="md:hidden mt-6 flex justify-center">
                <button 
                    onClick={() => setShowLogoutConfirm(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-2xl font-bold text-sm hover:bg-red-100 transition-colors w-full justify-center border border-red-100 shadow-sm cursor-pointer"
                >
                    <LogOut size={18} />
                    <span>Se déconnecter</span>
                </button>
            </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {isBilanOpen && canLaunchClotureInSettings && (
          <BilanFinAnnee students={allStudents || []} onUpdateAllStudents={onUpdateAllStudents || (() => {})} onClose={() => setIsBilanOpen(false)} />
      )}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-100 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
              <LogOut size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Déconnexion</h3>
            <p className="text-slate-600 text-sm mb-6">
              Êtes-vous sûr de vouloir vous déconnecter de votre session ?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors cursor-pointer text-sm"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  setShowLogoutConfirm(false);
                  if (onLogout) onLogout();
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20 cursor-pointer text-sm"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SettingsItem = ({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
    <div 
        onClick={onClick}
        className={`flex items-center gap-2 sm:gap-3 px-3.5 py-2.5 sm:p-4 rounded-xl cursor-pointer transition-all shrink-0 whitespace-nowrap ${active ? 'bg-sky-50 text-sky-600 shadow-sm font-bold' : 'text-gray-500 hover:bg-gray-50 font-medium'}`}
    >
        {icon}
        <span className="text-xs sm:text-sm">{label}</span>
    </div>
);

const ToggleItem = ({ title, description, icon, active, onToggle }: { title: string, description: string, icon: any, active: boolean, onToggle: () => void }) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-gray-200 transition-colors">
        <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${active ? 'bg-sky-100 text-sky-600' : 'bg-gray-200 text-gray-500'}`}>
                {icon}
            </div>
            <div>
                <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
                <p className="text-xs text-gray-400">{description}</p>
            </div>
        </div>
        <div 
            onClick={onToggle}
            className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${active ? 'bg-sky-600' : 'bg-gray-300'}`}
        >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
        </div>
    </div>
);