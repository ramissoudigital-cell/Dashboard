with open('App.tsx', 'r') as f:
    text = f.read()

text = text.replace('mt-0 ml-[13px]', '')

with open('App.tsx', 'w') as f:
    f.write(text)
