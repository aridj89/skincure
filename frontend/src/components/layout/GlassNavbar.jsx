import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Droplets, 
  Search, 
  Bell, 
  PlusCircle, 
  Database, 
  Sparkles, 
  ChevronDown,
  RefreshCw,
  Sliders,
  Layers,
  Coins,
  Key,
  Globe
} from 'lucide-react';

export const GlassNavbar = () => {
  const { 
    adminUser, 
    health, 
    setIsLevelModalOpen, 
    setSelectedLevel,
    refreshData,
    loading,
    setActiveTab,
    setIsAuthModalOpen,
    setViewMode
  } = useAdmin();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleNewLevel = () => {
    setSelectedLevel(null);
    setIsLevelModalOpen(true);
  };

  return (
    <header className="sticky top-4 z-40 px-4 md:px-8 max-w-7xl mx-auto w-full transition-all duration-300">
      <div className="liquid-glass rounded-3xl px-5 py-3 flex items-center justify-between gap-4 shadow-xl">
        
        {/* Brand & Identity with official /logo.png */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => setActiveTab('dashboard')}
        >
          <div className="relative px-2.5 py-1.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70 shadow-md group-hover:shadow-cyan-400/30 transition-all duration-300 flex items-center justify-center">
            <img 
              src="/logo.png" 
              alt="SkinCure Logo" 
              className="h-8 sm:h-10 w-auto max-w-[130px] sm:max-w-[170px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white shadow-sm animate-pulse" />
          </div>

          <div className="hidden sm:block leading-tight">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-cyan-500/20 text-cyan-950 border border-cyan-400/40 backdrop-blur-sm">
                E-Learning Admin
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-900 border border-amber-400/30">
                Dinar Algérien (DA)
              </span>
            </div>
            <p className="text-[11px] font-semibold text-slate-700 mt-0.5">
              Plateforme Médicale • Niveaux & Chapitres (Vidéo + PDF)
            </p>
          </div>
        </div>

        {/* Center / Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Rechercher un niveau, un chapitre, un apprenant..."
              className="liquid-input w-full pl-10 pr-12 py-2 rounded-2xl text-xs font-medium text-slate-800 placeholder-slate-500"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-slate-500 bg-white/50 px-1.5 py-0.5 rounded border border-white/60">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Currency Pill */}
          <div 
            title="Devise du système : Dinar Algérien"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/40 backdrop-blur-md border border-white/70 text-[11px] font-black text-cyan-900 shadow-sm"
          >
            <Coins className="w-3.5 h-3.5 text-cyan-600" />
            <span>DZD (DA)</span>
          </div>

          {/* Database & System Status indicator */}
          <div 
            title="Connexion Base de Données PostgreSQL"
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/35 backdrop-blur-md border border-white/60 text-[11px] font-medium text-slate-700"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] animate-pulse" />
            <span className="font-semibold text-slate-900">PostgreSQL</span>
          </div>

          {/* Refresh Button */}
          <button
            onClick={refreshData}
            title="Actualiser les données"
            className="liquid-btn p-2.5 rounded-2xl text-slate-700 hover:text-cyan-800 flex items-center justify-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-600' : ''}`} />
          </button>

          {/* Quick Create Level CTA */}
          <button
            onClick={handleNewLevel}
            className="liquid-btn-primary px-3.5 sm:px-4 py-2 rounded-2xl text-xs font-semibold flex items-center gap-1.5 shadow-md active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Nouveau Niveau</span>
          </button>

          {/* Switch to Visitor Portal Button */}
          <button
            onClick={() => setViewMode('visitor')}
            className="liquid-btn px-3 py-2 rounded-2xl text-xs font-bold text-slate-800 hover:text-cyan-900 flex items-center gap-1.5 border border-white/80"
            title="Basculer vers le site public visiteur (Accueil, À Propos, Contact)"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-700" />
            <span className="hidden sm:inline">Site Visiteur</span>
          </button>

          {/* Admin Profile Pill */}
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="liquid-btn pl-2 pr-3 py-1.5 rounded-2xl flex items-center gap-2.5 text-left border border-white/70"
            >
              <img 
                src={adminUser.avatar_url} 
                alt={adminUser.full_name} 
                className="w-7 h-7 rounded-xl object-contain bg-white/80 border border-white shadow-sm"
              />
              <div className="hidden xl:block leading-tight">
                <div className="text-xs font-bold text-slate-800 truncate max-w-[110px]">
                  {adminUser.full_name}
                </div>
                <div className="text-[10px] text-cyan-700 font-medium truncate max-w-[110px]">
                  Administrateur
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {/* Profile Menu Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-64 liquid-glass-modal rounded-2xl p-2.5 z-50 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="px-3 py-2 border-b border-white/40 mb-1">
                  <p className="text-xs font-bold text-slate-900">{adminUser.full_name}</p>
                  <div className="flex items-center justify-between mt-1 text-[11px] font-mono">
                    <span className="text-cyan-950 font-bold bg-white/70 px-1.5 py-0.5 rounded border border-white">
                      User: <strong>admin</strong>
                    </span>
                    <span className="text-slate-600 bg-white/70 px-1.5 py-0.5 rounded border border-white">
                      MDP: <strong>admin</strong>
                    </span>
                  </div>
                  <span className="inline-block mt-1.5 text-[9px] font-semibold bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded-full border border-cyan-200">
                    Direction Pédagogique
                  </span>
                </div>

                <button 
                  onClick={() => { setActiveTab('settings'); setIsProfileOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-700 hover:bg-white/60 flex items-center gap-2"
                >
                  <Sliders className="w-3.5 h-3.5 text-slate-600" />
                  Paramètres de la Plateforme
                </button>

                <button 
                  onClick={() => { setIsAuthModalOpen(true); setIsProfileOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-cyan-900 hover:bg-cyan-50/70 flex items-center gap-2 border-t border-white/40 mt-1 pt-1.5"
                >
                  <Key className="w-3.5 h-3.5 text-cyan-700" />
                  Connexion Admin (admin / admin)
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
