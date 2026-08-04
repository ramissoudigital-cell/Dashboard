const fs = require('fs');
let content = fs.readFileSync('components/TeachersPage.tsx', 'utf-8');

const startStr = "const handlePrint = () => {\n    window.print();\n  };";

// Build the new handlePrint function using the same Tailwind classes
const newHandlePrint = `const handlePrint = () => {
    const list = getFilteredTeachers();
    const title = "LISTE DES ENSEIGNANTS ET DISCIPLINES";
    const subtitle = isLevel1 ? \`Professeurs de la classe : \${studentClass || "Classe de l'élève"}\` : \`Corps Enseignant — Année Scolaire 2025 - 2026 (\${list.length} professeur(s))\`;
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
              <!-- Action bar -->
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

              <!-- Table identically styled -->
              <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
                      <th class="py-4 px-4 w-14 text-center">N°</th>
                      <th class="py-4 px-6">Nom et Prénom</th>
                      <th class="py-4 px-6">Discipline</th>
                      <th class="py-4 px-6">Contact</th>
                      <th class="py-4 px-6">Email</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                    \${list.map((t, idx) => {
                        let colorClass = "bg-gray-50 text-gray-700 border-gray-200";
                        if (t.subject.toLowerCase().includes('math')) colorClass = "bg-blue-50 text-blue-700 border-blue-200";
                        else if (t.subject.toLowerCase().includes('fran')) colorClass = "bg-rose-50 text-rose-700 border-rose-200";
                        else if (t.subject.toLowerCase().includes('phys')) colorClass = "bg-emerald-50 text-emerald-700 border-emerald-200";
                        else if (t.subject.toLowerCase().includes('svt') || t.subject.toLowerCase().includes('science')) colorClass = "bg-green-50 text-green-700 border-green-200";
                        else if (t.subject.toLowerCase().includes('angl')) colorClass = "bg-purple-50 text-purple-700 border-purple-200";
                        else if (t.subject.toLowerCase().includes('hist')) colorClass = "bg-amber-50 text-amber-700 border-amber-200";
                        
                        return \`
                        <tr class="hover:bg-slate-50 transition-colors">
                          <td class="py-4 px-4 text-center text-slate-500 font-bold">
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">\${idx + 1}</span>
                          </td>
                          <td class="py-4 px-6">
                            <div class="flex items-center gap-3">
                              <div class="w-9 h-9 rounded-full overflow-hidden bg-slate-200 shrink-0">
                                <img src="\${t.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}" alt="\${t.name}" class="w-full h-full object-cover" />
                              </div>
                              <div>
                                <p class="font-bold text-slate-900">\${t.name}</p>
                                <p class="text-xs text-slate-400">ID: \${t.id}</p>
                              </div>
                            </div>
                          </td>
                          <td class="py-4 px-6">
                            <span class="inline-block px-3 py-1 rounded-lg text-xs font-bold border \${colorClass}">\${t.subject}</span>
                          </td>
                          <td class="py-4 px-6 text-slate-600 font-medium">\${t.phone || '<span class="text-slate-400 italic">Non renseigné</span>'}</td>
                          <td class="py-4 px-6 text-slate-600 font-medium">\${t.email || '<span class="text-slate-400 italic">Non renseigné</span>'}</td>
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
  };`;

content = content.replace(startStr, newHandlePrint);

// Also let's clean up the inline HTML we added to the page that was intended for printing natively since we are using popup now.
// We can leave it since it's hidden normally, but we can just let it be.
fs.writeFileSync('components/TeachersPage.tsx', content);
