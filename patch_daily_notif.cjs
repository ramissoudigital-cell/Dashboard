const fs = require('fs');
let code = fs.readFileSync('components/DailyScheduleMobileView.tsx', 'utf-8');

const importStatement = `import { scheduleCourseNotifications, cancelAllCourseNotifications } from '../src/services/NotificationScheduler';`;
if (!code.includes('NotificationScheduler')) {
    code = code.replace("import { getStoredTimeSlots } from './SchedulePage';", "import { getStoredTimeSlots } from './SchedulePage';\n" + importStatement);
}

const toggleFnRegex = /const handleToggleNotifications = async \(\) => \{[\s\S]*?setTimeout\(\(\) => setToast\(null\), 3000\);\n    \}\n  \};/;

const replacement = `const handleToggleNotifications = async () => {
    const nextState = !notifEnabled;
    setNotifEnabled(nextState);
    localStorage.setItem('course_notifications_enabled', String(nextState));

    if (nextState) {
      // Setup actual background/capacitor notifications
      const timeSlots = getStoredTimeSlots();
      await scheduleCourseNotifications(events, timeSlots);

      const dayCourses = events.filter(e => e.day === selectedDayIndex && e.title);
      const sampleCourse = dayCourses[0] || events[0];
      const sampleTime = sampleCourse ? mobileTimeSlots[sampleCourse.start]?.start || '07h30' : '07h30';
      const sampleSubject = sampleCourse ? sampleCourse.title : 'Mathématiques';

      const toastTitle = "🔔 Rappels de cours activés !";
      const toastBody = \`Rappels configurés. Vous recevrez une notification au début de chaque cours.\`;
      
      setToast({ title: toastTitle, body: toastBody });
      setTimeout(() => setToast(null), 6000);
    } else {
      await cancelAllCourseNotifications();
      setToast({
        title: "Notifications désactivées",
        body: "Les rappels automatiques pour votre emploi du temps ont été désactivés."
      });
      setTimeout(() => setToast(null), 3000);
    }
  };`;

code = code.replace(toggleFnRegex, replacement);
fs.writeFileSync('components/DailyScheduleMobileView.tsx', code);
