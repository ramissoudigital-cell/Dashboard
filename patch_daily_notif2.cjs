const fs = require('fs');
let code = fs.readFileSync('components/DailyScheduleMobileView.tsx', 'utf-8');

code = code.replace(
`onClick={() => {
                       setNotifEnabled(true);
                       setToast({ title: "🔔 Rappel programmé", body: \`Vous recevrez une notification pour le cours de \${selectedEventDetail.title}.\` });
                       setSelectedEventDetail(null);
                    }}`,
`onClick={async () => {
                       setNotifEnabled(true);
                       localStorage.setItem('course_notifications_enabled', 'true');
                       const timeSlots = getStoredTimeSlots();
                       await scheduleCourseNotifications(events, timeSlots);
                       setToast({ title: "🔔 Rappel programmé", body: \`Vous recevrez une notification pour le cours de \${selectedEventDetail.title}.\` });
                       setSelectedEventDetail(null);
                    }}`
);

fs.writeFileSync('components/DailyScheduleMobileView.tsx', code);
