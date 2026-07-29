import React, { useState } from 'react';
import { Frown, Meh, Smile, ThumbsUp, Star } from 'lucide-react';

interface AppreciationCardProps {
    rank: number;
    totalSize: number;
    canEdit?: boolean;
}

export const AppreciationCard: React.FC<AppreciationCardProps> = ({ rank, totalSize, canEdit = true }) => {
    const [selectedAppreciation, setSelectedAppreciation] = useState<string | null>(null);
    const [teacherName, setTeacherName] = useState('');
    const [isSigned, setIsSigned] = useState(false);

    const appreciations = [
        { label: 'Mauvais', icon: Frown, color: 'text-red-500' },
        { label: 'Passable', icon: Meh, color: 'text-orange-500' },
        { label: 'Bien', icon: Smile, color: 'text-yellow-600' },
        { label: 'Très bien', icon: ThumbsUp, color: 'text-emerald-500' },
        { label: 'Excellent', icon: Star, color: 'text-amber-500' }
    ];

    return (
        <div className="p-5 rounded-[24px] flex flex-col gap-2 relative border border-slate-100 bg-white">
            {/* Top section: Rank */}
            <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-800">
                    {rank}<sup className="text-xl font-bold">{rank === 1 ? 'er' : 'ème'}</sup>
                </span>
                <span className="text-xl font-bold text-slate-600">/{totalSize}</span>
            </div>

            <div className="h-px w-full bg-slate-100 my-2"></div>

            {/* Bottom section: Appreciation */}
            <div className="flex flex-col gap-3">
                <span className="text-sm font-bold text-slate-700">Appréciation du conseil de classe</span>
                
                <div className="flex flex-wrap items-center gap-4 bg-slate-50/80 p-3 rounded-2xl w-fit border border-slate-100">
                    {appreciations.map((app, idx) => {
                        const Icon = app.icon;
                        const isSelected = selectedAppreciation === app.label;
                        return (
                            <button
                                key={idx}
                                onClick={() => canEdit && setSelectedAppreciation(app.label)}
                                className={`transition-all ${canEdit ? 'cursor-pointer hover:scale-110' : 'cursor-default'} ${isSelected ? app.color : 'text-slate-400'} ${canEdit && !isSelected ? 'hover:text-slate-600' : ''}`}
                                title={app.label}
                            >
                                <Icon size={28} strokeWidth={isSelected ? 2.5 : 2} fill={isSelected ? 'currentColor' : 'none'} fillOpacity={0.2} />
                            </button>
                        );
                    })}
                </div>

                {selectedAppreciation && (
                    <span className="text-lg font-black text-slate-800 capitalize animate-in fade-in slide-in-from-left-2">
                        {selectedAppreciation}
                    </span>
                )}
            </div>

            {/* Signature section */}
            <div className="mt-4 flex flex-col items-end border-t border-slate-100 pt-4">
                <span className="text-[11px] font-bold text-slate-600 mb-2 uppercase tracking-wide">Signature du professeur principal</span>
                {!isSigned ? (
                    canEdit ? (
                        <div className="flex items-center gap-2">
                            <input 
                                type="text" 
                                value={teacherName} 
                                onChange={(e) => setTeacherName(e.target.value)} 
                                placeholder="Nom du professeur" 
                                className="text-sm px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-400 text-slate-800 placeholder-slate-400 w-40"
                            />
                            <button 
                                onClick={() => { if (teacherName.trim()) setIsSigned(true); }}
                                className="px-3 py-1.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors"
                            >
                                Signer
                            </button>
                        </div>
                    ) : (
                        <span className="text-sm font-medium text-slate-400 italic">Non signé</span>
                    )
                ) : (
                    <div className={`flex flex-col items-center px-4 ${canEdit ? 'cursor-pointer group' : ''}`} onClick={() => canEdit && setIsSigned(false)}>
                        <span 
                            style={{ fontFamily: "'Brush Script MT', 'Caveat', 'Cedarville Cursive', cursive" }} 
                            className={`text-4xl text-slate-800 -rotate-6 py-2 pr-2 ${canEdit ? 'group-hover:opacity-80' : ''}`}
                        >
                            {teacherName}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 border-t border-slate-300 pt-1">
                            {teacherName}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};
