import React, { useState } from 'react';
import { PenLine, Trash2, Shield, Globe, Award, Sparkles, PhoneCall, Phone, AlertTriangle, UserCheck, Wifi, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Student } from '../types';
import { getCountryConfig } from '../data/countries';

interface StudentCardSliderProps {
  student: Student;
  onEdit?: () => void;
  onDelete?: () => void;
  readOnly?: boolean;
  schoolName?: string;
}

export const StudentCardSlider: React.FC<StudentCardSliderProps> = ({
  student,
  onEdit,
  onDelete,
  readOnly = false,
  schoolName = 'Collège Fatoumata'
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const countryConfig = getCountryConfig(student.country || student.nationality || "Côte d'Ivoire");
  const nationalityLabel = student.nationality || countryConfig.nationality;

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % 3);
  };

  const prevCard = () => {
    setActiveIndex((prev) => (prev - 1 + 3) % 3);
  };

  const getCardTheme = (className: string) => {
    const c = (className || '').toLowerCase();
    
    if (c.includes('6ème') || c.includes('5ème')) {
      return {
        bgMain: 'bg-[#0ea5e9]',
        bgAccent: 'bg-[#eab308]',
        border1: 'border-[#ca8a04]/10',
        border2: 'border-[#ca8a04]/5',
        textRight: 'text-white',
        pillBg: 'bg-white/25 text-white border-white/20 backdrop-blur-md',
        photoBorder: 'border-white/40',
        genderBg: 'bg-white/20 text-white border-white/30 backdrop-blur-md'
      };
    }
    if (c.includes('4ème') || c.includes('3ème')) {
      return {
        bgMain: 'bg-emerald-400',
        bgAccent: 'bg-white',
        border1: 'border-emerald-50',
        border2: 'border-emerald-50/50',
        textRight: 'text-[#38BDF8]',
        pillBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        photoBorder: 'border-slate-200',
        genderBg: 'bg-slate-100 border-slate-200 text-slate-700'
      };
    }
    if (c.includes('2nde') || c.includes('seconde') || c.includes('1ère') || c.includes('première')) {
      return {
        bgMain: 'bg-sky-400',
        bgAccent: 'bg-white',
        border1: 'border-sky-50',
        border2: 'border-sky-50/50',
        textRight: 'text-[#38BDF8]',
        pillBg: 'bg-sky-100 text-sky-800 border-sky-200',
        photoBorder: 'border-slate-200',
        genderBg: 'bg-slate-100 border-slate-200 text-slate-700'
      };
    }
    if (c.includes('tle') || c.includes('terminale')) {
      return {
        bgMain: 'bg-indigo-500',
        bgAccent: 'bg-white',
        border1: 'border-indigo-50',
        border2: 'border-indigo-50/50',
        textRight: 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]',
        pillBg: 'bg-white/40 text-white border-white/50 backdrop-blur-md drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]',
        photoBorder: 'border-white/50',
        genderBg: 'bg-white/40 text-white border-white/50 backdrop-blur-md'
      };
    }
    return {
      bgMain: 'bg-[#0ea5e9]',
      bgAccent: 'bg-[#eab308]',
      border1: 'border-[#ca8a04]/10',
      border2: 'border-[#ca8a04]/5',
      textRight: 'text-white',
      pillBg: 'bg-white/25 text-white border-white/20 backdrop-blur-md',
      photoBorder: 'border-white/40',
      genderBg: 'bg-white/20 text-white border-white/30 backdrop-blur-md'
    };
  };

  const theme = getCardTheme(student.class);

  const getCardTitle = () => {
    switch (activeIndex) {
      case 0:
        return 'Carte Étudiant';
      case 1:
        return 'Carte de Nationalité';
      case 2:
        return 'Carte d\'Urgence';
      default:
        return 'Carte Étudiant';
    }
  };

  return (
    <div className="w-full select-none">
      {/* Header title & controls */}
      <div className="flex justify-between items-center mb-3 px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-slate-900 text-lg md:text-xl font-bold tracking-wide">
            {getCardTitle()}
          </h2>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
            {activeIndex + 1} / 3
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!readOnly && onEdit && (
            <button
              onClick={onEdit}
              className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-sky-600 transition-all active:scale-95 shadow-sm"
              title="Modifier les informations"
            >
              <PenLine size={15} />
            </button>
          )}
          {!readOnly && onDelete && (
            <button
              onClick={() => setShowConfirmDelete(true)}
              className="p-2 rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition-all active:scale-95 shadow-sm"
              title="Supprimer l'élève"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Main Card Slider Container */}
      <div className="relative w-full aspect-[1.58/1] min-h-[220px] rounded-3xl overflow-hidden shadow-xl group">
        {/* Animated Cards Container */}
        <div className="relative w-full h-full">
          <AnimatePresence mode="wait">
            {activeIndex === 0 && (
              /* CARD 1: CARTE ÉTUDIANT */
              <motion.div
                key="card-student"
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 60 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -30) nextCard();
                  if (info.offset.x > 30) prevCard();
                }}
                onClick={(e) => {
                  nextCard();
                }}
                className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing"
              >
                {(() => {
                  const isTerminale = (student.class || '').toLowerCase().includes('tle') || (student.class || '').toLowerCase().includes('terminale');
                  
                  return (
                    <>
                      {/* Background Styling */}
                      {isTerminale ? (
                        <div 
                          className="absolute inset-0"
                          style={{ 
                            background: 'linear-gradient(132deg, #9CB7F5 0%, #D2D5F8 48%, #F7E4FA 100%)',
                            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.4)',
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                        </div>
                      ) : (
                        <>
                          <div className={`absolute inset-0 ${theme.bgMain}`}></div>
                          <div
                            className={`absolute inset-y-0 right-0 w-[65%] ${theme.bgAccent}`}
                            style={{ borderTopLeftRadius: '200px', borderBottomLeftRadius: '40px' }}
                          >
                            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border-[30px] ${theme.border1}`}></div>
                            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full border-[30px] ${theme.border2}`}></div>
                          </div>
                        </>
                      )}

                      {/* Content Layer */}
                      <div className={`relative z-10 w-full h-full p-5 flex flex-col justify-between ${isTerminale ? 'text-white' : 'text-white'}`}>

                  {/* Top Row */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className={`${isTerminale ? 'text-white' : 'text-slate-800 md:text-white'} font-bold text-xs md:text-sm tracking-wider pt-1 uppercase drop-shadow-sm`}>
                        {schoolName}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-600/90 text-white border border-white/20 mt-1 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse"></span>
                        {student.assignedStatus === 'non_affecte' ? 'Non Affecté' : 'Affecté (État)'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shadow-sm ${theme.genderBg}`}>
                        {student.gender || 'M'}
                      </div>
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 overflow-hidden bg-white shrink-0 shadow-md ${theme.photoBorder}`}>
                        <img
                          src={student.photoUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80'}
                          alt={student.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Middle / Bottom Row */}
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="mb-2">
                        <p className={`${isTerminale ? 'text-white/80' : 'text-slate-800 md:text-white/75'} text-[9px] font-bold tracking-widest uppercase mb-0.5`}>MATRICULE</p>
                        <p className={`${isTerminale ? 'text-white' : 'text-slate-800 md:text-white'} font-mono font-bold text-sm md:text-base tracking-wider drop-shadow-sm`}>
                          {student.studentId}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <div>
                          <p className={`${isTerminale ? 'text-white/80' : 'text-slate-800 md:text-white/75'} text-[9px] font-bold tracking-widest uppercase mb-0.5`}>NÉ(E) LE</p>
                          <p className={`${isTerminale ? 'text-white' : 'text-slate-800 md:text-white'} font-bold text-xs md:text-sm drop-shadow-sm leading-tight`}>{student.birthDate}</p>
                          <p className={`${isTerminale ? 'text-white/80' : 'text-slate-800 md:text-white/75'} text-[9px] font-bold tracking-widest uppercase mt-1.5 mb-0.5`}>LIEU DE NAISSANCE</p>
                          <p className={`${isTerminale ? 'text-white' : 'text-slate-800 md:text-white'} font-bold text-[11px] md:text-xs drop-shadow-sm leading-tight truncate max-w-[130px]`}>
                            {student.birthPlace || 'Abidjan'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <h2 className={`font-bold text-base md:text-lg mb-1 drop-shadow-sm leading-tight ${theme.textRight}`}>
                        {student.name}
                      </h2>
                      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-lg border ${theme.pillBg}`}>
                        {student.class}
                      </span>
                    </div>
                  </div>
                </div>
                </>
                  );
                })()}
              </motion.div>
            )}

            {activeIndex === 1 && (
              /* CARD 2: CARTE DE NATIONALITÉ / DRAPEAU DU PAYS */
              <motion.div
                key="card-nationality"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -30) nextCard();
                  if (info.offset.x > 30) prevCard();
                }}
                onClick={() => nextCard()}
                className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing shadow-2xl"
              >
                {/* Flag background stripes */}
                <div className="absolute inset-0 flex w-full h-full">
                  <div
                    className="flex-1 h-full"
                    style={{ backgroundColor: countryConfig.colors.stripe1 }}
                  />
                  <div
                    className="flex-1 h-full relative"
                    style={{ backgroundColor: countryConfig.colors.stripe2 }}
                  >
                    {/* Coat of arms watermark / subtle emblem pattern */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <Shield size={120} className="text-slate-900" />
                    </div>
                  </div>
                  <div
                    className="flex-1 h-full"
                    style={{ backgroundColor: countryConfig.colors.stripe3 }}
                  />
                </div>

                {/* Dark/Light readable glass layer over flag */}
                <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"></div>

                {/* Card Content Layer */}
                <div className="relative z-10 w-full h-full p-4 md:p-5 flex flex-col justify-between text-white">
                  {/* Top Header: Republic & Flag Logo */}
                  <div className="flex justify-between items-center border-b border-white/20 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl md:text-3xl filter drop-shadow-md" role="img" aria-label={countryConfig.countryName}>
                        {countryConfig.flagEmoji}
                      </span>
                      <div>
                        <h3 className="text-white font-extrabold text-[11px] md:text-xs tracking-wider uppercase drop-shadow-sm">
                          RÉPUBLIQUE DE {countryConfig.countryName.toUpperCase()}
                        </h3>
                        {countryConfig.motto && (
                          <p className="text-white/80 text-[8px] md:text-[9px] font-medium tracking-wide">
                            {countryConfig.motto}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/30 text-[9px] font-black uppercase tracking-widest text-amber-300 shadow-sm">
                      <Award size={12} className="text-amber-300" />
                      <span>{countryConfig.code}</span>
                    </div>
                  </div>

                  {/* Middle Section: Clean NATIONALITÉ Display */}
                  <div className="my-auto py-2 flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-[9px] md:text-[10px] font-black uppercase tracking-widest drop-shadow-sm">
                        NATIONALITÉ
                      </p>
                      <p className="text-xl md:text-2xl font-black tracking-wide text-white drop-shadow-md flex items-center gap-2">
                        <span>{nationalityLabel}</span>
                        <span className="text-2xl">{countryConfig.flagEmoji}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/30 text-white shadow-sm">
                      <Globe size={16} className="text-white" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-white">
                        {countryConfig.countryName}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Student Info Row */}
                  <div className="flex justify-between items-end border-t border-white/20 pt-2">
                    <div>
                      <p className="text-white/70 text-[8px] md:text-[9px] font-bold tracking-widest uppercase mb-0.5">
                        NOM ET PRÉNOMS
                      </p>
                      <p className="text-white font-bold text-xs md:text-sm tracking-wide drop-shadow-sm">
                        {student.name}
                      </p>
                      <p className="text-white/70 text-[8px] md:text-[9px] font-bold tracking-widest uppercase mt-1 mb-0.5">
                        MATRICULE
                      </p>
                      <p className="text-white font-mono font-bold text-xs tracking-widest drop-shadow-sm">
                        {student.studentId}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-white/70 text-[8px] md:text-[9px] font-bold tracking-widest uppercase mb-0.5">
                        LIEU DE NAISSANCE
                      </p>
                      <p className="text-white font-semibold text-xs drop-shadow-sm">
                        {student.birthPlace || 'Abidjan'}
                      </p>
                      <div className="mt-1 flex items-center justify-end gap-1 text-[9px] font-bold text-emerald-300">
                        <Sparkles size={11} />
                        <span>ANNÉE SCOLAIRE : 2025-2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeIndex === 2 && (
              /* CARD 3: CARTE D'URGENCE / EN CAS D'URGENCE */
              <motion.div
                key="card-emergency"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -30) nextCard();
                  if (info.offset.x > 30) prevCard();
                }}
                onClick={() => nextCard()}
                className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing shadow-2xl bg-gradient-to-br from-rose-950 via-red-900 to-slate-950 text-white"
              >
                {/* Decorative background glow rings */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/10 rounded-full filter blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-amber-500/10 rounded-full filter blur-xl pointer-events-none"></div>

                {/* Content Layer */}
                <div className="relative z-10 w-full h-full p-4 md:p-5 flex flex-col justify-between">
                  {/* Header: EN CAS D'URGENCE */}
                  <div className="flex justify-between items-center border-b border-rose-500/30 pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 animate-pulse">
                        <AlertTriangle size={16} />
                      </div>
                      <div>
                        <h3 className="text-rose-300 font-extrabold text-xs md:text-sm tracking-wider uppercase drop-shadow-sm flex items-center gap-1.5">
                          <span>EN CAS D'URGENCE</span>
                        </h3>
                        <p className="text-white/60 text-[8px] md:text-[9px] font-medium tracking-wide">
                          CONTACTS RAPIDES DE SÉCURITÉ
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      <PhoneCall size={10} className="animate-bounce" />
                      <span>SOS</span>
                    </span>
                  </div>

                  {/* Middle Section: Contacts (Parents & Student) */}
                  <div className="my-auto py-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* Parent / Guardian Phone */}
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 border border-white/15 flex items-center justify-between gap-2 shadow-sm hover:bg-white/15 transition-all">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                          <UserCheck size={16} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-amber-200/80 text-[8px] md:text-[9px] font-extrabold uppercase tracking-widest truncate">
                            PARENTS / TUTEUR
                          </p>
                          <a
                            href={`tel:${student.parentPhone || '+225 07 08 09 10 11'}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-white font-mono font-black text-xs md:text-sm tracking-wider hover:text-amber-300 transition-colors block truncate"
                          >
                            {student.parentPhone || '+225 07 08 09 10 11'}
                          </a>
                        </div>
                      </div>
                      <a
                        href={`tel:${student.parentPhone || '+225 07 08 09 10 11'}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:scale-105 active:scale-95 transition-all shrink-0"
                        title="Appeler le parent"
                      >
                        <PhoneCall size={14} />
                      </a>
                    </div>

                    {/* Student Phone */}
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 border border-white/15 flex items-center justify-between gap-2 shadow-sm hover:bg-white/15 transition-all">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 shrink-0">
                          <Phone size={16} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sky-200/80 text-[8px] md:text-[9px] font-extrabold uppercase tracking-widest truncate">
                            Nº DE L'ÉLÈVE
                          </p>
                          <a
                            href={`tel:${student.studentPhone || '+225 05 64 23 89 10'}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-white font-mono font-black text-xs md:text-sm tracking-wider hover:text-sky-300 transition-colors block truncate"
                          >
                            {student.studentPhone || '+225 05 64 23 89 10'}
                          </a>
                        </div>
                      </div>
                      <a
                        href={`tel:${student.studentPhone || '+225 05 64 23 89 10'}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-xl bg-sky-500 text-white font-bold hover:scale-105 active:scale-95 transition-all shrink-0"
                        title="Appeler l'élève"
                      >
                        <Phone size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Bottom Info Row */}
                  <div className="flex justify-between items-end border-t border-white/15 pt-2">
                    <div>
                      <p className="text-white/60 text-[8px] md:text-[9px] font-bold tracking-widest uppercase mb-0.5">
                        ÉLÈVE CONCERNÉ(E)
                      </p>
                      <p className="text-white font-bold text-xs md:text-sm tracking-wide">
                        {student.name}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-white/60 text-[8px] md:text-[9px] font-bold tracking-widest uppercase mb-0.5">
                        MATRICULE
                      </p>
                      <p className="text-white font-mono font-bold text-xs tracking-widest">
                        {student.studentId}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Pagination Dots Indicator */}
      <div className="flex justify-center items-center space-x-2 mt-3 mb-2">
        <button
          onClick={() => setActiveIndex(0)}
          className={`h-2 rounded-full transition-all duration-300 ${
            activeIndex === 0 ? 'w-7 bg-sky-500 shadow-sm' : 'w-2 bg-slate-300 hover:bg-slate-400'
          }`}
          title="Carte Étudiant"
        />
        <button
          onClick={() => setActiveIndex(1)}
          className={`h-2 rounded-full transition-all duration-300 ${
            activeIndex === 1 ? 'w-7 bg-amber-500 shadow-sm' : 'w-2 bg-slate-300 hover:bg-slate-400'
          }`}
          title="Carte Nationalité"
        />
        <button
          onClick={() => setActiveIndex(2)}
          className={`h-2 rounded-full transition-all duration-300 ${
            activeIndex === 2 ? 'w-7 bg-rose-500 shadow-sm' : 'w-2 bg-slate-300 hover:bg-slate-400'
          }`}
          title="Carte d'Urgence"
        />
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showConfirmDelete && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setShowConfirmDelete(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 shadow-2xl z-10 w-full max-w-sm text-center flex flex-col items-center relative overflow-hidden"
            >
              <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-3">
                <Trash2 size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Supprimer l'élève ?</h3>
              <p className="text-gray-500 mb-6 text-xs font-medium">
                Êtes-vous sûr de vouloir supprimer <span className="font-bold text-gray-700">{student.name}</span> ?
              </p>
              <div className="flex w-full gap-3">
                <button
                  onClick={() => setShowConfirmDelete(false)}
                  className="flex-1 py-3 rounded-2xl font-bold text-xs bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => {
                    setShowConfirmDelete(false);
                    onDelete?.();
                  }}
                  className="flex-1 py-3 rounded-2xl font-bold text-xs bg-red-500 text-white hover:bg-red-600 transition-colors shadow-lg shadow-red-200"
                >
                  Supprimer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
