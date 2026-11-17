import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Sparkles, 
  Layers, 
  Video, 
  FileText, 
  HelpCircle, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Coins, 
  BookOpen, 
  GraduationCap, 
  Stethoscope,
  ChevronRight,
  Lock
} from 'lucide-react';

export const VisitorHome = () => {
  const { levels, setVisitorTab } = useAdmin();

  return (
    <div className="space-y-10 py-4">
      
      {/* HERO SECTION */}
      <section className="liquid-glass rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl border border-white/80 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-5">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-950 text-xs font-black tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
            <span>Première Plateforme Médicale Dermo-Cosmétique en Algérie</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Maîtrisez la Dermo-Cosmétique & l'Esthétique Médicale par Niveaux
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed max-w-2xl">
            Des parcours d'enseignement certifiants conçus pour les dermatologues, médecins praticiens et professionnels du soin cutané. 
            Chaque niveau est structuré en chapitres avec <strong className="text-cyan-950 font-bold">cours vidéos cliniques</strong>, <strong className="text-cyan-950 font-bold">supports PDF téléchargeables</strong> et <strong className="text-purple-900 font-bold">QCM de passage éliminatoire</strong>.
          </p>

          {/* CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => setVisitorTab('placement-test')}
              className="liquid-btn-primary px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] transition-transform"
            >
              <HelpCircle className="w-4 h-4" />
              Passer le Test de Positionnement (Gratuit)
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setVisitorTab('levels')}
              className="liquid-btn px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 hover:text-cyan-900 flex items-center justify-center gap-2 border border-white/80"
            >
              <Layers className="w-4 h-4 text-cyan-700" />
              Explorer les Niveaux de Formation
            </button>
          </div>

          {/* Trust badges */}
          <div className="pt-4 border-t border-white/60 flex items-center gap-6 flex-wrap text-xs font-bold text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Tarifs transparents en Dinar Algérien (DA)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Validation par QCM à chaque chapitre</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Certification Médicale SkinCure</span>
            </div>
          </div>
        </div>
      </section>

      {/* PEDAGOGICAL METHODOLOGY SECTION */}
      <section className="space-y-4">
        <div className="text-center max-w-xl mx-auto space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Une Pédagogie Rigoureuse & Scientifique
          </h2>
          <p className="text-xs text-slate-600 font-medium">
            Le parcours d'apprentissage garantit que chaque praticien valide ses acquis avant d'accéder au chapitre suivant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Videos */}
          <div className="liquid-glass rounded-3xl p-6 shadow-lg border border-white/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-800 flex items-center justify-center font-bold">
              <Video className="w-5 h-5 text-sky-700" />
            </div>
            <h3 className="text-sm font-black text-slate-900">1. Vidéos Cliniques de Haute Précision</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Démonstrations de protocoles de peeling, relipidisation de la barrière cutanée et gestes techniques dermo-cosmétiques filmés en conditions réelles.
            </p>
          </div>

          {/* Card 2: PDFs */}
          <div className="liquid-glass rounded-3xl p-6 shadow-lg border border-white/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-800 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5 text-emerald-700" />
            </div>
            <h3 className="text-sm font-black text-slate-900">2. Supports de Cours & Fiches PDF</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Fiches synthétiques, posologies, formulations d'actifs, arbres décisionnels et documents médicaux téléchargeables à tout moment.
            </p>
          </div>

          {/* Card 3: Gating QCM */}
          <div className="liquid-glass rounded-3xl p-6 shadow-lg border border-white/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/20 text-purple-800 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5 text-purple-700" />
            </div>
            <h3 className="text-sm font-black text-slate-900">3. QCM Éliminatoire de Passage</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Pour passer du Chapitre 1 au Chapitre 2 au sein du même niveau, l'apprenant doit obligatoirement obtenir la moyenne fixée au test QCM de contrôle.
            </p>
          </div>
        </div>
      </section>

      {/* CURRICULUM LEVELS PREVIEW */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-600" />
              Nos Niveaux de Formation
            </h2>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Tarification en Dinar Algérien (DA) • Chaque niveau correspond à des compétences cliniques précises.
            </p>
          </div>

          <button
            onClick={() => setVisitorTab('levels')}
            className="text-xs font-bold text-cyan-900 hover:underline flex items-center gap-1 self-start sm:self-center"
          >
            Voir tous les programmes détaillés <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {levels.length > 0 ? (
            levels.map((level, idx) => (
              <div 
                key={level.id}
                className="liquid-glass rounded-3xl overflow-hidden shadow-xl border border-white/80 flex flex-col justify-between group hover:border-cyan-300 transition-all"
              >
                <div>
                  <div className="relative h-40 overflow-hidden bg-slate-900">
                    <img 
                      src={level.thumbnail_url || "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"} 
                      alt={level.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[10px] font-black uppercase tracking-wider text-cyan-950 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl shadow-xs">
                      Niveau {idx + 1}
                    </span>
                    <span className="absolute bottom-3 left-3 text-sm font-black text-white">
                      {parseFloat(level.price_dzd || 0).toLocaleString('fr-FR')} DA
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <h3 className="text-sm font-black text-slate-900 line-clamp-1">{level.title}</h3>
                    
                    {/* Score QCM threshold */}
                    <div className="text-[11px] font-bold text-cyan-950 bg-cyan-100/70 px-2.5 py-1 rounded-xl border border-cyan-200/80 flex items-center gap-1.5">
                      <HelpCircle className="w-3 h-3 text-cyan-700" />
                      Score QCM Requis : {level.min_placement_score}% - {level.max_placement_score}%
                    </div>

                    {/* Competencies description */}
                    {level.description && (
                      <p className="text-xs text-slate-600 font-medium line-clamp-2 leading-relaxed">
                        {level.description}
                      </p>
                    )}

                    <div className="text-[11px] text-slate-500 font-semibold pt-1">
                      📚 {(level.chapters || []).length} Chapitre{(level.chapters || []).length > 1 ? 's' : ''} au programme
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => setVisitorTab('contact')}
                    className="w-full liquid-btn px-4 py-2.5 rounded-xl text-xs font-bold text-cyan-950 hover:bg-white flex items-center justify-center gap-1.5 border border-white"
                  >
                    S'inscrire à ce Niveau
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            // Default preview cards if no levels yet configured
            [
              {
                title: "Niveau 1 (Fondations & Barrière Cutanée)",
                price: 25000,
                score: "0% - 40%",
                desc: "Physiologie de l'épiderme, diagnostic du film hydrolipidique et protocoles d'hygiène pré-thérapeutique.",
                image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "Niveau 2 (Traitements Esthétiques & Peeling)",
                price: 35000,
                score: "41% - 75%",
                desc: "Maîtrise des peelings superficiels à moyens, protocoles de relipidisation et cosmétologie clinique ciblée.",
                image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "Niveau 3 (Expertise & Formulation Active)",
                price: 50000,
                score: "76% - 100%",
                desc: "Expertise en dermo-cosmétique avancée, formulation active sur-mesure et prise en charge des protocoles complexes.",
                image: "https://images.unsplash.com/photo-1512290900672-1f4961555546?auto=format&fit=crop&w=800&q=80"
              }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="liquid-glass rounded-3xl overflow-hidden shadow-xl border border-white/80 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-40 overflow-hidden bg-slate-900">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[10px] font-black uppercase text-cyan-950 bg-white/90 px-2.5 py-1 rounded-xl">
                      Niveau {idx + 1}
                    </span>
                    <span className="absolute bottom-3 left-3 text-sm font-black text-white">
                      {item.price.toLocaleString('fr-FR')} DA
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <h3 className="text-sm font-black text-slate-900">{item.title}</h3>
                    <div className="text-[11px] font-bold text-cyan-950 bg-cyan-100/70 px-2.5 py-1 rounded-xl border border-cyan-200/80">
                      🎯 Score QCM d'Entrée : {item.score}
                    </div>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => setVisitorTab('contact')}
                    className="w-full liquid-btn px-4 py-2.5 rounded-xl text-xs font-bold text-cyan-950 hover:bg-white flex items-center justify-center gap-1.5 border border-white"
                  >
                    Demander l'Inscription
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* PLACEMENT TEST CTA BANNER */}
      <section className="liquid-glass rounded-3xl p-6 sm:p-8 shadow-xl border border-white/80 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-purple-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-purple-900 bg-purple-100/80 px-2.5 py-0.5 rounded-full border border-purple-200">
            <HelpCircle className="w-3.5 h-3.5 text-purple-700" />
            Orientation Diagnostique Immédiate
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900">
            Vous ne savez pas par quel niveau commencer ?
          </h3>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            Répondez au test QCM de positionnement initial en quelques minutes. L'algorithme déterminera avec précision le niveau adapté à vos connaissances.
          </p>
        </div>

        <button
          onClick={() => setVisitorTab('placement-test')}
          className="liquid-btn-primary px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shrink-0"
        >
          <Award className="w-4 h-4" />
          Démarrer le Test QCM
        </button>
      </section>

    </div>
  );
};
