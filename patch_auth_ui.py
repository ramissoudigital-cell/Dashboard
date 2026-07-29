import re

with open('src/screens/AuthView.tsx', 'r') as f:
    content = f.read()

old_ui = """              {role === 'client' ? (
                <>
                  <div className="w-2 h-2 bg-[#4A90E2] rounded-full animate-ping" />
                  <User size={13.5} className="text-[#4A90E2]" strokeWidth={2.5} />
                  <span className="text-[12px] font-extrabold text-[#4A90E2] group-hover:text-[#357ABD]">
                    Espace CLIENT
                  </span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                  <Briefcase size={13.5} className="text-emerald-500" strokeWidth={2.5} />
                  <span className="text-[12px] font-extrabold text-emerald-600 group-hover:text-emerald-700">
                    Espace PRESTATAIRE
                  </span>
                </>
              )}"""

new_ui = """              {role === 'client' ? (
                <>
                  <div className="w-2 h-2 bg-[#4A90E2] rounded-full animate-ping" />
                  <User size={13.5} className="text-[#4A90E2]" strokeWidth={2.5} />
                  <span className="text-[12px] font-extrabold text-[#4A90E2] group-hover:text-[#357ABD]">
                    Espace CLIENT
                  </span>
                </>
              ) : role === 'freelancer' ? (
                <>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                  <Briefcase size={13.5} className="text-emerald-500" strokeWidth={2.5} />
                  <span className="text-[12px] font-extrabold text-emerald-600 group-hover:text-emerald-700">
                    Espace PRESTATAIRE
                  </span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-ping" />
                  <User size={13.5} className="text-amber-500" strokeWidth={2.5} />
                  <span className="text-[12px] font-extrabold text-amber-600 group-hover:text-amber-700">
                    Espace DIRECTEUR
                  </span>
                </>
              )}"""

content = content.replace(old_ui, new_ui)

# Also fix the role assignment when registering
old_role_assign = """      role: role === 'client' ? 'client' : 'freelancer',"""
new_role_assign = """      role: role,"""
content = content.replace(old_role_assign, new_role_assign)


# Fix preset tags
old_tags = """  const presetTags = role === 'client' 
    ? ["Gestion de projet", "Rédaction", "UI/UX Design", "Développement", "Marketing", "Consulting"] 
    : ["Développement Web", "Logo Design", "Copywriting", "Création de Contenu", "SEO", "Montage Vidéo"];"""
new_tags = """  const presetTags = role === 'client' 
    ? ["Gestion de projet", "Rédaction", "UI/UX Design", "Développement", "Marketing", "Consulting"] 
    : role === 'directeur' ? ["Administration", "Gestion Scolaire", "Finances", "Ressources Humaines", "Pédagogie"] : ["Développement Web", "Logo Design", "Copywriting", "Création de Contenu", "SEO", "Montage Vidéo"];"""
content = content.replace(old_tags, new_tags)

with open('src/screens/AuthView.tsx', 'w') as f:
    f.write(content)

