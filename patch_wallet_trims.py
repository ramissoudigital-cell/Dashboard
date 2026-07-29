import re

with open('components/WalletDashboard.tsx', 'r') as f:
    code = f.read()

# 1. Update updateStudentSubjectGrades
old_update = """  const updateStudentSubjectGrades = (subjectName: string, updatedGrades: any[]) => {
      if (!student || !onUpdateStudent) return;
      
      const newAverage = calculateSubjectAverage(updatedGrades);
      
      const updatedSubjects = student.subjects.map(sub => {
          if (sub.name === subjectName) {
              return { ...sub, average: newAverage, grades: updatedGrades };
          }
          return sub;
      });
      
      onUpdateStudent({ ...student, subjects: updatedSubjects });
  };"""

new_update = """  const updateStudentSubjectGrades = (subjectName: string, updatedGrades: any[]) => {
      if (!student || !onUpdateStudent) return;
      
      const newAverage = calculateSubjectAverage(updatedGrades);
      
      let activeSubjects = student?.trimesterData?.[selectedTrim]?.subjects;
      if (!activeSubjects && selectedTrim === '1er trim' && student?.subjects && student.subjects.length > 0) {
          activeSubjects = student.subjects;
      }
      if (!activeSubjects) {
          activeSubjects = defaultSubjects.map(s => ({...s, average: 0, grades: []}));
      }

      const updatedSubjects = activeSubjects.map(sub => {
          if (sub.name === subjectName) {
              return { ...sub, average: newAverage, grades: updatedGrades };
          }
          return sub;
      });
      
      const newTrimesterData = {
          ...(student.trimesterData || {}),
          [selectedTrim]: { subjects: updatedSubjects }
      };

      onUpdateStudent({ 
          ...student, 
          subjects: selectedTrim === '1er trim' ? updatedSubjects : student.subjects, 
          trimesterData: newTrimesterData 
      });
  };"""

if old_update in code:
    code = code.replace(old_update, new_update)
else:
    print("Could not find updateStudentSubjectGrades")

# 2. Update overallAverage
old_avg = '  const overallAverage = student?.subjects && student.subjects.length > 0 ? (student.subjects.reduce((acc, sub) => acc + (sub.average || 0), 0) / student.subjects.length).toFixed(2) : "0.00";'

new_avg = """  let activeSubjectsForAvg = student?.trimesterData?.[selectedTrim]?.subjects;
  if (!activeSubjectsForAvg && selectedTrim === '1er trim' && student?.subjects && student.subjects.length > 0) {
      activeSubjectsForAvg = student.subjects;
  }
  const overallAverage = activeSubjectsForAvg && activeSubjectsForAvg.length > 0 ? (activeSubjectsForAvg.reduce((acc, sub) => acc + (sub.average || 0), 0) / activeSubjectsForAvg.length).toFixed(2) : "0.00";"""

if old_avg in code:
    code = code.replace(old_avg, new_avg)
else:
    print("Could not find overallAverage")

# 3. Update initialSubjects
old_initial = "      let initialSubjects = student?.subjects && student.subjects.length > 0 ? [...student.subjects] : defaultSubjects;"

new_initial = """      let activeSubjects = student?.trimesterData?.[selectedTrim]?.subjects;
      if (!activeSubjects && selectedTrim === '1er trim' && student?.subjects && student.subjects.length > 0) {
          activeSubjects = student.subjects;
      }
      let initialSubjects = activeSubjects && activeSubjects.length > 0 ? [...activeSubjects] : defaultSubjects.map(s => ({...s, average: 0, grades: []}));"""

if old_initial in code:
    code = code.replace(old_initial, new_initial)
else:
    print("Could not find initialSubjects")

# 4. Update SpendsChart
old_chart = "<SpendsChart data={student?.performance || []} overallAverage={overallAverage} />"
new_chart = """<SpendsChart 
                    data={student?.performance || []} 
                    overallAverage={overallAverage}
                    trimAverages={{
                        trim1: (() => {
                            let s = student?.trimesterData?.['1er trim']?.subjects || student?.subjects;
                            return s && s.length > 0 ? s.reduce((acc, sub) => acc + (sub.average || 0), 0) / s.length : 0;
                        })(),
                        trim2: (() => {
                            let s = student?.trimesterData?.['2ème trim']?.subjects;
                            return s && s.length > 0 ? s.reduce((acc, sub) => acc + (sub.average || 0), 0) / s.length : 0;
                        })(),
                        trim3: (() => {
                            let s = student?.trimesterData?.['3ème trim']?.subjects;
                            return s && s.length > 0 ? s.reduce((acc, sub) => acc + (sub.average || 0), 0) / s.length : 0;
                        })()
                    }}
                />"""

if old_chart in code:
    code = code.replace(old_chart, new_chart)
else:
    print("Could not find SpendsChart usage")

with open('components/WalletDashboard.tsx', 'w') as f:
    f.write(code)

