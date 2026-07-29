const fs = require('fs');

const path = 'components/StudentsPage.tsx';
let content = fs.readFileSync(path, 'utf8');

if (!content.includes('CustomSelect')) {
    content = content.replace("import { Student } from '../types';", "import { Student } from '../types';\nimport { CustomSelect } from './CustomSelect';");
}

const subjectsListCode = `[
                                { label: "Mathématiques", value: "Mathématiques" },
                                { label: "Français", value: "Français" },
                                { label: "Histoire-Géo", value: "Histoire-Géo" },
                                { label: "SVT", value: "SVT" },
                                { label: "Physique-Chimie", value: "Physique-Chimie" },
                                { label: "Anglais", value: "Anglais" },
                                { label: "Espagnol", value: "Espagnol" },
                                { label: "Philosophie", value: "Philosophie" },
                                { label: "EPS", value: "EPS" }
                            ]`;

const timeSlotsListCode = `[
                                { label: "08:00 - 10:00", value: "08:00 - 10:00" },
                                { label: "10:00 - 12:00", value: "10:00 - 12:00" },
                                { label: "14:00 - 16:00", value: "14:00 - 16:00" },
                                { label: "16:00 - 18:00", value: "16:00 - 18:00" }
                            ]`;

const mobileSubjectRegex = /<select[\s\S]*?className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl text-base font-bold text-gray-700 outline-none focus:ring-2 focus:ring-sky-100 border border-transparent appearance-none"[\s\S]*?value={selectedSubject}[\s\S]*?onChange={\(e\) => setSelectedSubject\(e\.target\.value\)}[\s\S]*?>[\s\S]*?<\/select>/;

const newMobileSubject = `<CustomSelect 
                                value={selectedSubject}
                                onChange={(value) => setSelectedSubject(value)}
                                placeholder="Choisir une matière"
                                items={${subjectsListCode}}
                            />`;

content = content.replace(mobileSubjectRegex, newMobileSubject);

const mobileTimeRegex = /<select[\s\S]*?className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl text-base font-bold text-gray-700 outline-none focus:ring-2 focus:ring-sky-100 border border-transparent appearance-none"[\s\S]*?value={selectedTime}[\s\S]*?onChange={\(e\) => setSelectedTime\(e\.target\.value\)}[\s\S]*?>[\s\S]*?<\/select>/;

const newMobileTime = `<CustomSelect 
                                value={selectedTime}
                                onChange={(value) => setSelectedTime(value)}
                                placeholder="Choisir un horaire"
                                items={${timeSlotsListCode}}
                            />`;

content = content.replace(mobileTimeRegex, newMobileTime);


const desktopSubjectRegex = /<select[\s\S]*?className="pl-9 pr-4 py-2 bg-gray-50 rounded-xl text-sm font-bold text-gray-700 outline-none focus:ring-2 focus:ring-sky-100 border border-transparent disabled:opacity-60"[\s\S]*?value={selectedSubject}[\s\S]*?onChange={\(e\) => setSelectedSubject\(e\.target\.value\)}[\s\S]*?disabled={isClosed \|\| readOnly}[\s\S]*?>[\s\S]*?<\/select>/;

const newDesktopSubject = `<CustomSelect 
                                value={selectedSubject}
                                onChange={(value) => { if (!isClosed && !readOnly) setSelectedSubject(value); }}
                                placeholder="Choisir une matière"
                                items={${subjectsListCode}}
                            />`;

content = content.replace(desktopSubjectRegex, newDesktopSubject);

const desktopTimeRegex = /<select[\s\S]*?className="pl-9 pr-4 py-2 bg-gray-50 rounded-xl text-sm font-bold text-gray-700 outline-none focus:ring-2 focus:ring-sky-100 border border-transparent disabled:opacity-60 ml-\[19px\]"[\s\S]*?style=\{\{ marginLeft: '19px', marginTop: '0px', marginRight: '0px', marginBottom: '0px', paddingTop: '0px', paddingLeft: '0px', paddingRight: '0px', paddingBottom: '0px' \}\}[\s\S]*?value={selectedTime}[\s\S]*?onChange={\(e\) => setSelectedTime\(e\.target\.value\)}[\s\S]*?disabled={isClosed \|\| readOnly}[\s\S]*?>[\s\S]*?<\/select>/;

const newDesktopTime = `<div className="ml-[19px]">
                                <CustomSelect 
                                    value={selectedTime}
                                    onChange={(value) => { if (!isClosed && !readOnly) setSelectedTime(value); }}
                                    placeholder="Choisir un horaire"
                                    items={${timeSlotsListCode}}
                                />
                            </div>`;

content = content.replace(desktopTimeRegex, newDesktopTime);

fs.writeFileSync(path, content);
console.log("Done updating select elements in StudentsPage");

