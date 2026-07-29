with open('App.tsx', 'r') as f:
    text = f.read()

text = text.replace('className="h-screen w-screen overflow-hidden"', 'className="min-h-screen w-full"')

with open('App.tsx', 'w') as f:
    f.write(text)
