import fs from 'fs';

const files = [
    'components/Dashboard.tsx',
    'components/ClassesPage.tsx',
    'components/StudentsPage.tsx',
    'components/TeachersPage.tsx',
    'components/SchedulePage.tsx',
    'components/CommunicationPage.tsx',
    'components/InsightsPage.tsx'
];

for (const file of files) {
    if (fs.existsSync(file)) {
        let code = fs.readFileSync(file, 'utf8');
        // We want to add md:rounded-tl-[2.5rem] to the first div that has bg-[#BFDBFE]
        
        // Find the first occurrence of bg-[#BFDBFE] in a className
        if (code.includes('bg-[#BFDBFE]') && !code.includes('md:rounded-tl-[2.5rem]')) {
            code = code.replace(/className="([^"]*bg-\[#BFDBFE\][^"]*)"/, (match, p1) => {
                return `className="${p1} md:rounded-tl-[2.5rem]"`;
            });
            fs.writeFileSync(file, code);
            console.log(`Updated ${file}`);
        } else {
            console.log(`Skipped ${file}`);
        }
    }
}
