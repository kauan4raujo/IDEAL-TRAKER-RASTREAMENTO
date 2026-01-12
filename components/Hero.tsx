
import React from 'react';
import { ICONS, WHATS_NUMBER } from '../constants';

interface HeroProps {
  onSelectPlan: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSelectPlan }) => {
  return (
    <header className="pt-16 pb-12 lg:pt-24 lg:pb-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold tracking-wide uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            IDEAL TRAKER RASTREAMENTO
          </div>
          
          <h2 className="text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white transition-colors">
            Segurança total para seu veículo, <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 dark:from-red-500 dark:to-red-300">com quem você confia.</span>
          </h2>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed transition-colors">
            Localização em tempo real para carros, motos, caminhões e frotas. 
            Controle tudo pelo celular com suporte especializado 24h.
          </p>
          
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button 
              onClick={onSelectPlan}
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-extrabold transition-all hover:scale-105 hover:-translate-y-1 red-glow shadow-xl shadow-red-500/40"
            >
              Ver Planos de Proteção
            </button>
            <a 
              href={`https://wa.me/${WHATS_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-2xl font-bold transition-all"
            >
              Conversar no WhatsApp
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-medium text-slate-500 dark:text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Monitoramento Web/App
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Bloqueio Remoto
            </div>
          </div>
        </div>

        <div className="relative group">
          {/* Main Car Image with Glow */}
          <div className="absolute -inset-4 bg-red-600/20 blur-[100px] rounded-[3rem] opacity-40 group-hover:opacity-60 transition-opacity" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 dark:border-white/10 shadow-2xl transition-all hover:scale-[1.01] duration-500">
            <img 
              src="https://i.postimg.cc/R07fXLcM/Gemini-Generated-Image-mo9a8nmo9a8nmo9a.png" 
              alt="Veículo Protegido Ideal Traker" 
              className="w-full h-auto object-cover"
            />
            
            {/* Overlay Info Badge */}
            <div className="absolute top-6 right-6 glass px-4 py-3 rounded-2xl border border-white/20 animate-in fade-in zoom-in duration-700 delay-300">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white">
                  <ICONS.Location />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-slate-900 dark:text-white uppercase tracking-wider">Status Atual</h4>
                  <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">Protegido • Ativo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
