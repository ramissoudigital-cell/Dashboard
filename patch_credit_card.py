import re

def update_credit_card():
    with open('components/CreditCard.tsx', 'r') as f:
        content = f.read()

    # Update Student Photo section
    new_photo_section = """            {/* Student Photo */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/40 text-2xl font-black shadow-sm">
                    {student.gender || 'M'}
                </div>
                <div className="w-16 h-16 rounded-full border-2 border-white/60 overflow-hidden shadow-sm bg-white/20 backdrop-blur-sm shrink-0">
                    <img src={student.photoUrl} alt={student.name} className="w-full h-full object-cover" />
                </div>
            </div>"""
    
    old_photo_section = """            {/* Student Photo */}
            <div className="w-16 h-16 rounded-full border-2 border-white/60 overflow-hidden shadow-sm bg-white/20 backdrop-blur-sm shrink-0">
                <img src={student.photoUrl} alt={student.name} className="w-full h-full object-cover" />
            </div>"""
            
    content = content.replace(old_photo_section, new_photo_section)

    with open('components/CreditCard.tsx', 'w') as f:
        f.write(content)

update_credit_card()
