import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Layers, 
  Plus, 
  FolderPlus, 
  Video, 
  FileText, 
  HelpCircle, 
  CheckCircle2, 
  Edit3, 
  Trash2, 
  ChevronRight, 
  ChevronDown, 
  Coins, 
  Sparkles,
  Lock,
  ExternalLink,
  BookOpen
} from 'lucide-react';

export const CurriculumManager = () => {
  const { 
    levels, 
    handleDeleteLevel, 
    handleTogglePublishLevel,
    handleDeleteChapter,
    handleDeleteLesson,
    setIsLevelModalOpen, 
    setSelectedLevel,
    setIsChapterModalOpen,
    setSelectedChapterTarget,
    setIsLessonModalOpen,
    setSelectedLessonTarget,
    setIsQuizModalOpen,
    setSelectedQuizTarget
  } = useAdmin();

  // Accordion state for expanded levels and chapters
  const [expandedLevels, setExpandedLevels] = useState({});
  const [expandedChapters, setExpandedChapters] = useState({});

  const toggleLevel = (levelId) => {
    setExpandedLevels(prev => ({ ...prev, [levelId]: !prev[levelId] }));
  };

  const toggleChapter = (chapterId) => {
    setExpandedChapters(prev => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const handleOpenAddLevel = () => {
    setSelectedLevel(null);
    setIsLevelModalOpen(true);
  };

  const handleOpenEditLevel = (level) => {
    setSelectedLevel(level);
    setIsLevelModalOpen(true);
  };

  const handleOpenAddChapter = (levelId) => {
    setSelectedChapterTarget({ levelId, chapter: null });
    setIsChapterModalOpen(true);
  };

  const handleOpenEditChapter = (levelId, chapter) => {
    setSelectedChapterTarget({ levelId, chapter });
    setIsChapterModalOpen(true);
  };

  const handleOpenAddLesson = (levelId, chapterId) => {
    setSelectedLessonTarget({ levelId, chapterId, lesson: null });
    setIsLessonModalOpen(true);
  };

  const handleOpenEditLesson = (levelId, chapterId, lesson) => {
    setSelectedLessonTarget({ levelId, chapterId, lesson });
    setIsLessonModalOpen(true);
  };

  const handleOpenQuiz = (levelId, chapter) => {
    setSelectedQuizTarget({ levelId, chapterId: chapter.id, quiz: chapter.quiz || { questions: [], passing_score: chapter.passing_score_percent || 70 } });
    setIsQuizModalOpen(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Card */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </span>
              Niveaux, Chapitres & Cours (Vidéo + PDF)
            </h2>
            <p className="mt-1 text-xs text-slate-600 font-medium">
              Structurez vos niveaux d'enseignement en Dinar Algérien (DA), ajoutez vos chapitres avec cours (Vidéo + PDF) et configurez les QCM de passage obligatoires.
            </p>
          </div>

          <button
            onClick={handleOpenAddLevel}
            className="liquid-btn-primary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Ajouter un Nouveau Niveau
          </button>
        </div>
      </div>

      {/* Levels List */}
      <div className="space-y-4">
        {levels.map((level, levelIdx) => {
          const isExpanded = expandedLevels[level.id] !== false; // Default expanded
          const chapters = level.chapters || [];

          return (
            <div key={level.id} className="liquid-glass rounded-3xl overflow-hidden shadow-lg border border-white/70 transition-all">
              
              {/* Level Header Bar */}
              <div className="p-4 sm:p-5 bg-white/40 border-b border-white/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => toggleLevel(level.id)}>
                  <button className="p-1.5 rounded-xl bg-white/60 text-slate-700 hover:text-cyan-900 transition-colors">
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase tracking-wider text-cyan-950 bg-cyan-200/70 px-2 py-0.5 rounded-md">
                        Niveau {levelIdx + 1}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900">{level.title}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        level.is_published 
                          ? 'bg-emerald-500/20 text-emerald-800 border-emerald-300' 
                          : 'bg-amber-500/20 text-amber-800 border-amber-300'
                      }`}>
                        {level.is_published ? 'Publié' : 'Brouillon'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-600 font-medium">
                      <span className="font-bold text-slate-900">
                        Tarif : {parseFloat(level.price_dzd || 0).toLocaleString('fr-FR')} DA
                      </span>
                      <span>•</span>
                      <span>{chapters.length} Chapitre{chapters.length > 1 ? 's' : ''}</span>
                      <span>•</span>
                      <span>Score QCM requis : {level.min_placement_score}% - {level.max_placement_score}%</span>
                    </div>
                  </div>
                </div>

                {/* Level Action Buttons */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => handleOpenAddChapter(level.id)}
                    className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-cyan-900 flex items-center gap-1.5"
                    title="Ajouter un chapitre dans ce niveau"
                  >
                    <FolderPlus className="w-3.5 h-3.5 text-cyan-700" />
                    + Chapitre
                  </button>

                  <button
                    onClick={() => handleTogglePublishLevel(level.id)}
                    className="liquid-btn px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-700"
                    title="Basculer statut de publication"
                  >
                    {level.is_published ? 'Dépublier' : 'Publier'}
                  </button>

                  <button
                    onClick={() => handleOpenEditLevel(level)}
                    className="liquid-btn p-2 rounded-xl text-slate-700 hover:text-cyan-900"
                    title="Modifier le niveau"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDeleteLevel(level.id)}
                    className="liquid-btn p-2 rounded-xl text-slate-400 hover:text-rose-600"
                    title="Supprimer le niveau"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Level Body (Chapters List) */}
              {isExpanded && (
                <div className="p-4 sm:p-6 space-y-4 bg-white/20">
                  {chapters.length > 0 ? (
                    chapters.map((chapter, chapIdx) => {
                      const isChapExpanded = expandedChapters[chapter.id] !== false;
                      const lessons = chapter.lessons || [];
                      const quizQuestionsCount = chapter.quiz?.questions?.length || 0;

                      return (
                        <div key={chapter.id} className="rounded-2xl bg-white/45 border border-white/70 overflow-hidden shadow-sm">
                          
                          {/* Chapter Header */}
                          <div className="p-3.5 sm:p-4 bg-white/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/40">
                            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => toggleChapter(chapter.id)}>
                              <button className="text-slate-500">
                                {isChapExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                              </button>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] font-black uppercase text-slate-600 bg-white/60 px-1.5 py-0.5 rounded">
                                    Chapitre {chapIdx + 1}
                                  </span>
                                  <h4 className="text-xs font-bold text-slate-900">{chapter.title}</h4>
                                </div>
                                <p className="text-[11px] text-slate-500 mt-0.5">{chapter.description || "Aucune description"}</p>
                              </div>
                            </div>

                            {/* Chapter QCM & Course actions */}
                            <div className="flex items-center gap-2 flex-wrap">
                              {/* Chapter Gating QCM Button */}
                              <button
                                onClick={() => handleOpenQuiz(level.id, chapter)}
                                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1.5 transition-all ${
                                  quizQuestionsCount > 0
                                    ? 'bg-emerald-500/20 text-emerald-900 border-emerald-400/40 hover:bg-emerald-500/30'
                                    : 'bg-amber-500/20 text-amber-900 border-amber-400/40 hover:bg-amber-500/30'
                                }`}
                                title="Configurer le QCM éliminatoire pour passer au chapitre suivant"
                              >
                                <HelpCircle className="w-3.5 h-3.5" />
                                {quizQuestionsCount > 0 
                                  ? `QCM de Passage (${quizQuestionsCount} Q. • min ${chapter.passing_score_percent || 70}%)`
                                  : `⚠️ Configurer QCM de Passage (Requis)`
                                }
                              </button>

                              {/* Add Lesson (Video + PDF) */}
                              <button
                                onClick={() => handleOpenAddLesson(level.id, chapter.id)}
                                className="liquid-btn px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-cyan-900 flex items-center gap-1"
                              >
                                <Plus className="w-3 h-3 text-cyan-700" />
                                + Cours (Vidéo + PDF)
                              </button>

                              <button
                                onClick={() => handleOpenEditChapter(level.id, chapter)}
                                className="text-slate-400 hover:text-slate-700 p-1"
                                title="Modifier le chapitre"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => handleDeleteChapter(level.id, chapter.id)}
                                className="text-slate-400 hover:text-rose-600 p-1"
                                title="Supprimer le chapitre"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Lessons inside Chapter (Vidéo + PDF) */}
                          {isChapExpanded && (
                            <div className="p-3 sm:p-4 space-y-2 bg-white/20">
                              {lessons.length > 0 ? (
                                lessons.map((lesson, lesIdx) => (
                                  <div key={lesson.id} className="p-2.5 sm:p-3 rounded-xl bg-white/60 border border-white/80 flex items-center justify-between gap-3 shadow-xs">
                                    <div className="flex items-center gap-3">
                                      <span className="w-5 h-5 rounded-md bg-cyan-600/15 text-cyan-900 flex items-center justify-center text-[10px] font-bold">
                                        {lesIdx + 1}
                                      </span>
                                      <div>
                                        <div className="text-xs font-bold text-slate-900">{lesson.title}</div>
                                        <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500 font-medium">
                                          {/* Video Indicator */}
                                          <span className="inline-flex items-center gap-1 text-sky-700 bg-sky-100/70 px-1.5 py-0.5 rounded border border-sky-200">
                                            <Video className="w-3 h-3" />
                                            {lesson.video_url ? 'Vidéo configurée' : 'Pas de vidéo'}
                                          </span>

                                          {/* PDF Document Indicator */}
                                          <span className="inline-flex items-center gap-1 text-emerald-800 bg-emerald-100/70 px-1.5 py-0.5 rounded border border-emerald-200">
                                            <FileText className="w-3 h-3" />
                                            {lesson.pdf_url ? (lesson.pdf_name || 'Support PDF joint') : 'Pas de PDF'}
                                          </span>

                                          <span>{lesson.duration_minutes || 20} min</span>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Action buttons */}
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        onClick={() => handleOpenEditLesson(level.id, chapter.id, lesson)}
                                        className="liquid-btn p-1.5 rounded-lg text-slate-600 hover:text-cyan-900"
                                        title="Modifier le cours (Vidéo & PDF)"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteLesson(level.id, chapter.id, lesson.id)}
                                        className="text-slate-400 hover:text-rose-600 p-1.5"
                                        title="Supprimer le cours"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <div className="py-4 text-center text-slate-500 text-[11px] bg-white/20 rounded-xl border border-dashed border-white/60">
                                  Ce chapitre ne contient aucun cours pour le moment. Cliquez sur "+ Cours (Vidéo + PDF)" pour en ajouter.
                                </div>
                              )}
                            </div>
                          )}

                        </div>
                      );
                    })
                  ) : (
                    <div className="py-6 text-center text-slate-500 text-xs bg-white/20 rounded-2xl border border-white/50">
                      Ce niveau n'a pas encore de chapitre. Cliquez sur "+ Chapitre" ci-dessus pour structurer l'enseignement.
                    </div>
                  )}
                </div>
              )}

            </div>
          );
        })}

        {levels.length === 0 && (
          <div className="liquid-glass rounded-3xl p-12 text-center shadow-xl">
            <Layers className="w-12 h-12 text-cyan-600/50 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">Aucun niveau d'enseignement configuré</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              L'administrateur définit librement les niveaux (Niveau 1, 2, 3...), les chapitres par niveau, les cours au format Vidéo + PDF et le QCM requis pour passer d'un chapitre à l'autre.
            </p>
            <button
              onClick={handleOpenAddLevel}
              className="mt-4 liquid-btn-primary px-5 py-2.5 rounded-2xl text-xs font-bold shadow-lg"
            >
              + Créer le Premier Niveau
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

