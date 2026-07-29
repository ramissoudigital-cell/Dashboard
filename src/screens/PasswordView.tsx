import React, { useState } from 'react';
import { ChevronLeft, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface PasswordViewProps {
  onBack: () => void;
}

export const PasswordView: React.FC<PasswordViewProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to save password or handle validation
    if (formData.newPassword !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }
    // Simulate successful save
    onBack();
  };

  return (
    <div className="absolute inset-0 z-[100] h-full bg-gradient-to-b from-sky-200 via-cyan-100 to-sky-200 overflow-y-auto hide-scrollbar pb-12">
      {/* Header */}
      <div className="pt-14 px-6 flex items-center justify-between relative mb-8">
        <button 
          onClick={onBack}
          className="w-10 h-10 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/80 transition-colors z-10"
        >
          <ChevronLeft size={22} className="text-gray-800" />
        </button>
        <h1 className="text-[20px] font-bold text-gray-900 tracking-tight absolute left-0 right-0 text-center">Mot de passe</h1>
        <div className="w-10 z-10"></div> {/* Spacer for centering */}
      </div>

      <div className="px-5 flex flex-col gap-6 items-center">
        <form onSubmit={handleSubmit} className="w-full bg-white/60 backdrop-blur-md rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
          <div className="flex flex-col gap-5">
            <InputField 
              icon={<Lock size={18} />} 
              label="Mot de passe actuel" 
              name="oldPassword" 
              type="password"
              value={formData.oldPassword} 
              onChange={handleChange} 
            />
            <div className="h-[1px] bg-gray-100/50"></div>
            <InputField 
              icon={<Lock size={18} />} 
              label="Nouveau mot de passe" 
              name="newPassword" 
              type="password"
              value={formData.newPassword} 
              onChange={handleChange} 
            />
            <div className="h-[1px] bg-gray-100/50"></div>
            <InputField 
              icon={<Lock size={18} />} 
              label="Confirmer le nouveau" 
              name="confirmPassword" 
              type="password"
              value={formData.confirmPassword} 
              onChange={handleChange} 
            />
          </div>
          
          <button type="submit" className="w-full mt-8 py-4 bg-sky-500 hover:bg-sky-600 rounded-full text-white font-bold tracking-wide shadow-lg shadow-sky-500/30 transition-all active:scale-[0.98]">
            Mettre à jour
          </button>
        </form>
      </div>
    </div>
  );
};

const InputField = ({ icon, label, name, type = 'text', value, onChange }: any) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider pl-1">{label}</label>
      <div className="flex items-center gap-3">
        <div className="text-gray-400 w-5 flex justify-center">
          {icon}
        </div>
        <input 
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder="••••••••"
          required
          className="flex-1 bg-transparent text-[15px] font-semibold text-gray-800 placeholder-gray-300 focus:outline-none"
        />
      </div>
    </div>
  );
};
