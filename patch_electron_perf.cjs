const fs = require('fs');
let code = fs.readFileSync('electron/main.js', 'utf-8');

code = code.replace(
"const isDev = process.env.NODE_ENV === 'development';",
`const isDev = process.env.NODE_ENV === 'development';

// Performance optimizations for Electron
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('ignore-gpu-blocklist');`
);

fs.writeFileSync('electron/main.js', code);
