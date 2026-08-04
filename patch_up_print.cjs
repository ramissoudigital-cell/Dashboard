const fs = require('fs');
let content = fs.readFileSync('components/ResponsablesUPPage.tsx', 'utf-8');

const hookStr = "  return (\\n    <div";

const printStr = `  const handlePrint = () => {
    const list = filteredResponsables;
    const title = "LISTE DES RESPONSABLES UP DE LA ZONE";
    const subtitle = \`Année Scolaire 2025 - 2026 (\${list.length} responsable(s))\`;
    try {
      const win = window.open('', '_blank');
      if (win) {
        win.document.write(\`
          <!DOCTYPE html>
          <html lang="fr">
            <head>
              <meta charset="utf-8">
              <title>\${title}</title>
              <script src="https://cdn.tailwindcss.com"></script>
              <style>
                @media print {
                  @page { size: A4 portrait; margin: 10mm; }
                  .no-print { display: none !important; }
                  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                }
                body { background-color: white; color: #0f172a; font-family: system-ui, -apple-system, sans-serif; padding: 20px; }
              </style>
            </head>
            <body>
              <div class="no-print" style="margin-bottom: 20px; padding: 14px 20px; background-color: #f8fafc; border: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; border-radius: 14px;">
                <div>
                  <strong style="font-size: 15px;">Impression</strong>
                  <p style="font-size: 12px; margin: 2px 0 0 0; color: #64748b;">\${subtitle}</p>
                </div>
                <div style="display: flex; gap: 10px;">
                  <button onclick="window.print()" style="padding: 9px 18px; background-color: #0ea5e9; color: white; font-weight: bold; border: none; border-radius: 8px; cursor: pointer; font-size: 13px;">
                    Imprimer
                  </button>
                  <button onclick="window.close()" style="padding: 9px 14px; background-color: #cbd5e1; color: #334155; font-weight: bold; border: none; border-radius: 8px; cursor: pointer; font-size: 13px;">
                    Fermer
                  </button>
                </div>
              </div>

              <!-- Header -->
              <div class="mb-6 pb-4 border-b-2 border-slate-900 flex justify-between items-center">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 flex items-center justify-center shrink-0">
                    <img src="/logo.png" alt="Logo" class="w-12 h-12 object-contain" />
                  </div>
                  <div class="text-left">
                    <h1 class="text-xl font-black uppercase text-slate-900">\${title}</h1>
                    <p class="text-xs font-bold text-slate-600">\${subtitle}</p>
                  </div>
                </div>
                <div class="text-right text-[11px] text-slate-700 space-y-0.5">
                  <p class="font-black uppercase text-slate-900 text-xs">COLLEGE FATOUMABA</p>
                  <p>Yopougon Niangon Sud Carrefour</p>
                  <p>Tél : 27 23 45 61 11 / 05 05 96 70 80</p>
                </div>
              </div>

              <!-- Table -->
              <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
                      <th class="py-4 px-4 w-12 text-center">N°</th>
                      <th class="py-4 px-6">Nom et Prénom</th>
                      <th class="py-4 px-6">Discipline</th>
                      <th class="py-4 px-6">Rôle UP</th>
                      <th class="py-4 px-6">Établissement</th>
                      <th class="py-4 px-6">Contact</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                    \${list.map((t, idx) => {
                        return \`
                        <tr class="hover:bg-slate-50 transition-colors">
                          <td class="py-4 px-4 text-center text-slate-500 font-bold">
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">\${idx + 1}</span>
                          </td>
                          <td class="py-4 px-6">
                            <p class="font-bold text-slate-900">\${t.name}</p>
                          </td>
                          <td class="py-4 px-6">
                            <span class="inline-block px-3 py-1 rounded-lg text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700">\${t.subject}</span>
                          </td>
                          <td class="py-4 px-6">\${t.roleUP}</td>
                          <td class="py-4 px-6">\${t.school}</td>
                          <td class="py-4 px-6">\${t.phone || '<span class="text-slate-400 italic">Non renseigné</span>'}</td>
                        </tr>
                        \`;
                    }).join('')}
                  </tbody>
                </table>
              </div>

              <!-- Footer Stamp -->
              <div class="mt-8 pt-4 border-t border-slate-300 flex justify-between items-center text-xs">
                <p class="italic text-slate-500">Document officiel édité par la Direction des Études du Collège Fatoumaba.</p>
                <div class="text-right">
                  <p class="font-bold text-slate-900">Le Directeur des Études</p>
                  <p class="font-black text-slate-900 uppercase">M. SEIDOU OUATTARA</p>
                </div>
              </div>

              <script>
                setTimeout(() => window.print(), 1000);
              </script>
            </body>
          </html>
        \`);
        win.document.close();
      }
    } catch (e) {
      console.error(e);
      window.print();
    }
  };

  return (
    <div`;

content = content.replace(hookStr, printStr);

// We need an import for Printer if it's missing, but let's check first.
fs.writeFileSync('components/ResponsablesUPPage.tsx', content);
