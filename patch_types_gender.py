import re

def update_types():
    with open('types.ts', 'r') as f:
        content = f.read()

    # Add to Student
    content = content.replace("  birthDate: string;\n  absences: number;", "  birthDate: string;\n  gender?: 'M' | 'F';\n  absences: number;")
    # Add to Teacher
    content = content.replace("  name: string;\n  subject: string;", "  name: string;\n  gender?: 'M' | 'F';\n  subject: string;")
    # Add to User
    content = content.replace("  birthDate?: string;\n  assignedClass?: string;", "  birthDate?: string;\n  gender?: 'M' | 'F';\n  assignedClass?: string;")

    with open('types.ts', 'w') as f:
        f.write(content)

update_types()
