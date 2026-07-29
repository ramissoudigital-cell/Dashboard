const fs = require('fs');

const path = 'components/RegistrationPage.tsx';
let content = fs.readFileSync(path, 'utf8');

// Add import
content = content.replace("import { Student, Teacher } from '../types';", "import { Student, Teacher } from '../types';\nimport { CustomSelect } from './CustomSelect';");

// Replace Classe select
const classeSelectRegex = /<select[\s\S]*?className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-4 py-3 outline-none transition-all font-medium text-gray-700 appearance-none"[\s\S]*?value={studentForm.class}[\s\S]*?onChange={\(e\) => setStudentForm\({...studentForm, class: e.target.value}\)}[\s\S]*?>[\s\S]*?<\/select>/;

const newClasseSelect = `<CustomSelect 
                                    value={studentForm.class}
                                    onChange={(value) => setStudentForm({...studentForm, class: value})}
                                    placeholder="Choisir une classe..."
                                    items={[
                                        {
                                            label: "Collège",
                                            options: [
                                                { label: "6ème 1", value: "6ème 1" },
                                                { label: "6ème 2", value: "6ème 2" },
                                                { label: "5ème 1", value: "5ème 1" },
                                                { label: "5ème 2", value: "5ème 2" },
                                                { label: "4ème 1", value: "4ème 1" },
                                                { label: "4ème 2", value: "4ème 2" },
                                                { label: "3ème 1", value: "3ème 1" },
                                                { label: "3ème 2", value: "3ème 2" }
                                            ]
                                        },
                                        {
                                            label: "Lycée - Seconde",
                                            options: [
                                                { label: "Seconde C1", value: "Seconde C1" },
                                                { label: "Seconde C2", value: "Seconde C2" },
                                                { label: "Seconde A1", value: "Seconde A1" },
                                                { label: "Seconde A2", value: "Seconde A2" }
                                            ]
                                        },
                                        {
                                            label: "Lycée - Première",
                                            options: [
                                                { label: "Première D1", value: "Première D1" },
                                                { label: "Première D2", value: "Première D2" },
                                                { label: "Première A1", value: "Première A1" },
                                                { label: "Première A2", value: "Première A2" }
                                            ]
                                        }
                                    ]}
                                />`;

content = content.replace(classeSelectRegex, newClasseSelect);

// Replace Statut select
const statutSelectRegex = /<select[\s\S]*?className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-4 py-3 outline-none transition-all font-medium text-gray-700"[\s\S]*?value={studentForm.assignedStatus}[\s\S]*?onChange={\(e\) => setStudentForm\({...studentForm, assignedStatus: e.target.value as 'affecte' | 'non_affecte'}\)}[\s\S]*?>[\s\S]*?<\/select>/;

const newStatutSelect = `<CustomSelect 
                                    value={studentForm.assignedStatus}
                                    onChange={(value) => setStudentForm({...studentForm, assignedStatus: value as 'affecte' | 'non_affecte'})}
                                    placeholder="Statut d'affectation"
                                    items={[
                                        { label: "Affecté par l'État", value: "affecte" },
                                        { label: "Non affecté (Privé)", value: "non_affecte" }
                                    ]}
                                />`;
content = content.replace(statutSelectRegex, newStatutSelect);


// Replace Teacher Matière select
const subjectSelectRegex = /<select[\s\S]*?className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-sky-500 rounded-xl px-4 py-3 outline-none transition-all font-medium text-gray-700"[\s\S]*?value={teacherForm.subject}[\s\S]*?onChange={\(e\) => setTeacherForm\({...teacherForm, subject: e.target.value}\)}[\s\S]*?>[\s\S]*?<\/select>/;

const newSubjectSelect = `<CustomSelect 
                                    value={teacherForm.subject}
                                    onChange={(value) => setTeacherForm({...teacherForm, subject: value})}
                                    placeholder="Choisir une matière..."
                                    items={[
                                        { label: "Mathématiques", value: "Mathématiques" },
                                        { label: "Français", value: "Français" },
                                        { label: "Histoire-Géo", value: "Histoire-Géo" },
                                        { label: "SVT", value: "SVT" },
                                        { label: "Physique-Chimie", value: "Physique-Chimie" },
                                        { label: "Anglais", value: "Anglais" },
                                        { label: "Espagnol", value: "Espagnol" },
                                        { label: "Philosophie", value: "Philosophie" },
                                        { label: "EPS", value: "EPS" }
                                    ]}
                                />`;

content = content.replace(subjectSelectRegex, newSubjectSelect);

fs.writeFileSync(path, content);
console.log("Done");
