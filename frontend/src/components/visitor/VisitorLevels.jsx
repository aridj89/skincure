import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Layers, 
  Video, 
  FileText, 
  HelpCircle, 
  Lock, 
  Unlock, 
  Coins, 
  ArrowRight, 
  ChevronDown, 
  ChevronRight,
  Sparkles,
  Award,
  CheckCircle2
} from 'lucide-react';

export const VisitorLevels = () => {
  const { levels, setVisitorTab } = useAdmin();
  const [expandedLevels, setExpandedLevels] = useState({});

  const toggleLevel = (id) => {
    setExpandedLevels(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Header Banner */}
      <section className="liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/80 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-950 text-xs font-black">
          <Layers className="w-3.5 h-3.5 text-cyan-700" />
          Cursus Médical & Programmes Détaillés
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          Niveaux de Formation & Cursus Pédagogique
        </h1>

        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed max-w-2xl">
          Découvrez la structure détaillée de nos niveaux d'enseignement en Dinar Algérien (DA). 
          Chaque niveau est composé de chapitres avec vidéos cliniques, supports PDF de cours et QCM de passage éliminatoire.
        </p>
      </section>

      {/* Levels list */}
      <div className="space-y-6">
        {levels.length > 0 ? (
          levels.map((level, idx) => {
            const isExpanded = expandedLevels[level.id] !== false; // default expanded
            const chapters = level.chapters || [];

            return (
              <div 
                key={level.id}
                className="liquid-glass rounded-3xl overflow-hidden shadow-xl border border-white/80 space-y-4 p-5 sm:p-6"
              >
                {/* Level Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/50 pb-5">
                  <div className="flex items-start gap-4">
                    <img 
                      src={level.thumbnail_url || "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"}
                      alt={level.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover bg-slate-900 shrink-0 border border-white/70 shadow-sm"
                    />

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-black uppercase text-cyan-950 bg-cyan-200/80 px-2.5 py-0.5 rounded-lg">
                          Niveau {idx + 1}
                        </span>
                        <h2 className="text-base sm:text-lg font-black text-slate-900">
                          {level.title}
                        </h2>
                      </div>

                      {/* QCM Score & Competencies */}
                      <div className="flex items-center gap-2 text-xs font-bold text-cyan-900 flex-wrap">
                        <span className="bg-white/80 px-2 py-0.5 rounded-md border border-white">
                          🎯 Score QCM d'Entrée : {level.min_placement_score}% - {level.max_placement_score}%
                        </span>
                        <span>•</span>
                        <span>{chapters.length} Chapitre{chapters.length > 1 ? 's' : ''}</span>
                      </div>

                      {level.description && (
                        <p className="text-xs text-slate-600 font-medium pt-1 max-w-2xl leading-relaxed">
                          <strong>Compétences associées :</strong> {level.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-xs text-slate-500 font-bold">Tarif d'Accès</div>
                      <div className="text-lg sm:text-xl font-black text-slate-900">
                        {parseFloat(level.price_dzd || 0).toLocaleString('fr-FR')} DA
                      </div>
                    </div>

                    <button
                      onClick={() => setVisitorTab('contact')}
                      className="liquid-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md"
                    >
                      S'inscrire <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Chapters inside level */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between text-xs font-black text-slate-800">
                    <span>Programme des Chapitres du Niveau {idx + 1} :</span>
                    <button
                      onClick={() => toggleLevel(level.id)}
                      className="text-cyan-800 hover:underline flex items-center gap-1"
                    >
                      {isExpanded ? 'Masquer les chapitres' : 'Afficher les chapitres'}
                      {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="space-y-2.5">
                      {chapters.map((chap, cIdx) => {
                        const lessons = chap.lessons || [];
                        const videos = lessons.filter(l => l.video_url || l.type === 'video');
                        const pdfs = lessons.filter(l => l.pdf_url || l.type === 'pdf');

                        return (
                          <div 
                            key={chap.id}
                            className="p-3.5 rounded-2xl bg-white/60 border border-white/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black uppercase text-slate-600 bg-white px-2 py-0.5 rounded border border-white">
                                  Chapitre {cIdx + 1}
                                </span>
                                <h3 className="text-xs font-black text-slate-900">{chap.title}</h3>
                              </div>
                              {chap.description && (
                                <p className="text-[11px] text-slate-500">{chap.description}</p>
                              )}
                            </div>

                            <div className="flex items-center gap-2 flex-wrap shrink-0">
                              <span className="text-[10px] font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded-full border border-sky-200">
                                🎬 {videos.length} Vidéos
                              </span>
                              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200">
                                📄 {pdfs.length} Supports PDF
                              </span>
                              <span className="text-[10px] font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded-full border border-purple-200">
                                🎯 QCM de Passage (Min {chap.passing_score_percent || 75}%)
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            );
          })
        ) : (
          <div className="liquid-glass rounded-3xl p-12 text-center shadow-xl border border-white/80 space-y-3">
            <Layers className="w-12 h-12 text-cyan-600/50 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">Programmes en cours de finalisation</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              La direction pédagogique SkinCure met à jour les cours vidéos et supports PDF. Contactez-nous pour réserver votre place.
            </p>
            <button
              onClick={() => setVisitorTab('contact')}
              className="liquid-btn-primary px-5 py-2.5 rounded-2xl text-xs font-bold"
            >
              Demander des Informations
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
