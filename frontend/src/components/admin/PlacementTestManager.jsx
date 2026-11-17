import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  HelpCircle, 
  Plus, 
  Trash2, 
  Save, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Sliders, 
  AlertCircle 
} from 'lucide-react';

export const PlacementTestManager = () => {
  const { placementTest, handleSavePlacementTest, levels } = useAdmin();

  const [testData, setTestData] = useState({
    title: "Test de Positionnement & Diagnostic Initial SkinCure",
    description: "Ce test QCM permet à l'administration d'évaluer les connaissances de l'apprenant afin de lui affecter automatiquement ou manuellement le niveau approprié.",
    duration_minutes: 25,
    is_active: true,
    level_thresholds: [
      { min_score: 0, max_score: 40, level_name: "Niveau 1" },
      { min_score: 41, max_score: 75, level_name: "Niveau 2" },
      { min_score: 76, max_score: 100, level_name: "Niveau 3" }
    ],
    questions: []
  });

  useEffect(() => {
    if (placementTest) {
      setTestData({
        title: placementTest.title || "",
        description: placementTest.description || "",
        duration_minutes: placementTest.duration_minutes || 25,
        is_active: placementTest.is_active !== false,
        level_thresholds: placementTest.level_thresholds || [],
        questions: placementTest.questions ? JSON.parse(JSON.stringify(placementTest.questions)) : []
      });
    }
  }, [placementTest]);

  // Questions Handlers
  const handleAddQuestion = () => {
    const newQ = {
      id: `q-${Date.now()}`,
      question: "Nouvelle question d'évaluation clinique ?",
      options: ["Choix A", "Choix B", "Choix C", "Choix D"],
      correct_index: 0,
      points: 20
    };
    setTestData(prev => ({ ...prev, questions: [...prev.questions, newQ] }));
  };

  const handleRemoveQuestion = (idx) => {
    setTestData(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== idx)
    }));
  };

  const handleUpdateQuestion = (idx, field, value) => {
    setTestData(prev => {
      const updated = [...prev.questions];
      updated[idx][field] = value;
      return { ...prev, questions: updated };
    });
  };

  const handleUpdateOption = (qIdx, optIdx, value) => {
    setTestData(prev => {
      const updated = [...prev.questions];
      updated[qIdx].options[optIdx] = value;
      return { ...prev, questions: updated };
    });
  };

  // Threshold Handlers
  const handleAddThreshold = () => {
    setTestData(prev => ({
      ...prev,
      level_thresholds: [
        ...prev.level_thresholds,
        { 
          min_score: 0, 
          max_score: 100, 
          level_name: `Niveau ${prev.level_thresholds.length + 1}`,
          competencies_description: ""
        }
      ]
    }));
  };

  const handleRemoveThreshold = (idx) => {
    setTestData(prev => ({
      ...prev,
      level_thresholds: prev.level_thresholds.filter((_, i) => i !== idx)
    }));
  };

  const handleUpdateThreshold = (idx, field, value) => {
    setTestData(prev => {
      const updated = [...prev.level_thresholds];
      updated[idx][field] = value;
      return { ...prev, level_thresholds: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSavePlacementTest(testData);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Card */}
      <div className="liquid-glass rounded-3xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </span>
              Test QCM de Positionnement Initial (Évaluation d’Entrée)
            </h2>
            <p className="mt-1 text-xs text-slate-600 font-medium">
              Chaque apprenant passe ce test initial pour que l'administration détermine automatiquement ou manuellement dans quel niveau il débute.
            </p>
          </div>

          <button
            onClick={handleSubmit}
            className="liquid-btn-primary px-5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg"
          >
            <Save className="w-4 h-4" />
            Enregistrer le QCM
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Test General Settings */}
        <div className="liquid-glass rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-600" />
            Paramètres du Test d'Entrée
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Titre de l'Évaluation
              </label>
              <input
                type="text"
                value={testData.title}
                onChange={(e) => setTestData({ ...testData, title: e.target.value })}
                className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Durée Limite (Minutes)
              </label>
              <input
                type="number"
                min="5"
                max="180"
                value={testData.duration_minutes}
                onChange={(e) => setTestData({ ...testData, duration_minutes: parseInt(e.target.value, 10) || 20 })}
                className="liquid-input w-full px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-900"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Description & Instructions aux Apprenants
              </label>
              <textarea
                rows={2}
                value={testData.description}
                onChange={(e) => setTestData({ ...testData, description: e.target.value })}
                className="liquid-input w-full px-4 py-2 rounded-2xl text-xs font-medium text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Level Scoring Thresholds (Barème d'affectation des Niveaux) */}
        <div className="liquid-glass rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-600" />
                Barème d'Affectation des Niveaux selon le Score
              </h3>
              <p className="text-xs text-slate-500">L'admin définit quel score oriente l'apprenant vers quel niveau.</p>
            </div>

            <button
              type="button"
              onClick={handleAddThreshold}
              className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-cyan-900 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5 text-cyan-700" />
              Ajouter un Palier
            </button>
          </div>

          <div className="space-y-3">
            {testData.level_thresholds.map((th, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white/55 border border-white/80 space-y-3 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <label className="block text-[11px] font-bold text-slate-700 mb-0.5">Niveau Cible</label>
                    <input
                      type="text"
                      value={th.level_name}
                      onChange={(e) => handleUpdateThreshold(idx, 'level_name', e.target.value)}
                      placeholder="Ex: Niveau 1 (Fondations & Barrière Cutanée)"
                      className="liquid-input w-full px-3 py-1.5 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Score Min (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={th.min_score}
                        onChange={(e) => handleUpdateThreshold(idx, 'min_score', parseInt(e.target.value, 10) || 0)}
                        className="liquid-input w-20 px-2 py-1.5 rounded-xl text-xs text-center font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Score Max (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={th.max_score}
                        onChange={(e) => handleUpdateThreshold(idx, 'max_score', parseInt(e.target.value, 10) || 100)}
                        className="liquid-input w-20 px-2 py-1.5 rounded-xl text-xs text-center font-bold"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveThreshold(idx)}
                      className="text-slate-400 hover:text-rose-600 p-2 mt-4"
                      title="Supprimer ce palier"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Description des Compétences selon ce score QCM */}
                <div className="pt-2 border-t border-white/60">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-black text-cyan-950 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-700" />
                      Description des Compétences (Palier Score QCM : {th.min_score}% à {th.max_score}%) *
                    </label>
                    <span className="text-[10px] text-slate-500 font-medium">
                      Déterminé par l'admin
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    value={th.competencies_description || ''}
                    onChange={(e) => handleUpdateThreshold(idx, 'competencies_description', e.target.value)}
                    placeholder="Description précise des compétences cliniques et théoriques associées à ce score au test QCM..."
                    className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Questions Builder */}
        <div className="liquid-glass rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-cyan-600" />
                Questions du Test QCM ({testData.questions.length})
              </h3>
              <p className="text-xs text-slate-500">Cochez le cercle correspondant à la bonne réponse pour chaque question.</p>
            </div>

            <button
              type="button"
              onClick={handleAddQuestion}
              className="liquid-btn-primary px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Ajouter une Question
            </button>
          </div>

          <div className="space-y-4">
            {testData.questions.map((q, qIdx) => (
              <div key={q.id || qIdx} className="p-4 sm:p-5 rounded-2xl bg-white/45 border border-white/70 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <span className="text-[10px] font-black uppercase text-cyan-900 bg-cyan-100 px-2 py-0.5 rounded mr-2">
                      Question {qIdx + 1}
                    </span>
                    <input
                      type="text"
                      value={q.question}
                      onChange={(e) => handleUpdateQuestion(qIdx, 'question', e.target.value)}
                      placeholder="Intitulé de la question..."
                      className="liquid-input w-full mt-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(qIdx)}
                    className="text-slate-400 hover:text-rose-600 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Options List with radio selector for correct answer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {q.options.map((opt, optIdx) => {
                    const isCorrect = q.correct_index === optIdx;
                    return (
                      <div 
                        key={optIdx} 
                        className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all ${
                          isCorrect 
                            ? 'bg-emerald-500/15 border-emerald-400/50 shadow-xs' 
                            : 'bg-white/50 border-white/70'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`correct-opt-${qIdx}`}
                          checked={isCorrect}
                          onChange={() => handleUpdateQuestion(qIdx, 'correct_index', optIdx)}
                          className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-slate-500">{String.fromCharCode(65 + optIdx)}.</span>
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => handleUpdateOption(qIdx, optIdx, e.target.value)}
                          className="liquid-input flex-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-900"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {testData.questions.length === 0 && (
              <div className="py-8 text-center text-slate-500 text-xs bg-white/20 rounded-2xl border border-white/50">
                Aucune question dans le test. Cliquez sur "Ajouter une Question" ci-dessus.
              </div>
            )}
          </div>
        </div>

        {/* Footer save */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="liquid-btn-primary px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-xl"
          >
            <Save className="w-4 h-4" />
            Enregistrer le Test de Positionnement
          </button>
        </div>

      </form>

    </div>
  );
};

