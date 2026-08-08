export interface ScheduleEvent {
    id: string;
    day: number;
    start: number;
    duration: number;
    title: string;
    room: string;
    color: string;
    customTime?: string;
}

export const scheduleCourseNotifications = async (events: ScheduleEvent[], timeSlots: string[]) => {
  const dynamicImport = (moduleName: string) =>
    new Function(`return import(/* @vite-ignore */ "${moduleName}")`)();
  
  const core = await dynamicImport('@capacitor/core').catch(() => null);
  
  if (core && core.Capacitor && core.Capacitor.isNativePlatform()) {
    // 1. CAPACITOR LOCAL NOTIFICATIONS (Mobile Native)
    try {
      const localNotifModule = await dynamicImport('@capacitor/local-notifications').catch(() => null);
      if (localNotifModule && localNotifModule.LocalNotifications) {
        const { LocalNotifications } = localNotifModule;
        
        // Request permissions
        let permStatus = await LocalNotifications.checkPermissions();
        if (permStatus.display === 'prompt') {
          permStatus = await LocalNotifications.requestPermissions();
        }
        
        if (permStatus.display !== 'granted') {
          console.log('Local Notifications permission denied');
          return false;
        }

        // Cancel existing scheduled notifications
        const pending = await LocalNotifications.getPending();
        if (pending.notifications.length > 0) {
          await LocalNotifications.cancel({ notifications: pending.notifications });
        }

        if (events.length === 0) return true;

        // Prepare new notifications
        const notificationsToSchedule = [];
        let idCounter = 1;

        for (const event of events) {
          if (!event.title) continue; // skip empty slots

          const slotStr = timeSlots[event.start];
          if (!slotStr) continue;

          // Parse "07h30" or "07h30 - 08h30"
          const startTimeStr = slotStr.split(' - ')[0]; // "07h30"
          if (!startTimeStr) continue;

          const [hourStr, minStr] = startTimeStr.split('h');
          const hour = parseInt(hourStr, 10);
          const minute = parseInt(minStr, 10);

          if (isNaN(hour) || isNaN(minute)) continue;

          // capacitor weekday: 1=Sun, 2=Mon, 3=Tue, 4=Wed, 5=Thu, 6=Fri, 7=Sat
          // our day index: 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri
          const capacitorWeekday = event.day + 2; 

          notificationsToSchedule.push({
            title: `📚 Cours de ${event.title}`,
            body: `Votre cours commence maintenant (Salle: ${event.room || 'Non définie'}).`,
            id: idCounter++,
            schedule: { 
              on: { 
                weekday: capacitorWeekday, 
                hour: hour, 
                minute: minute 
              }, 
              repeats: true // Every week at this time
            },
            smallIcon: 'ic_stat_icon_config_sample',
            iconColor: '#3b82f6'
          });
        }

        if (notificationsToSchedule.length > 0) {
          await LocalNotifications.schedule({
            notifications: notificationsToSchedule
          });
          console.log(`Scheduled ${notificationsToSchedule.length} local notifications.`);
        }
        
        return true;
      }
    } catch (e) {
      console.error('Error scheduling local notifications', e);
      return false;
    }
  } else {
    // 2. WEB PWA IN-APP NOTIFICATIONS
    // In a browser, we cannot natively schedule background recurring notifications easily without a Push server.
    // We will rely on our global in-app interval if the app is open.
    // For now, request Web Notification permission so they can fire when the app is focused/open in background tab.
    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      return perm === 'granted';
    }
    return false;
  }
};

export const cancelAllCourseNotifications = async () => {
  const dynamicImport = (moduleName: string) =>
    new Function(`return import(/* @vite-ignore */ "${moduleName}")`)();
  
  const core = await dynamicImport('@capacitor/core').catch(() => null);
  
  if (core && core.Capacitor && core.Capacitor.isNativePlatform()) {
    try {
      const localNotifModule = await dynamicImport('@capacitor/local-notifications').catch(() => null);
      if (localNotifModule && localNotifModule.LocalNotifications) {
        const { LocalNotifications } = localNotifModule;
        const pending = await LocalNotifications.getPending();
        if (pending.notifications.length > 0) {
          await LocalNotifications.cancel({ notifications: pending.notifications });
        }
        console.log('Cancelled all local notifications.');
      }
    } catch (e) {
      console.error('Error cancelling local notifications', e);
    }
  }
};
