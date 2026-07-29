const fs = require('fs');
let code = fs.readFileSync('components/Dashboard.tsx', 'utf-8');

code = code.replace(
    "onDelete={readOnly || !onDeleteStudent ? undefined : () => onDeleteStudent(currentStudent.id)}",
    "onDelete={readOnly || currentUser?.role === 'teacher' || !onDeleteStudent ? undefined : () => onDeleteStudent(currentStudent.id)}"
);

code = code.replace(
    "onDelete={readOnly || !onDeleteStudent ? undefined : () => onDeleteStudent(currentStudent.id)}",
    "onDelete={readOnly || currentUser?.role === 'teacher' || !onDeleteStudent ? undefined : () => onDeleteStudent(currentStudent.id)}"
);

code = code.replace(
    "onEdit={(!readOnly || currentUser?.role === 'educator') ? handleEditClick : undefined}",
    "onEdit={((!readOnly && currentUser?.role !== 'teacher') || currentUser?.role === 'educator') ? handleEditClick : undefined}"
);

fs.writeFileSync('components/Dashboard.tsx', code);
