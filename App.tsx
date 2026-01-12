
import React, { useState, useEffect } from 'react';
import { WHATS_NUMBER, ICONS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import PlansSection from './components/PlansSection';
import ContactForm from './components/ContactForm';
import AIChatAssistant from './components/AIChatAssistant';

type TabType = 'home' | 'plans';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const navigateToPlans = () => {
    setActiveTab('plans');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 transition-colors duration-300 bg-slate-50 dark:bg-[#070708]">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-600/10 dark:bg-red-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-red-600/5 dark:bg-red-600/5 blur-[120px] rounded-full" />
      </div>

      <Navbar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
      />
      
      <main className="container mx-auto px-4 md:px-6">
        {/* ABA INICIAL */}
        {activeTab === 'home' && (
          <div className="animate-in fade-in duration-500 fill-mode-both">
            <Hero onSelectPlan={navigateToPlans} />
            <Features />
            
            {/* Seção de Localização integrada na Home */}
            <section id="contato" className="py-20 border-t border-slate-200 dark:border-white/5">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors">Estamos prontos para te atender</h3>
                  <p className="text-slate-600 dark:text-slate-400">Proteja seu veículo hoje mesmo com quem entende de rastreamento em Macaé e região.</p>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="glass p-5 rounded-2xl flex items-center gap-4 border border-slate-200 dark:border-white/10 hover:border-red-500/30 transition-colors">
                      <div className="text-red-500 bg-red-500/10 p-2 rounded-lg">
                        <ICONS.Smartphone />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500">WhatsApp</p>
                        <a href={`https://wa.me/${WHATS_NUMBER}`} className="font-semibold hover:text-red-400 transition-colors">(22) 99931-4743</a>
                      </div>
                    </div>
                    <div className="glass p-5 rounded-2xl flex items-center gap-4 border border-slate-200 dark:border-white/10 hover:border-red-500/30 transition-colors">
                      <div className="text-red-500 bg-red-500/10 p-2 rounded-lg">
                        <ICONS.Shield />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500">SUPORTE 24H</p>
                        <p className="font-semibold text-emerald-600 dark:text-emerald-400 transition-colors">SUPORTE EMERGENCIAL 24H</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-slate-500 uppercase ml-4 tracking-widest">Localização</p>
                  <div className="rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-white/10 aspect-video shadow-2xl glass p-2">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3688.635357280123!2d-41.8114675!3d-22.4050999!2m3!1f0!2f0!3f0!3m2!i1024!2i768!4f13.1!3m3!1m2!1s0x96311eac26989f%3A0x8c6b4c4355eb4bdd!2sIdeal%20tracker%20rastreamento%20de%20veiculos!5e0!3m2!1spt-BR!2sbr!4v1768159872866!5m2!1spt-BR!2sbr"
                      className="w-full h-full border-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all rounded-[2rem]"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      title="Mapa IDEAL TRAKER"
                    ></iframe>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ABA CONTRATAÇÃO (STEPPER) */}
        {activeTab === 'plans' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both pb-24">
            <PlansSection />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-white/5 py-12 bg-slate-100/50 dark:bg-transparent transition-colors">
        <div className="container mx-auto px-4 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <img src="https://i.postimg.cc/MHHHS6RH/Whats-App-Image-2026-01-11-at-16-21-04.jpg" alt="Logo" className="w-10 h-10 rounded-lg grayscale opacity-50" />
            <div>
              <h4 className="font-bold text-lg text-slate-900 dark:text-white transition-colors">IDEAL TRAKER RASTREAMENTO</h4>
              <p className="text-slate-500 text-sm mt-1">Macaé/RJ e Região • (22) 99931-4743</p>
            </div>
          </div>
          <div className="text-sm text-slate-500">
            <div className="flex gap-4 justify-center md:justify-end mb-2">
              <button onClick={navigateToHome} className="hover:text-red-500 transition-colors">Início</button>
              <button onClick={navigateToPlans} className="hover:text-red-500 transition-colors">Planos</button>
            </div>
            <p>&copy; {new Date().getFullYear()} IDEAL TRAKER. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <AIChatAssistant />
    </div>
  );
};

export default App;
