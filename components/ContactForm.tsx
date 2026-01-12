
import React, { useState, useEffect } from 'react';
import { WHATS_NUMBER } from '../constants';

interface ContactFormProps {
  selectedPlan: string;
  onSelectPlan: (p: string) => void;
  selectedVehicle: string;
  onSelectVehicle: (v: string) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ selectedPlan, onSelectPlan, selectedVehicle, onSelectVehicle }) => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    obs: ''
  });

  useEffect(() => {
    // Focus on name input when step loads
    const nameInput = document.getElementById('nome');
    if (nameInput) nameInput.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Olá! Quero contratar o rastreamento da *IDEAL TRAKER*.\n\n*Plano:* ${selectedPlan || "Não selecionado"}\n*Veículo:* ${selectedVehicle || "Não informado"}\n\n*Nome:* ${formData.nome}\n*Telefone:* ${formData.telefone}\n*E-mail:* ${formData.email}\n${formData.obs ? `\n*Observações:* ${formData.obs}` : ""}\n\nQuero finalizar a contratação agora.`;
    
    const url = `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div id="formulario" className="glass p-8 md:p-12 rounded-[3rem] border border-slate-200 dark:border-white/10 shadow-2xl transition-all duration-300">
      <div className="mb-10 text-center sm:text-left">
        <h2 className="text-3xl font-black mb-3 text-slate-900 dark:text-white uppercase tracking-tight">Finalize seu Pedido</h2>
        <p className="text-slate-600 dark:text-slate-400 font-medium">Os campos de veículo e plano já foram preenchidos conforme sua escolha.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-500 uppercase ml-1 tracking-widest">Nome Completo</label>
            <input 
              id="nome"
              required
              type="text"
              placeholder="Ex: João Silva"
              className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-4 text-base focus:outline-none focus:border-red-500/50 transition-all text-slate-900 dark:text-white font-bold"
              value={formData.nome}
              onChange={e => setFormData({...formData, nome: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-500 uppercase ml-1 tracking-widest">Telefone / WhatsApp</label>
            <input 
              required
              type="tel"
              placeholder="(22) 99999-9999"
              className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-4 text-base focus:outline-none focus:border-red-500/50 transition-all text-slate-900 dark:text-white font-bold"
              value={formData.telefone}
              onChange={e => setFormData({...formData, telefone: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-slate-500 uppercase ml-1 tracking-widest">E-mail</label>
          <input 
            required
            type="email"
            placeholder="seuemail@exemplo.com"
            className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-4 text-base focus:outline-none focus:border-red-500/50 transition-all text-slate-900 dark:text-white font-bold"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-red-600 dark:text-red-500 uppercase ml-1 tracking-widest flex items-center gap-1">
              Veículo Selecionado
            </label>
            <input 
              readOnly
              className="w-full bg-red-600/5 border border-red-500/30 rounded-2xl px-6 py-4 text-base text-slate-900 dark:text-white font-black uppercase tracking-widest cursor-not-allowed"
              value={selectedVehicle}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-red-600 dark:text-red-500 uppercase ml-1 tracking-widest flex items-center gap-1">
              Plano Escolhido
            </label>
            <input 
              readOnly
              className="w-full bg-red-600/5 border border-red-500/30 rounded-2xl px-6 py-4 text-sm text-slate-900 dark:text-white font-black tracking-tight cursor-not-allowed"
              value={selectedPlan}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-slate-500 uppercase ml-1 tracking-widest">Observações (opcional)</label>
          <textarea 
            placeholder="Ex: Preciso instalar amanhã / Tenho 2 veículos..."
            className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-4 text-base focus:outline-none focus:border-red-500/50 transition-all min-h-[120px] text-slate-900 dark:text-white font-bold"
            value={formData.obs}
            onChange={e => setFormData({...formData, obs: e.target.value})}
          />
        </div>

        <div className="pt-4">
          <button 
            type="submit"
            className="w-full py-6 bg-red-600 hover:bg-red-700 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98] red-glow text-xl shadow-2xl shadow-red-500/40"
          >
            Enviar Solicitação no WhatsApp
          </button>
        </div>

        <p className="text-[11px] text-center text-slate-500 mt-6 px-4 font-black uppercase tracking-[0.2em] opacity-60">
          Atendimento 100% Humano • Macaé e Região
        </p>
      </form>
    </div>
  );
};

export default ContactForm;
