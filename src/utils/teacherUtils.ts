/**
 * Utility functions for teacher permissions and role checking
 */

export function checkIsPrincipalForClass(currentUser: any, targetClassName?: string, teachersList?: any[]): boolean {
  if (!currentUser || !targetClassName) return false;

  const normalize = (str?: string) => (str || '').trim().toLowerCase().replace(/[\s\-_]+/g, '');
  const normTarget = normalize(targetClassName);
  if (!normTarget) return false;

  const isTeacherRole = currentUser.role === 'teacher' || currentUser.role === 'professeur' || currentUser.accessLevel === 3;
  if (!isTeacherRole) return false;

  const teachers = teachersList && teachersList.length > 0 
    ? teachersList 
    : (() => {
        try {
          return JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
        } catch (e) {
          return [];
        }
      })();

  const teacherProfile = teachers.find((t: any) => 
    (t.id && currentUser.id && String(t.id) === String(currentUser.id)) ||
    (t.matricule && currentUser.matricule && String(t.matricule).toLowerCase() === String(currentUser.matricule).toLowerCase()) ||
    (t.email && currentUser.email && String(t.email).toLowerCase() === String(currentUser.email).toLowerCase()) ||
    (t.name && currentUser.name && String(t.name).toLowerCase() === String(currentUser.name).toLowerCase())
  );

  const checkObjForTarget = (t: any): boolean => {
    if (!t) return false;

    // Check if marked as PP
    const isPPFlag = Boolean(t.isPrincipal) || String(t.isPrincipal) === 'true' || t.isProfesseurPrincipal === true || Boolean(t.isPP);

    // Extract explicit principal classes ONLY
    const explicitPPClasses: string[] = [];
    const extractClasses = (val: any) => {
      if (!val) return;
      if (Array.isArray(val)) {
        val.forEach(item => extractClasses(item));
      } else if (typeof val === 'string') {
        val.split(',').forEach(item => {
          const trimmed = item.trim();
          if (trimmed) explicitPPClasses.push(trimmed);
        });
      }
    };

    extractClasses(t.principalClasses);
    extractClasses(t.principalClass);
    extractClasses(t.mainClass);

    if (explicitPPClasses.length > 0) {
      // Teacher has explicit principal classes listed. ONLY match against these!
      return explicitPPClasses.map(c => normalize(c)).includes(normTarget);
    }

    // If no explicit principalClasses array, check if teacher is marked as isPrincipal
    if (!isPPFlag) {
      return false; // Not a principal teacher at all
    }

    // If teacher is isPrincipal=true but no explicit principalClasses list exists:
    // Only check assignedClass / class (single class)
    const singleClassCandidates: string[] = [];
    if (t.assignedClass) singleClassCandidates.push(String(t.assignedClass));
    if (t.class) singleClassCandidates.push(String(t.class));
    
    // If assignedClasses exists and has exactly 1 element
    if (Array.isArray(t.assignedClasses) && t.assignedClasses.length === 1) {
      singleClassCandidates.push(String(t.assignedClasses[0]));
    }

    if (singleClassCandidates.length > 0) {
      return singleClassCandidates.map(c => normalize(c)).includes(normTarget);
    }

    return false;
  };

  // Check matched teacherProfile from DB/teachers list first
  if (teacherProfile && checkObjForTarget(teacherProfile)) {
    return true;
  }

  // Check currentUser object
  if (checkObjForTarget(currentUser)) {
    return true;
  }

  return false;
}

export function getClassPrincipalTeacherSignature(targetClassName?: string): { signature?: string; teacherName?: string } {
  if (!targetClassName) return {};
  const normalize = (str?: string) => (str || '').trim().toLowerCase().replace(/[\s\-_]+/g, '');
  const normTarget = normalize(targetClassName);
  if (!normTarget) return {};

  try {
    // 1. Check school_db_class_pp_signatures
    const storedMap = JSON.parse(localStorage.getItem('school_db_class_pp_signatures') || '{}');
    if (storedMap[normTarget]) {
      return storedMap[normTarget];
    }

    // 2. Check teachers list in localStorage
    const teachers: any[] = JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
    const teacherPP = teachers.find(t => {
      if (!t) return false;
      const isPP = Boolean(t.isPrincipal) || String(t.isPrincipal) === 'true' || t.isProfesseurPrincipal === true;
      if (!isPP) return false;
      const classesList: string[] = [];
      const add = (v: any) => {
        if (!v) return;
        if (Array.isArray(v)) v.forEach(i => add(i));
        else if (typeof v === 'string') v.split(',').forEach(i => { if (i.trim()) classesList.push(i.trim()); });
      };
      add(t.principalClasses);
      add(t.principalClass);
      add(t.mainClass);
      if (classesList.length === 0) {
        add(t.assignedClass);
        add(t.class);
      }
      return classesList.map(c => normalize(c)).includes(normTarget);
    });

    if (teacherPP && (teacherPP.teacherSignature || teacherPP.signature || teacherPP.signatureUrl)) {
      const sig = teacherPP.teacherSignature || teacherPP.signature || teacherPP.signatureUrl;
      return { signature: sig, teacherName: teacherPP.name };
    }

    // 3. Fallback: Check if any student in this class has a teacherSignature
    const students: any[] = JSON.parse(localStorage.getItem('school_db_students') || '[]');
    const studentWithSig = students.find(s => s.class && normalize(s.class) === normTarget && s.teacherSignature);
    if (studentWithSig) {
      return { signature: studentWithSig.teacherSignature, teacherName: studentWithSig.mainTeacherName };
    }
  } catch (e) {
    console.error('Error reading class signature:', e);
  }

  return {};
}

export function saveClassPrincipalTeacherSignature(targetClassName: string, signatureUrl: string, teacherName: string): void {
  if (!targetClassName) return;
  const normalize = (str?: string) => (str || '').trim().toLowerCase().replace(/[\s\-_]+/g, '');
  const normTarget = normalize(targetClassName);
  if (!normTarget) return;

  try {
    // 1. Save in school_db_class_pp_signatures
    const storedMap = JSON.parse(localStorage.getItem('school_db_class_pp_signatures') || '{}');
    storedMap[normTarget] = { signature: signatureUrl, teacherName };
    localStorage.setItem('school_db_class_pp_signatures', JSON.stringify(storedMap));

    // 2. Update all students in school_db_students for this class
    const students: any[] = JSON.parse(localStorage.getItem('school_db_students') || '[]');
    let updatedAny = false;
    const newStudents = students.map((s: any) => {
      if (s.class && normalize(s.class) === normTarget) {
        updatedAny = true;
        return {
          ...s,
          teacherSignature: signatureUrl,
          mainTeacherName: teacherName
        };
      }
      return s;
    });
    if (updatedAny) {
      localStorage.setItem('school_db_students', JSON.stringify(newStudents));
    }

    // 3. Update matching teacher profile in school_db_teachers if found
    const teachers: any[] = JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
    let teacherUpdated = false;
    const newTeachers = teachers.map((t: any) => {
      if (t && t.name && teacherName && String(t.name).trim().toLowerCase() === String(teacherName).trim().toLowerCase()) {
        teacherUpdated = true;
        return {
          ...t,
          teacherSignature: signatureUrl
        };
      }
      return t;
    });
    if (teacherUpdated) {
      localStorage.setItem('school_db_teachers', JSON.stringify(newTeachers));
    }

    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new CustomEvent('class-signature-updated', { detail: { className: targetClassName, signatureUrl, teacherName } }));
  } catch (e) {
    console.error('Error saving class signature:', e);
  }
}

export function deleteClassPrincipalTeacherSignature(targetClassName: string): void {
  if (!targetClassName) return;
  const normalize = (str?: string) => (str || '').trim().toLowerCase().replace(/[\s\-_]+/g, '');
  const normTarget = normalize(targetClassName);
  if (!normTarget) return;

  try {
    // 1. Remove from school_db_class_pp_signatures
    const storedMap = JSON.parse(localStorage.getItem('school_db_class_pp_signatures') || '{}');
    delete storedMap[normTarget];
    localStorage.setItem('school_db_class_pp_signatures', JSON.stringify(storedMap));

    // 2. Clear from all students in school_db_students for this class
    const students: any[] = JSON.parse(localStorage.getItem('school_db_students') || '[]');
    let updatedAny = false;
    const newStudents = students.map((s: any) => {
      if (s.class && normalize(s.class) === normTarget) {
        updatedAny = true;
        const copy = { ...s };
        delete copy.teacherSignature;
        return copy;
      }
      return s;
    });
    if (updatedAny) {
      localStorage.setItem('school_db_students', JSON.stringify(newStudents));
    }

    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new CustomEvent('class-signature-updated', { detail: { className: targetClassName, signatureUrl: undefined } }));
  } catch (e) {
    console.error('Error deleting class signature:', e);
  }
}

