with open('App.tsx', 'r') as f:
    text = f.read()

text = text.replace('className="flex-1 flex flex-col relative h-full overflow-hidden w-full bg-white md:rounded-l-[2.5rem] shadow-[-10px_0_20px_-10px_rgba(0,0,0,0.1)]"', 'className="flex-1 flex flex-col relative h-full overflow-hidden w-full bg-white md:rounded-l-[2.5rem] shadow-[-10px_0_20px_-10px_rgba(0,0,0,0.1)] mt-0 ml-[13px]"')

with open('App.tsx', 'w') as f:
    f.write(text)
