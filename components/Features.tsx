
import React from 'react';
import { ICONS } from '../constants';

const FEATURE_LIST = [
  {
    icon: <ICONS.Location />,
    title: "Localização 24h",
    description: "Saiba exatamente onde seu veículo está a qualquer momento, via GPS."
  },
  {
    icon: <ICONS.Zap />,
    title: "Alertas de Ignição",
    description: "Receba notificações instantâneas toda vez que o veículo for ligado."
  },
  {
    icon: <ICONS.Lock />,
    title: "Bloqueio Remoto",
    description: "Imobilize o veículo pelo aplicativo em casos de emergência ou roubo."
  },
  {
    icon: <ICONS.Smartphone />,
    title: "App Moderno",
    description: "Interface intuitiva para você controlar tudo na palma da mão."
  },
  {
    icon: <ICONS.Shield />,
    title: "Assistência 24h",
    description: "Conte com nosso suporte 0800 em qualquer lugar do Brasil."
  },
  {
    icon: <ICONS.Message />,
    title: "Cercas Virtuais",
    description: "Defina áreas seguras e seja avisado se o veículo sair do perímetro."
  }
];

const Features: React.FC = () => {
  return (
    <section id="beneficios" className="py-20 border-t border-slate-200 dark:border-white/5">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Tecnologia que protege seu patrimônio</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Recursos avançados para monitoramento individual ou gestão de frotas empresarial.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURE_LIST.map((feat, idx) => (
          <div key={idx} className="glass p-8 rounded-3xl group hover:border-red-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 mb-6 group-hover:scale-110 transition-transform">
              {feat.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feat.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{feat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
