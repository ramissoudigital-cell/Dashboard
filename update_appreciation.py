import re

with open('components/AppreciationCard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    'interface AppreciationCardProps {\n    rank: number;\n    totalSize: number;\n}',
    'interface AppreciationCardProps {\n    rank: number;\n    totalSize: number;\n    canEdit?: boolean;\n}'
)
content = content.replace(
    'export const AppreciationCard: React.FC<AppreciationCardProps> = ({ rank, totalSize }) => {',
    'export const AppreciationCard: React.FC<AppreciationCardProps> = ({ rank, totalSize, canEdit = true }) => {'
)

# make buttons clickable only if canEdit
content = content.replace(
    'onClick={() => setSelectedAppreciation(app.label)}',
    'onClick={() => canEdit && setSelectedAppreciation(app.label)}'
)
# change hover class based on canEdit
content = content.replace(
    'className={`transition-all hover:scale-110 ${isSelected ? app.color : \'text-slate-400 hover:text-slate-600\'}`}',
    'className={`transition-all ${canEdit ? "cursor-pointer hover:scale-110" : "cursor-default opacity-80"} ${isSelected ? app.color : \'text-slate-400\'} ${canEdit && !isSelected ? \'hover:text-slate-600\' : \'\'}`}'
)

# for signature section
content = content.replace(
    '{!isSigned ? (',
    '{(!isSigned && canEdit) ? ('
)

# when signed, if canEdit we can click to unsign
content = content.replace(
    'onClick={() => setIsSigned(false)}',
    'onClick={() => canEdit && setIsSigned(false)}'
)

# if not signed and not canEdit, just show a placeholder
content = content.replace(
    '{(!isSigned && canEdit) ? (',
    '{!isSigned ? (\n                    canEdit ? ('
)

# We need to do this carefully.
