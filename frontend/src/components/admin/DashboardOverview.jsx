import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  TrendingUp, 
  Users, 
  Layers, 
  HelpCircle, 
  ArrowUpRight, 
  Clock, 
  Coins, 
  Sparkles,
  Plus,
  BookOpen,
  FileText,
  Video
} from 'lucide-react';

export const DashboardOverview = () => {
  const { 
    analytics, 
    levels, 
    students, 
    placementTest,
    adminUser, 
    setIsLevelModalOpen,
    setSelectedLevel,
    setActiveTab 
  } = useAdmin();

  const totalChapters = levels.reduce((acc, l) => acc + (l.chapters?.length || 0), 0);
  const totalLessons = levels.reduce((acc, l) => 
    acc + (l.chapters?.reduce((cAcc, chap) => cAcc + (chap.lessons?.length || 0), 0) || 0), 0);

  const overview = analytics?.overview || {
    totalRevenue: 0,
    currency: "DA",
    totalStudents: students.length,
    totalLevels: levels.length,
    completionRate: 0,
    averageRating: 0
  };

  const revenueData = analytics?.revenueByMonth || [
    { month: "Juin", amount: 0 },
    { month: "Juil", amount: 0 },
    { month: "Août", amount: 0 },
    { month: "Sept", amount: 0 },
    { month: "Oct", amount: 0 },
    { month: "Nov", amount: overview.totalRevenue }
  ];

  const maxRevenue = Math.max(...revenueData.map(d => d.amount), 1);
  const recentTransactions = analytics?.recentTransactions || [];

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="liquid-glass rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-white/70">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-900 border border-cyan-400/30 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600 animate-spin" style={{ animationDuration: '6s' }} />
              Plateforme E-Learning SkinCure • Devise : Dinar Algérien (DA)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Bienvenue, {adminUser.full_name} 💧
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed font-medium">
              Système d'évaluation par <strong>Test QCM de positionnement</strong> pour orienter les apprenants vers leur niveau, suivi d'un cursus structuré en <strong>Chapitres avec Cours Vidéo + PDF</strong> et <strong>QCM éliminatoire de passage</strong>.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => { setSelectedLevel(null); setIsLevelModalOpen(true); }}
                className="liquid-btn-primary px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Créer un Nouveau Niveau
              </button>
              <button
                onClick={() => setActiveTab('placement-test')}
                className="liquid-btn px-4 py-2 rounded-2xl text-xs font-bold text-slate-800 flex items-center gap-2"
              >
                <HelpCircle className="w-4 h-4 text-cyan-700" />
                Gérer le QCM d'Entrée ({placementTest?.questions?.length || 0} questions)
              </button>
            </div>
          </div>

          <div className="hidden lg:flex p-4 rounded-3xl bg-white/45 backdrop-blur-md border border-white/80 shadow-lg items-center justify-center">
            <img 
              src="/logo.png" 
              alt="SkinCure E-Learning Logo" 
              className="h-16 w-auto max-w-[190px] object-contain filter drop-shadow-sm"
            />
          </div>
        </div>

        {/* Ambient background decoration */}
        <div className="absolute right-0 bottom-0 top-0 w-80 pointer-events-none opacity-20 bg-gradient-to-l from-cyan-400 to-transparent" />
      </div>

      {/* KPI Cards Row (en Dinar Algérien DA) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* Card 1: Revenue in DZD / DA */}
        <div className="liquid-glass rounded-3xl p-5 shadow-lg group hover:-translate-y-1 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Revenus (Dinar Algérien)</span>
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-400/30 to-teal-500/20 flex items-center justify-center text-emerald-800 border border-emerald-300/40">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-slate-900">
              {overview.totalRevenue.toLocaleString('fr-FR')} <span className="text-base font-bold text-cyan-900">DA</span>
            </div>
            <span className="inline-flex items-center text-[11px] font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full border border-emerald-200">
              DZD
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 font-medium">Tarifs et paiements en Dinar Algérien</p>
        </div>

        {/* Card 2: Niveaux Configurés */}
        <div className="liquid-glass rounded-3xl p-5 shadow-lg group hover:-translate-y-1 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Niveaux de Formation</span>
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-cyan-400/30 to-sky-500/20 flex items-center justify-center text-cyan-800 border border-cyan-300/40">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-slate-900">
              {levels.length}
            </div>
            <span className="inline-flex items-center text-[11px] font-bold text-cyan-800 bg-cyan-100/70 px-2 py-0.5 rounded-full border border-cyan-200">
              {levels.filter(l => l.is_published).length} publié(s)
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 font-medium">Fixés et personnalisés par l'admin</p>
        </div>

        {/* Card 3: Chapitres & Cours (Vidéo + PDF) */}
        <div className="liquid-glass rounded-3xl p-5 shadow-lg group hover:-translate-y-1 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Chapitres & Cours</span>
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-400/30 to-blue-500/20 flex items-center justify-center text-indigo-800 border border-indigo-300/40">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-slate-900">
              {totalChapters} <span className="text-xs font-semibold text-slate-500">chap.</span> / {totalLessons} <span className="text-xs font-semibold text-slate-500">cours</span>
            </div>
            <span className="inline-flex items-center text-[10px] font-bold text-indigo-800 bg-indigo-100/70 px-2 py-0.5 rounded-full border border-indigo-200">
              Vidéo + PDF
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 font-medium">Avec QCM de passage par chapitre</p>
        </div>

        {/* Card 4: Apprenants & Test d'Entrée */}
        <div className="liquid-glass rounded-3xl p-5 shadow-lg group hover:-translate-y-1 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Apprenants Inscrits</span>
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400/30 to-orange-500/20 flex items-center justify-center text-amber-800 border border-amber-300/40">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-slate-900">
              {students.length}
            </div>
            <span className="inline-flex items-center text-[11px] font-bold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-full border border-amber-200">
              {placementTest?.questions?.length || 0} Q. au test
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 font-medium">Affectation de niveau via QCM initial</p>
        </div>

      </div>

      {/* Main Charts & Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Liquid Glass Revenue Bar Chart in DA */}
        <div className="lg:col-span-2 liquid-glass rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-600" />
                  Progression des Ventes (Dinar Algérien)
                </h3>
                <p className="text-xs text-slate-500">Suivi des inscriptions et paiements par niveau</p>
              </div>
              <span className="text-xs font-bold text-cyan-800 bg-cyan-100/80 px-2.5 py-1 rounded-xl border border-cyan-200">
                2026 (DA)
              </span>
            </div>

            {/* Interactive Bar Chart with Frosted Pillars */}
            <div className="mt-6 pt-4 h-56 flex items-end justify-between gap-3 px-2">
              {revenueData.map((item, idx) => {
                const heightPercent = maxRevenue > 0 ? Math.round((item.amount / maxRevenue) * 100) : 0;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-slate-800 bg-white/90 px-2 py-0.5 rounded-lg shadow-md border border-white">
                      {item.amount.toLocaleString('fr-FR')} DA
                    </div>

                    <div className="w-full max-w-[48px] bg-white/30 rounded-2xl p-1 border border-white/60 relative overflow-hidden h-40 flex items-end">
                      <div 
                        className="w-full rounded-xl bg-gradient-to-t from-sky-600 via-cyan-400 to-sky-200 transition-all duration-700 group-hover:brightness-110 shadow-lg"
                        style={{ height: `${Math.max(heightPercent, 4)}%` }}
                      >
                        <div className="w-full h-1 bg-white/70 rounded-full" />
                      </div>
                    </div>

                    <span className="text-xs font-bold text-slate-600 group-hover:text-cyan-900 transition-colors">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/50 flex items-center justify-between text-xs text-slate-600 font-medium">
            <span>Paiements en Dinar Algérien (CIB / EDAHABIA / Virement)</span>
            <span className="font-bold text-slate-800">Total : {overview.totalRevenue.toLocaleString('fr-FR')} DA</span>
          </div>
        </div>

        {/* Right Col: Placement Test & Progress Summary */}
        <div className="liquid-glass rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-cyan-600" />
                Test QCM d’Entrée
              </h3>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full border border-emerald-300">
                Actif
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-medium mb-3">
              Chaque utilisateur passe ce test initial avant de commencer les cours. Selon son résultat, l'administrateur fixe ou valide son niveau de départ.
            </p>

            <div className="space-y-2.5">
              {(placementTest?.level_thresholds || []).map((t, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-white/40 border border-white/60 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-800 truncate max-w-[150px]">{t.level_name}</span>
                  <span className="text-[10px] font-bold bg-cyan-100 text-cyan-900 px-2 py-0.5 rounded-md">
                    {t.min_score}% - {t.max_score}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setActiveTab('placement-test')}
            className="w-full mt-4 py-2.5 rounded-2xl liquid-btn text-xs font-bold text-cyan-900 flex items-center justify-center gap-1.5"
          >
            Configurer les Questions du QCM
          </button>
        </div>

      </div>

      {/* Levels Summary */}
      <div className="liquid-glass rounded-3xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-600" />
              Niveaux d’Étude SkinCure ({levels.length})
            </h3>
            <p className="text-xs text-slate-500">Chaque niveau contient des chapitres avec cours vidéo, documents PDF et QCM de passage.</p>
          </div>
          <button
            onClick={() => setActiveTab('levels')}
            className="text-xs font-bold text-cyan-800 hover:text-cyan-950 flex items-center gap-1"
          >
            Gérer les Niveaux & Chapitres <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {levels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {levels.map((level) => (
              <div key={level.id} className="p-4 rounded-2xl bg-white/40 border border-white/70 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-cyan-900 bg-cyan-100 px-2.5 py-0.5 rounded-lg border border-cyan-200">
                      {level.title}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {parseFloat(level.price_dzd || 0).toLocaleString('fr-FR')} DA
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-1">{level.description || "Aucune description"}</p>
                  
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500 font-semibold">
                    <span>{level.chapters?.length || 0} Chapitres</span>
                    <span>•</span>
                    <span>Score requis : {level.min_placement_score}% - {level.max_placement_score}%</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/50 flex justify-end">
                  <button
                    onClick={() => setActiveTab('levels')}
                    className="liquid-btn px-3 py-1 rounded-xl text-[11px] font-bold text-slate-800"
                  >
                    Gérer le Contenu (Vidéo + PDF)
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center bg-white/20 rounded-2xl border border-white/50">
            <Layers className="w-9 h-9 mx-auto text-cyan-600/40 mb-2" />
            <h4 className="text-xs font-bold text-slate-800">Aucun niveau configuré pour le moment</h4>
            <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto">
              Cliquez sur "Créer un Nouveau Niveau" pour définir les niveaux d'étude (Niveau 1, 2, 3...) avec leurs tarifs en Dinar Algérien (DA).
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
