
import React from 'react';
import { ICONS } from '../constants';

interface NavbarProps {
  activeTab: 'home' | 'plans';
  onTabChange: (tab: 'home' | 'plans') => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, isDarkMode, toggleTheme }) => {
  return (
    <nav className="sticky top-0 z-50 glass transition-all duration-300">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* LOGO */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onTabChange('home')}
        >
          <div className="w-10 h-10 bg-white/5 dark:bg-white/5 rounded-xl flex items-center justify-center border border-slate-200 dark:border-white/10 group-hover:border-red-500/50 transition-all">
            <img src="https://i.postimg.cc/MHHHS6RH/Whats-App-Image-2026-01-11-at-16-21-04.jpg" alt="Logo" className="w-8 h-8 rounded-lg" />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-sm tracking-tight text-slate-900 dark:text-white group-hover:text-red-500 transition-colors">IDEAL TRAKER</h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest">Rastreamento</p>
          </div>
        </div>

        {/* MIDDLE TEXT - Added as per request */}
        <div className="hidden lg:block text-center flex-1">
          <span className="text-[11px] font-extrabold tracking-[0.4em] text-slate-400 dark:text-slate-500 uppercase">
            Ideal Traker Rastreamento
          </span>
        </div>
        
        {/* ACTIONS */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-red-500 transition-all active:scale-95"
            aria-label="Alternar Tema"
          >
            {isDarkMode ? <ICONS.Sun /> : <ICONS.Moon />}
          </button>

          {/* Site Seguro Badge (Visible on wider mobile screens) */}
          <div className="hidden xs:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
            <ICONS.Lock />
            <span className="hidden lg:inline">Site Seguro</span>
          </div>
          
          {/* CTA Button - only shows if not already on plans tab */}
          {activeTab !== 'plans' ? (
            <button 
              onClick={() => onTabChange('plans')}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95 red-glow shadow-lg shadow-red-500/20"
            >
              Contratar
            </button>
          ) : (
            <button 
              onClick={() => onTabChange('home')}
              className="text-slate-600 dark:text-slate-400 hover:text-red-500 px-4 py-2 text-sm font-bold transition-all"
            >
              Voltar ao Início
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
