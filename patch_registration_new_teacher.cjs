const fs = require('fs');
let content = fs.readFileSync('components/RegistrationPage.tsx', 'utf-8');
content = content.replace(
    /principalClasses: teacherForm\.principalClasses,/,
    `principalClasses: teacherForm.principalClasses,
      scheduleData: scheduleData,`
);

// Reset scheduleData
content = content.replace(
    /setTeacherForm\(\{ gender: 'M'/,
    `setScheduleData(getEmptySchedule());
    setTeacherForm({ gender: 'M'`
);

fs.writeFileSync('components/RegistrationPage.tsx', content);
console.log("Patched RegistrationPage newTeacher!");
