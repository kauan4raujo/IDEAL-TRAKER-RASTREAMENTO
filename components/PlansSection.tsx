
import React, { useState, useEffect } from 'react';
import { ICONS, NEW_PLANS_DATA } from '../constants';
import ContactForm from './ContactForm';

type Step = 'vehicle' | 'plans' | 'form';

const PlansSection: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>('vehicle');
  const [selectedVehicle, setSelectedVehicle] = useState<'Carro' | 'Moto' | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>('');

  const handleSelectVehicle = (v: 'Carro' | 'Moto') => {
    setSelectedVehicle(v);
    setSelectedPlan(''); // Reset plan if vehicle changes
    setCurrentStep('plans');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPlan = (planString: string) => {
    setSelectedPlan(planString);
    setCurrentStep('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (currentStep === 'form') setCurrentStep('plans');
    else if (currentStep === 'plans') setCurrentStep('vehicle');
  };

  const plans = selectedVehicle ? NEW_PLANS_DATA[selectedVehicle] : [];

  return (
    <div className="max-w-6xl mx-auto py-12">
      {/* Header CTA */}
      <div className="text-center mb-12 space-y-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white transition-colors">
          Escolha seu veículo e contrate em 1 minuto
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-lg transition-colors leading-relaxed">
          Selecione o veículo, escolha o plano e preencha seus dados — nossa equipe chama no WhatsApp para finalizar.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex justify-center items-center gap-4 mb-16 px-4">
        {[
          { id: 'vehicle', label: '1) Veículo', icon: <ICONS.Car /> },
          { id: 'plans', label: '2) Plano', icon: <ICONS.Zap /> },
          { id: 'form', label: '3) Dados', icon: <ICONS.Shield /> }
        ].map((s, i) => {
          const isActive = currentStep === s.id;
          const isDone = (currentStep === 'plans' && s.id === 'vehicle') || (currentStep === 'form' && (s.id === 'vehicle' || s.id === 'plans'));
          
          return (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-2 group">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isActive ? 'bg-red-600 border-red-600 text-white shadow-lg red-glow scale-110' : 
                  isDone ? 'bg-emerald-500 border-emerald-500 text-white' : 
                  'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400'
                }`}>
                  {isDone ? <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> : <div className="scale-75">{s.icon}</div>}
                </div>
                <span className={`text-[10px] uppercase font-black tracking-widest ${isActive ? 'text-red-600' : isDone ? 'text-emerald-500' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
              {i < 2 && (
                <div className={`h-[2px] w-8 sm:w-16 rounded-full transition-colors duration-500 ${isDone ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-white/10'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="relative min-h-[400px]">
        
        {/* Step 1: Vehicle */}
        {currentStep === 'vehicle' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 flex flex-wrap justify-center gap-8 px-4">
            <button
              onClick={() => handleSelectVehicle('Carro')}
              className={`group flex flex-col items-center gap-6 p-12 rounded-[3rem] border-2 transition-all duration-500 w-full sm:w-72 relative ${
                selectedVehicle === 'Carro'
                  ? 'bg-red-600 border-red-600 text-white shadow-2xl red-glow scale-105'
                  : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:border-red-500/50'
              }`}
            >
              <div className={`${selectedVehicle === 'Carro' ? 'text-white' : 'text-red-500 group-hover:scale-110 transition-transform duration-500'}`}>
                <ICONS.Car />
              </div>
              <span className="text-3xl font-black uppercase tracking-[0.2em]">Carro</span>
              {selectedVehicle === 'Carro' && (
                <div className="absolute top-6 right-6 bg-white text-red-600 rounded-full p-1.5 shadow-xl animate-in zoom-in duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
              )}
            </button>

            <button
              onClick={() => handleSelectVehicle('Moto')}
              className={`group flex flex-col items-center gap-6 p-12 rounded-[3rem] border-2 transition-all duration-500 w-full sm:w-72 relative ${
                selectedVehicle === 'Moto'
                  ? 'bg-red-600 border-red-600 text-white shadow-2xl red-glow scale-105'
                  : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:border-red-500/50'
              }`}
            >
              <div className={`${selectedVehicle === 'Moto' ? 'text-white' : 'text-red-500 group-hover:scale-110 transition-transform duration-500'}`}>
                <ICONS.Motorcycle />
              </div>
              <span className="text-3xl font-black uppercase tracking-[0.2em]">Moto</span>
              {selectedVehicle === 'Moto' && (
                <div className="absolute top-6 right-6 bg-white text-red-600 rounded-full p-1.5 shadow-xl animate-in zoom-in duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
              )}
            </button>
          </div>
        )}

        {/* Step 2: Plans */}
        {currentStep === 'plans' && (
          <div className="animate-in fade-in slide-in-from-right-10 duration-500 px-4">
            <button 
              onClick={goBack}
              className="mb-8 flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors font-bold uppercase text-[10px] tracking-widest"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              Voltar: Trocar Veículo
            </button>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
              {plans.map((plan) => {
                const planFullString = `${plan.name} - ${plan.price}`;
                const isSelected = selectedPlan === planFullString;

                return (
                  <div 
                    key={plan.id}
                    className={`relative flex flex-col p-6 sm:p-8 rounded-[3rem] border-2 transition-all duration-300 ${
                      isSelected 
                        ? 'bg-white dark:bg-red-600/10 border-red-600 shadow-2xl scale-[1.02]' 
                        : 'bg-white/40 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-red-500/30'
                    }`}
                  >
                    {plan.featured && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-red-500/40">
                        Mais Completo
                      </div>
                    )}

                    <div className="mb-6">
                      <h3 className="text-2xl font-black mb-2 text-slate-900 dark:text-white uppercase tracking-tight">{plan.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-red-600 dark:text-red-500">{plan.price}</span>
                        <span className="text-slate-500 text-sm font-bold uppercase tracking-widest">/mês</span>
                      </div>
                    </div>

                    <ul className={`grid ${plan.features.length > 12 ? 'sm:grid-cols-2' : 'grid-cols-1'} gap-x-4 gap-y-3 mb-8 flex-grow`}>
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] font-semibold text-slate-600 dark:text-slate-300 leading-tight">
                          <div className="bg-red-600 rounded-full p-0.5 mt-0.5 shrink-0">
                            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleSelectPlan(planFullString)}
                      className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-red-500/30"
                    >
                      {isSelected ? 'Selecionado ✓' : 'Contratar'}
                    </button>
                    
                    <p className="mt-4 text-[10px] text-center text-slate-500 font-bold uppercase tracking-wider opacity-60">
                      {plan.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Form */}
        {currentStep === 'form' && (
          <div className="animate-in fade-in slide-in-from-right-10 duration-500 px-4">
            <button 
              onClick={goBack}
              className="mb-8 flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors font-bold uppercase text-[10px] tracking-widest"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              Voltar: Mudar Plano
            </button>

            <div className="max-w-4xl mx-auto">
              <ContactForm 
                selectedPlan={selectedPlan} 
                onSelectPlan={setSelectedPlan}
                selectedVehicle={selectedVehicle || ''}
                onSelectVehicle={() => {}} // Disabled in wizard final step
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PlansSection;
