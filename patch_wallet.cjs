const fs = require('fs');
let code = fs.readFileSync('components/WalletDashboard.tsx', 'utf-8');

code = code.replace(
    "{(!readOnly || currentUser?.role === 'educator') && (",
    "{(!readOnly || currentUser?.role === 'educator') && currentUser?.role !== 'teacher' && ("
);

fs.writeFileSync('components/WalletDashboard.tsx', code);
