const defaultSubjects = [ { name: 'A' } ];
let activeSubjects = defaultSubjects;
const updatedSubjects = activeSubjects.map(sub => {
    if (sub.name === 'B') {
        return { ...sub, updated: true };
    }
    return sub;
});
console.log(updatedSubjects);
