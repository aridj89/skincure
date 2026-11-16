import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Settings, 
  Database, 
  Droplet, 
  Sliders, 
  Save, 
  ShieldCheck, 
  Sparkles,
  Coins,
  RefreshCw,
  HelpCircle
} from 'lucide-react';

export const PlatformSettings = () => {
  const { settings, health, showToast } = useAdmin();

  const [formData, setFormData] = useState({
    platformName: settings?.platformName || "SkinCure Academy",
    tagline: settings?.tagline || "Plateforme d'Enseignement Dermo-Cosmétique & Esthétique Médicale",
    supportEmail: settings?.supportEmail || "contact@skinecure.com",
    currency: "DZD (Dinar Algérien / DA)",
    currencySymbol: "DA",
    blurIntensity: 28,
    liquidAccent: "Ocean Azure",
    postgresUrl: "postgresql://postgres:postgres@localhost:5432/skinecure",
    placementTestEnabled: true
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast('Paramètres de SkinCure et devise DZD (DA) mis à jour !', 'success');
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="liquid-glass rounded-3xl p-6 shadow-xl">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
            <Sliders className="w-4 h-4" />
          </span>
          Configuration Plateforme & Devise Dinar Algérien (DA)
        </h2>
        <p className="mt-1 text-xs text-slate-600 font-medium">
          Personnalisez les paramètres généraux de SkinCure, la devise monétaire et le système d'évaluation QCM.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Section 1: Platform Branding & Currency */}
        <div className="liquid-glass rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
            <Droplet className="w-4 h-4 text-cyan-600" />
            Identité & Monnaie
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Nom de l'Académie E-Learning
              </label>
              <input
                type="text"
                value={formData.platformName}
                onChange={(e) => setFormData({ ...formData, platformName: e.target.value })}
                className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5 text-cyan-900">
                <Coins className="w-3.5 h-3.5 text-cyan-700" />
                Devise Officielle de Facturation
              </label>
              <input
                type="text"
                readOnly
                value="Dinar Algérien (DZD / DA)"
                className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-black text-cyan-950 bg-cyan-100/50 cursor-not-allowed"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Slogan & Orientation Pédagogique
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-medium text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Pédagogie & Évaluations */}
        <div className="liquid-glass rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-cyan-600" />
            Règles d'Évaluation & Déblocage
          </h3>

          <div className="p-3.5 rounded-2xl bg-white/40 border border-white/60 space-y-2 text-xs text-slate-700">
            <div className="font-bold text-slate-900">Architecture Pédagogique Active :</div>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li><strong>Test QCM d’Entrée</strong> : Obligatoire pour tout nouvel apprenant pour orienter vers le bon niveau.</li>
              <li><strong>Niveaux & Chapitres</strong> : Nombre entièrement déterminé et modulable par l'administrateur.</li>
              <li><strong>Format des Cours</strong> : Vidéo en streaming + Support de cours au format PDF.</li>
              <li><strong>QCM de Passage</strong> : Obligatoire à la fin de chaque chapitre pour débloquer le chapitre suivant.</li>
            </ul>
          </div>
        </div>

        {/* Section 3: Database & PostgreSQL Target */}
        <div className="liquid-glass rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-600" />
              Base de Données PostgreSQL
            </h3>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              PostgreSQL Ready
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Chaîne de Connexion PostgreSQL (DATABASE_URL)
            </label>
            <input
              type="text"
              value={formData.postgresUrl}
              onChange={(e) => setFormData({ ...formData, postgresUrl: e.target.value })}
              className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-mono font-medium text-slate-900"
            />
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="liquid-btn-primary px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-xl"
          >
            {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {isSaving ? 'Enregistrement...' : 'Enregistrer les Paramètres'}
          </button>
        </div>

      </form>

    </div>
  );
};
