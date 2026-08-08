const fs = require('fs');
let code = fs.readFileSync('components/AnnouncementsPage.tsx', 'utf-8');

const notifCode = `
      // Send real notification
      const title = formData.title;
      const body = formData.description.substring(0, 60) + (formData.description.length > 60 ? '...' : '');
      
      // Web Notification
      if ('Notification' in window) {
        if (Notification.permission === 'granted') {
          new Notification(\`📢 \${title}\`, { body: body, icon: '/icone.png' });
        } else if (Notification.permission !== 'denied') {
          Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
              new Notification(\`📢 \${title}\`, { body: body, icon: '/icone.png' });
            }
          });
        }
      }
      
      // Capacitor Notification
      import('@capacitor/core').then(core => {
        if (core.Capacitor.isNativePlatform()) {
           import('@capacitor/local-notifications').then(ln => {
              ln.LocalNotifications.schedule({
                notifications: [{
                   title: \`📢 \${title}\`,
                   body: body,
                   id: Math.floor(Math.random() * 1000000),
                   schedule: { at: new Date(Date.now() + 1000) },
                   smallIcon: 'ic_stat_icon_config_sample'
                }]
              });
           });
        }
      }).catch(() => {});
`;

code = code.replace(
  "      saveRealtimeDocument('announcements', newAnn.id, newAnn).catch(console.error);\n    }\n    setShowAddModal(false);",
  "      saveRealtimeDocument('announcements', newAnn.id, newAnn).catch(console.error);\n    }\n" + notifCode + "\n    setShowAddModal(false);"
);

fs.writeFileSync('components/AnnouncementsPage.tsx', code);
