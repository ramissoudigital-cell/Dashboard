import sys

content = open('components/TeachersPage.tsx').read()

start = content.find('const handlePrint = () => {')
end = content.find('};', start) + 2

new_handle_print = """const handlePrint = () => {
    window.print();
  };"""

content = content[:start] + new_handle_print + content[end:]

open('components/TeachersPage.tsx', 'w').write(content)
