with open('components/RegistrationPage.tsx', 'r') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "const [showScheduleEditor, setShowScheduleEditor] = useState(false);" in line:
        insert_idx = i + 1
        break

lines.insert(insert_idx, """
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: showScheduleEditor } }));
    return () => {
      window.dispatchEvent(new CustomEvent('modal-state-change', { detail: { isOpen: false } }));
    };
  }, [showScheduleEditor]);
""")

with open('components/RegistrationPage.tsx', 'w') as f:
    f.writelines(lines)
