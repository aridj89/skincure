import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../../context/AdminContext';
import { X, Save, Video, FileText, Clock } from 'lucide-react';

export const LessonModal = () => {
  const { isLessonModalOpen, setIsLessonModalOpen, selectedLessonTarget, handleSaveLesson } = useAdmin();

  const [formData, setFormData] = useState({
    title: '',
    video_url: '',
    pdf_url: '',
    pdf_name: '',
    duration_minutes: 20,
    content_text: ''
  });

  useEffect(() => {
    if (selectedLessonTarget && selectedLessonTarget.lesson) {
      setFormData({
        title: selectedLessonTarget.lesson.title || '',
        video_url: selectedLessonTarget.lesson.video_url || '',
        pdf_url: selectedLessonTarget.lesson.pdf_url || '',
        pdf_name: selectedLessonTarget.lesson.pdf_name || '',
        duration_minutes: selectedLessonTarget.lesson.duration_minutes || 20,
        content_text: selectedLessonTarget.lesson.content_text || ''
      });
    } else {
      setFormData({
        title: '',
        video_url: '',
        pdf_url: '',
        pdf_name: '',
        duration_minutes: 20,
        content_text: ''
      });
    }
  }, [selectedLessonTarget, isLessonModalOpen]);

  if (!isLessonModalOpen || !selectedLessonTarget) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    handleSaveLesson(
      selectedLessonTarget.levelId,
      selectedLessonTarget.chapterId,
      formData,
      selectedLessonTarget.lesson?.id
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/40 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-white/80 p-6 space-y-4">
        
        <div className="flex items-center justify-between border-b border-white/40 pb-3">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Video className="w-4 h-4 text-cyan-600" />
            {selectedLessonTarget.lesson ? 'Modifier le Cours' : 'Ajouter un Cours (Vidéo + PDF)'}
          </h3>
          <button 
            onClick={() => setIsLessonModalOpen(false)}
            className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Titre du Cours *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ex: Protocole Pratique de Relipidisation Cutanée"
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-900"
            />
          </div>

          {/* Section 1: Video */}
          <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-400/30 space-y-2">
            <label className="block text-xs font-black text-sky-950 flex items-center gap-1.5">
              <Video className="w-3.5 h-3.5 text-sky-700" />
              Lien de la Vidéo du Cours (URL / Vimeo / YouTube / HLS) *
            </label>
            <input
              type="url"
              value={formData.video_url}
              onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
              placeholder="https://player.vimeo.com/video/... ou https://..."
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-mono text-slate-900"
            />
          </div>

          {/* Section 2: PDF Document */}
          <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 space-y-2">
            <label className="block text-xs font-black text-emerald-950 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-emerald-700" />
              Support de Cours PDF (Lien ou Fichier PDF) *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={formData.pdf_name}
                onChange={(e) => setFormData({ ...formData, pdf_name: e.target.value })}
                placeholder="Nom du PDF (ex: Fiche-Clinique.pdf)"
                className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
              />
              <input
                type="url"
                value={formData.pdf_url}
                onChange={(e) => setFormData({ ...formData, pdf_url: e.target.value })}
                placeholder="URL du PDF (https://...)"
                className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-mono text-slate-900"
              />
            </div>
            <p className="text-[10px] text-slate-500">Chaque cours est fourni sous la double forme d'une vidéo et d'un support PDF téléchargeable.</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Durée Estimée (minutes)</label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min="5"
                  max="300"
                  value={formData.duration_minutes}
                  onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value, 10) || 20 })}
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs text-center font-bold"
                />
                <span className="text-xs text-slate-500">min</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Résumé / Notes du Cours</label>
            <textarea
              rows={2}
              value={formData.content_text}
              onChange={(e) => setFormData({ ...formData, content_text: e.target.value })}
              placeholder="Points clés abordés dans la vidéo et le document PDF..."
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
            />
          </div>

          <div className="pt-3 border-t border-white/40 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsLessonModalOpen(false)}
              className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="liquid-btn-primary px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Enregistrer le Cours
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

