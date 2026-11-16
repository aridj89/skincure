import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../../context/AdminContext';
import { X, Save, FolderPlus, HelpCircle } from 'lucide-react';

export const ChapterModal = () => {
  const { isChapterModalOpen, setIsChapterModalOpen, selectedChapterTarget, handleSaveChapter } = useAdmin();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    passing_score_percent: 70
  });

  useEffect(() => {
    if (selectedChapterTarget && selectedChapterTarget.chapter) {
      setFormData({
        title: selectedChapterTarget.chapter.title || '',
        description: selectedChapterTarget.chapter.description || '',
        passing_score_percent: selectedChapterTarget.chapter.passing_score_percent || 70
      });
    } else {
      setFormData({
        title: '',
        description: '',
        passing_score_percent: 70
      });
    }
  }, [selectedChapterTarget, isChapterModalOpen]);

  if (!isChapterModalOpen || !selectedChapterTarget) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    handleSaveChapter(
      selectedChapterTarget.levelId,
      formData,
      selectedChapterTarget.chapter?.id
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/40 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-white/80 p-6 space-y-4">
        
        <div className="flex items-center justify-between border-b border-white/40 pb-3">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <FolderPlus className="w-4 h-4 text-cyan-600" />
            {selectedChapterTarget.chapter ? 'Modifier le Chapitre' : 'Ajouter un Nouveau Chapitre'}
          </h3>
          <button 
            onClick={() => setIsChapterModalOpen(false)}
            className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Titre du Chapitre *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ex: Chapitre 1 : Architecture Moléculaire"
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Description</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Thèmes abordés dans ce chapitre..."
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/40 space-y-1.5">
            <label className="block text-xs font-black text-amber-950 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
              Score QCM Requis pour Débloquer le Chapitre Suivant (%)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="50"
                max="100"
                required
                value={formData.passing_score_percent}
                onChange={(e) => setFormData({ ...formData, passing_score_percent: parseInt(e.target.value, 10) || 70 })}
                className="liquid-input w-24 px-3 py-1.5 rounded-xl text-xs text-center font-bold"
              />
              <span className="text-[11px] text-slate-600">
                L'apprenant doit obligatoirement obtenir ce pourcentage au QCM de ce chapitre pour débloquer le prochain chapitre.
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-white/40 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsChapterModalOpen(false)}
              className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="liquid-btn-primary px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Enregistrer le Chapitre
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

