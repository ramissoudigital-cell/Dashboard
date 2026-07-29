export interface SchoolSupply {
  id: string;
  className: string;
  subject: string;
  item: string;
  quantity: number;
  isMandatory: boolean;
  notes?: string;
}

export const DEFAULT_SUPPLIES_BY_CLASS: Record<string, SchoolSupply[]> = {
  'Seconde C1': [
    { id: 'sup-1', className: 'Seconde C1', subject: 'Mathématiques', item: 'Cahier grand format grands carreaux 200 pages', quantity: 2, isMandatory: true, notes: 'Couverture bleue plastifiée' },
    { id: 'sup-2', className: 'Seconde C1', subject: 'Mathématiques', item: 'Calculatrice Scientifique Casio FX-92', quantity: 1, isMandatory: true, notes: 'Conforme aux épreuves du BAC' },
    { id: 'sup-3', className: 'Seconde C1', subject: 'Français', item: 'Cahier grand format 100 pages', quantity: 2, isMandatory: true, notes: 'Couverture jaune' },
    { id: 'sup-4', className: 'Seconde C1', subject: 'Français', item: 'Dictionnaire Le Petit Robert', quantity: 1, isMandatory: false, notes: 'Édition récente recommandée' },
    { id: 'sup-5', className: 'Seconde C1', subject: 'Physique-Chimie', item: 'Blouse de laboratoire 100% Coton blanc', quantity: 1, isMandatory: true, notes: 'Manches longues pour les TP' },
    { id: 'sup-6', className: 'Seconde C1', subject: 'Physique-Chimie', item: 'Cahier de Travaux Pratiques (TP) 100p', quantity: 1, isMandatory: true, notes: 'Grands carreaux' },
    { id: 'sup-7', className: 'Seconde C1', subject: 'SVT', item: 'Cahier de dessins & Schémas grands carreaux 100p', quantity: 1, isMandatory: true, notes: 'Couverture verte' },
    { id: 'sup-8', className: 'Seconde C1', subject: 'Fournitures Communes', item: 'Trousse garnie (Stylos B/N/R/V, Crayon HB, Gomme, Règle 30cm)', quantity: 1, isMandatory: true, notes: 'Exigé à chaque cours' }
  ],
  '3ème A': [
    { id: 'sup-301', className: '3ème A', subject: 'Mathématiques', item: 'Cahier 200 pages grands carreaux', quantity: 2, isMandatory: true, notes: 'Pour cours et exercices BEPC' },
    { id: 'sup-302', className: '3ème A', subject: 'Mathématiques', item: 'Ensemble géométrique (Compas, Équerre, Rapporteur)', quantity: 1, isMandatory: true, notes: 'En métal de préférence' },
    { id: 'sup-303', className: '3ème A', subject: 'Français', item: 'Cahier 100 pages grands carreaux', quantity: 2, isMandatory: true, notes: 'Couverture rouge' },
    { id: 'sup-304', className: '3ème A', subject: 'Hist-Géo', item: 'Cahier 100 pages + Crayon de couleur (12 nuanciers)', quantity: 1, isMandatory: true, notes: 'Pour le croquis de géographie' },
    { id: 'sup-305', className: '3ème A', subject: 'Fournitures Communes', item: 'Rame de papier A4 (80g)', quantity: 1, isMandatory: true, notes: 'À déposer au Secrétariat' }
  ]
};

export const getSuppliesForClass = (className: string): SchoolSupply[] => {
  if (!className) return [];
  try {
    const saved = localStorage.getItem(`school_supplies_store`);
    if (saved) {
      const allParsed: Record<string, SchoolSupply[]> = JSON.parse(saved);
      if (allParsed[className]) {
        return allParsed[className];
      }
    }
  } catch (e) {
    console.error("Error reading supplies from localStorage", e);
  }

  // Return default or fallback generic supplies if not existing yet
  if (DEFAULT_SUPPLIES_BY_CLASS[className]) {
    return DEFAULT_SUPPLIES_BY_CLASS[className];
  }

  // Generic fallback for any other class
  return [
    { id: `sup-gen-1-${className}`, className, subject: 'Mathématiques', item: 'Cahier grand format 200 pages', quantity: 2, isMandatory: true, notes: 'Grands carreaux' },
    { id: `sup-gen-2-${className}`, className, subject: 'Français', item: 'Cahier grand format 100 pages', quantity: 2, isMandatory: true, notes: 'Couverture jaune' },
    { id: `sup-gen-3-${className}`, className, subject: 'Histoire-Géographie', item: 'Cahier 100 pages & Boîte de crayons de couleur', quantity: 1, isMandatory: true, notes: '12 couleurs' },
    { id: `sup-gen-4-${className}`, className, subject: 'Fournitures Communes', item: 'Trousse complète (Stylos, Gomme, Règle, Crayon HB)', quantity: 1, isMandatory: true }
  ];
};

export const saveSuppliesForClass = (className: string, supplies: SchoolSupply[]): void => {
  if (!className) return;
  try {
    const saved = localStorage.getItem(`school_supplies_store`);
    let allParsed: Record<string, SchoolSupply[]> = saved ? JSON.parse(saved) : { ...DEFAULT_SUPPLIES_BY_CLASS };
    allParsed[className] = supplies;
    localStorage.setItem(`school_supplies_store`, JSON.stringify(allParsed));
    // Trigger custom event so other components (Dashboard, Wallet, etc.) reload immediately
    window.dispatchEvent(new CustomEvent('supplies-updated', { detail: { className } }));
  } catch (e) {
    console.error("Error saving supplies to localStorage", e);
  }
};
