
import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, Filter, AlertCircle, CheckCircle, Send, ArrowLeft, Download, Layers, TrendingUp, Wallet, PieChart, ChevronRight, School, Smartphone, FileText, Mail, ExternalLink, Copy, MessageSquare, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

// --- MOCK DATA & TYPES ---

const normalizeClassName = (rawName: string): string => {
    if (!rawName) return 'Non assigné';
    let name = rawName.trim();
    
    name = name
        .replace(/^Seconde\b/i, '2nde')
        .replace(/^Première\b/i, '1ère')
        .replace(/^Premiere\b/i, '1ère')
        .replace(/^Terminale\b/i, 'Tle')
        .replace(/^6eme\b/i, '6ème')
        .replace(/^5eme\b/i, '5ème')
        .replace(/^4eme\b/i, '4ème')
        .replace(/^3eme\b/i, '3ème')
        .replace(/^1ere\b/i, '1ère');

    return name;
};

interface StudentFinancial {
    id: string;
    name: string;
    class: string;
    parentName: string;
    parentPhone: string;
    tuitionTotal: number;
    tuitionPaid: number;
    status: 'paid' | 'partial' | 'unpaid';
}

export const DEFAULT_LEVEL_TUITIONS: Record<string, number> = {
    '6ème': 90000,
    '5ème': 90000,
    '4ème': 90000,
    '3ème': 100000,
    '2nde': 110000,
    '1ère': 110000,
    'Tle': 110000,
};

export const getTuitionForClass = (rawClassName: string, customRates: Record<string, number> = {}): number => {
    if (!rawClassName) return 90000;
    const normCls = normalizeClassName(rawClassName);

    // Exact class match (e.g., "6ème 1")
    if (typeof customRates[normCls] === 'number' && !isNaN(customRates[normCls])) {
        return customRates[normCls];
    }

    const lower = normCls.toLowerCase();

    // 6ème, 5ème, 4ème => 90 000 FCFA
    if (lower.includes('6ème') || lower.includes('6eme')) return customRates['6ème'] ?? 90000;
    if (lower.includes('5ème') || lower.includes('5eme')) return customRates['5ème'] ?? 90000;
    if (lower.includes('4ème') || lower.includes('4eme')) return customRates['4ème'] ?? 90000;

    // 3ème => 100 000 FCFA
    if (lower.includes('3ème') || lower.includes('3eme')) return customRates['3ème'] ?? 100000;

    // 2nde, 1ère, Tle => 110 000 FCFA
    if (lower.includes('2nde') || lower.includes('2e') || lower.includes('seconde')) return customRates['2nde'] ?? 110000;
    if (lower.includes('1ère') || lower.includes('1ere') || lower.includes('1er') || lower.includes('premiere')) return customRates['1ère'] ?? 110000;
    if (lower.includes('tle') || lower.includes('terminale')) return customRates['Tle'] ?? 110000;

    return 90000;
};


const getClassSortRank = (cls: string): number => {
    const lower = cls.toLowerCase();
    if (lower.includes('6è') || lower.includes('6e')) return 10;
    if (lower.includes('5è') || lower.includes('5e')) return 20;
    if (lower.includes('4è') || lower.includes('4e')) return 30;
    if (lower.includes('3è') || lower.includes('3e')) return 40;
    if (lower.includes('2n') || lower.includes('2e') || lower.includes('sec')) return 50;
    if (lower.includes('1è') || lower.includes('1e') || lower.includes('prem')) return 60;
    if (lower.includes('tle') || lower.includes('term')) return 70;
    return 999;
};

const compareClassNames = (clsA: string, clsB: string) => {
    const rankA = getClassSortRank(clsA);
    const rankB = getClassSortRank(clsB);
    if (rankA !== rankB) {
        return rankA - rankB;
    }
    return clsA.localeCompare(clsB, 'fr', { numeric: true });
};

const chartData = [
  { name: 'Jan', revenue: 4000000 },
  { name: 'Fév', revenue: 3000000 },
  { name: 'Mar', revenue: 2000000 },
  { name: 'Avr', revenue: 2780000 },
  { name: 'Mai', revenue: 1890000 },
  { name: 'Juin', revenue: 2390000 },
  { name: 'Juil', revenue: 3490000 },
];

interface InsightsPageProps {
    currentUser?: any;
    allStudents?: any[];
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ currentUser, allStudents }) => {
  const [payments, setPayments] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('school_db_financials');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  const [customTuitions, setCustomTuitions] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('school_db_tuition_rates');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return {}; }
    }
    return {};
  });

  const [showEditTuitionModal, setShowEditTuitionModal] = useState(false);
  const [tuitionForm, setTuitionForm] = useState<Record<string, string>>({});

  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [classSearchTerm, setClassSearchTerm] = useState('');
  
  // États pour la vue détaillée
  const [filter, setFilter] = useState<'all' | 'paid' | 'unpaid'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudentForAction, setSelectedStudentForAction] = useState<StudentFinancial | null>(null);
  const [modalMode, setModalMode] = useState<'details' | 'payment' | 'message'>('details');
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [messageContent, setMessageContent] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const openEditTuitionModal = () => {
    setTuitionForm({
      '6ème': String(customTuitions['6ème'] ?? 90000),
      '5ème': String(customTuitions['5ème'] ?? 90000),
      '4ème': String(customTuitions['4ème'] ?? 90000),
      '3ème': String(customTuitions['3ème'] ?? 100000),
      '2nde': String(customTuitions['2nde'] ?? 110000),
      '1ère': String(customTuitions['1ère'] ?? 110000),
      'Tle': String(customTuitions['Tle'] ?? 110000),
    });
    setShowEditTuitionModal(true);
  };

  const handleSaveTuitions = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Record<string, number> = { ...customTuitions };
    Object.entries(tuitionForm).forEach(([key, val]) => {
      const num = parseFloat(val);
      if (!isNaN(num) && num >= 0) {
        updated[key] = num;
      }
    });
    setCustomTuitions(updated);
    localStorage.setItem('school_db_tuition_rates', JSON.stringify(updated));
    setShowEditTuitionModal(false);
  };

  // Derive real financials list from real students
  const financials: StudentFinancial[] = useMemo(() => {
    const rawStudents: any[] = (allStudents && allStudents.length > 0)
      ? allStudents
      : (() => {
          const saved = localStorage.getItem('school_db_students');
          if (saved) {
            try { return JSON.parse(saved); } catch (e) { return []; }
          }
          return [];
        })();

    return rawStudents.map(s => {
      const paid = payments[s.id] ?? 0;
      const total = getTuitionForClass(s.class || 'Non assigné', customTuitions);
      let status: 'paid' | 'partial' | 'unpaid' = 'unpaid';
      if (paid >= total) status = 'paid';
      else if (paid > 0) status = 'partial';

      return {
        id: s.id,
        name: s.name,
        class: normalizeClassName(s.class || 'Non assigné'),
        parentName: s.parentPhone ? `Parent de ${s.name}` : 'Parent d\'élève',
        parentPhone: s.parentPhone || '',
        tuitionTotal: total,
        tuitionPaid: paid,
        status
      };
    });
  }, [allStudents, payments, customTuitions]);

  useEffect(() => {
    const isHidden = !!selectedClass || !!selectedStudentForAction;
    window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden } }));
    return () => {
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: false } }));
    };
  }, [selectedClass, selectedStudentForAction]);

  const canPrint = currentUser && (
     currentUser.role === 'educator' || currentUser.accessLevel === 2 ||
     currentUser.role === 'cashier' || currentUser.accessLevel === 4 ||
     currentUser.role === 'director' || currentUser.role === 'admin' || currentUser.accessLevel === 5
  );

  const buildDefaultMessage = (student: StudentFinancial) => {
      const reste = student.tuitionTotal - student.tuitionPaid;
      return `Bonjour ${student.parentName || 'Parent'},\n\nNous vous rappelons que pour l'élève ${student.name} (${student.class}), le reste à payer sur la scolarité est de ${reste.toLocaleString()} FCFA.\n\nMerci de bien vouloir vous rapprocher de la comptabilité du Collège Fatoumaba pour régulariser cette situation.\n\nCordialement,\nLa Direction - Collège Fatoumaba.`;
  };

  const openActionModal = (student: StudentFinancial) => {
      setSelectedStudentForAction(student);
      setModalMode('details');
      setPaymentAmount('');
      setMessageContent(buildDefaultMessage(student));
  };

  const openMessageModal = (student: StudentFinancial) => {
      setSelectedStudentForAction(student);
      setModalMode('message');
      setMessageContent(buildDefaultMessage(student));
  };

  const handleCopyMessage = () => {
      navigator.clipboard.writeText(messageContent);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSendWhatsappApp = () => {
      if (!selectedStudentForAction) return;
      const formattedPhone = selectedStudentForAction.parentPhone.replace(/\s/g, '').replace(/^0/, '+225');
      navigator.clipboard.writeText(messageContent);
      window.location.href = `whatsapp://send?phone=${formattedPhone}&text=${encodeURIComponent(messageContent)}`;
  };

  const handleSendWhatsappWeb = () => {
      if (!selectedStudentForAction) return;
      const formattedPhone = selectedStudentForAction.parentPhone.replace(/\s/g, '').replace(/^0/, '+225');
      navigator.clipboard.writeText(messageContent);
      window.open(`https://wa.me/${formattedPhone}?text=${encodeURIComponent(messageContent)}`, '_blank');
  };

  const handleSendEmail = () => {
      if (!selectedStudentForAction) return;
      const subject = `Rappel de scolarité - ${selectedStudentForAction.name} (${selectedStudentForAction.class})`;
      window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageContent)}`;
  };

  const handlePayment = () => {
      if (!selectedStudentForAction) return;
      const amount = parseFloat(paymentAmount);
      if (isNaN(amount) || amount <= 0) return;
      
      const currentPaid = payments[selectedStudentForAction.id] ?? 0;
      const newPaid = Math.min(selectedStudentForAction.tuitionTotal, currentPaid + amount);

      const updatedPayments = {
          ...payments,
          [selectedStudentForAction.id]: newPaid
      };

      setPayments(updatedPayments);
      localStorage.setItem('school_db_financials', JSON.stringify(updatedPayments));
      setSelectedStudentForAction(null);
      setPaymentAmount('');
  };

  // --- STATS GLOBALES (Tout l'établissement) ---
  const globalStats = useMemo(() => {
      const totalExpected = financials.reduce((acc, curr) => acc + curr.tuitionTotal, 0);
      const totalCollected = financials.reduce((acc, curr) => acc + curr.tuitionPaid, 0);
      const totalOutstanding = totalExpected - totalCollected;
      const recoveryRate = totalExpected > 0 ? (totalCollected / totalExpected) * 100 : 0;
      return { totalCollected, totalOutstanding, recoveryRate };
  }, [financials]);

  // --- REGROUPEMENT PAR CLASSE POUR LA VUE GRILLE ---
  const classGroups = useMemo(() => {
      const groups: Record<string, { total: number, collected: number, count: number, unpaidCount: number }> = {};
      
      const standardClasses = [
          '6ème 1', '6ème 2', '5ème 1', '5ème 2', 
          '4ème 1', '4ème 2', '3ème 1', '3ème 2', 
          '2nde C1', '2nde C2', '2nde A1', '2nde A2',
          '1ère D1', '1ère D2', '1ère A1', '1ère A2',
          'Tle D1', 'Tle D2', 'Tle A1', 'Tle A2'
      ];

      standardClasses.forEach(cls => {
          const normCls = normalizeClassName(cls);
          if (!groups[normCls]) {
              groups[normCls] = { total: 0, collected: 0, count: 0, unpaidCount: 0 };
          }
      });

      financials.forEach(s => {
          const normCls = normalizeClassName(s.class);
          if (!groups[normCls]) {
              groups[normCls] = { total: 0, collected: 0, count: 0, unpaidCount: 0 };
          }
          groups[normCls].total += s.tuitionTotal;
          groups[normCls].collected += s.tuitionPaid;
          groups[normCls].count += 1;
          if (s.status !== 'paid') groups[normCls].unpaidCount += 1;
      });

      let entries = Object.entries(groups);

      if (classSearchTerm.trim()) {
          const query = classSearchTerm.toLowerCase();
          entries = entries.filter(([cls]) => cls.toLowerCase().includes(query));
      }

      return entries.sort((a, b) => compareClassNames(a[0], b[0]));
  }, [financials, classSearchTerm]);

  // --- FILTRAGE POUR LA VUE DÉTAILLÉE ---
  const detailedList = useMemo(() => {
      if (!selectedClass) return [];
      const targetNorm = normalizeClassName(selectedClass);
      
      return financials
        .filter(s => normalizeClassName(s.class) === targetNorm)
        .filter(s => {
            if (searchTerm && !s.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
            if (filter === 'paid') return s.status === 'paid';
            if (filter === 'unpaid') return s.status !== 'paid';
            return true;
        })
        .sort((a, b) => (a.tuitionTotal - a.tuitionPaid) - (b.tuitionTotal - b.tuitionPaid)).reverse();
  }, [financials, selectedClass, filter, searchTerm]);


  const formatCurrency = (amount: number) => {
      return amount.toLocaleString('fr-FR') + ' FCFA';
  };

  // --- VUE 1 : GRILLE DES CLASSES ---
  if (!selectedClass) {
      return (
        <div className="flex flex-col h-full animate-in fade-in duration-300 relative z-10 bg-[#BFDBFE] pt-12 md:pt-8">
            
            {/* Unified Header */}
        <div className="hidden md:flex justify-between items-center mt-5 mb-8 px-8 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight">Finances & Scolarité</h1>
                <p className="text-white/70 text-sm mt-1">Suivi des paiements par classe.</p>
            </div>
            
            <div className="flex items-center space-x-3">
                <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl border border-white/30 w-full md:w-96 text-white">
                  <Search className="text-white" size={20} />
                  <input 
                    type="text" 
                    placeholder="Rechercher une classe..." 
                    value={classSearchTerm}
                    onChange={(e) => setClassSearchTerm(e.target.value)}
                    className="bg-transparent border-none outline-none text-white placeholder-white/70 font-medium w-full"
                  />
                </div>
                {canPrint && (
                    <button 
                        onClick={() => window.print()}
                        title="Imprimer"
                        className="hidden md:flex w-10 h-10 rounded-full bg-white/40 items-center justify-center backdrop-blur-md border border-white/50 hover:bg-white/60 transition-colors text-slate-900 shrink-0"
                    >
                        <FileText className="w-5 h-5" strokeWidth={2} />
                    </button>
                )}
            </div>
        </div>

        {/* Mobile App Bar */}
        <div className="md:hidden flex justify-between items-center mb-8 px-6 shrink-0">
            <div>
                <h1 className="text-white text-[28px] font-bold tracking-tight">Finances</h1>
            </div>
        </div>

        <div className="flex-1 bg-white rounded-t-[40px] px-6 pt-8 pb-24 md:pb-0 shadow-2xl relative overflow-y-auto custom-scrollbar border-t border-white/50 md:border-none">
            {/* Grid Classes */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {classGroups.map(([className, data]) => {
                    const percentage = data.total > 0 ? (data.collected / data.total) * 100 : 0;
                    const remainder = data.total - data.collected;

                    return (
                        <div 
                            key={className}
                            onClick={() => setSelectedClass(className)}
                            className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer border border-transparent hover:border-sky-100 group flex flex-col"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-sky-50 text-sky-600 rounded-2xl group-hover:bg-sky-600 group-hover:text-white transition-colors">
                                    <Layers size={24} />
                                </div>
                                <div className="text-right">
                                    <span className="block text-lg font-bold text-gray-800">{className}</span>
                                    <span className="text-xs text-gray-400 font-medium">{data.count} Élèves</span>
                                </div>
                            </div>

                            <div className="mt-2 mb-6">
                                <div className="flex justify-between text-xs font-bold mb-2">
                                    <span className={percentage === 100 && data.count > 0 ? 'text-emerald-600' : 'text-gray-500'}>
                                        {percentage.toFixed(0)}% Payé
                                    </span>
                                    <span className="text-gray-300">{formatCurrency(data.total)}</span>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full rounded-full ${percentage === 100 && data.count > 0 ? 'bg-emerald-500' : 'bg-sky-500'}`} 
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-50">
                                <div>
                                    {data.count === 0 ? (
                                        <div>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase">Prix Scolarité</p>
                                            <p className="text-xs font-bold text-slate-700">{formatCurrency(getTuitionForClass(className, customTuitions))}</p>
                                        </div>
                                    ) : remainder > 0 ? (
                                        <>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase">Reste à payer</p>
                                            <p className="text-sm font-black text-sky-600">{formatCurrency(remainder)}</p>
                                        </>
                                    ) : (
                                        <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm bg-emerald-50 px-2 py-1 rounded-lg">
                                            <CheckCircle size={14}/> Soldé
                                        </div>
                                    )}
                                </div>
                                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors">
                                    <ChevronRight size={18} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Bottom Tariff Summary Banner */}
            <div className="mt-8 mb-4 p-5 bg-sky-50/80 border border-sky-100 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-4 text-sky-900">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-black shrink-0 shadow-md shadow-sky-200">
                        <Wallet size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-sky-500">Tarifs de Scolarité par Niveau</p>
                        <p className="text-xs sm:text-sm font-bold text-slate-800 flex flex-wrap gap-x-3 gap-y-1 mt-0.5">
                            <span>6e/5e/4e : <strong className="text-sky-600">{formatCurrency(customTuitions['6ème'] ?? 90000)}</strong></span>
                            <span>•</span>
                            <span>3e : <strong className="text-sky-600">{formatCurrency(customTuitions['3ème'] ?? 100000)}</strong></span>
                            <span>•</span>
                            <span>2nde/1ère/Tle : <strong className="text-sky-600">{formatCurrency(customTuitions['2nde'] ?? 110000)}</strong></span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={openEditTuitionModal}
                        className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
                    >
                        <span>⚙️ Modifier les tarifs</span>
                    </button>
                    <div className="text-xs font-semibold bg-white px-4 py-2 rounded-xl border border-sky-100 text-slate-600 shadow-sm">
                        {financials.length} élève{financials.length > 1 ? 's' : ''} inscrit{financials.length > 1 ? 's' : ''}
                    </div>
                </div>
            </div>
        </div>
      </div>
      );
  }

  // --- VUE 2 : DÉTAIL CLASSE ---
  return (
    <div className="flex flex-col h-full animate-in slide-in-from-right duration-300 relative z-10 bg-[#BFDBFE] pt-6 md:pt-4">
        
        {/* Unified Header */}
        <div className="flex flex-col gap-4 mb-4 px-6 md:px-8 shrink-0">
            <button 
                onClick={() => setSelectedClass(null)}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors w-fit group"
            >
                <div className="p-1 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                    <ArrowLeft size={16} />
                </div>
                <span className="font-bold text-sm">Retour aux classes</span>
            </button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/20 text-white flex items-center justify-center border border-white/30">
                        <School size={28} />
                    </div>
                    <div>
                        <h1 className="text-white text-[28px] font-bold tracking-tight">{selectedClass}</h1>
                        <p className="text-white/70 text-sm font-medium">Suivi des paiements</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center bg-white/20 p-1 rounded-xl w-full md:w-auto overflow-x-auto border border-white/30">
                     <button 
                        onClick={() => setFilter('all')}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${filter === 'all' ? 'bg-white text-[#0ea5e9] shadow-sm' : 'text-white/70 hover:text-white'}`}
                      >
                          Tout
                      </button>
                      <button 
                        onClick={() => setFilter('paid')}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${filter === 'paid' ? 'bg-emerald-50 text-emerald-600 shadow-sm' : 'text-white/70 hover:text-white'}`}
                      >
                          Soldés
                      </button>
                      <button 
                        onClick={() => setFilter('unpaid')}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${filter === 'unpaid' ? 'bg-rose-50 text-rose-600 shadow-sm' : 'text-white/70 hover:text-white'}`}
                      >
                          Impayés
                      </button>
                </div>
            </div>
        </div>

        <div className="flex-1 min-h-0 bg-white rounded-t-[40px] pt-6 pb-0 shadow-2xl relative overflow-hidden flex flex-col border-t border-white/50 md:border-none">
            <div className="px-6 md:px-8 flex flex-col flex-1 min-h-0">
                {/* Search Bar */}
                <div className="relative w-full md:w-96 mb-4 shrink-0">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="text" 
                        placeholder="Rechercher un élève dans cette classe..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-sky-500 text-sm font-medium transition-colors"
                    />
                </div>

                {/* Liste Élèves */}
                <div className="flex-1 min-h-0 flex flex-col -mx-6 md:-mx-8">
                    <div className="grid grid-cols-12 px-6 md:px-8 py-4 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0">
                    <div className="col-span-5 md:col-span-4">Élève</div>
                    <div className="col-span-4 md:col-span-3 hidden md:block">Parent</div>
                    <div className="col-span-4 md:col-span-3 text-center">État Paiement</div>
                    <div className="col-span-3 md:col-span-2 text-right">Reste</div>
                </div>
                
                <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pb-24 md:pb-0">
                {detailedList.map((student) => {
                    const percentage = (student.tuitionPaid / student.tuitionTotal) * 100;
                    const remainder = student.tuitionTotal - student.tuitionPaid;
                    const isPaid = remainder === 0;

                    return (
                        <div key={student.id} className="grid grid-cols-12 items-center px-6 md:px-8 py-4 border-b border-gray-50 hover:bg-sky-50 cursor-pointer transition-colors group" onClick={() => openActionModal(student)}>
                             {/* Name */}
                             <div className="col-span-5 md:col-span-4 flex items-center gap-3">
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${isPaid ? 'bg-emerald-100 text-emerald-600' : 'bg-sky-100 text-sky-600'}`}>
                                      {student.name.charAt(0)}
                                  </div>
                                  <div>
                                      <p className="font-bold text-gray-800 text-sm">{student.name}</p>
                                      <p className="text-[10px] text-gray-400 md:hidden">{student.parentPhone}</p>
                                  </div>
                             </div>

                             {/* Parent (Desktop) */}
                             <div className="col-span-4 md:col-span-3 hidden md:block">
                                  <p className="text-sm font-bold text-gray-600">{student.parentName}</p>
                                  <p className="text-xs text-gray-400 flex items-center gap-1">
                                      <Smartphone size={12} /> {student.parentPhone}
                                  </p>
                             </div>

                             {/* Progress */}
                             <div className="col-span-4 md:col-span-3 px-2">
                                  <div className="flex justify-between text-[10px] font-bold mb-1">
                                      <span className="text-gray-500">{formatCurrency(student.tuitionPaid)}</span>
                                      <span className="text-gray-300">/ {formatCurrency(student.tuitionTotal)}</span>
                                  </div>
                                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                      <div 
                                        className={`h-full rounded-full ${isPaid ? 'bg-emerald-500' : 'bg-gradient-to-r from-orange-400 to-sky-500'}`} 
                                        style={{ width: `${percentage}%` }}
                                      ></div>
                                  </div>
                             </div>

                             {/* Reste & Action */}
                             <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-3">
                                  {!isPaid ? (
                                      <>
                                        <div className="text-right">
                                            <p className="font-bold text-sky-600 text-sm">{formatCurrency(remainder)}</p>
                                            <p className="text-[10px] text-sky-400 font-medium">À payer</p>
                                        </div>
                                        <button 
                                            onClick={(e) => { e.stopPropagation(); openMessageModal(student); }}
                                            className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center hover:bg-sky-600 hover:text-white transition-all shadow-sm"
                                            title="Envoyer Rappel"
                                        >
                                            <Send size={14} />
                                        </button>
                                      </>
                                  ) : (
                                      <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-3 py-1.5 rounded-lg">
                                          <CheckCircle size={14} /> Soldé
                                      </div>
                                  )}
                             </div>
                        </div>
                    );
                })}

                {detailedList.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <Filter size={48} className="mb-4 opacity-20" />
                        <p>Aucun élève trouvé avec ces critères.</p>
                    </div>
                )}
            </div>
        </div>
        </div>
        </div>
      {/* Action Modal */}
      <AnimatePresence>
        {selectedStudentForAction && (
          <div className="fixed inset-0 z-[120] flex items-end md:items-center justify-center p-4 md:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSelectedStudentForAction(null)}
            />
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-2xl z-10 w-full max-w-xl md:max-w-2xl flex flex-col relative overflow-hidden my-auto max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <div className="flex justify-between items-start mb-6">
                 <div className="flex items-center gap-4">
                     <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black bg-sky-100 text-sky-600 shadow-inner shrink-0`}>
                          {selectedStudentForAction.name.charAt(0)}
                     </div>
                     <div>
                         <h3 className="text-xl font-bold text-gray-800 leading-tight">{selectedStudentForAction.name}</h3>
                         <span className="inline-block bg-sky-50 text-sky-600 text-xs font-bold px-3 py-1 rounded-lg mt-1">
                             {selectedStudentForAction.class}
                         </span>
                     </div>
                 </div>
                 <button onClick={() => setSelectedStudentForAction(null)} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors shrink-0">
                     <X size={20} />
                 </button>
              </div>
              
              <AnimatePresence mode="wait">
                  {modalMode === 'details' && (
                    <motion.div 
                        key="details"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex flex-col w-full"
                    >
                        <div className="bg-gray-50/80 rounded-2xl p-5 mb-6 border border-gray-100">
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Contact Parent</p>
                            <div className="text-base font-bold text-gray-800 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                                    <Smartphone size={16} className="text-sky-500" />
                                </div>
                                {selectedStudentForAction.parentPhone}
                            </div>
                            <p className="text-sm text-gray-500 font-medium mt-3 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                                {selectedStudentForAction.parentName}
                            </p>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-sky-50/50 rounded-2xl border border-sky-100 mb-6">
                            <div>
                                <p className="text-[10px] text-sky-500 font-bold uppercase tracking-wider mb-1">Reste à payer</p>
                                <p className="text-xl font-bold text-sky-700">
                                    {(selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid).toLocaleString()} FCFA
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-sky-100">
                                <AlertCircle size={18} className="text-sky-500" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {canPrint && (
                                <button
                                    onClick={() => window.print()}
                                    className="col-span-1 sm:col-span-2 py-3.5 rounded-2xl font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 text-sm"
                                >
                                    <FileText size={18} />
                                    Imprimer Ticket de caisse / Reçu
                                </button>
                            )}
                            <button
                                onClick={() => setModalMode('message')}
                                className="py-4 rounded-2xl font-bold bg-sky-50 text-sky-600 hover:bg-sky-100 transition-colors flex items-center justify-center gap-2 text-sm"
                            >
                                <Send size={18} />
                                Message aux parents
                            </button>
                            <button
                                onClick={() => setModalMode('payment')}
                                disabled={selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid <= 0}
                                className={`py-4 rounded-2xl font-bold flex items-center justify-center gap-2 text-sm transition-all ${
                                    selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid <= 0
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-200'
                                }`}
                            >
                                {selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid <= 0 ? (
                                    <>
                                        <CheckCircle size={18} />
                                        Soldé
                                    </>
                                ) : (
                                    <>
                                        <Wallet size={18} />
                                        Encaisser
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                  )}
                  
                  {modalMode === 'payment' && (
                    <motion.div 
                        key="payment"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex flex-col w-full"
                    >
                        <button 
                            onClick={() => setModalMode('details')}
                            className="flex items-center gap-2 text-sm text-gray-500 font-bold mb-6 hover:text-gray-800 transition-colors w-fit"
                        >
                            <ArrowLeft size={16} /> Retour
                        </button>
                        <h4 className="font-bold text-gray-800 text-lg mb-2">Nouvel encaissement</h4>
                        <p className="text-sm text-gray-500 mb-6">Montant restant : <span className="font-bold text-sky-600">{(selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid).toLocaleString()} FCFA</span></p>
                        
                        <div className="mb-8 relative">
                            <input
                                type="number"
                                value={paymentAmount}
                                onChange={(e) => setPaymentAmount(e.target.value)}
                                placeholder="0"
                                className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-500 rounded-2xl px-6 py-4 text-2xl font-bold text-gray-800 outline-none transition-all pr-20"
                            />
                            <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-gray-400">FCFA</span>
                        </div>
                        
                        <button
                            onClick={handlePayment}
                            disabled={!paymentAmount || parseFloat(paymentAmount) <= 0}
                            className="w-full py-4 rounded-2xl font-bold bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <CheckCircle size={18} />
                            Valider l'encaissement
                        </button>
                    </motion.div>
                  )}
                  
                  {modalMode === 'message' && (
                    <motion.div 
                        key="message"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex flex-col w-full"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <button 
                                onClick={() => setModalMode('details')}
                                className="flex items-center gap-2 text-sm text-gray-500 font-bold hover:text-gray-800 transition-colors w-fit"
                            >
                                <ArrowLeft size={16} /> Retour
                            </button>
                            <span className="text-xs font-semibold px-3 py-1 bg-sky-50 text-sky-600 rounded-full">
                                Rappel de paiement
                            </span>
                        </div>

                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Destinataire</p>
                                <p className="text-sm font-bold text-slate-800">{selectedStudentForAction.parentName} ({selectedStudentForAction.parentPhone})</p>
                                <p className="text-xs text-slate-500">Élève : <span className="font-semibold text-slate-700">{selectedStudentForAction.name}</span> ({selectedStudentForAction.class})</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Solde Débiteur</p>
                                <p className="text-base font-extrabold text-sky-600">
                                    {(selectedStudentForAction.tuitionTotal - selectedStudentForAction.tuitionPaid).toLocaleString()} FCFA
                                </p>
                            </div>
                        </div>

                        <div className="mb-4">
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="text-xs font-bold text-gray-700">Message personnalisé :</label>
                                <button
                                    onClick={handleCopyMessage}
                                    className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 bg-sky-50 px-2.5 py-1 rounded-lg transition-colors"
                                >
                                    {isCopied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                                    {isCopied ? 'Copié !' : 'Copier'}
                                </button>
                            </div>
                            <textarea
                                value={messageContent}
                                onChange={(e) => setMessageContent(e.target.value)}
                                placeholder="Tapez votre message ici..."
                                className="w-full h-36 bg-gray-50 border border-gray-200 focus:bg-white focus:border-sky-500 rounded-2xl p-3.5 text-sm font-medium text-gray-800 outline-none transition-all resize-none custom-scrollbar"
                            />
                        </div>

                        {/* Buttons Section */}
                        <div className="flex flex-col gap-2.5">
                            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Envoyer le message via :</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <button
                                    onClick={handleSendWhatsappApp}
                                    disabled={!messageContent.trim()}
                                    className="py-3 px-4 rounded-xl font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-md shadow-green-100 transition-all flex items-center justify-center gap-2 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Smartphone size={16} />
                                    WhatsApp App
                                </button>
                                
                                <button
                                    onClick={handleSendWhatsappWeb}
                                    disabled={!messageContent.trim()}
                                    className="py-3 px-4 rounded-xl font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-all flex items-center justify-center gap-2 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ExternalLink size={16} />
                                    WhatsApp Web
                                </button>
                            </div>

                            <button
                                onClick={handleSendEmail}
                                disabled={!messageContent.trim()}
                                className="w-full py-3 px-4 rounded-xl font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100 transition-all flex items-center justify-center gap-2 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Mail size={16} />
                                Envoyer le message sur E-mail
                            </button>
                        </div>
                    </motion.div>
                  )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal d'édition des tarifs de scolarité */}
      <AnimatePresence>
        {showEditTuitionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <button
                onClick={() => setShowEditTuitionModal(false)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                  <Wallet size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Frais de Scolarité</h3>
                  <p className="text-xs text-slate-500">Modifier le tarif annuel par niveau d'étude (FCFA)</p>
                </div>
              </div>

              <form onSubmit={handleSaveTuitions} className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Collège (Premier Cycle)</h4>
                  
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Classes de 6ème, 5ème, 4ème :</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={tuitionForm['6ème'] ?? '90000'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTuitionForm({ ...tuitionForm, '6ème': val, '5ème': val, '4ème': val });
                        }}
                        className="w-full p-3 bg-white rounded-xl border border-slate-200 font-bold text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 pr-16"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">FCFA</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Classe de 3ème :</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={tuitionForm['3ème'] ?? '100000'}
                        onChange={(e) => setTuitionForm({ ...tuitionForm, '3ème': e.target.value })}
                        className="w-full p-3 bg-white rounded-xl border border-slate-200 font-bold text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 pr-16"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">FCFA</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Lycée (Second Cycle)</h4>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Classes de 2nde (A / C) :</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={tuitionForm['2nde'] ?? '110000'}
                        onChange={(e) => setTuitionForm({ ...tuitionForm, '2nde': e.target.value })}
                        className="w-full p-3 bg-white rounded-xl border border-slate-200 font-bold text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 pr-16"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">FCFA</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Classes de 1ère (A / D) :</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={tuitionForm['1ère'] ?? '110000'}
                        onChange={(e) => setTuitionForm({ ...tuitionForm, '1ère': e.target.value })}
                        className="w-full p-3 bg-white rounded-xl border border-slate-200 font-bold text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 pr-16"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">FCFA</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Classes de Terminale (Tle A / D) :</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={tuitionForm['Tle'] ?? '110000'}
                        onChange={(e) => setTuitionForm({ ...tuitionForm, 'Tle': e.target.value })}
                        className="w-full p-3 bg-white rounded-xl border border-slate-200 font-bold text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 pr-16"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">FCFA</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowEditTuitionModal(false)}
                    className="flex-1 py-3.5 rounded-xl font-bold border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors text-xs"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3.5 rounded-xl font-bold bg-sky-600 hover:bg-sky-700 text-white shadow-lg shadow-sky-200 transition-all text-xs"
                  >
                    Enregistrer les modifications
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InsightsPage;