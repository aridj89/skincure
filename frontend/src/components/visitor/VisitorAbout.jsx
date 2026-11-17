import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Sparkles, 
  ShieldCheck, 
  Award, 
  Users, 
  Stethoscope, 
  GraduationCap, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight,
  HeartHandshake
} from 'lucide-react';

export const VisitorAbout = () => {
  const { setVisitorTab } = useAdmin();

  return (
    <div className="space-y-8 py-4">
      
      {/* Header Banner */}
      <section className="liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/80 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-950 text-xs font-black">
          <Sparkles className="w-3.5 h-3.5 text-cyan-700" />
          À Propos de SkinCure Academy
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight max-w-2xl">
          L'Excellence Médicale au Service du Soin Cutané en Algérie
        </h1>

        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed max-w-3xl">
          Fondée par des professionnels passionnés par la santé et l'esthétique cutanée, <strong>SkinCure Academy</strong> est la première plateforme d'enseignement médical continu dédiée à la dermo-cosmétique, à l'analyse de la barrière épidermique et aux protocoles médico-esthétiques en Algérie.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/60">
          <div className="p-3.5 rounded-2xl bg-white/50 border border-white/70 text-center">
            <div className="text-xl sm:text-2xl font-black text-cyan-900">500+</div>
            <div className="text-[11px] font-bold text-slate-600 mt-0.5">Praticiens Formés</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/50 border border-white/70 text-center">
            <div className="text-xl sm:text-2xl font-black text-cyan-900">100%</div>
            <div className="text-[11px] font-bold text-slate-600 mt-0.5">Cas Cliniques Réels</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/50 border border-white/70 text-center">
            <div className="text-xl sm:text-2xl font-black text-cyan-900">3 Niveaux</div>
            <div className="text-[11px] font-bold text-slate-600 mt-0.5">Parcours Certifiants</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/50 border border-white/70 text-center">
            <div className="text-xl sm:text-2xl font-black text-cyan-900">100% DA</div>
            <div className="text-[11px] font-bold text-slate-600 mt-0.5">Dinar Algérien</div>
          </div>
        </div>
      </section>

      {/* The 3 Pillars of Our Mission */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight text-center">
          Les 3 Piliers de Notre Engagement Pédagogique
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="liquid-glass rounded-3xl p-6 shadow-lg border border-white/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-cyan-700" />
            </div>
            <h3 className="text-sm font-black text-slate-900">Rigueur Scientifique & Médicale</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Toutes nos leçons reposent sur les données probantes de la littérature dermatologique internationale, adaptées aux spécificités des phototypes méditerranéens et nord-africains.
            </p>
          </div>

          <div className="liquid-glass rounded-3xl p-6 shadow-lg border border-white/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 text-emerald-800 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
            </div>
            <h3 className="text-sm font-black text-slate-900">Sécurité & Éthique Thérapeutique</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Nous accordons une importance primordiale à l'identification rigoureuse des contre-indications, à la neutralisation des acides de peeling et à la gestion préventive des complications.
            </p>
          </div>

          <div className="liquid-glass rounded-3xl p-6 shadow-lg border border-white/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600/20 text-purple-800 flex items-center justify-center">
              <Award className="w-5 h-5 text-purple-700" />
            </div>
            <h3 className="text-sm font-black text-slate-900">Validation Objective par QCM</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Chaque chapitre se conclut par une évaluation éliminatoire conçue par la direction pédagogique pour s'assurer que l'apprenant maîtrise chaque geste avant de progresser.
            </p>
          </div>
        </div>
      </section>

      {/* Direction Pédagogique */}
      <section className="liquid-glass rounded-3xl p-6 sm:p-8 shadow-xl border border-white/80 space-y-5">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden bg-white/80 p-2 shadow-lg border border-white shrink-0 flex items-center justify-center">
            <img src="/logo.png" alt="Direction SkinCure" className="w-full h-full object-contain" />
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-cyan-900 bg-cyan-100/70 px-2 py-0.5 rounded-full border border-cyan-200">
              <GraduationCap className="w-3 h-3 text-cyan-700" />
              Direction Pédagogique SkinCure
            </div>
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              Un Encadrement d'Experts & Praticiens Certifiés
            </h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed max-w-2xl">
              Les cursus SkinCure sont élaborés sous la direction de praticiens spécialistes en dermo-cosmétique, formulation clinique et esthétique médicale, soucieux de démocratiser un savoir médical de haute valeur en Algérie.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="text-center p-6 sm:p-8 liquid-glass rounded-3xl border border-white/80 space-y-3">
        <h3 className="text-base sm:text-lg font-black text-slate-900">
          Rejoignez la Nouvelle Génération de Praticiens SkinCure
        </h3>
        <p className="text-xs text-slate-600 font-medium max-w-lg mx-auto">
          Contactez notre équipe pédagogique pour vous inscrire ou passez le test de positionnement en ligne.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={() => setVisitorTab('contact')}
            className="liquid-btn-primary px-6 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-md"
          >
            Nous Contacter <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setVisitorTab('placement-test')}
            className="liquid-btn px-6 py-2.5 rounded-2xl text-xs font-bold text-slate-800 border border-white"
          >
            Passer le Test QCM
          </button>
        </div>
      </section>

    </div>
  );
};
