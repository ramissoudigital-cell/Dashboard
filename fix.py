import re
with open('/app/applet/components/WalletDashboard.tsx', 'r') as f:
    content = f.read()

# count occurrences of const subjects
matches = list(re.finditer(r"const subjects = \[", content))
if len(matches) > 1:
    print(f"Found {len(matches)} occurrences. Fixing...")
    # Find the first one and remove it up to the ];
    # Actually just remove the second one.
    first_idx = matches[0].start()
    second_idx = matches[1].start()
    
    # remove the second one:
    # it looks like:
    #   const subjects = [
    #     { name: 'Mathématiques', ... },
    #     ...
    #   ];
    end_of_second = content.find("];", second_idx) + 2
    content = content[:second_idx] + content[end_of_second:]
    
    with open('/app/applet/components/WalletDashboard.tsx', 'w') as f:
        f.write(content)
else:
    print("Only 1 occurrence.")
