import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../../context/AdminContext';
import { X, Save, Layers, Coins, Sparkles, HelpCircle, Award } from 'lucide-react';

export const LevelModal = () => {
  const { isLevelModalOpen, setIsLevelModalOpen, selectedLevel, handleSaveLevel } = useAdmin();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price_dzd: 0,
    min_placement_score: 0,
    max_placement_score: 100,
    badge: 'Niveau Certifiant',
    thumbnail_url: '',
    is_published: true
  });

  useEffect(() => {
    if (selectedLevel) {
      setFormData({
        title: selectedLevel.title || '',
        description: selectedLevel.description || '',
        price_dzd: selectedLevel.price_dzd || 0,
        min_placement_score: selectedLevel.min_placement_score || 0,
        max_placement_score: selectedLevel.max_placement_score || 100,
        badge: selectedLevel.badge || 'Niveau Certifiant',
        thumbnail_url: selectedLevel.thumbnail_url || '',
        is_published: selectedLevel.is_published !== false
      });
    } else {
      setFormData({
        title: '',
        description: "Acquisition des fondamentaux de l'épiderme, diagnostic du film hydrolipidique et protocoles d'hygiène pré-thérapeutique.",
        price_dzd: 25000,
        min_placement_score: 0,
        max_placement_score: 40,
        badge: 'Niveau Certifiant',
        thumbnail_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
        is_published: true
      });
    }
  }, [selectedLevel, isLevelModalOpen]);

  if (!isLevelModalOpen) return null;

  const handleApplyPreset = (min, max, defaultTitle, defaultCompetencies) => {
    setFormData(prev => ({
      ...prev,
      min_placement_score: min,
      max_placement_score: max,
      title: prev.title || defaultTitle,
      description: defaultCompetencies
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    handleSaveLevel(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/40 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-white/80 p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/40 pb-3">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-600" />
            {selectedLevel ? 'Modifier le Niveau' : 'Ajouter un Nouveau Niveau'}
          </h3>
          <button 
            onClick={() => setIsLevelModalOpen(false)}
            className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Level Title */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Intitulé du Niveau *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ex: Niveau 1 (Fondamentaux & Barrière Cutanée)"
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-900"
            />
          </div>

          {/* Section: Score QCM d'Entrée & Description des Compétences */}
          <div className="p-3.5 rounded-2xl bg-cyan-50/60 border border-cyan-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black text-cyan-950 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-cyan-700" />
                Score QCM d'Entrée & Description des Compétences
              </label>
              <span className="text-[10px] font-bold text-cyan-800 bg-cyan-200/60 px-2 py-0.5 rounded-full">
                Défini par l'admin
              </span>
            </div>

            {/* Quick Presets according to QCM score */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-bold text-slate-500">Préréglages Score :</span>
              <button
                type="button"
                onClick={() => handleApplyPreset(
                  0, 
                  40, 
                  "Niveau 1 (Fondations & Barrière Cutanée)", 
                  "Acquisition des fondamentaux de l'épiderme, diagnostic du film hydrolipidique et protocoles d'hygiène pré-thérapeutique."
                )}
                className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white/80 hover:bg-white text-slate-700 border border-white"
              >
                0 - 40% (Débutant)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset(
                  41, 
                  75, 
                  "Niveau 2 (Traitements Esthétiques & Peeling)", 
                  "Maîtrise des peelings superficiels à moyens, protocoles de relipidisation et cosmétologie clinique ciblée."
                )}
                className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white/80 hover:bg-white text-slate-700 border border-white"
              >
                41 - 75% (Intermédiaire)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset(
                  76, 
                  100, 
                  "Niveau 3 (Expertise & Formulation Active)", 
                  "Expertise en dermo-cosmétique avancée, formulation active sur-mesure et prise en charge des protocoles complexes."
                )}
                className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white/80 hover:bg-white text-slate-700 border border-white"
              >
                76 - 100% (Expert)
              </button>
            </div>

            {/* Placement Score Thresholds */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-800 mb-1">Score QCM Min (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.min_placement_score}
                  onChange={(e) => setFormData({ ...formData, min_placement_score: parseInt(e.target.value, 10) || 0 })}
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-800 mb-1">Score QCM Max (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.max_placement_score}
                  onChange={(e) => setFormData({ ...formData, max_placement_score: parseInt(e.target.value, 10) || 100 })}
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs text-center font-bold"
                />
              </div>
            </div>

            {/* Description des Compétences liée au score */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Description des Compétences (Selon le score QCM de {formData.min_placement_score}% à {formData.max_placement_score}%) *
              </label>
              <textarea
                rows={3}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Décrivez les compétences que l'apprenant doit acquérir ou valider pour ce palier de score..."
                className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
              />
              <p className="text-[10px] text-cyan-900 mt-1">
                💡 Les apprenants obtenant entre <strong>{formData.min_placement_score}%</strong> et <strong>{formData.max_placement_score}%</strong> au test QCM de l'admin seront orientés vers ce niveau pour ces compétences.
              </p>
            </div>
          </div>

          {/* Price in Dinar Algérien (DA) */}
          <div className="p-3 rounded-2xl bg-white/60 border border-white/80">
            <label className="block text-xs font-black text-slate-900 mb-1 flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-cyan-700" />
              Tarif d'Accès au Niveau en Dinar Algérien (DA) *
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                step="500"
                required
                value={formData.price_dzd}
                onChange={(e) => setFormData({ ...formData, price_dzd: parseFloat(e.target.value) || 0 })}
                className="liquid-input flex-1 px-3 py-2 rounded-xl text-sm font-black text-slate-900"
              />
              <span className="text-xs font-black text-cyan-900 px-3 py-2 bg-white/70 rounded-xl border border-white">
                DZD (DA)
              </span>
            </div>
          </div>

          {/* Image & Publish */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Image de Présentation (URL)</label>
            <input
              type="url"
              value={formData.thumbnail_url}
              onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
            />
          </div>

          <div className="pt-1">
            <label className="inline-flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                className="w-4 h-4 rounded text-cyan-600 focus:ring-cyan-500"
              />
              <span className="text-xs font-bold text-slate-800">
                Publier immédiatement ce niveau pour les apprenants
              </span>
            </label>
          </div>

          {/* Footer buttons */}
          <div className="pt-3 border-t border-white/40 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsLevelModalOpen(false)}
              className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="liquid-btn-primary px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Enregistrer le Niveau
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
