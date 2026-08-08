const fs = require('fs');
let code = fs.readFileSync('src/utils/capacitor.ts', 'utf-8');

code = code.replace(
/export const initCapacitorImmersive = async \(\) => \{[\s\S]*?\/\/ 2\. Hide Navigation Bar/m,
`export const initCapacitorImmersive = async () => {
  try {
    const dynamicImport = (moduleName: string) =>
      new Function(\`return import(/* @vite-ignore */ "\${moduleName}")\`)();
    const core = await dynamicImport('@capacitor/core').catch(() => null);

    if (core && core.Capacitor && core.Capacitor.isNativePlatform()) {
      // 1. We no longer hide Status Bar because we color it dynamically.

      // 2. Hide Navigation Bar`
);

fs.writeFileSync('src/utils/capacitor.ts', code);
