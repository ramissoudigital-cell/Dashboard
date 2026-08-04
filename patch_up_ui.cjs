const fs = require('fs');
let content = fs.readFileSync('components/ResponsablesUPPage.tsx', 'utf-8');

const hookStr = `          {canEdit && (
            <button
              onClick={handleOpenAddModal}
              className="px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5 shrink-0"
            >
              <Plus size={16} className="shrink-0" />
              <span className="hidden sm:inline">Nouveau Responsable UP</span>
              <span className="sm:hidden">Ajouter</span>
            </button>
          )}`;

const printStr = `          <button
              onClick={handlePrint}
              className="hidden md:flex items-center gap-2 bg-white/20 px-3 py-2 rounded-xl border border-white/30 text-white hover:bg-white/30 transition-colors font-bold text-sm shadow-sm shrink-0"
              title="Imprimer la liste"
          >
              <Printer size={16} />
              Imprimer
          </button>
          {canEdit && (
            <button
              onClick={handleOpenAddModal}
              className="px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5 shrink-0"
            >
              <Plus size={16} className="shrink-0" />
              <span className="hidden sm:inline">Nouveau Responsable UP</span>
              <span className="sm:hidden">Ajouter</span>
            </button>
          )}`;

content = content.replace(hookStr, printStr);
fs.writeFileSync('components/ResponsablesUPPage.tsx', content);
