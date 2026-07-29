import re

with open('src/screens/MyAccountSettingsView.tsx', 'r') as f:
    content = f.read()

# Update the display of role
old_role_display = """{userProfile?.role === "client" ? "Client" : "Prestataire"}"""
new_role_display = """{userProfile?.role === "client" ? "Client" : userProfile?.role === "directeur" ? "Directeur" : "Prestataire"}"""
content = content.replace(old_role_display, new_role_display)

old_role_display2 = """{userProfile?.role === 'client' ? "🚀 Client / Recruteur" : "💼 Prestataire / Expert"}"""
new_role_display2 = """{userProfile?.role === 'client' ? "🚀 Client / Recruteur" : userProfile?.role === 'directeur' ? "🎓 Directeur Scolaire" : "💼 Prestataire / Expert"}"""
content = content.replace(old_role_display2, new_role_display2)

with open('src/screens/MyAccountSettingsView.tsx', 'w') as f:
    f.write(content)

