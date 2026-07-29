with open('components/MentionCard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    'export const MentionCard: React.FC = () => {',
    'interface MentionCardProps { canEdit?: boolean; }\nexport const MentionCard: React.FC<MentionCardProps> = ({ canEdit = true }) => {'
)

content = content.replace(
    'onChange={() => toggleDistinction(dist)}',
    'onChange={() => canEdit && toggleDistinction(dist)}'
)
content = content.replace(
    'onChange={() => toggleSanction(sanc)}',
    'onChange={() => canEdit && toggleSanction(sanc)}'
)

# make cursor default when not canEdit
content = content.replace(
    'className="flex items-center gap-2 cursor-pointer group select-none"',
    'className={`flex items-center gap-2 select-none ${canEdit ? "cursor-pointer group" : "opacity-80"}`}'
)

with open('components/MentionCard.tsx', 'w') as f:
    f.write(content)
print("done")
