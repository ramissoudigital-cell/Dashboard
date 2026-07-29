const fs = require('fs');
// Let's mock the component logic to see what it outputs.
const student = {
    class: 'Seconde C1',
    subjects: [
        { name: 'Mathématiques', average: 15, grades: [{ score: 15 }] },
        { name: 'Français', average: 12, grades: [{ score: 12 }] }
    ],
    trimesterData: {
        '2ème trim': {
            subjects: [
                { name: 'Mathématiques', average: 18, grades: [{ score: 18 }] }
            ]
        }
    }
};

let selectedTrim = '3ème trim';

let activeSubjects = student?.trimesterData?.[selectedTrim]?.subjects;
if (!activeSubjects && selectedTrim === '1er trim' && student?.subjects && student.subjects.length > 0) {
    activeSubjects = student.subjects;
}

const defaultSubjects = [];
let initialSubjects = activeSubjects && activeSubjects.length > 0 ? [...activeSubjects] : (student?.subjects && student.subjects.length > 0 ? student.subjects.map(s => ({...s, average: 0, grades: []})) : defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || "#ccc", value: 10})));

console.log("3ème trim (Empty) -> initialSubjects:", initialSubjects);

selectedTrim = '1er trim';
activeSubjects = student?.trimesterData?.[selectedTrim]?.subjects;
if (!activeSubjects && selectedTrim === '1er trim' && student?.subjects && student.subjects.length > 0) {
    activeSubjects = student.subjects;
}
initialSubjects = activeSubjects && activeSubjects.length > 0 ? [...activeSubjects] : (student?.subjects && student.subjects.length > 0 ? student.subjects.map(s => ({...s, average: 0, grades: []})) : defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || "#ccc", value: 10})));

console.log("1er trim (Fallback to student.subjects) -> initialSubjects:", initialSubjects);

selectedTrim = '2ème trim';
activeSubjects = student?.trimesterData?.[selectedTrim]?.subjects;
if (!activeSubjects && selectedTrim === '1er trim' && student?.subjects && student.subjects.length > 0) {
    activeSubjects = student.subjects;
}
initialSubjects = activeSubjects && activeSubjects.length > 0 ? [...activeSubjects] : (student?.subjects && student.subjects.length > 0 ? student.subjects.map(s => ({...s, average: 0, grades: []})) : defaultSubjects.map(s => ({...s, average: 0, grades: [], fill: s.hex || s.color || "#ccc", value: 10})));

console.log("2ème trim (Saved data) -> initialSubjects:", initialSubjects);

