const fs = require('fs');
let content = fs.readFileSync('components/RegistrationPage.tsx', 'utf-8');

const empty_schedule = `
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
`;

const inject_state = `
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
`;

content = content.replace(
  "export const RegistrationPage: React.FC<RegistrationPageProps> = ({ onAddStudent, onAddTeacher, currentUserLevel, onNavigate }) => {",
  empty_schedule + "\nexport const RegistrationPage: React.FC<RegistrationPageProps> = ({ onAddStudent, onAddTeacher, currentUserLevel, onNavigate }) => {\n" + inject_state
);

fs.writeFileSync('components/RegistrationPage.tsx', content);
console.log("Patched states in RegistrationPage");
