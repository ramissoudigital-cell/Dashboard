const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

// Undo the wrong replacement
code = code.replace(
    '                     </div>\n            );})}',
    '                     </div>\n            ))}'
);

// Apply it to the right place
code = code.replace(
    '                            <span className="text-slate-900 font-bold text-[18px]">{subject.grade}</span>\n                            <span className="text-slate-400 text-[12px] font-medium ml-1">/ 20</span>\n                        </div>\n                    </div>\n                </div>\n            ))}',
    '                            <span className="text-slate-900 font-bold text-[18px]">{subject.grade}</span>\n                            <span className="text-slate-400 text-[12px] font-medium ml-1">/ 20</span>\n                        </div>\n                    </div>\n                </div>\n            );})}'
);

fs.writeFileSync('components/WalletDashboard.tsx', code);
