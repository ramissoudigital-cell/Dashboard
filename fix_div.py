with open('components/RegistrationPage.tsx', 'r') as f:
    lines = f.readlines()

# find the last 5 lines
#          </div>
#      )}
#
#    </div>
#  );
#};

for i in range(len(lines)-1, -1, -1):
    if lines[i].strip() == ')}':
        # Insert a </div> before this line
        lines.insert(i, '          </div>\n')
        break

with open('components/RegistrationPage.tsx', 'w') as f:
    f.writelines(lines)
