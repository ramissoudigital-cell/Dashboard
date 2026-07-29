import re

with open('components/RegistrationPage.tsx', 'r') as f:
    content = f.read()

# Add imports
content = content.replace(
    "import { UserPlus, Book, Upload, CheckCircle, GraduationCap, Users, X, Phone, ArrowLeft, Globe, Briefcase, Calendar } from 'lucide-react';",
    "import { UserPlus, Book, Upload, CheckCircle, GraduationCap, Users, X, Phone, ArrowLeft, Globe, Briefcase, Calendar, Clock, Plus, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';"
)

# Add getEmptySchedule
empty_schedule = """
const getEmptySchedule = () => {
    const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
    const fullDayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
    const slots = [
        '07h30 - 08h25',
        '08h25 - 09h20',
        '09h20 - 10h15',
        '10h15 - 10h30',
        '10h30 - 11h25',
        '11h25 - 12h20',
        '12h20 - 13h15',
        '13h15 - 14h50',
        '14h50 - 15h45',
        '15h45 - 16h40',
        '16h40 - 17h35'
    ];

    return days.map((day, dIndex) => ({
        day,
        fullName: fullDayNames[dIndex],
        slots: slots.map((time, sIndex) => ({
            time,
            active: false,
            subject: '',
            room: '',
            duration: 1
        }))
    }));
};
"""

# Find place to inject state: inside RegistrationPage component
inject_state = """
  const [showScheduleEditor, setShowScheduleEditor] = useState(false);
  const [scheduleData, setScheduleData] = useState(() => getEmptySchedule());
  const [mobileDayIndex, setMobileDayIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<{dayIndex: number, slotIndex: number} | null>(null);
  const [scheduleFormData, setScheduleFormData] = useState({ subject: '', room: '' });

  const handleSlotClick = (dayIndex: number, slotIndex: number, slot: any) => {
      if (slotIndex === 3 || slotIndex === 7) return; // Break
      setEditingSlot({ dayIndex, slotIndex });
      if (slot.active) {
          setScheduleFormData({ subject: slot.subject, room: slot.room });
      } else {
          setScheduleFormData({ subject: teacherForm.subject || 'Mathématiques', room: '' });
      }
      setIsModalOpen(true);
  };

  const handleSaveSlot = () => {
      if (!editingSlot) return;
      const { dayIndex, slotIndex } = editingSlot;
      
      const newData = [...scheduleData];
      newData[dayIndex].slots[slotIndex] = {
          ...newData[dayIndex].slots[slotIndex],
          active: true,
          subject: scheduleFormData.subject,
          room: scheduleFormData.room
      };
      
      setScheduleData(newData);
      setIsModalOpen(false);
  };

  const handleDeleteSlot = () => {
      if (!editingSlot) return;
      const { dayIndex, slotIndex } = editingSlot;
      
      const newData = [...scheduleData];
      newData[dayIndex].slots[slotIndex] = {
          ...newData[dayIndex].slots[slotIndex],
          active: false,
          subject: '',
          room: ''
      };

      setScheduleData(newData);
      setIsModalOpen(false);
  };

"""

content = content.replace("const RegistrationPage: React.FC<RegistrationPageProps> = ({ currentUser, onNavigate }) => {", 
                          empty_schedule + "\nconst RegistrationPage: React.FC<RegistrationPageProps> = ({ currentUser, onNavigate }) => {\n" + inject_state)


# Replace the button onClick
content = content.replace("onClick={() => onNavigate?.('schedule')}", "onClick={() => setShowScheduleEditor(true)}")


# Add the schedule editor modal markup at the end, just before the last </div>
schedule_modal_markup = """
      {/* Schedule Editor Full Panel */}
      {showScheduleEditor && (
          <div className="fixed inset-0 z-50 bg-[#BFDBFE] flex flex-col animate-in slide-in-from-bottom-full duration-300">
                <div className="bg-white rounded-b-3xl shadow-sm px-4 py-4 md:px-8 md:py-6 flex items-center justify-between shrink-0 sticky top-0 z-10">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setShowScheduleEditor(false)}
                            className="w-10 h-10 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold text-slate-800">Emploi du temps</h2>
                            <p className="text-sm text-slate-500 font-medium">Configuration pour le nouveau professeur</p>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white mt-2 shrink-0 border-b border-gray-100">
                    <button 
                        onClick={() => setMobileDayIndex(Math.max(0, mobileDayIndex - 1))}
                        disabled={mobileDayIndex === 0}
                        className={`p-2 rounded-lg transition-colors ${mobileDayIndex === 0 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <span className="font-bold text-gray-800 tracking-wide">{scheduleData[mobileDayIndex]?.fullName}</span>
                    <button 
                        onClick={() => setMobileDayIndex(Math.min(scheduleData.length - 1, mobileDayIndex + 1))}
                        disabled={mobileDayIndex === scheduleData.length - 1}
                        className={`p-2 rounded-lg transition-colors ${mobileDayIndex === scheduleData.length - 1 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Schedule Grid */}
                <div className="p-4 md:p-8 overflow-y-auto custom-scrollbar flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {scheduleData.map((dayData, dIndex) => {
                            const isVisible = dIndex === mobileDayIndex;
                            const mobileClass = isVisible ? 'block' : 'hidden';
                            const desktopClass = 'md:block';

                            return (
                                <div key={dIndex} className={`${mobileClass} ${desktopClass} flex flex-col gap-3 h-full`}>
                                    <h3 className="hidden md:block text-center font-bold text-gray-400 uppercase text-xs tracking-wider mb-2 bg-white/60 py-2 rounded-lg">
                                        {dayData.fullName}
                                    </h3>
                                    
                                    <div className="flex flex-col gap-3">
                                        {dayData.slots.map((slot: any, sIndex: number) => {
                                            const isBreak = sIndex === 3 || sIndex === 7;
                                            if (isBreak) {
                                                return (
                                                    <div key={sIndex} className="flex justify-center items-center py-1">
                                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{sIndex === 3 ? 'Récréation' : 'Pause'}</span>
                                                    </div>
                                                );
                                            }

                                            return (
                                            <div 
                                                key={sIndex} 
                                                onClick={() => handleSlotClick(dIndex, sIndex, slot)}
                                                className={`
                                                    p-4 md:p-3 rounded-xl border flex flex-col gap-1 transition-all group cursor-pointer hover:border-sky-300 hover:shadow-md
                                                    ${slot.active 
                                                        ? 'bg-sky-50 border-sky-100 shadow-sm' 
                                                        : 'bg-white border-transparent shadow-sm'
                                                    }
                                                `}
                                            >
                                                <div className="flex justify-between items-center">
                                                    <span className={`text-sm md:text-xs font-bold ${slot.active ? 'text-sky-600' : 'text-gray-400'}`}>{slot.time}</span>
                                                    {slot.active && <Clock size={14} className="text-sky-400"/>}
                                                    {!slot.active && <Plus size={14} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                                </div>
                                                
                                                {slot.active ? (
                                                    <>
                                                        <span className="text-sm md:text-xs font-bold text-gray-800">{slot.subject}</span>
                                                        <div className="flex items-center justify-between mt-1 gap-1">
                                                            <span className="text-xs md:text-[10px] font-medium text-gray-500 bg-white/60 px-2 py-0.5 rounded-md border border-sky-100/50">
                                                                {slot.room || 'Salle'} 
                                                            </span>
                                                            <Edit3 size={10} className="text-sky-300 opacity-0 group-hover:opacity-100 shrink-0" />
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="h-6 flex items-center justify-center">
                                                        <span className="text-xs md:text-[10px] text-gray-300">-</span>
                                                    </div>
                                                )}
                                            </div>
                                        )})}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-white border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 px-6 md:px-8 shrink-0">
                    <span>Cliquez sur une case pour modifier.</span>
                    <button onClick={() => setShowScheduleEditor(false)} className="px-6 py-2.5 rounded-xl font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-500/30 transition-all active:scale-95">Terminer</button>
                </div>

                {/* Edit Modal (Nested) */}
                {isModalOpen && (
                    <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                        <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 relative z-50 shadow-2xl animate-in zoom-in-95">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-gray-800">
                                    {editingSlot && scheduleData[editingSlot.dayIndex]?.slots[editingSlot.slotIndex].active ? 'Modifier le cours' : 'Ajouter un cours'}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Matière</label>
                                    <input 
                                        type="text"
                                        value={scheduleFormData.subject}
                                        onChange={e => setScheduleFormData({...scheduleFormData, subject: e.target.value})}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-4 py-3 outline-none font-medium text-gray-800 transition-all"
                                        placeholder="Ex: Mathématiques"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Salle (Optionnelle)</label>
                                    <input 
                                        type="text"
                                        value={scheduleFormData.room}
                                        onChange={e => setScheduleFormData({...scheduleFormData, room: e.target.value})}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-4 py-3 outline-none font-medium text-gray-800 transition-all"
                                        placeholder="Ex: Salle 101"
                                    />
                                </div>
                            </div>

                            <div className="mt-8 flex items-center gap-3">
                                {editingSlot && scheduleData[editingSlot.dayIndex]?.slots[editingSlot.slotIndex].active && (
                                    <button 
                                        onClick={handleDeleteSlot}
                                        className="p-3 text-red-500 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                                        title="Supprimer ce cours"
                                    >
                                        <X size={20} />
                                    </button>
                                )}
                                <button 
                                    onClick={handleSaveSlot}
                                    className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-sky-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <CheckCircle size={18} />
                                    <span>Valider</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
          </div>
      )}
"""

# Insert right before the last </div> tag (or second to last, we can just replace '    </div>\n  );\n};')
content = content.replace("    </div>\n  );\n};", schedule_modal_markup + "\n    </div>\n  );\n};")

with open('components/RegistrationPage.tsx', 'w') as f:
    f.write(content)

print("Patched RegistrationPage.tsx successfully!")
