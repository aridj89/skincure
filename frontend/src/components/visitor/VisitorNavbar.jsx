import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Sparkles, 
  Coins, 
  HelpCircle, 
  ShieldCheck, 
  Menu, 
  X, 
  GraduationCap, 
  Mail, 
  Info, 
  Home, 
  Layers,
  ArrowRight,
  Phone
} from 'lucide-react';

export const VisitorNavbar = () => {
  const { 
    visitorTab, 
    setVisitorTab, 
    setViewMode, 
    setIsAuthModalOpen,
    adminUser 
  } = useAdmin();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab) => {
    setVisitorTab(tab);
    setMobileMenuOpen(false);
  };

  const handleGoToAdmin = () => {
    setViewMode('admin');
  };

  return (
    <header className="sticky top-4 z-40 px-4 md:px-8 max-w-7xl mx-auto w-full transition-all duration-300">
      <div className="liquid-glass rounded-3xl px-5 py-3 flex items-center justify-between gap-4 shadow-xl border border-white/80">
        
        {/* Brand & Identity with official /logo.png */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => handleNavClick('home')}
        >
          <div className="relative px-2.5 py-1.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70 shadow-md group-hover:shadow-cyan-400/30 transition-all duration-300 flex items-center justify-center">
            <img 
              src="/logo.png" 
              alt="SkinCure Logo" 
              className="h-8 sm:h-10 w-auto max-w-[130px] sm:max-w-[170px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-cyan-400 border-2 border-white shadow-sm animate-pulse" />
          </div>

          <div className="hidden sm:block leading-tight">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-cyan-500/20 text-cyan-950 border border-cyan-400/40 backdrop-blur-sm">
                Académie Dermo-Cosmétique
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-900 border border-amber-400/30">
                Dinar Algérien (DA)
              </span>
            </div>
            <p className="text-[11px] font-semibold text-slate-700 mt-0.5">
              Formation Médicale & Protocoles Cutanés
            </p>
          </div>
        </div>

        {/* Public Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 bg-white/40 p-1.5 rounded-2xl border border-white/60 shadow-xs">
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              visitorTab === 'home'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            Accueil
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              visitorTab === 'about'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            À Propos
          </button>

          <button
            onClick={() => handleNavClick('levels')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              visitorTab === 'levels'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Niveaux & Formations
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              visitorTab === 'contact'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Contact
          </button>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Test QCM CTA button */}
          <button
            onClick={() => handleNavClick('placement-test')}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-600/15 text-purple-900 border border-purple-300 hover:bg-purple-600/25 transition-all"
            title="Évaluez votre niveau d'entrée via le QCM de positionnement"
          >
            <HelpCircle className="w-3.5 h-3.5 text-purple-700" />
            Test de Niveau (QCM)
          </button>

          {/* Currency Pill */}
          <div 
            title="Tarification en Dinar Algérien"
            className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/40 border border-white/70 text-[11px] font-black text-cyan-900"
          >
            <Coins className="w-3 h-3 text-cyan-600" />
            <span>DZD (DA)</span>
          </div>

          {/* Administration Access CTA */}
          <button
            onClick={handleGoToAdmin}
            className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-slate-800 hover:text-cyan-900 flex items-center gap-1.5 border border-white/80"
            title="Accéder au tableau de bord d'administration SkinCure"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" />
            <span className="hidden sm:inline">Espace Admin</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden liquid-btn p-2 rounded-xl text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 liquid-glass-modal rounded-3xl p-3 shadow-2xl border border-white/90 space-y-1 animate-in fade-in zoom-in-95 duration-200">
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 ${
              visitorTab === 'home' ? 'bg-cyan-600 text-white' : 'text-slate-800 hover:bg-white/50'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            Accueil
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 ${
              visitorTab === 'about' ? 'bg-cyan-600 text-white' : 'text-slate-800 hover:bg-white/50'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            À Propos de SkinCure
          </button>

          <button
            onClick={() => handleNavClick('levels')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 ${
              visitorTab === 'levels' ? 'bg-cyan-600 text-white' : 'text-slate-800 hover:bg-white/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Niveaux de Formation
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 ${
              visitorTab === 'contact' ? 'bg-cyan-600 text-white' : 'text-slate-800 hover:bg-white/50'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Contact & Inscriptions
          </button>

          <button
            onClick={() => handleNavClick('placement-test')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 ${
              visitorTab === 'placement-test' ? 'bg-purple-600 text-white' : 'text-purple-900 bg-purple-50 hover:bg-purple-100'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Passer le Test de Niveau (QCM)
          </button>

          <div className="pt-2 border-t border-white/40">
            <button
              onClick={handleGoToAdmin}
              className="w-full text-center px-3 py-2 rounded-xl text-xs font-bold text-cyan-950 bg-white/70 hover:bg-white flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" />
              Accéder à l'Espace Administration
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
