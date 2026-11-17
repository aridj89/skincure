import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../../context/AdminContext';
import { X, Save, Video, FileText, Clock, ExternalLink, Link as LinkIcon, CheckCircle2 } from 'lucide-react';

export const LessonModal = () => {
  const { isLessonModalOpen, setIsLessonModalOpen, selectedLessonTarget, handleSaveLesson } = useAdmin();

  // Mode: 'video' | 'pdf' | 'course' (both)
  const [contentType, setContentType] = useState('video');

  const [formData, setFormData] = useState({
    title: '',
    type: 'video',
    video_url: '',
    pdf_url: '',
    pdf_name: '',
    duration_minutes: 20,
    content_text: ''
  });

  useEffect(() => {
    if (selectedLessonTarget && selectedLessonTarget.lesson) {
      const les = selectedLessonTarget.lesson;
      const initialType = les.type || (les.video_url && !les.pdf_url ? 'video' : !les.video_url && les.pdf_url ? 'pdf' : 'course');
      setContentType(initialType);
      setFormData({
        title: les.title || '',
        type: initialType,
        video_url: les.video_url || '',
        pdf_url: les.pdf_url || '',
        pdf_name: les.pdf_name || '',
        duration_minutes: les.duration_minutes || 20,
        content_text: les.content_text || ''
      });
    } else {
      const defaultType = selectedLessonTarget?.initialType || 'video';
      setContentType(defaultType);
      setFormData({
        title: '',
        type: defaultType,
        video_url: '',
        pdf_url: '',
        pdf_name: '',
        duration_minutes: 20,
        content_text: ''
      });
    }
  }, [selectedLessonTarget, isLessonModalOpen]);

  if (!isLessonModalOpen || !selectedLessonTarget) return null;

  const handleTypeChange = (type) => {
    setContentType(type);
    setFormData(prev => ({ ...prev, type }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    // Build payload according to selected type
    const payload = {
      ...formData,
      type: contentType,
      video_url: contentType === 'pdf' ? '' : formData.video_url.trim(),
      pdf_url: contentType === 'video' ? '' : formData.pdf_url.trim(),
      pdf_name: contentType === 'video' ? '' : (formData.pdf_name || (formData.title ? `${formData.title}.pdf` : 'Support-Cours.pdf'))
    };

    handleSaveLesson(
      selectedLessonTarget.levelId,
      selectedLessonTarget.chapterId,
      payload,
      selectedLessonTarget.lesson?.id
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/40 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-white/80 p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/40 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-900 flex items-center justify-center">
              {contentType === 'video' ? <Video className="w-4 h-4 text-cyan-700" /> : 
               contentType === 'pdf' ? <FileText className="w-4 h-4 text-emerald-700" /> : 
               <LinkIcon className="w-4 h-4 text-indigo-700" />}
            </span>
            <div>
              <h3 className="text-base font-black text-slate-900">
                {selectedLessonTarget.lesson ? 'Modifier le Contenu' : 'Ajouter un Contenu par Lien'}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Vidéos & Supports PDF intégrés via lien direct (YouTube, Drive, Vimeo, Cloud)
              </p>
            </div>
          </div>

          <button 
            onClick={() => setIsLessonModalOpen(false)}
            className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white/50 border border-white/70">
          <button
            type="button"
            onClick={() => handleTypeChange('video')}
            className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              contentType === 'video'
                ? 'bg-sky-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            Vidéo (b link)
          </button>

          <button
            type="button"
            onClick={() => handleTypeChange('pdf')}
            className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              contentType === 'pdf'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            PDF (b link)
          </button>

          <button
            type="button"
            onClick={() => handleTypeChange('course')}
            className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              contentType === 'course'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            Vidéo + PDF
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              {contentType === 'video' ? 'Titre de la Vidéo *' : contentType === 'pdf' ? 'Titre du Support PDF *' : 'Titre du Cours *'}
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder={contentType === 'video' ? "Ex: Démonstration Pratique - Peeling superficiel aux AHA" : contentType === 'pdf' ? "Ex: Guide Clinique & Fiche Posologie" : "Ex: Module Théorique & Pratique"}
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-900"
            />
          </div>

          {/* Section 1: Video Link (shown if video or course) */}
          {(contentType === 'video' || contentType === 'course') && (
            <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-400/30 space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-black text-sky-950 flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-sky-700" />
                  Lien de la Vidéo (b link) *
                </label>
                {formData.video_url && (
                  <a
                    href={formData.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-sky-700 hover:underline flex items-center gap-1"
                  >
                    Tester le lien <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <input
                type="url"
                required={contentType === 'video'}
                value={formData.video_url}
                onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                placeholder="https://www.youtube.com/... ou https://vimeo.com/... ou Drive link"
                className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-mono text-slate-900"
              />
              <p className="text-[10px] text-slate-500">
                Formats acceptés : Liens YouTube, Vimeo, Google Drive vidéo, Loom ou lien MP4 direct.
              </p>
            </div>
          )}

          {/* Section 2: PDF Link (shown if pdf or course) */}
          {(contentType === 'pdf' || contentType === 'course') && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-black text-emerald-950 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-emerald-700" />
                  Lien du Document PDF (b link) *
                </label>
                {formData.pdf_url && (
                  <a
                    href={formData.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-emerald-700 hover:underline flex items-center gap-1"
                  >
                    Ouvrir le PDF <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={formData.pdf_name}
                  onChange={(e) => setFormData({ ...formData, pdf_name: e.target.value })}
                  placeholder="Nom du fichier (ex: Fiche-Synthese.pdf)"
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
                />
                <input
                  type="url"
                  required={contentType === 'pdf'}
                  value={formData.pdf_url}
                  onChange={(e) => setFormData({ ...formData, pdf_url: e.target.value })}
                  placeholder="Lien PDF (https://drive.google.com/... ou direct)"
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-mono text-slate-900"
                />
              </div>
              <p className="text-[10px] text-slate-500">
                Formats acceptés : Lien Google Drive partagé, Dropbox, Cloud ou URL directe vers le fichier .pdf.
              </p>
            </div>
          )}

          {/* Duration & Notes */}
          <div className="grid grid-cols-2 gap-3">
            {(contentType === 'video' || contentType === 'course') && (
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Durée Vidéo (minutes)</label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min="1"
                    max="300"
                    value={formData.duration_minutes}
                    onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value, 10) || 20 })}
                    className="liquid-input w-full px-3 py-2 rounded-xl text-xs text-center font-bold"
                  />
                  <span className="text-xs text-slate-500 font-semibold">min</span>
                </div>
              </div>
            )}

            <div className={contentType === 'pdf' ? 'col-span-2' : ''}>
              <label className="block text-xs font-bold text-slate-800 mb-1">Description / Objectifs</label>
              <textarea
                rows={2}
                value={formData.content_text}
                onChange={(e) => setFormData({ ...formData, content_text: e.target.value })}
                placeholder="Points clés, instructions cliniques..."
                className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
              />
            </div>
          </div>

          {/* Footer buttons */}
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
              Enregistrer le Contenu
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
