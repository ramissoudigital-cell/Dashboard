const fs = require('fs');
let code = fs.readFileSync('components/ConseilEnseignementPage.tsx', 'utf-8');

// 1. Add editingMeetingId state
code = code.replace(
  "const [showAddMeetingModal, setShowAddMeetingModal] = useState(false);",
  "const [showAddMeetingModal, setShowAddMeetingModal] = useState(false);\n  const [editingMeetingId, setEditingMeetingId] = useState<string | null>(null);"
);

// 2. Modify handleAddMeetingSubmit
code = code.replace(
  /const handleAddMeetingSubmit = \(e: React.FormEvent\) => \{[\s\S]*?setNewMeeting\(\{/,
`const handleAddMeetingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubject || !newMeeting.title.trim()) return;

    if (editingMeetingId) {
      setMeetings(prev => prev.map(m => m.id === editingMeetingId ? {
        ...m,
        title: newMeeting.title.trim(),
        date: newMeeting.date || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
        time: newMeeting.time,
        location: newMeeting.location,
        status: newMeeting.decisions.trim() ? 'terminee' as const : 'planifiee' as const,
        agenda: newMeeting.agenda.trim(),
        decisions: newMeeting.decisions.trim() || undefined,
      } : m));
    } else {
      const created: MeetingCE = {
        id: \`ce-m-\${Date.now()}\`,
        subject: selectedSubject,
        title: newMeeting.title.trim(),
        date: newMeeting.date || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
        time: newMeeting.time,
        location: newMeeting.location,
        status: newMeeting.decisions.trim() ? 'terminee' : 'planifiee',
        agenda: newMeeting.agenda.trim(),
        decisions: newMeeting.decisions.trim() || undefined,
        attendeesCount: (teachersBySubject[selectedSubject] || []).length
      };
      setMeetings(prev => [created, ...prev]);
    }
    setShowAddMeetingModal(false);
    setEditingMeetingId(null);
    setNewMeeting({`
);

// 3. Update the modal title and Add a close handler
code = code.replace(
  /onClick=\{\(\) => setShowAddMeetingModal\(false\)\}/g,
  "onClick={() => { setShowAddMeetingModal(false); setEditingMeetingId(null); setNewMeeting({title:'', date:'', time:'', location:'Salle des Professeurs 1', agenda:'', decisions:''}); }}"
);

code = code.replace(
  "Planifier un Conseil d'Enseignement",
  "{editingMeetingId ? 'Éditer le Conseil' : 'Planifier un Conseil'}"
);

// 4. Add "Éditer" and "Publier (Annonce)" buttons for PVs
const actionsReplacement = `                        </div>
                      </div>
                    </div>
                    {canEdit && (
                      <div className="flex sm:flex-col gap-2 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                        <button
                          onClick={() => {
                            setEditingMeetingId(meeting.id);
                            setNewMeeting({
                              title: meeting.title,
                              date: meeting.date,
                              time: meeting.time,
                              location: meeting.location,
                              agenda: meeting.agenda,
                              decisions: meeting.decisions || ''
                            });
                            setShowAddMeetingModal(true);
                          }}
                          className="flex-1 sm:flex-none px-3 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                        >
                          Éditer
                        </button>
                        {meeting.status === 'terminee' && (
                          <button
                            onClick={() => {
                              const savedAnnonces = localStorage.getItem('school_db_announcements');
                              let annonces = [];
                              try { if(savedAnnonces) annonces = JSON.parse(savedAnnonces); } catch(e) {}
                              const newAnnonce = {
                                id: \`a-\${Date.now()}\`,
                                title: \`PV Validé : \${meeting.title}\`,
                                category: 'reunion',
                                date: new Date().toLocaleDateString('fr-FR'),
                                targetAudience: 'Tous les professeurs',
                                description: \`**Ordre du jour:** \${meeting.agenda}\\n\\n**Décisions:** \${meeting.decisions}\`,
                                isPinned: false
                              };
                              annonces = [newAnnonce, ...annonces];
                              localStorage.setItem('school_db_announcements', JSON.stringify(annonces));
                              alert('Le PV a été publié dans les Annonces !');
                            }}
                            className="flex-1 sm:flex-none px-3 py-2 bg-sky-100 text-sky-700 hover:bg-sky-200 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            Publier
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}`;

code = code.replace(
  /                        <\/div>\n                      <\/div>\n                    <\/div>\n                  <\/div>\n                \)\)}/g,
  actionsReplacement
);

fs.writeFileSync('components/ConseilEnseignementPage.tsx', code);
