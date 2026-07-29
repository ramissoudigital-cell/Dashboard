with open('components/LoginPage.tsx', 'r') as f:
    text = f.read()

text = text.replace('className="min-h-screen w-full bg-[#B0D9FD] md:bg-[#0b0a0a] flex flex-col md:flex-row p-0 md:p-6 gap-0 md:gap-6 font-[\'Plus_Jakarta_Sans\',sans-serif] relative overflow-y-auto"',
                    'className="min-h-screen w-full bg-[#B0D9FD] md:bg-[#0b0a0a] flex flex-col md:flex-row p-0 md:p-6 gap-0 md:gap-6 font-[\'Plus_Jakarta_Sans\',sans-serif] relative"')
with open('components/LoginPage.tsx', 'w') as f:
    f.write(text)
