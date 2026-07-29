# Fix Dashboard.tsx
with open('components/Dashboard.tsx', 'r') as f:
    content = f.read()

# Check if canEditAppreciation is defined in Dashboard.tsx
if "const canEditAppreciation =" not in content:
    target = "  if (!currentStudent) return <div>Chargement...</div>;"
    replacement = """  const teachers = JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
  let isPrincipalForClass = false;
  if (currentUser?.role === 'teacher') {
      const teacherProfile = teachers.find((t: any) => 
         t.id == currentUser.id || (t.name && currentUser.name && t.name.toLowerCase() === currentUser.name.toLowerCase())
      );
      if (teacherProfile?.isPrincipal && teacherProfile.principalClasses?.includes(currentStudent?.class)) {
          isPrincipalForClass = true;
      }
  }
  const canEditAppreciation = currentUser?.accessLevel === 5 || currentUser?.accessLevel === 2 || isPrincipalForClass;

  if (!currentStudent) return <div>Chargement...</div>;"""
    content = content.replace(target, replacement)
    with open('components/Dashboard.tsx', 'w') as f:
        f.write(content)
    print("Fixed Dashboard.tsx")

# Fix WalletDashboard.tsx
with open('components/WalletDashboard.tsx', 'r') as f:
    w_content = f.read()

bad_chunk = """                const teachers = JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
  let isPrincipalForClass = false;
  if (currentUser?.role === 'teacher') {
      const teacherProfile = teachers.find((t: any) => 
          t.id == currentUser.id || t.name.toLowerCase() === currentUser.name.toLowerCase()
      );
      if (teacherProfile?.isPrincipal && teacherProfile.principalClasses?.includes(currentStudent?.class || student?.class)) {
          isPrincipalForClass = true;
      }
  }
  const canEditAppreciation = currentUser?.accessLevel === 5 || currentUser?.accessLevel === 2 || isPrincipalForClass;
  return ("""

if bad_chunk in w_content:
    w_content = w_content.replace(bad_chunk, "return (")
    with open('components/WalletDashboard.tsx', 'w') as f:
        f.write(w_content)
    print("Fixed WalletDashboard.tsx bad chunk")

