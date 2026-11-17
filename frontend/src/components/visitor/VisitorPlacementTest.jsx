import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  HelpCircle, 
  CheckCircle2, 
  Award, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  Layers, 
  Clock, 
  Check 
} from 'lucide-react';

export const VisitorPlacementTest = () => {
  const { placementTest, levels, setVisitorTab } = useAdmin();

  const questions = placementTest?.questions || [];
  const thresholds = placementTest?.level_thresholds || [];

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleSelectOption = (qIdx, optIdx) => {
    if (result) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setResult(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (questions.length === 0) return;

    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct_index) {
        correct++;
      }
    });

    const scorePercent = Math.round((correct / questions.length) * 100);

    // Find recommended level based on thresholds
    let matchTh = thresholds.find(th => scorePercent >= th.min_score && scorePercent <= th.max_score);
    let matchLevel = levels.find(l => scorePercent >= l.min_placement_score && scorePercent <= l.max_placement_score);

    setResult({
      score: scorePercent,
      correct,
      total: questions.length,
      levelName: matchTh?.level_name || matchLevel?.title || "Niveau 1 (Fondations & Barrière Cutanée)",
      competencies: matchTh?.competencies_description || matchLevel?.description || "Acquisition des fondamentaux de l'épiderme et des protocoles d'hygiène pré-thérapeutique."
    });
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Header Banner */}
      <section className="liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/80 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-950 text-xs font-black">
          <HelpCircle className="w-3.5 h-3.5 text-purple-700" />
          Évaluation Diagnostique Initiale
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          Test QCM de Positionnement & Orientation de Niveau
        </h1>

        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed max-w-2xl">
          Évaluez vos compétences dermo-cosmétiques en quelques questions. Le système déterminera immédiatement votre niveau recommandé et les compétences associées.
        </p>
      </section>

      {/* Result Display */}
      {result && (
        <section className="liquid-glass rounded-3xl p-6 sm:p-8 border border-white/80 shadow-2xl text-center space-y-4 animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-3xl mx-auto bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 text-cyan-900 flex items-center justify-center border border-white shadow-lg">
            <Award className="w-8 h-8 text-cyan-700" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-900 bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
              Résultat Diagnostique
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
              Votre Score : {result.score}% ({result.correct}/{result.total} réponses correctes)
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-white/70 border border-white max-w-xl mx-auto space-y-2">
            <div className="text-xs font-bold text-slate-500">Niveau Conseillé par l'Académie :</div>
            <div className="text-base font-black text-cyan-950">
              {result.levelName}
            </div>
            <p className="text-xs text-slate-600 font-medium">
              <strong>Compétences ciblées :</strong> {result.competencies}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setVisitorTab('contact')}
              className="liquid-btn-primary px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg"
            >
              S'inscrire au {result.levelName}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="liquid-btn px-5 py-3 rounded-2xl text-xs font-bold text-slate-700 flex items-center gap-1.5 border border-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Recommencer le Test
            </button>
          </div>
        </section>
      )}

      {/* Questions Form */}
      {questions.length > 0 ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          {questions.map((q, qIdx) => {
            const userChoice = selectedAnswers[qIdx];
            const isCorrect = result && userChoice === q.correct_index;
            const isWrong = result && userChoice !== undefined && userChoice !== q.correct_index;

            return (
              <div 
                key={q.id || qIdx}
                className={`liquid-glass rounded-3xl p-5 sm:p-6 border shadow-lg transition-all ${
                  result 
                    ? (isCorrect 
                        ? 'border-emerald-400/80 bg-emerald-50/40' 
                        : 'border-rose-300/80 bg-rose-50/40')
                    : 'border-white/80'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black uppercase text-purple-950 bg-purple-100/90 px-2.5 py-0.5 rounded-md border border-purple-200">
                    Question {qIdx + 1}
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {q.question}
                  </h3>
                </div>

                <div className="space-y-2 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userChoice === optIdx;
                    const isRealCorrect = result && q.correct_index === optIdx;

                    return (
                      <div
                        key={optIdx}
                        onClick={() => handleSelectOption(qIdx, optIdx)}
                        className={`p-3 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-purple-600/15 border-purple-400 text-purple-950 font-bold'
                            : 'bg-white/50 border-white/70 hover:bg-white/80 text-slate-800'
                        } ${isRealCorrect ? 'ring-2 ring-emerald-500 bg-emerald-100/60' : ''}`}
                      >
                        <input
                          type="radio"
                          name={`visitor-q-${qIdx}`}
                          checked={isSelected}
                          onChange={() => handleSelectOption(qIdx, optIdx)}
                          disabled={!!result}
                          className="w-4 h-4 text-purple-600 focus:ring-purple-500"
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
            <div className="pt-2 flex items-center justify-end">
              <button
                type="submit"
                disabled={Object.keys(selectedAnswers).length < questions.length}
                className={`liquid-btn-primary px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xl ${
                  Object.keys(selectedAnswers).length < questions.length ? 'opacity-60 cursor-not-allowed' : ''
                }`}
              >
                <Award className="w-4 h-4" />
                Calculer mon Niveau Conseillé
              </button>
            </div>
          )}
        </form>
      ) : (
        <div className="liquid-glass rounded-3xl p-12 text-center border border-white/80 shadow-xl space-y-3">
          <HelpCircle className="w-12 h-12 text-purple-600/50 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">Test en cours de configuration</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            L'administrateur prépare les questions du test diagnostique. Contactez notre équipe pour être évalué directement.
          </p>
          <button
            onClick={() => setVisitorTab('contact')}
            className="liquid-btn-primary px-5 py-2.5 rounded-2xl text-xs font-bold"
          >
            Contacter un Conseiller
          </button>
        </div>
      )}

    </div>
  );
};
