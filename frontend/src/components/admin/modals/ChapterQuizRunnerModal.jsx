import React, { useState } from 'react';
import { 
  X, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle, 
  Lock, 
  Unlock, 
  ArrowRight, 
  RotateCcw, 
  Award,
  Sparkles 
} from 'lucide-react';
import { api } from '../../../services/api';

export const ChapterQuizRunnerModal = ({ target, onClose, onUnlocked }) => {
  if (!target) return null;

  const { levelId, chapterId, chapterTitle, chapIdx, nextChapterTitle, nextChapIdx, quiz } = target;
  const questions = quiz?.questions || [];
  const passingScore = quiz?.passing_score || 75;

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSelectOption = (qIdx, optIdx) => {
    if (result) return; // Locked once submitted
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (questions.length === 0) return;

    setSubmitting(true);
    try {
      // Calculate locally and call API
      let correct = 0;
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correct_index) {
          correct++;
        }
      });
      const score = Math.round((correct / questions.length) * 100);
      const passed = score >= passingScore;

      // Call API
      await api.submitChapterQuiz(levelId, chapterId, selectedAnswers);

      setResult({
        score,
        correct,
        total: questions.length,
        passed,
        passingScore
      });

      if (passed && onUnlocked) {
        onUnlocked(levelId, chapterId);
      }
    } catch (err) {
      console.error('Quiz submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/50 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-white/80">
        
        {/* Header */}
        <div className="p-5 border-b border-white/40 flex items-center justify-between bg-white/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </span>
              <h3 className="text-base font-black text-slate-900">
                Test QCM de Passage : {chapterTitle || `Chapitre ${chapIdx || 1}`}
              </h3>
            </div>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Obtenez au moins <strong className="text-purple-900 font-bold">{passingScore}%</strong> pour débloquer l'accès à <strong>{nextChapterTitle || `Chapitre ${(chapIdx || 1) + 1}`}</strong>.
            </p>
          </div>

          <button 
            onClick={onClose}
            className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* Result Banner if submitted */}
          {result && (
            <div className={`p-5 rounded-3xl border text-center space-y-3 animate-in zoom-in-95 duration-300 ${
              result.passed 
                ? 'bg-emerald-500/15 border-emerald-400 text-emerald-950' 
                : 'bg-rose-500/15 border-rose-400 text-rose-950'
            }`}>
              <div className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center shadow-lg border border-white/80 bg-white/80">
                {result.passed ? (
                  <Unlock className="w-6 h-6 text-emerald-600" />
                ) : (
                  <Lock className="w-6 h-6 text-rose-600" />
                )}
              </div>

              <div>
                <h4 className="text-lg font-black">
                  {result.passed 
                    ? `🎉 Félicitations ! Chapitre Validé (${result.score}%)` 
                    : `⚠️ Échec au QCM (${result.score}%)`
                  }
                </h4>
                <p className="text-xs font-semibold mt-1 max-w-md mx-auto">
                  {result.passed ? (
                    <>
                      Vous avez répondu correctement à <strong>{result.correct}/{result.total}</strong> questions. Le seuil requis de <strong>{result.passingScore}%</strong> est atteint. Le <strong>{nextChapterTitle || `Chapitre ${(chapIdx || 1) + 1}`}</strong> est maintenant débloqué !
                    </>
                  ) : (
                    <>
                      Vous avez obtenu <strong>{result.score}%</strong> (requis : {result.passingScore}%). Le <strong>{nextChapterTitle || `Chapitre ${(chapIdx || 1) + 1}`}</strong> reste verrouillé 🔒. Veuillez réviser les vidéos et supports PDF du chapitre puis retenter le test.
                    </>
                  )}
                </p>
              </div>

              {!result.passed && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-rose-900 border border-rose-300 inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retenter le QCM de Passage
                </button>
              )}
            </div>
          )}

          {/* Questions list */}
          {questions.length > 0 ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {questions.map((q, qIdx) => {
                const userChoice = selectedAnswers[qIdx];
                const isAnswered = userChoice !== undefined;
                const isCorrect = result && userChoice === q.correct_index;
                const isWrong = result && isAnswered && userChoice !== q.correct_index;

                return (
                  <div 
                    key={q.id || qIdx} 
                    className={`p-4 rounded-2xl border transition-all ${
                      result 
                        ? (isCorrect 
                            ? 'bg-emerald-50/70 border-emerald-300' 
                            : 'bg-rose-50/70 border-rose-300')
                        : 'bg-white/60 border-white/80'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-black uppercase text-cyan-900 bg-cyan-100 px-2 py-0.5 rounded">
                        Question {qIdx + 1}
                      </span>
                      <h4 className="text-xs font-extrabold text-slate-900">
                        {q.question}
                      </h4>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userChoice === optIdx;
                        const isRealCorrect = result && q.correct_index === optIdx;

                        return (
                          <div
                            key={optIdx}
                            onClick={() => handleSelectOption(qIdx, optIdx)}
                            className={`p-2.5 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-cyan-600/15 border-cyan-400 text-cyan-950 font-bold'
                                : 'bg-white/50 border-white/70 hover:bg-white/80 text-slate-800'
                            } ${isRealCorrect ? 'ring-2 ring-emerald-500 bg-emerald-100/50' : ''}`}
                          >
                            <input
                              type="radio"
                              name={`quiz-runner-q-${qIdx}`}
                              checked={isSelected}
                              onChange={() => handleSelectOption(qIdx, optIdx)}
                              disabled={!!result}
                              className="w-4 h-4 text-cyan-600 focus:ring-cyan-500"
                            />
                            <span className="text-xs font-mono font-bold text-slate-500">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span className="text-xs font-medium flex-1">
                              {opt}
                            </span>
                            {isRealCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {!result && (
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
                  >
                    Fermer
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || Object.keys(selectedAnswers).length < questions.length}
                    className={`liquid-btn-primary px-5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg ${
                      Object.keys(selectedAnswers).length < questions.length ? 'opacity-60 cursor-not-allowed' : ''
                    }`}
                  >
                    <Award className="w-4 h-4" />
                    Valider et Soumettre le QCM
                  </button>
                </div>
              )}
            </form>
          ) : (
            <div className="py-8 text-center text-slate-500 text-xs bg-white/20 rounded-2xl border border-white/60">
              Aucune question n'a été ajoutée à ce QCM par l'administrateur. Veuillez d'abord cliquer sur "Configurer QCM de Passage".
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

