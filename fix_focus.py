with open('components/ClassesPage.tsx', 'r') as f:
    text = f.read()

text = text.replace('className="flex flex-col gap-6 mb-8 shrink-0 px-6 md:px-0"', 'className="flex flex-col gap-6 mb-8 shrink-0 px-6 md:px-0 ml-[13px] mt-0"')

with open('components/ClassesPage.tsx', 'w') as f:
    f.write(text)
