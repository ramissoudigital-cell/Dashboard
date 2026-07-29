import React, { useState, useEffect, useMemo } from 'react';
import { X, ShoppingBag, CheckCircle2, Circle, Printer, Sparkles, BookOpen, AlertCircle, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSuppliesForClass, SchoolSupply } from '../data/suppliesData';

interface StudentSuppliesModalProps {
  isOpen: boolean;
  onClose: () => void;
  className: string;
  studentId?: string;
  studentName?: string;
}

export const StudentSuppliesModal: React.FC<StudentSuppliesModalProps> = ({
  isOpen,
  onClose,
  className,
  studentId = 'default',
  studentName
}) => {
  const [supplies, setSupplies] = useState<SchoolSupply[]>([]);
  const [purchasedIds, setPurchasedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(`purchased_supplies_${studentId}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const loadSupplies = () => {
    if (className) {
      setSupplies(getSuppliesForClass(className));
    }
  };

  useEffect(() => {
    if (isOpen) {
      window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: true } }));
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: true } }));
    } else {
      window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: false } }));
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: false } }));
    }

    return () => {
      window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: false } }));
      window.dispatchEvent(new CustomEvent('hide-bottom-nav', { detail: { isHidden: false } }));
    };
  }, [isOpen]);

  useEffect(() => {
    loadSupplies();

    const handleUpdate = (e: any) => {
      if (e?.detail?.className === className || !e?.detail?.className) {
        loadSupplies();
      }
    };

    window.addEventListener('supplies-updated', handleUpdate);
    return () => window.removeEventListener('supplies-updated', handleUpdate);
  }, [className]);

  useEffect(() => {
    try {
      localStorage.setItem(`purchased_supplies_${studentId}`, JSON.stringify(purchasedIds));
    } catch (e) {
      console.error("Error saving purchased supplies", e);
    }
  }, [purchasedIds, studentId]);

  const togglePurchased = (id: string) => {
    setPurchasedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Group supplies by subject
  const suppliesBySubject = useMemo(() => {
    const grouped: Record<string, SchoolSupply[]> = {};
    supplies.forEach(item => {
      const sub = item.subject || 'Fournitures Communes';
      if (!grouped[sub]) grouped[sub] = [];
      grouped[sub].push(item);
    });
    return grouped;
  }, [supplies]);

  const totalCount = supplies.length;
  const acquiredCount = supplies.filter(s => purchasedIds.includes(s.id)).length;
  const progressPercent = totalCount > 0 ? Math.round((acquiredCount / totalCount) * 100) : 0;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex flex-col justify-end md:justify-center items-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="bg-white rounded-t-[2.5rem] md:rounded-3xl w-full max-w-2xl max-h-[90vh] shadow-2xl relative flex flex-col overflow-hidden z-10"
        >
          {/* Top Handle for mobile */}
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3 mb-1 md:hidden shrink-0" />

          {/* Header */}
          <div className="p-6 pb-4 border-b border-gray-100 flex justify-between items-start shrink-0 bg-white text-slate-800">
            <div>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 flex items-center gap-2.5">
                <ShoppingBag className="w-6 h-6 text-sky-600" />
                Liste des Fournitures Scolaires
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Matériel et manuels exigés pour l'année scolaire ({className})
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Progress Banner */}
          <div className="px-6 py-3 bg-sky-50 border-b border-sky-100 flex items-center justify-between gap-4 shrink-0">
            <div className="flex-1">
              <div className="flex justify-between items-center text-xs font-bold text-sky-900 mb-1">
                <span>Progression des achats</span>
                <span>{acquiredCount} / {totalCount} fournis ({progressPercent}%)</span>
              </div>
              <div className="w-full bg-sky-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-sky-600 h-full transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* List Content */}
          <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
            {totalCount === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-sky-50 text-sky-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShoppingBag size={28} />
                </div>
                <h3 className="font-bold text-gray-800 text-lg">Aucune fourniture enregistrée</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                  La liste des fournitures scolaires pour la classe <span className="font-semibold text-gray-700">{className}</span> n'a pas encore été publiée par l'établissement.
                </p>
              </div>
            ) : (
              Object.entries(suppliesBySubject).map(([subject, items]) => (
                <div key={subject} className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100">
                  <div className="flex items-center justify-between mb-3 border-b border-gray-200/60 pb-2">
                    <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                      <BookOpen size={16} className="text-sky-600" />
                      {subject}
                    </h3>
                    <span className="text-[11px] font-semibold text-gray-500 bg-white px-2 py-0.5 rounded-full border border-gray-200">
                      {items.length} article{items.length > 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {items.map((supply) => {
                      const isAcquired = purchasedIds.includes(supply.id);
                      return (
                        <div
                          key={supply.id}
                          onClick={() => togglePurchased(supply.id)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                            isAcquired
                              ? 'bg-emerald-50/60 border-emerald-200 text-slate-700 line-through opacity-80'
                              : 'bg-white border-gray-200 hover:border-sky-300 hover:shadow-sm text-slate-900'
                          }`}
                        >
                          <button
                            type="button"
                            className={`mt-0.5 shrink-0 transition-colors ${
                              isAcquired ? 'text-emerald-600' : 'text-gray-300 hover:text-sky-500'
                            }`}
                          >
                            {isAcquired ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-sm leading-snug">
                                {supply.item}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="bg-sky-100 text-sky-800 font-extrabold text-xs px-2 py-0.5 rounded-md">
                                  x{supply.quantity}
                                </span>
                                {supply.isMandatory ? (
                                  <span className="bg-rose-50 text-rose-600 border border-rose-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></span>
                                    Obligatoire
                                  </span>
                                ) : (
                                  <span className="bg-sky-50 text-sky-700 border border-sky-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0"></span>
                                    Optionnel
                                  </span>
                                )}
                              </div>
                            </div>

                            {supply.notes && (
                              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                <AlertCircle size={12} className="text-sky-500 shrink-0" />
                                <span>{supply.notes}</span>
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Note */}
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-xs text-gray-500 shrink-0">
            <span className="italic">Cochez les fournitures au fur et à mesure de vos achats.</span>
            <button
              onClick={onClose}
              className="bg-sky-600 text-white font-bold px-4 py-2 rounded-xl hover:bg-sky-700 transition-colors"
            >
              Fermer
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
