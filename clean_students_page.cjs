const fs = require('fs');

const path = 'components/StudentsPage.tsx';
let content = fs.readFileSync(path, 'utf8');

// Replace mobile subject
content = content.replace(
  /<div className="relative">\s*<BookOpen size=\{20\} className="absolute left-4 top-1\/2 -translate-y-1\/2 text-gray-400" \/>\s*<CustomSelect[\s\S]*?items=\{\[[\s\S]*?\]\}\s*\/>\s*<div className="absolute right-4 top-1\/2 -translate-y-1\/2 pointer-events-none">[\s\S]*?<\/div>\s*<\/div>/,
  `<CustomSelect 
                                value={selectedSubject}
                                onChange={(value) => setSelectedSubject(value)}
                                placeholder="Choisir une matière"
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
                                icon={<BookOpen size={20} />}
                                className="rounded-2xl px-4 py-4 text-base font-bold"
                            />`
);

// Replace mobile time
content = content.replace(
  /<div className="relative">\s*<Clock size=\{20\} className="absolute left-4 top-1\/2 -translate-y-1\/2 text-gray-400" \/>\s*<CustomSelect[\s\S]*?items=\{\[[\s\S]*?\]\}\s*\/>\s*<div className="absolute right-4 top-1\/2 -translate-y-1\/2 pointer-events-none">[\s\S]*?<\/div>\s*<\/div>/,
  `<CustomSelect 
                                value={selectedTime}
                                onChange={(value) => setSelectedTime(value)}
                                placeholder="Choisir un horaire"
                                items={[
                                { label: "08:00 - 10:00", value: "08:00 - 10:00" },
                                { label: "10:00 - 12:00", value: "10:00 - 12:00" },
                                { label: "14:00 - 16:00", value: "14:00 - 16:00" },
                                { label: "16:00 - 18:00", value: "16:00 - 18:00" }
                                ]}
                                icon={<Clock size={20} />}
                                className="rounded-2xl px-4 py-4 text-base font-bold"
                            />`
);

// Replace desktop subject
content = content.replace(
  /<div className="relative ml-\[8px\]" style=\{\{ marginLeft: '8px' \}\}>\s*<BookOpen size=\{16\} className="absolute left-3 top-1\/2 -translate-y-1\/2 text-gray-400" \/>\s*<CustomSelect[\s\S]*?items=\{\[[\s\S]*?\]\}\s*\/>\s*<\/div>/,
  `<CustomSelect 
                            value={selectedSubject}
                            onChange={(value) => { if (!isClosed && !readOnly) setSelectedSubject(value); }}
                            placeholder="Choisir une matière"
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
                            icon={<BookOpen size={16} />}
                            className="rounded-xl px-4 py-2.5 text-sm font-bold min-w-[200px]"
                        />`
);

// Replace desktop time
content = content.replace(
  /<div className="relative">\s*<Clock size=\{16\} className="absolute left-3 top-1\/2 -translate-y-1\/2 text-gray-400 ml-\[19px\]" style=\{\{.*?\}\} \/>\s*<div className="ml-\[19px\]">\s*<CustomSelect[\s\S]*?items=\{\[[\s\S]*?\]\}\s*\/>\s*<\/div>\s*<\/div>/,
  `<CustomSelect 
                            value={selectedTime}
                            onChange={(value) => { if (!isClosed && !readOnly) setSelectedTime(value); }}
                            placeholder="Choisir un horaire"
                            items={[
                                { label: "08:00 - 10:00", value: "08:00 - 10:00" },
                                { label: "10:00 - 12:00", value: "10:00 - 12:00" },
                                { label: "14:00 - 16:00", value: "14:00 - 16:00" },
                                { label: "16:00 - 18:00", value: "16:00 - 18:00" }
                            ]}
                            icon={<Clock size={16} />}
                            className="rounded-xl px-4 py-2.5 text-sm font-bold min-w-[200px]"
                        />`
);

fs.writeFileSync(path, content);
console.log("Done");
