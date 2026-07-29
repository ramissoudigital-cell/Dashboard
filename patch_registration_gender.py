import re

def patch_registration():
    with open('components/RegistrationPage.tsx', 'r') as f:
        content = f.read()

    # Update state
    content = content.replace(
        "const [studentForm, setStudentForm] = useState({",
        "const [studentForm, setStudentForm] = useState({\n    gender: 'M' as 'M' | 'F',"
    )
    content = content.replace(
        "const [teacherForm, setTeacherForm] = useState({",
        "const [teacherForm, setTeacherForm] = useState({\n    gender: 'M' as 'M' | 'F',"
    )

    # Update object creation and reset
    content = content.replace(
        "assignedStatus: studentForm.assignedStatus,",
        "gender: studentForm.gender,\n      assignedStatus: studentForm.assignedStatus,"
    )
    content = content.replace(
        "setStudentForm({ firstName: '', lastName: '', class: '', birthDate: '', matricule: `2024-${Math.floor(1000 + Math.random() * 9000)}`, parentPhone: '', assignedStatus: 'affecte' });",
        "setStudentForm({ gender: 'M', firstName: '', lastName: '', class: '', birthDate: '', matricule: `2024-${Math.floor(1000 + Math.random() * 9000)}`, parentPhone: '', assignedStatus: 'affecte' });"
    )
    content = content.replace(
        "email: teacherForm.email,",
        "email: teacherForm.email,\n      gender: teacherForm.gender,"
    )
    content = content.replace(
        "setTeacherForm({ firstName: '', lastName: '', subject: '', email: '' });",
        "setTeacherForm({ gender: 'M', firstName: '', lastName: '', subject: '', email: '' });"
    )

    # Insert Gender selection field after Nom
    gender_field = """                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Sexe</label>
                        <CustomSelect 
                            value={activeTab === 'student' ? studentForm.gender : teacherForm.gender}
                            onChange={(value) => activeTab === 'student' ? setStudentForm({...studentForm, gender: value as 'M' | 'F'}) : setTeacherForm({...teacherForm, gender: value as 'M' | 'F'})}
                            placeholder="Sélectionner"
                            items={[
                                { label: "Masculin (M)", value: "M" },
                                { label: "Féminin (F)", value: "F" }
                            ]}
                        />
                    </div>
"""
    content = content.replace(
        "                    </div>\n                </div>\n\n                {activeTab === 'student' ? (",
        gender_field + "                </div>\n\n                {activeTab === 'student' ? ("
    )
    
    # Show it in preview card
    preview_update = """                    <h2 className="text-2xl font-bold text-center leading-tight">
                        {(activeTab === 'student' ? studentForm.firstName : teacherForm.firstName) || 'Prénom'} <br/>
                        {(activeTab === 'student' ? studentForm.lastName : teacherForm.lastName) || 'Nom'}
                    </h2>
                    <p className="text-sky-100 mt-2 font-medium bg-white/20 px-4 py-1 rounded-full text-sm">
                        Sexe: {activeTab === 'student' ? studentForm.gender : teacherForm.gender} | {activeTab === 'student' ? (studentForm.class || 'Classe ???') : (teacherForm.subject || 'Matière ???')}
                    </p>"""
    
    # We replace:
    old_preview = """                    <h2 className="text-2xl font-bold text-center leading-tight">
                        {(activeTab === 'student' ? studentForm.firstName : teacherForm.firstName) || 'Prénom'} <br/>
                        {(activeTab === 'student' ? studentForm.lastName : teacherForm.lastName) || 'Nom'}
                    </h2>
                    <p className="text-sky-100 mt-2 font-medium bg-white/20 px-4 py-1 rounded-full text-sm">
                        {activeTab === 'student' ? (studentForm.class || 'Classe ???') : (teacherForm.subject || 'Matière ???')}
                    </p>"""
    content = content.replace(old_preview, preview_update)

    with open('components/RegistrationPage.tsx', 'w') as f:
        f.write(content)

patch_registration()
