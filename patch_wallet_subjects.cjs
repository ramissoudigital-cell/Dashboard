const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

const regex = /\{subjects\.map\(\(subject, idx\) => \([\s\S]*?<div[\s\S]*?key=\{idx\}[\s\S]*?onClick=\{\(\) => handleSelectSubject\(subject\)\}[\s\S]*?className="bg-white rounded-\[24px\] p-4 flex items-center justify-between shadow-\[0_4px_20px_rgba\(0,0,0,0\.03\)\] cursor-pointer hover:scale-\[1\.02\] transition-transform"[\s\S]*?style=\{\{ border: subject.active \? `1\.5px solid \$\{subject.hex\}` : '1\.5px solid #f1f5f9' \}\}[\s\S]*?>/;

const replacement = `{subjects.map((subject, idx) => {
                const isTeacher = currentUser?.role === "teacher";
                const isSubjectDisabled = isTeacher && currentUser?.subject && subject.name !== currentUser.subject;
                return (
                <div
                    key={idx}
                    onClick={() => !isSubjectDisabled && handleSelectSubject(subject)}
                   className={\`bg-white rounded-[24px] p-4 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] \${isSubjectDisabled ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer hover:scale-[1.02] transition-transform'}\`}
                    style={{ border: subject.active ? \`1.5px solid \${subject.hex}\` : '1.5px solid #f1f5f9' }}
                >`;

if (regex.test(code)) {
    code = code.replace(regex, replacement);
    // Find the matching closing parenthesis for map
    // We need to replace the last `))}` with `);})}`
    // A quick way is to find the end of the map block.
    
    // Instead of parsing, we can just replace the *first* `))}` after this line.
    
    // Let's just find the end of this div and the following closing brackets.
    // It looks like:
    // </span>
    //                        </div>
    //                    </div>
    //                </div>
    //            ))}
    // Let's replace `</div>\n            ))}` with `</div>\n            );})}`
    code = code.replace(/<\/div>\s*\)\)\}/, '</div>\n            );})}');
    fs.writeFileSync('components/WalletDashboard.tsx', code);
    console.log("Success");
} else {
    console.log("Regex not found");
}

