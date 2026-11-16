import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  X, 
  Save, 
  Plus, 
  Trash2, 
  Layers, 
  Video, 
  FileText, 
  CheckSquare, 
  FileSpreadsheet, 
  Sparkles,
  Image as ImageIcon
} from 'lucide-react';

export const CourseEditorModal = () => {
  const { 
    isCourseModalOpen, 
    setIsCourseModalOpen, 
    selectedCourse, 
    handleSaveCourse 
  } = useAdmin();

  const [activeTab, setActiveTab] = useState('general'); // 'general' | 'curriculum'
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    category: 'Dermatologie Fondamentale',
    level: 'Intermédiaire',
    price: 0,
    duration_hours: 0,
    thumbnail_url: '',
    badge: 'Nouveau',
    is_published: false,
    modules: []
  });

  useEffect(() => {
    if (selectedCourse) {
      setFormData({
        title: selectedCourse.title || '',
        subtitle: selectedCourse.subtitle || '',
        description: selectedCourse.description || '',
        category: selectedCourse.category || 'Dermatologie Fondamentale',
        level: selectedCourse.level || 'Intermédiaire',
        price: selectedCourse.price || 0,
        duration_hours: selectedCourse.duration_hours || 0,
        thumbnail_url: selectedCourse.thumbnail_url || '',
        badge: selectedCourse.badge || 'Nouveau',
        is_published: !!selectedCourse.is_published,
        modules: selectedCourse.modules ? JSON.parse(JSON.stringify(selectedCourse.modules)) : []
      });
    } else {
      // Clean template for new course (no fake modules or lessons)
      setFormData({
        title: '',
        subtitle: '',
        description: '',
        category: 'Dermatologie Fondamentale',
        level: 'Intermédiaire',
        price: 0,
        duration_hours: 0,
        thumbnail_url: '',
        badge: 'Nouveau',
        is_published: false,
        modules: []
      });
    }
  }, [selectedCourse, isCourseModalOpen]);

  if (!isCourseModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Veuillez renseigner un titre pour la formation.');
      return;
    }
    handleSaveCourse(formData);
  };

  // Module Handlers
  const handleAddModule = () => {
    const newMod = {
      id: `mod-${Date.now()}`,
      title: `Module ${formData.modules.length + 1}`,
      description: '',
      lessons: []
    };
    setFormData(prev => ({ ...prev, modules: [...prev.modules, newMod] }));
  };

  const handleRemoveModule = (index) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.filter((_, idx) => idx !== index)
    }));
  };

  const handleUpdateModuleTitle = (index, title) => {
    setFormData(prev => {
      const updated = [...prev.modules];
      updated[index].title = title;
      return { ...prev, modules: updated };
    });
  };

  // Lesson Handlers
  const handleAddLesson = (modIndex) => {
    const newLesson = {
      id: `les-${Date.now()}`,
      title: `Leçon ${formData.modules[modIndex].lessons ? formData.modules[modIndex].lessons.length + 1 : 1}`,
      content_type: 'video',
      duration_minutes: 15,
      is_preview: false
    };
    setFormData(prev => {
      const updated = [...prev.modules];
      if (!updated[modIndex].lessons) updated[modIndex].lessons = [];
      updated[modIndex].lessons.push(newLesson);
      return { ...prev, modules: updated };
    });
  };

  const handleRemoveLesson = (modIndex, lessonIndex) => {
    setFormData(prev => {
      const updated = [...prev.modules];
      updated[modIndex].lessons = updated[modIndex].lessons.filter((_, idx) => idx !== lessonIndex);
      return { ...prev, modules: updated };
    });
  };

  const handleUpdateLesson = (modIndex, lessonIndex, field, value) => {
    setFormData(prev => {
      const updated = [...prev.modules];
      updated[modIndex].lessons[lessonIndex][field] = value;
      return { ...prev, modules: updated };
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-xl bg-sky-950/40 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-white/80 my-8">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/50 flex items-center justify-between bg-white/30">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-600" />
              {selectedCourse ? 'Modifier la Formation' : 'Créer une Nouvelle Formation'}
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              Renseignez les détails du cursus et structurez vos modules et leçons.
            </p>
          </div>

          <button
            onClick={() => setIsCourseModalOpen(false)}
            className="liquid-btn p-2 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 pt-3 flex gap-2 border-b border-white/40 bg-white/20">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2 rounded-t-xl text-xs font-bold transition-all border-b-2 ${
              activeTab === 'general'
                ? 'border-cyan-600 text-cyan-900 bg-white/40'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Informations Générales
          </button>
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`px-4 py-2 rounded-t-xl text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
              activeTab === 'curriculum'
                ? 'border-cyan-600 text-cyan-900 bg-white/40'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-cyan-700" />
            Curriculum & Modules ({formData.modules.length})
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Scrollable Form Body */}
          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
            
            {activeTab === 'general' && (
              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Titre de la Formation *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Ex: Analyse Cutanée & Prescription Cosmétique"
                    className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
                  />
                </div>

                {/* Subtitle */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Sous-titre / Résumé
                  </label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    placeholder="Ex: Formation pratique et scientifique pour praticiens"
                    className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-medium text-slate-900"
                  />
                </div>

                {/* Category & Level */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Catégorie Spécialisée
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="liquid-input w-full px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
                    >
                      <option value="Dermatologie Fondamentale">Dermatologie Fondamentale</option>
                      <option value="Traitements Esthétiques">Traitements Esthétiques</option>
                      <option value="Formulation & R&D">Formulation & R&D</option>
                      <option value="Diagnostic Clinique">Diagnostic Clinique</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Niveau Recommandé
                    </label>
                    <select
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                      className="liquid-input w-full px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
                    >
                      <option value="Débutant">Débutant</option>
                      <option value="Intermédiaire">Intermédiaire</option>
                      <option value="Avancé">Avancé</option>
                      <option value="Expert Masterclass">Expert Masterclass</option>
                    </select>
                  </div>
                </div>

                {/* Price, Duration, Badge */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Tarif (€)
                    </label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="liquid-input w-full px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Durée (heures)
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      value={formData.duration_hours}
                      onChange={(e) => setFormData({ ...formData, duration_hours: e.target.value })}
                      className="liquid-input w-full px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Badge Visuel
                    </label>
                    <input
                      type="text"
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      placeholder="Nouveau, Certifié, Masterclass..."
                      className="liquid-input w-full px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
                    />
                  </div>
                </div>

                {/* Thumbnail Image URL */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Image de Couverture (URL)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={formData.thumbnail_url}
                      onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="liquid-input flex-1 px-4 py-2.5 rounded-2xl text-xs font-medium text-slate-900"
                    />
                    {formData.thumbnail_url && (
                      <img 
                        src={formData.thumbnail_url} 
                        alt="Preview" 
                        className="w-10 h-10 rounded-xl object-cover border border-white/60"
                      />
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Description Détaillée du Programme
                  </label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Présentez les objectifs pédagogiques et les compétences visées..."
                    className="liquid-input w-full px-4 py-2 rounded-2xl text-xs font-medium text-slate-900"
                  />
                </div>

                {/* Published Checkbox */}
                <div className="pt-2">
                  <label className="inline-flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_published}
                      onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                      className="w-4 h-4 rounded text-cyan-600 focus:ring-cyan-500"
                    />
                    <span className="text-xs font-bold text-slate-800">
                      Rendre cette formation immédiatement publique sur la plateforme
                    </span>
                  </label>
                </div>

              </div>
            )}

            {/* Curriculum Tab */}
            {activeTab === 'curriculum' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-700">
                    Structure des Modules d'Enseignement
                  </p>
                  <button
                    type="button"
                    onClick={handleAddModule}
                    className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-cyan-900 flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-cyan-700" />
                    Ajouter un Module
                  </button>
                </div>

                {formData.modules.length > 0 ? (
                  formData.modules.map((mod, modIdx) => (
                    <div key={mod.id || modIdx} className="p-4 rounded-2xl bg-white/45 border border-white/70 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <input
                            type="text"
                            value={mod.title}
                            onChange={(e) => handleUpdateModuleTitle(modIdx, e.target.value)}
                            className="liquid-input w-full px-3 py-1.5 rounded-xl text-xs font-bold text-slate-900"
                            placeholder="Titre du module"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveModule(modIdx)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                          title="Supprimer ce module"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Lessons list inside module */}
                      <div className="pl-3 border-l-2 border-cyan-400/40 space-y-2">
                        {(mod.lessons || []).map((les, lesIdx) => (
                          <div key={les.id || lesIdx} className="p-2.5 rounded-xl bg-white/50 border border-white/60 flex items-center justify-between gap-2">
                            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <input
                                type="text"
                                value={les.title}
                                onChange={(e) => handleUpdateLesson(modIdx, lesIdx, 'title', e.target.value)}
                                placeholder="Titre de la leçon"
                                className="liquid-input px-2 py-1 rounded-lg text-xs font-medium text-slate-900 col-span-2"
                              />
                              <div className="flex items-center gap-1">
                                <select
                                  value={les.content_type}
                                  onChange={(e) => handleUpdateLesson(modIdx, lesIdx, 'content_type', e.target.value)}
                                  className="liquid-input px-2 py-1 rounded-lg text-[11px] font-medium text-slate-800"
                                >
                                  <option value="video">Vidéo 4K</option>
                                  <option value="protocol">Protocole Clinique</option>
                                  <option value="article">Fiche Scientifique</option>
                                  <option value="quiz">Quiz Évaluatif</option>
                                </select>
                                <input
                                  type="number"
                                  value={les.duration_minutes}
                                  onChange={(e) => handleUpdateLesson(modIdx, lesIdx, 'duration_minutes', e.target.value)}
                                  className="liquid-input w-14 px-1 py-1 rounded-lg text-[11px] text-center font-medium"
                                  title="Minutes"
                                />
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleRemoveLesson(modIdx, lesIdx)}
                              className="text-slate-400 hover:text-rose-600 p-1"
                              title="Supprimer la leçon"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}

                        <button
                          type="button"
                          onClick={() => handleAddLesson(modIdx)}
                          className="text-[11px] font-bold text-cyan-800 hover:text-cyan-950 flex items-center gap-1 mt-1"
                        >
                          <Plus className="w-3 h-3" /> Ajouter une Leçon
                        </button>
                      </div>

                    </div>
                  ))
                ) : (
                  <div className="py-6 text-center text-slate-500 text-xs bg-white/20 rounded-2xl border border-white/40">
                    Aucun module créé pour l'instant. Cliquez sur "Ajouter un Module" pour commencer.
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 border-t border-white/50 bg-white/30 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsCourseModalOpen(false)}
              className="liquid-btn px-4 py-2 rounded-2xl text-xs font-bold text-slate-700"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="liquid-btn-primary px-5 py-2 rounded-2xl text-xs font-bold flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Enregistrer la Formation
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
