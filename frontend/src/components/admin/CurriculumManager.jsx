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
  Unlock,
  ExternalLink,
  BookOpen,
  Play,
  Download,
  Link as LinkIcon,
  X,
  AlertCircle,
  ArrowRight,
  Award
} from 'lucide-react';
import { ChapterQuizRunnerModal } from './modals/ChapterQuizRunnerModal';

function getEmbedUrl(url) {
  if (!url) return null;
  // YouTube
  const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  if (ytMatch) {
    return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1`;
  }
  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|video\/|)(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  }
  // Google Drive
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  }
  return null;
}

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

  // Accordion state
  const [expandedLevels, setExpandedLevels] = useState({});
  const [expandedChapters, setExpandedChapters] = useState({});

  // Active Video Preview Modal
  const [activeVideoPreview, setActiveVideoPreview] = useState(null); // { title, url }

  // Active Chapter Quiz Runner (Simulator)
  const [activeQuizRunnerTarget, setActiveQuizRunnerTarget] = useState(null);
  const [unlockedChapters, setUnlockedChapters] = useState({});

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

  const handleOpenAddContent = (levelId, chapterId, initialType = 'video') => {
    setSelectedLessonTarget({ levelId, chapterId, lesson: null, initialType });
    setIsLessonModalOpen(true);
  };

  const handleOpenEditContent = (levelId, chapterId, lesson) => {
    setSelectedLessonTarget({ levelId, chapterId, lesson });
    setIsLessonModalOpen(true);
  };

  const handleOpenQuiz = (levelId, chapter, chapIdx, chapters) => {
    const nextChapter = chapters ? chapters[chapIdx + 1] : null;
    setSelectedQuizTarget({ 
      levelId, 
      chapterId: chapter.id, 
      quiz: chapter.quiz || { questions: [], passing_score: chapter.passing_score_percent || 75 },
      chapterTitle: chapter.title,
      chapIdx: chapIdx !== undefined ? chapIdx + 1 : 1,
      nextChapterTitle: nextChapter ? nextChapter.title : null,
      nextChapIdx: nextChapter ? chapIdx + 2 : null
    });
    setIsQuizModalOpen(true);
  };

  const handleOpenQuizRunner = (levelId, chapter, chapIdx, chapters) => {
    const nextChapter = chapters ? chapters[chapIdx + 1] : null;
    setActiveQuizRunnerTarget({
      levelId,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      chapIdx: chapIdx !== undefined ? chapIdx + 1 : 1,
      nextChapterTitle: nextChapter ? nextChapter.title : null,
      nextChapIdx: nextChapter ? chapIdx + 2 : null,
      quiz: chapter.quiz || { questions: [], passing_score: chapter.passing_score_percent || 75 }
    });
  };

  const handleChapterUnlocked = (levelId, chapterId) => {
    const currentLevel = levels.find(l => l.id === levelId);
    if (currentLevel && currentLevel.chapters) {
      const idx = currentLevel.chapters.findIndex(c => c.id === chapterId);
      if (idx !== -1 && currentLevel.chapters[idx + 1]) {
        const nextId = currentLevel.chapters[idx + 1].id;
        setUnlockedChapters(prev => ({ ...prev, [nextId]: true }));
      }
    }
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
              Système Pédagogique : Niveaux, Chapitres & QCM de Passage
            </h2>
            <p className="mt-1 text-xs text-slate-600 font-medium max-w-2xl">
              Chaque <strong className="text-cyan-950 font-bold">Niveau</strong> est composé de chapitres séquentiels. 
              Pour passer du <strong className="text-purple-700 font-bold">Chapitre 1 au Chapitre 2</strong> au sein du même niveau, l'apprenant doit obligatoirement valider le <strong className="text-purple-700 font-bold">QCM de passage</strong> fixé par l'administrateur.
            </p>
          </div>

          <button
            onClick={handleOpenAddLevel}
            className="liquid-btn-primary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            + Nouveau Niveau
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
                    <div className="flex items-center gap-2 flex-wrap">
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

                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-600 font-medium flex-wrap">
                      <span className="font-bold text-slate-900">
                        Tarif : {parseFloat(level.price_dzd || 0).toLocaleString('fr-FR')} DA
                      </span>
                      <span>•</span>
                      <span>{chapters.length} Chapitre{chapters.length > 1 ? 's' : ''}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 font-bold text-cyan-900 bg-cyan-100/80 px-2 py-0.5 rounded-md">
                        🎯 Score QCM d'Entrée : {level.min_placement_score}% - {level.max_placement_score}%
                      </span>
                    </div>

                    {level.description && (
                      <div className="mt-2 text-xs text-slate-700 bg-white/60 px-3 py-1.5 rounded-xl border border-white/70 flex items-start gap-1.5 max-w-3xl">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-700 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-cyan-950 font-bold">Compétences (selon Score QCM {level.min_placement_score}% - {level.max_placement_score}%) :</strong>{' '}
                          {level.description}
                        </span>
                      </div>
                    )}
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

              {/* Level Body (Chapters List with Inter-Chapter Gating Bridges) */}
              {isExpanded && (
                <div className="p-4 sm:p-6 space-y-4 bg-white/20">
                  {chapters.length > 0 ? (
                    chapters.map((chapter, chapIdx) => {
                      const isChapExpanded = expandedChapters[chapter.id] !== false;
                      const lessons = chapter.lessons || [];
                      
                      const videoLessons = lessons.filter(l => l.video_url || l.type === 'video');
                      const pdfLessons = lessons.filter(l => l.pdf_url || l.type === 'pdf');
                      const quizQuestionsCount = chapter.quiz?.questions?.length || 0;
                      const nextChapter = chapters[chapIdx + 1];

                      // Is chapter unlocked in simulation? First chapter is always unlocked, subsequent are unlocked if previous quiz passed
                      const isUnlocked = chapIdx === 0 || unlockedChapters[chapter.id];

                      return (
                        <React.Fragment key={chapter.id}>
                          <div className={`rounded-3xl border transition-all ${
                            isUnlocked 
                              ? 'bg-white/50 border-white/80 shadow-sm' 
                              : 'bg-slate-100/40 border-slate-300/60 opacity-90'
                          }`}>
                            
                            {/* Chapter Header */}
                            <div className="p-4 bg-white/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/40">
                              <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleChapter(chapter.id)}>
                                <button className="text-slate-500 hover:text-cyan-900 p-1">
                                  {isChapExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                                </button>
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[11px] font-black uppercase text-cyan-950 bg-cyan-100/90 px-2 py-0.5 rounded-md">
                                      Chapitre {chapIdx + 1}
                                    </span>
                                    <h4 className="text-sm font-extrabold text-slate-900">{chapter.title}</h4>
                                    
                                    {/* Locked / Unlocked Status Badge */}
                                    {chapIdx > 0 && (
                                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                        isUnlocked
                                          ? 'bg-emerald-500/20 text-emerald-800 border-emerald-300'
                                          : 'bg-amber-500/20 text-amber-800 border-amber-300'
                                      }`}>
                                        {isUnlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                                        {isUnlocked ? 'Débloqué' : `Verrouillé (QCM Chapitre ${chapIdx} requis)`}
                                      </span>
                                    )}
                                  </div>
                                  {chapter.description && (
                                    <p className="text-xs text-slate-500 mt-0.5">{chapter.description}</p>
                                  )}

                                  {/* Summary badges */}
                                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100/80 text-sky-800 border border-sky-200">
                                      <Video className="w-3 h-3 text-sky-600" />
                                      {videoLessons.length} Vidéo{videoLessons.length > 1 ? 's' : ''}
                                    </span>

                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200">
                                      <FileText className="w-3 h-3 text-emerald-600" />
                                      {pdfLessons.length} Support{pdfLessons.length > 1 ? 's' : ''} PDF
                                    </span>

                                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                      quizQuestionsCount > 0 
                                        ? 'bg-purple-100/80 text-purple-800 border-purple-200'
                                        : 'bg-amber-100/80 text-amber-800 border-amber-200'
                                    }`}>
                                      <HelpCircle className="w-3 h-3" />
                                      {quizQuestionsCount > 0 
                                        ? `QCM Passage (${quizQuestionsCount} Q. • min ${chapter.passing_score_percent || 75}%)`
                                        : '⚠️ QCM de Passage requis non configuré'
                                      }
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Chapter Actions: Fast Add Buttons */}
                              <div className="flex items-center gap-1.5 flex-wrap self-end sm:self-center">
                                {/* + Vidéo */}
                                <button
                                  onClick={() => handleOpenAddContent(level.id, chapter.id, 'video')}
                                  className="liquid-btn px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-sky-900 hover:bg-sky-50 flex items-center gap-1"
                                  title="Ajouter une vidéo (YouTube, Drive, Vimeo)"
                                >
                                  <Video className="w-3.5 h-3.5 text-sky-600" />
                                  + Vidéo (Lien)
                                </button>

                                {/* + PDF */}
                                <button
                                  onClick={() => handleOpenAddContent(level.id, chapter.id, 'pdf')}
                                  className="liquid-btn px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-emerald-900 hover:bg-emerald-50 flex items-center gap-1"
                                  title="Ajouter un document PDF (Google Drive, Cloud)"
                                >
                                  <FileText className="w-3.5 h-3.5 text-emerald-600" />
                                  + PDF (Lien)
                                </button>

                                {/* Gating QCM Button */}
                                <button
                                  onClick={() => handleOpenQuiz(level.id, chapter, chapIdx, chapters)}
                                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1.5 transition-all ${
                                    quizQuestionsCount > 0
                                      ? 'bg-purple-600/15 text-purple-900 border-purple-300 hover:bg-purple-600/25'
                                      : 'bg-amber-500/20 text-amber-900 border-amber-300 hover:bg-amber-500/30'
                                  }`}
                                  title="Configurer le QCM requis pour passer au chapitre suivant"
                                >
                                  <HelpCircle className="w-3.5 h-3.5" />
                                  QCM de Passage
                                </button>

                                {/* Edit Chapter */}
                                <button
                                  onClick={() => handleOpenEditChapter(level.id, chapter)}
                                  className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-slate-900"
                                  title="Modifier le chapitre"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>

                                {/* Delete Chapter */}
                                <button
                                  onClick={() => handleDeleteChapter(level.id, chapter.id)}
                                  className="liquid-btn p-1.5 rounded-xl text-slate-400 hover:text-rose-600"
                                  title="Supprimer le chapitre"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Chapter Content Details */}
                            {isChapExpanded && (
                              <div className="p-4 sm:p-5 space-y-4 bg-white/20">
                                
                                {/* 1. SECTION: VIDÉOS DU CHAPITRE */}
                                <div className="rounded-2xl bg-sky-50/50 border border-sky-100 p-3.5 sm:p-4 space-y-2.5">
                                  <div className="flex items-center justify-between">
                                    <h5 className="text-xs font-black text-sky-950 flex items-center gap-2">
                                      <Video className="w-4 h-4 text-sky-600" />
                                      Vidéos du Chapitre (Lien Web Direct)
                                      <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                                        {videoLessons.length}
                                      </span>
                                    </h5>
                                    <button
                                      onClick={() => handleOpenAddContent(level.id, chapter.id, 'video')}
                                      className="text-[11px] font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1"
                                    >
                                      <Plus className="w-3 h-3" />
                                      Ajouter un lien vidéo
                                    </button>
                                  </div>

                                  {videoLessons.length > 0 ? (
                                    <div className="space-y-2">
                                      {videoLessons.map((item, vidIdx) => (
                                        <div key={item.id} className="p-2.5 sm:p-3 rounded-xl bg-white/80 border border-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="w-6 h-6 rounded-lg bg-sky-600/10 text-sky-700 flex items-center justify-center text-[10px] font-bold shrink-0">
                                              {vidIdx + 1}
                                            </span>
                                            <div className="min-w-0">
                                              <div className="text-xs font-bold text-slate-900 truncate">
                                                {item.title}
                                              </div>
                                              <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500 font-mono truncate">
                                                <span className="inline-flex items-center gap-1 text-[10px] text-sky-700 font-bold bg-sky-100/60 px-1.5 py-0.2 rounded shrink-0">
                                                  🔗 Lien
                                                </span>
                                                <span className="truncate max-w-xs">{item.video_url || 'URL manquante'}</span>
                                                <span>• {item.duration_minutes || 20} min</span>
                                              </div>
                                            </div>
                                          </div>

                                          <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                                            {item.video_url && (
                                              <button
                                                onClick={() => setActiveVideoPreview({ title: item.title, url: item.video_url })}
                                                className="liquid-btn px-2.5 py-1 rounded-lg text-[11px] font-bold text-sky-700 hover:bg-sky-50 flex items-center gap-1"
                                              >
                                                <Play className="w-3 h-3" />
                                                Tester / Visionner
                                              </button>
                                            )}
                                            <button
                                              onClick={() => handleOpenEditContent(level.id, chapter.id, item)}
                                              className="liquid-btn p-1.5 rounded-lg text-slate-600 hover:text-cyan-900"
                                              title="Modifier la vidéo"
                                            >
                                              <Edit3 className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                              onClick={() => handleDeleteLesson(level.id, chapter.id, item.id)}
                                              className="text-slate-400 hover:text-rose-600 p-1.5"
                                              title="Supprimer la vidéo"
                                            >
                                              <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <div className="py-3 text-center text-slate-500 text-[11px] bg-white/40 rounded-xl border border-dashed border-sky-200">
                                      Aucune vidéo configurée pour ce chapitre. Cliquez sur "+ Vidéo (Lien)" pour ajouter une URL YouTube, Vimeo ou Drive.
                                    </div>
                                  )}
                                </div>

                                {/* 2. SECTION: SUPPORTS PDF DU CHAPITRE */}
                                <div className="rounded-2xl bg-emerald-50/50 border border-emerald-100 p-3.5 sm:p-4 space-y-2.5">
                                  <div className="flex items-center justify-between">
                                    <h5 className="text-xs font-black text-emerald-950 flex items-center gap-2">
                                      <FileText className="w-4 h-4 text-emerald-700" />
                                      Documents & Supports PDF du Chapitre (Lien Web Direct)
                                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                                        {pdfLessons.length}
                                      </span>
                                    </h5>
                                    <button
                                      onClick={() => handleOpenAddContent(level.id, chapter.id, 'pdf')}
                                      className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
                                    >
                                      <Plus className="w-3 h-3" />
                                      Ajouter un lien PDF
                                    </button>
                                  </div>

                                  {pdfLessons.length > 0 ? (
                                    <div className="space-y-2">
                                      {pdfLessons.map((item, pdfIdx) => (
                                        <div key={item.id} className="p-2.5 sm:p-3 rounded-xl bg-white/80 border border-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="w-6 h-6 rounded-lg bg-emerald-600/10 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0">
                                              {pdfIdx + 1}
                                            </span>
                                            <div className="min-w-0">
                                              <div className="text-xs font-bold text-slate-900 truncate">
                                                {item.pdf_name || item.title || 'Support PDF'}
                                              </div>
                                              <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500 font-mono truncate">
                                                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-bold bg-emerald-100/60 px-1.5 py-0.2 rounded shrink-0">
                                                  📑 PDF Link
                                                </span>
                                                <span className="truncate max-w-xs">{item.pdf_url || 'Lien manquant'}</span>
                                              </div>
                                            </div>
                                          </div>

                                          <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                                            {item.pdf_url && (
                                              <a
                                                href={item.pdf_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="liquid-btn px-2.5 py-1 rounded-lg text-[11px] font-bold text-emerald-700 hover:bg-emerald-50 flex items-center gap-1"
                                              >
                                                <ExternalLink className="w-3 h-3" />
                                                Ouvrir le PDF
                                              </a>
                                            )}
                                            <button
                                              onClick={() => handleOpenEditContent(level.id, chapter.id, item)}
                                              className="liquid-btn p-1.5 rounded-lg text-slate-600 hover:text-cyan-900"
                                              title="Modifier le support PDF"
                                            >
                                              <Edit3 className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                              onClick={() => handleDeleteLesson(level.id, chapter.id, item.id)}
                                              className="text-slate-400 hover:text-rose-600 p-1.5"
                                              title="Supprimer le support PDF"
                                            >
                                              <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <div className="py-3 text-center text-slate-500 text-[11px] bg-white/40 rounded-xl border border-dashed border-emerald-200">
                                      Aucun support PDF configuré pour ce chapitre. Cliquez sur "+ PDF (Lien)" pour ajouter un lien Google Drive ou Cloud.
                                    </div>
                                  )}
                                </div>

                                {/* 3. SECTION: QCM DE VALIDATION DE FIN DE CHAPITRE */}
                                <div className="rounded-2xl bg-gradient-to-r from-purple-50/90 via-white/80 to-purple-50/90 border border-purple-200/90 p-4 space-y-3 shadow-xs">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <span className="w-7 h-7 rounded-xl bg-purple-600/20 text-purple-800 flex items-center justify-center font-bold text-xs">
                                          🎯
                                        </span>
                                        <h5 className="text-xs font-black text-purple-950">
                                          QCM de Fin de {chapter.title} (Requis pour Débloquer {nextChapter ? nextChapter.title : 'le Chapitre Suivant'})
                                        </h5>
                                      </div>
                                      <p className="text-[11px] text-purple-900 mt-1">
                                        Score éliminatoire requis fixé par l'admin : <strong className="font-bold text-purple-950">{chapter.passing_score_percent || 75}%</strong> • {quizQuestionsCount} Question{quizQuestionsCount > 1 ? 's' : ''} configurée{quizQuestionsCount > 1 ? 's' : ''}.
                                        <br />
                                        <span className="text-slate-600">L'apprenant doit obligatoirement obtenir la moyenne requise pour débloquer le chapitre suivant.</span>
                                      </p>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                      <button
                                        onClick={() => handleOpenQuiz(level.id, chapter, chapIdx, chapters)}
                                        className="liquid-btn px-3 py-1.5 rounded-xl text-[11px] font-bold text-purple-900 border border-purple-300 hover:bg-purple-100/50 flex items-center gap-1"
                                      >
                                        <Edit3 className="w-3 h-3 text-purple-700" />
                                        Gérer les Questions ({quizQuestionsCount})
                                      </button>

                                      <button
                                        onClick={() => handleOpenQuizRunner(level.id, chapter, chapIdx, chapters)}
                                        className="liquid-btn-primary px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 shadow-sm"
                                        title="Simuler et tester le passage vers le chapitre suivant"
                                      >
                                        <Award className="w-3.5 h-3.5" />
                                        Tester le QCM (Simuler)
                                      </button>
                                    </div>
                                  </div>
                                </div>

                              </div>
                            )}

                          </div>

                          {/* INTER-CHAPTER GATING CONNECTOR (Between Chapitre 1 and Chapitre 2) */}
                          {nextChapter && (
                            <div className="my-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-purple-100/50 via-white/60 to-purple-100/50 border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                              <div className="flex items-center gap-2.5">
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                                  unlockedChapters[nextChapter.id]
                                    ? 'bg-emerald-500/20 text-emerald-800 border border-emerald-300'
                                    : 'bg-purple-600/20 text-purple-900 border border-purple-300'
                                }`}>
                                  {unlockedChapters[nextChapter.id] ? <Unlock className="w-4 h-4 text-emerald-700" /> : <Lock className="w-4 h-4 text-purple-700" />}
                                </div>
                                <div>
                                  <div className="text-xs font-black text-purple-950 flex items-center gap-2">
                                    <span>Porte de Passage :</span>
                                    <span className="text-slate-800">{chapter.title}</span>
                                    <ArrowRight className="w-3 h-3 text-purple-600" />
                                    <span className={unlockedChapters[nextChapter.id] ? 'text-emerald-700 font-bold' : 'text-purple-900 font-bold'}>
                                      {nextChapter.title}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                                    {unlockedChapters[nextChapter.id] ? (
                                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                                        <CheckCircle2 className="w-3.5 h-3.5" /> QCM validé avec succès ! {nextChapter.title} est débloqué.
                                      </span>
                                    ) : (
                                      <span>Condition obligatoire définie par l'admin : Valider le QCM de {chapter.title} avec au minimum <strong>{chapter.passing_score_percent || 75}%</strong>.</span>
                                    )}
                                  </p>
                                </div>
                              </div>

                              <button
                                onClick={() => handleOpenQuizRunner(level.id, chapter, chapIdx, chapters)}
                                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                                  unlockedChapters[nextChapter.id]
                                    ? 'liquid-btn text-emerald-800 border border-emerald-300'
                                    : 'liquid-btn-primary shadow-sm'
                                }`}
                              >
                                {unlockedChapters[nextChapter.id] ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Award className="w-3.5 h-3.5" />}
                                {unlockedChapters[nextChapter.id] ? 'Re-tester le Passage' : `Passer le QCM (Débloquer Chapitre ${chapIdx + 2})`}
                              </button>
                            </div>
                          )}
                        </React.Fragment>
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
              L'administrateur définit librement les niveaux, les chapitres par niveau, les vidéos et documents PDF, ainsi que le QCM requis pour passer d'un chapitre à l'autre.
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

      {/* VIDEO PREVIEW MODAL */}
      {activeVideoPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/50 animate-in fade-in duration-200">
          <div className="liquid-glass-modal rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-white/90 p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-white/40 pb-2">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Video className="w-4 h-4 text-sky-600" />
                Visionneur Vidéo : {activeVideoPreview.title}
              </h4>
              <button
                onClick={() => setActiveVideoPreview(null)}
                className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Player or Embed */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/30 flex items-center justify-center">
              {getEmbedUrl(activeVideoPreview.url) ? (
                <iframe
                  src={getEmbedUrl(activeVideoPreview.url)}
                  title={activeVideoPreview.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : activeVideoPreview.url.match(/\.(mp4|webm|ogg)$/i) ? (
                <video
                  src={activeVideoPreview.url}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="p-6 text-center text-white space-y-3">
                  <Video className="w-10 h-10 text-sky-400 mx-auto" />
                  <p className="text-xs text-slate-300 font-medium max-w-sm">
                    Ce lien externe ne peut pas être intégré directement en iframe en raison des règles de sécurité du fournisseur.
                  </p>
                  <a
                    href={activeVideoPreview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs hover:bg-sky-500"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Ouvrir la Vidéo dans un Nouvel Onglet
                  </a>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-500 font-mono truncate max-w-md">
                {activeVideoPreview.url}
              </span>
              <a
                href={activeVideoPreview.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-sky-700 hover:underline flex items-center gap-1"
              >
                Ouvrir lien externe <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CHAPTER QUIZ RUNNER / SIMULATOR MODAL */}
      {activeQuizRunnerTarget && (
        <ChapterQuizRunnerModal
          target={activeQuizRunnerTarget}
          onClose={() => setActiveQuizRunnerTarget(null)}
          onUnlocked={handleChapterUnlocked}
        />
      )}

    </div>
  );
};
