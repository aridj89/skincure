import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  LayoutDashboard, 
  Layers, 
  HelpCircle, 
  Users, 
  TrendingUp, 
  Settings, 
  ShieldCheck, 
  FileCheck2,
  Video
} from 'lucide-react';

export const GlassSidebar = () => {
  const { activeTab, setActiveTab, levels, students, placementTest } = useAdmin();

  const totalLessons = levels.reduce((acc, l) => 
    acc + (l.chapters?.reduce((cAcc, chap) => cAcc + (chap.lessons?.length || 0), 0) || 0), 0);

  const navItems = [
    {
      id: 'dashboard',
      label: 'Vue d’Ensemble',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'levels',
      label: 'Niveaux & Chapitres',
      icon: Layers,
      badge: levels.length > 0 ? `${levels.length} Niv.` : null
    },
    {
      id: 'placement-test',
      label: 'Test QCM d’Entrée',
      icon: HelpCircle,
      badge: placementTest?.questions?.length ? `${placementTest.questions.length} Q.` : null
    },
    {
      id: 'students',
      label: 'Apprenants & Niveaux',
      icon: Users,
      badge: students.length > 0 ? students.length : null
    },
    {
      id: 'analytics',
      label: 'Revenus (DA) & Suivi',
      icon: TrendingUp,
      badge: null
    },
    {
      id: 'settings',
      label: 'Configuration & Thème',
      icon: Settings,
      badge: null
    }
  ];

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="liquid-glass rounded-3xl p-3 md:p-4 shadow-xl sticky top-24">
        
        {/* Logo Card on top of Sidebar */}
        <div className="mb-4 pb-3 border-b border-white/40 hidden md:block">
          <div className="p-2.5 rounded-2xl bg-white/45 backdrop-blur-md border border-white/60 shadow-inner flex items-center justify-center">
            <img 
              src="/logo.png" 
              alt="SkinCure Platform" 
              className="h-10 w-auto object-contain rounded-xl"
            />
          </div>
        </div>

        {/* Navigation list */}
        <div className="space-y-1.5">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 hidden md:block">
            Menu Administration
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all duration-300 relative group ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/90 to-sky-600/90 text-white shadow-lg shadow-cyan-500/25 border border-white/40'
                    : 'text-slate-700 hover:text-cyan-900 hover:bg-white/45'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-xl transition-transform group-hover:scale-110 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white/50 text-cyan-700'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive 
                      ? 'bg-white/25 text-white' 
                      : 'bg-cyan-100 text-cyan-800 border border-cyan-200'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Currency & Pedagogy Badge */}
        <div className="mt-5 pt-3.5 border-t border-white/50 hidden md:block space-y-2">
          <div className="rounded-2xl p-3 bg-gradient-to-br from-white/40 via-cyan-50/30 to-sky-100/40 border border-white/60 text-slate-700 shadow-sm text-[11px]">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-slate-900">Devise Système</span>
              <span className="font-black px-1.5 py-0.5 rounded bg-cyan-600/20 text-cyan-800">DZD (DA)</span>
            </div>
            <p className="text-[10px] text-slate-500">Dinar Algérien appliqué à toutes les formations.</p>
          </div>

          <div className="rounded-2xl p-3 bg-white/35 border border-white/50 text-[11px] text-slate-600">
            <span className="font-bold text-slate-800 block mb-0.5">Format d'Étude :</span>
            <span>Cours en Vidéo + Support PDF avec QCM obligatoire par chapitre.</span>
          </div>
        </div>

      </div>
    </aside>
  );
};
