import re

def update_dashboard(filepath):
    with open(filepath, 'r') as f:
        content = f.read()
    
    logic = """
  const teachers = JSON.parse(localStorage.getItem('school_db_teachers') || '[]');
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
"""
    # Insert logic right before 'return (' or 'return (' depending on where the main return is.
    # We can inject this inside the component body, after the student is initialized.
    
    if "AppreciationCard rank={studentRank}" in content:
        # replace the <AppreciationCard> and <MentionCard> with new props
        content = content.replace(
            '<AppreciationCard rank={studentRank} totalSize={totalClassSize} />',
            '<AppreciationCard rank={studentRank} totalSize={totalClassSize} canEdit={canEditAppreciation} />'
        )
        content = content.replace(
            '<MentionCard />',
            '<MentionCard canEdit={canEditAppreciation} />'
        )
        # also we need to inject the logic.
        # Find the main return (
        if filepath == "components/Dashboard.tsx":
            target = "  if (!currentStudent) {"
            content = content.replace(target, logic + '\n' + target)
        elif filepath == "components/WalletDashboard.tsx":
            target = "  if (!currentStudent) return null;"
            if target not in content:
                # WalletDashboard might use 'student' instead of 'currentStudent'
                target = "  if (!student) return null;"
                if target not in content:
                     target = "  return ("
            content = content.replace(target, logic + '\n' + target)

        with open(filepath, 'w') as f:
            f.write(content)
        print(f"Patched {filepath}")

update_dashboard('components/Dashboard.tsx')
update_dashboard('components/WalletDashboard.tsx')
