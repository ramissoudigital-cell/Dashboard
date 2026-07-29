import re

with open('App.tsx', 'r') as f:
    content = f.read()

old_block = """          return parsed.map((s: any) => ({
              ...s,
              performance: (s.performance || []).map((p: any) => ({ ...p, studentScore: 0, classAverage: 0 })),
              subjects: (s.subjects || []).map((sub: any) => {
                  let filteredGrades = sub.grades;
                  if (Array.isArray(filteredGrades)) {
                      filteredGrades = filteredGrades.filter((g: any) => typeof g.id === 'string');
                  }
                  return { ...sub, average: 0, grades: filteredGrades };
              })
          }));"""

new_block = """          return parsed.map((s: any) => ({
              ...s,
              subjects: (s.subjects || []).map((sub: any) => {
                  let filteredGrades = sub.grades;
                  if (Array.isArray(filteredGrades)) {
                      filteredGrades = filteredGrades.filter((g: any) => typeof g.id === 'string');
                  }
                  return { ...sub, grades: filteredGrades };
              })
          }));"""

content = content.replace(old_block, new_block)

with open('App.tsx', 'w') as f:
    f.write(content)
