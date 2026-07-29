const fs = require('fs');
let code = fs.readFileSync('components/SchedulePage.tsx', 'utf-8');

code = code.replace(
    '                              <option value="Philosophie">Philosophie</option>\n                              <option value="Informatique">Informatique</option>\n                          </select>',
    '                              <option value="Philosophie" disabled={currentUser?.role === "teacher" && currentUser?.subject && "Philosophie" !== currentUser.subject}>Philosophie</option>\n                              <option value="Informatique" disabled={currentUser?.role === "teacher" && currentUser?.subject && "Informatique" !== currentUser.subject}>Informatique</option>\n                          </select>'
);

// We need to apply disabled to all options if currentUser is a teacher
const subjects = ['Mathématiques', 'Français', 'Anglais', 'Espagnol', 'Allemand', 'Histoire-Géo', 'SVT', 'Physique-Chimie', 'EPS', 'Arts Plastiques', 'Musique', 'Étude'];

for (const sub of subjects) {
    const search = `<option value="${sub}">${sub}</option>`;
    const replace = `<option value="${sub}" disabled={currentUser?.role === "teacher" && currentUser?.subject && "${sub}" !== currentUser.subject}>${sub}</option>`;
    code = code.replace(search, replace);
}

fs.writeFileSync('components/SchedulePage.tsx', code);
