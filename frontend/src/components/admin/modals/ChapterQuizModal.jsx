import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../../context/AdminContext';
import { X, Save, HelpCircle, Plus, Trash2, CheckCircle2, Lock } from 'lucide-react';

export const ChapterQuizModal = () => {
  const { isQuizModalOpen, setIsQuizModalOpen, selectedQuizTarget, handleSaveChapterQuiz } = useAdmin();

  const [quizData, setQuizData] = useState({
    title: '',
    passing_score: 70,
    questions: []
  });

  useEffect(() => {
    if (selectedQuizTarget && selectedQuizTarget.quiz) {
      setQuizData({
        title: selectedQuizTarget.quiz.title || 'QCM de Validation du Chapitre',
        passing_score: selectedQuizTarget.quiz.passing_score || 70,
        questions: selectedQuizTarget.quiz.questions ? JSON.parse(JSON.stringify(selectedQuizTarget.quiz.questions)) : []
      });
    } else {
      setQuizData({
        title: 'QCM de Validation du Chapitre',
        passing_score: 70,
        questions: []
      });
    }
  }, [selectedQuizTarget, isQuizModalOpen]);

  if (!isQuizModalOpen || !selectedQuizTarget) return null;

  const handleAddQuestion = () => {
    const newQ = {
      id: `chap-q-${Date.now()}`,
      question: "Nouvelle question de contrôle du chapitre ?",
      options: ["Réponse A", "Réponse B", "Réponse C", "Réponse D"],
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/40 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-white/80">
        
        {/* Header */}
        <div className="p-5 border-b border-white/40 flex items-center justify-between bg-white/30">
          <div>
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-cyan-600" />
              Configurer le QCM de Passage (Chapitre)
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              L'apprenant doit valider ce test pour débloquer l'accès au chapitre suivant.
            </p>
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
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-800 mb-1">Titre de l'Évaluation QCM</label>
              <input
                type="text"
                required
                value={quizData.title}
                onChange={(e) => setQuizData({ ...quizData, title: e.target.value })}
                className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Score Requis (%) *</label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min="40"
                  max="100"
                  required
                  value={quizData.passing_score}
                  onChange={(e) => setQuizData({ ...quizData, passing_score: parseInt(e.target.value, 10) || 70 })}
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs text-center font-black"
                />
                <span className="text-xs font-bold text-slate-600">%</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-cyan-50/60 border border-cyan-200 flex items-center gap-2.5 text-xs text-cyan-950 font-medium">
            <Lock className="w-4 h-4 text-cyan-700 flex-shrink-0" />
            <span>Condition de progression : Le chapitre suivant reste verrouillé tant que l'apprenant n'obtient pas au moins {quizData.passing_score}%.</span>
          </div>

          {/* Questions List */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Questions d'Examen ({quizData.questions.length})
              </h4>
              <button
                type="button"
                onClick={handleAddQuestion}
                className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-cyan-900 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-cyan-700" />
                Ajouter une Question
              </button>
            </div>

            {quizData.questions.map((q, qIdx) => (
              <div key={q.id || qIdx} className="p-4 rounded-2xl bg-white/45 border border-white/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1">
                    <span className="text-[10px] font-black uppercase text-cyan-900 bg-cyan-100 px-2 py-0.5 rounded mr-2">
                      Question {qIdx + 1}
                    </span>
                    <input
                      type="text"
                      value={q.question}
                      onChange={(e) => handleUpdateQuestion(qIdx, 'question', e.target.value)}
                      placeholder="Intitulé de la question..."
                      className="liquid-input w-full mt-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(qIdx)}
                    className="text-slate-400 hover:text-rose-600 p-1.5"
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
                            ? 'bg-emerald-500/15 border-emerald-400/50' 
                            : 'bg-white/50 border-white/70'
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
                Aucune question dans ce QCM. Cliquez sur "Ajouter une Question".
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/40 flex items-center justify-end gap-2 sticky bottom-0 bg-white/50 backdrop-blur-md p-2 rounded-xl">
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

