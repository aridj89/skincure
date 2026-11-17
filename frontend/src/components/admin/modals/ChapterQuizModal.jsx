import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../../context/AdminContext';
import { X, Save, HelpCircle, Plus, Trash2, CheckCircle2, Lock, ArrowRight, Sparkles } from 'lucide-react';

export const ChapterQuizModal = () => {
  const { isQuizModalOpen, setIsQuizModalOpen, selectedQuizTarget, handleSaveChapterQuiz } = useAdmin();

  const [quizData, setQuizData] = useState({
    title: '',
    passing_score: 75,
    questions: []
  });

  useEffect(() => {
    if (selectedQuizTarget && selectedQuizTarget.quiz) {
      const q = selectedQuizTarget.quiz;
      setQuizData({
        title: q.title || `QCM de Passage : ${selectedQuizTarget.chapterTitle || 'Validation de Chapitre'}`,
        passing_score: q.passing_score || 75,
        questions: q.questions && q.questions.length > 0 
          ? JSON.parse(JSON.stringify(q.questions)) 
          : [
              {
                id: `chap-q-${Date.now()}-1`,
                question: "Quelle est la principale contre-indication à respecter avant de passer au protocole suivant ?",
                options: [
                  "Présence d'une lésion cutanée active ou infection virale (herpès)",
                  "Hydratation cutanée normale",
                  "Phototype I ou II selon Fitzpatrick",
                  "Absence d'allergie connue"
                ],
                correct_index: 0
              },
              {
                id: `chap-q-${Date.now()}-2`,
                question: "Quel temps de pause maximal est préconisé pour éviter l'épidermolyse ?",
                options: [
                  "15 à 20 minutes",
                  "2 à 4 minutes sous surveillance visuelle constante",
                  "45 minutes avec pansement occlusif",
                  "Aucune limite si le patient tolère"
                ],
                correct_index: 1
              }
            ]
      });
    } else {
      setQuizData({
        title: 'QCM de Validation du Chapitre',
        passing_score: 75,
        questions: []
      });
    }
  }, [selectedQuizTarget, isQuizModalOpen]);

  if (!isQuizModalOpen || !selectedQuizTarget) return null;

  const currentChapName = selectedQuizTarget.chapterTitle || `Chapitre ${selectedQuizTarget.chapIdx || 1}`;
  const nextChapName = selectedQuizTarget.nextChapterTitle || `Chapitre ${(selectedQuizTarget.chapIdx || 1) + 1}`;

  const handleAddQuestion = () => {
    const newQ = {
      id: `chap-q-${Date.now()}`,
      question: "Nouvelle question de contrôle clinique ?",
      options: ["Option A", "Option B", "Option C", "Option D"],
      correct_index: 0
    };
    setQuizData(prev => ({ ...prev, questions: [...prev.questions, newQ] }));
  };

  const handleRemoveQuestion = (idx) => {
    setQuizData(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== idx)
    }));
  };

  const handleUpdateQuestion = (idx, field, value) => {
    setQuizData(prev => {
      const updated = [...prev.questions];
      updated[idx][field] = value;
      return { ...prev, questions: updated };
    });
  };

  const handleUpdateOption = (qIdx, optIdx, value) => {
    setQuizData(prev => {
      const updated = [...prev.questions];
      updated[qIdx].options[optIdx] = value;
      return { ...prev, questions: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSaveChapterQuiz(
      selectedQuizTarget.levelId,
      selectedQuizTarget.chapterId,
      quizData
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/45 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-white/80">
        
        {/* Header */}
        <div className="p-5 border-b border-white/40 flex items-center justify-between bg-white/40">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-7 h-7 rounded-lg bg-purple-600/20 text-purple-800 flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </span>
              <h3 className="text-base font-black text-slate-900">
                QCM de Passage Inter-Chapitres
              </h3>
            </div>
            
            {/* Visual transition path */}
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mt-1">
              <span className="bg-white/80 text-cyan-950 px-2 py-0.5 rounded-md border border-white">
                {currentChapName}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-purple-600" />
              <span className="bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md border border-purple-200 flex items-center gap-1">
                <Lock className="w-3 h-3 text-purple-700" />
                Débloque {nextChapName}
              </span>
            </div>
          </div>

          <button 
            onClick={() => setIsQuizModalOpen(false)}
            className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* Rule banner */}
          <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200/90 text-xs text-purple-950 space-y-1">
            <div className="font-black flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-purple-700" />
              Règle de Progression Définie par l'Admin :
            </div>
            <p className="text-[11px] text-slate-700 font-medium leading-relaxed">
              Pour passer de <strong>{currentChapName}</strong> à <strong>{nextChapName}</strong>, l'apprenant doit obligatoirement obtenir au minimum <strong>{quizData.passing_score}%</strong> à ce QCM. Tant que ce test n'est pas validé, le chapitre suivant reste verrouillé 🔒.
            </p>
          </div>

          {/* General Quiz settings */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-800 mb-1">Titre de l'Évaluation QCM *</label>
              <input
                type="text"
                required
                value={quizData.title}
                onChange={(e) => setQuizData({ ...quizData, title: e.target.value })}
                className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Score Minimum Requis (%) *
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min="40"
                  max="100"
                  required
                  value={quizData.passing_score}
                  onChange={(e) => setQuizData({ ...quizData, passing_score: parseInt(e.target.value, 10) || 70 })}
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs text-center font-black text-purple-900"
                />
                <span className="text-xs font-bold text-slate-600">%</span>
              </div>
            </div>
          </div>

          {/* Quick preset buttons for passing score */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-bold text-slate-500">Seuil de réussite recommandé :</span>
            {[60, 70, 75, 80, 85].map((score) => (
              <button
                key={score}
                type="button"
                onClick={() => setQuizData({ ...quizData, passing_score: score })}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                  quizData.passing_score === score
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'bg-white/70 hover:bg-white text-slate-700 border border-white'
                }`}
              >
                {score}%
              </button>
            ))}
          </div>

          {/* Questions List */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
                  Questions d'Examen ({quizData.questions.length})
                </h4>
                <p className="text-[10px] text-slate-500 font-medium">
                  Cochez le cercle correspondant à la bonne réponse pour chaque question.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddQuestion}
                className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-purple-900 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-purple-700" />
                + Ajouter une Question
              </button>
            </div>

            {quizData.questions.map((q, qIdx) => (
              <div key={q.id || qIdx} className="p-4 rounded-2xl bg-white/60 border border-white/80 space-y-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1">
                    <span className="text-[10px] font-black uppercase text-purple-900 bg-purple-100 px-2 py-0.5 rounded mr-2">
                      Question {qIdx + 1}
                    </span>
                    <input
                      type="text"
                      required
                      value={q.question}
                      onChange={(e) => handleUpdateQuestion(qIdx, 'question', e.target.value)}
                      placeholder="Intitulé de la question de contrôle..."
                      className="liquid-input w-full mt-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(qIdx)}
                    className="text-slate-400 hover:text-rose-600 p-1.5"
                    title="Supprimer la question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isCorrect = q.correct_index === optIdx;
                    return (
                      <div 
                        key={optIdx} 
                        className={`p-2 rounded-xl border flex items-center gap-2 transition-all ${
                          isCorrect 
                            ? 'bg-emerald-500/20 border-emerald-400/60 shadow-xs' 
                            : 'bg-white/60 border-white/80'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`chap-correct-opt-${qIdx}`}
                          checked={isCorrect}
                          onChange={() => handleUpdateQuestion(qIdx, 'correct_index', optIdx)}
                          className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                        <span className="text-[11px] font-bold text-slate-500">{String.fromCharCode(65 + optIdx)}.</span>
                        <input
                          type="text"
                          required
                          value={opt}
                          onChange={(e) => handleUpdateOption(qIdx, optIdx, e.target.value)}
                          className="liquid-input flex-1 px-2 py-1 rounded-lg text-xs font-medium text-slate-900"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {quizData.questions.length === 0 && (
              <div className="py-6 text-center text-slate-500 text-xs bg-white/20 rounded-xl border border-white/50">
                Aucune question dans ce QCM. Cliquez sur "+ Ajouter une Question" pour tester les acquis des vidéos et PDF du chapitre.
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/40 flex items-center justify-end gap-2 sticky bottom-0 bg-white/70 backdrop-blur-md p-2 rounded-2xl">
            <button
              type="button"
              onClick={() => setIsQuizModalOpen(false)}
              className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="liquid-btn-primary px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Enregistrer le QCM de Passage
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
