const fs = require('fs');
let content = fs.readFileSync('components/SettingsPage.tsx', 'utf8');

content = content.replace("import { User, Bell, Lock,", "import { Save, User, Bell, Lock,");
fs.writeFileSync('components/SettingsPage.tsx', content);
console.log("Patched SettingsPage.tsx for Save icon");
