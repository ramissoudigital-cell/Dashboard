const fs = require('fs');
let content = fs.readFileSync('components/RegistrationPage.tsx', 'utf8');
content = content.replace(/\|\s*'non_affecte'}\)}\s*>\s*<option value="affecte">Affecté par l'État<\/option>\s*<option value="non_affecte">Non affecté \(Privé\)<\/option>\s*<\/select>/g, '');
fs.writeFileSync('components/RegistrationPage.tsx', content);
console.log("Done fixing");
