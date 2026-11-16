import React, { useMemo } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  TrendingUp, 
  Coins, 
  Layers, 
  Award, 
  HelpCircle,
  PieChart
} from 'lucide-react';

export const AnalyticsView = () => {
  const { analytics, levels, students } = useAdmin();

  const totalRevenueDA = analytics?.overview?.totalRevenue || 0;
  const averagePriceDA = levels.length > 0 
    ? Math.round(levels.reduce((acc, l) => acc + (parseFloat(l.price_dzd) || 0), 0) / levels.length) 
    : 0;

  const totalChapters = levels.reduce((acc, l) => acc + (l.chapters?.length || 0), 0);
  const totalLessons = levels.reduce((acc, l) => 
    acc + (l.chapters?.reduce((cAcc, chap) => cAcc + (chap.lessons?.length || 0), 0) || 0), 0);

  return (
    <div className="space-y-6">
      
      {/* Analytics Header Card */}
      <div className="liquid-glass rounded-3xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </span>
              Rapports Financiers & Performance des Niveaux
            </h2>
            <p className="mt-1 text-xs text-slate-600 font-medium">
              Suivi des inscriptions par niveau, progression des QCM de chapitres et chiffre d'affaires en Dinar Algérien (DA).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-2xl bg-white/40 border border-white/70 text-xs font-black text-cyan-950 flex items-center gap-1.5 shadow-sm">
              <Coins className="w-4 h-4 text-cyan-700" />
              Devise : Dinar Algérien (DZD / DA)
            </span>
          </div>
        </div>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="liquid-glass rounded-3xl p-5 shadow-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Tarif Moyen / Niveau</span>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">
              {averagePriceDA.toLocaleString('fr-FR')} <span className="text-sm font-bold text-cyan-900">DA</span>
            </span>
            <span className="text-xs font-bold text-cyan-800 bg-cyan-100/70 px-2 py-0.5 rounded-full">
              {levels.length} niveau(x)
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Moyenne calculée sur vos niveaux actifs</p>
        </div>

        <div className="liquid-glass rounded-3xl p-5 shadow-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Chiffre d'Affaires Global</span>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">
              {totalRevenueDA.toLocaleString('fr-FR')} <span className="text-sm font-bold text-cyan-900">DA</span>
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
              DZD
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Total des ventes en Dinar Algérien</p>
        </div>

        <div className="liquid-glass rounded-3xl p-5 shadow-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Contenu Pédagogique</span>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">{totalLessons}</span>
            <span className="text-xs font-bold text-indigo-800 bg-indigo-100/70 px-2 py-0.5 rounded-full">
              {totalChapters} chapitres
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Cours au format Vidéo + PDF</p>
        </div>
      </div>

      {/* Levels Financial Performance */}
      <div className="liquid-glass rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-600" />
          Tarifs des Niveaux de Formation (DA)
        </h3>
        <p className="text-xs text-slate-500">Détail des niveaux créés et des seuils d'accès par QCM</p>

        {levels.length > 0 ? (
          <div className="space-y-3 pt-2">
            {levels.map((level, idx) => (
              <div key={level.id} className="p-3.5 rounded-2xl bg-white/40 border border-white/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-cyan-600/20 text-cyan-950 flex items-center justify-center font-black text-xs">
                    #{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{level.title}</h4>
                    <span className="text-[10px] text-slate-500">
                      {level.chapters?.length || 0} chapitres • Score d'entrée requis : {level.min_placement_score}% - {level.max_placement_score}%
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-black text-slate-900">
                    {parseFloat(level.price_dzd || 0).toLocaleString('fr-FR')} DA
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-slate-500 text-xs">
            Aucun niveau configuré pour le moment.
          </div>
        )}
      </div>

    </div>
  );
};
