const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf-8');

code = code.replace(
"import { initCapacitorImmersive, setCapacitorStatusBarColor } from './src/utils/capacitor';",
`import { initCapacitorImmersive, setCapacitorStatusBarColor } from './src/utils/capacitor';
import { startWebNotificationEngine } from './src/services/WebNotificationEngine';`
);

code = code.replace(
`  useEffect(() => {
      initCapacitorImmersive();
  }, []);`,
`  useEffect(() => {
      initCapacitorImmersive();
      startWebNotificationEngine();
  }, []);`
);

fs.writeFileSync('App.tsx', code);
