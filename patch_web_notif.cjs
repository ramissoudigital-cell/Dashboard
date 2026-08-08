const fs = require('fs');
let code = fs.readFileSync('src/services/WebNotificationEngine.ts', 'utf-8');
code = code.replace("window.Capacitor?.isNativePlatform()", "(window as any).Capacitor?.isNativePlatform()");
fs.writeFileSync('src/services/WebNotificationEngine.ts', code);
