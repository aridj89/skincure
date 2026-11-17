import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  // Navigation mode: 'visitor' (Site public pour visiteurs non inscrits) ou 'admin' (Dashboard)
  const [viewMode, setViewMode] = useState('visitor');
  const [visitorTab, setVisitorTab] = useState('home'); // 'home' | 'about' | 'contact' | 'levels' | 'placement-test'

  const [activeTab, setActiveTab] = useState('dashboard');
  const [adminUser, setAdminUser] = useState({
    id: "u-admin-01",
    username: "admin",
    full_name: "Administrateur SkinCure",
    email: "admin",
    role: "Administrateur",
    specialty: "Direction Pédagogique",
    avatar_url: "/logo.png"
  });

  const [levels, setLevels] = useState([]);
  const [placementTest, setPlacementTest] = useState(null);
  const [students, setStudents] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [settings, setSettings] = useState(null);
  const [health, setHealth] = useState({ status: 'checking', currency: 'DZD (DA)' });
  const [loading, setLoading] = useState(true);

  // Modals
  const [isLevelModalOpen, setIsLevelModalOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(null);

  const [isChapterModalOpen, setIsChapterModalOpen] = useState(false);
  const [selectedChapterTarget, setSelectedChapterTarget] = useState(null); // { levelId, chapter }

  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [selectedLessonTarget, setSelectedLessonTarget] = useState(null); // { levelId, chapterId, lesson }

  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [selectedQuizTarget, setSelectedQuizTarget] = useState(null); // { levelId, chapterId, quiz }

  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleLogin = async (username, password) => {
    try {
      const res = await api.login(username, password);
      if (res && res.user) {
        setAdminUser(res.user);
        setIsAuthModalOpen(false);
        showToast(`Connexion réussie ! Bienvenue ${res.user.full_name || 'Admin'}`, 'success');
        return { success: true };
      }
      showToast(res?.error || 'Identifiants invalides (User: admin / MDP: admin)', 'error');
      return { success: false, error: res?.error };
    } catch (err) {
      showToast('Erreur serveur lors de la connexion', 'error');
      return { success: false, error: err.message };
    }
  };

  // Toast
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  }, []);

  const loadAllData = useCallback(async () => {
    try {
      setLoading(true);
      const [levelsData, testData, studentsData, analyticsData, settingsData, healthData] = await Promise.all([
        api.getLevels(),
        api.getPlacementTest(),
        api.getStudents(),
        api.getAnalytics(),
        api.getSettings(),
        api.getHealth()
      ]);

      if (Array.isArray(levelsData)) setLevels(levelsData);
      if (testData) setPlacementTest(testData);
      if (Array.isArray(studentsData)) setStudents(studentsData);
      if (analyticsData) setAnalytics(analyticsData);
      if (settingsData) setSettings(settingsData);
      if (healthData) setHealth(healthData);
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // --- NIVEAUX ---
  const handleSaveLevel = async (levelData) => {
    try {
      if (selectedLevel && selectedLevel.id) {
        const updated = await api.updateLevel(selectedLevel.id, levelData);
        setLevels(prev => prev.map(l => l.id === selectedLevel.id ? { ...l, ...updated } : l));
        showToast('Niveau mis à jour avec succès', 'success');
      } else {
        const created = await api.createLevel(levelData);
        setLevels(prev => [...prev, created]);
        showToast('Nouveau niveau créé avec succès !', 'success');
      }
      setIsLevelModalOpen(false);
      setSelectedLevel(null);
    } catch (err) {
      showToast('Erreur enregistrement niveau', 'error');
    }
  };

  const handleDeleteLevel = async (levelId) => {
    if (!window.confirm('Voulez-vous supprimer ce niveau et tous ses chapitres/cours associés ?')) return;
    try {
      await api.deleteLevel(levelId);
      setLevels(prev => prev.filter(l => l.id !== levelId));
      showToast('Niveau supprimé avec succès', 'success');
    } catch (err) {
      showToast('Erreur suppression niveau', 'error');
    }
  };

  const handleTogglePublishLevel = async (levelId) => {
    try {
      const updated = await api.togglePublishLevel(levelId);
      setLevels(prev => prev.map(l => l.id === levelId ? { ...l, is_published: updated.is_published } : l));
      showToast(updated.is_published ? 'Niveau publié !' : 'Niveau passé en brouillon', 'success');
    } catch (err) {
      showToast('Erreur modification statut', 'error');
    }
  };

  // --- CHAPITRES ---
  const handleSaveChapter = async (levelId, chapterData, chapterId = null) => {
    try {
      if (chapterId) {
        const updated = await api.updateChapter(levelId, chapterId, chapterData);
        setLevels(prev => prev.map(l => {
          if (l.id !== levelId) return l;
          return {
            ...l,
            chapters: (l.chapters || []).map(c => c.id === chapterId ? { ...c, ...updated } : c)
          };
        }));
        showToast('Chapitre mis à jour avec succès', 'success');
      } else {
        const created = await api.addChapter(levelId, chapterData);
        setLevels(prev => prev.map(l => {
          if (l.id !== levelId) return l;
          return {
            ...l,
            chapters: [...(l.chapters || []), created]
          };
        }));
        showToast('Nouveau chapitre ajouté !', 'success');
      }
      setIsChapterModalOpen(false);
      setSelectedChapterTarget(null);
    } catch (err) {
      showToast('Erreur enregistrement chapitre', 'error');
    }
  };

  const handleDeleteChapter = async (levelId, chapterId) => {
    if (!window.confirm('Voulez-vous supprimer ce chapitre ?')) return;
    try {
      await api.deleteChapter(levelId, chapterId);
      setLevels(prev => prev.map(l => {
        if (l.id !== levelId) return l;
        return {
          ...l,
          chapters: (l.chapters || []).filter(c => c.id !== chapterId)
        };
      }));
      showToast('Chapitre supprimé avec succès', 'success');
    } catch (err) {
      showToast('Erreur suppression chapitre', 'error');
    }
  };

  // --- COURS (VIDÉO + PDF) ---
  const handleSaveLesson = async (levelId, chapterId, lessonData, lessonId = null) => {
    try {
      if (lessonId) {
        const updated = await api.updateLesson(levelId, chapterId, lessonId, lessonData);
        setLevels(prev => prev.map(l => {
          if (l.id !== levelId) return l;
          return {
            ...l,
            chapters: (l.chapters || []).map(c => {
              if (c.id !== chapterId) return c;
              return {
                ...c,
                lessons: (c.lessons || []).map(les => les.id === lessonId ? { ...les, ...updated } : les)
              };
            })
          };
        }));
        const typeLabel = lessonData.type === 'video' ? 'Vidéo par lien' : lessonData.type === 'pdf' ? 'Support PDF par lien' : 'Contenu (Vidéo + PDF)';
        showToast(`${typeLabel} mis à jour avec succès !`, 'success');
      } else {
        const created = await api.addLesson(levelId, chapterId, lessonData);
        setLevels(prev => prev.map(l => {
          if (l.id !== levelId) return l;
          return {
            ...l,
            chapters: (l.chapters || []).map(c => {
              if (c.id !== chapterId) return c;
              return {
                ...c,
                lessons: [...(c.lessons || []), created]
              };
            })
          };
        }));
        const typeLabel = lessonData.type === 'video' ? 'Vidéo par lien' : lessonData.type === 'pdf' ? 'Support PDF par lien' : 'Contenu (Vidéo + PDF)';
        showToast(`${typeLabel} ajouté avec succès au chapitre !`, 'success');
      }
      setIsLessonModalOpen(false);
      setSelectedLessonTarget(null);
    } catch (err) {
      showToast('Erreur enregistrement cours', 'error');
    }
  };

  const handleDeleteLesson = async (levelId, chapterId, lessonId) => {
    if (!window.confirm('Voulez-vous supprimer ce cours ?')) return;
    try {
      await api.deleteLesson(levelId, chapterId, lessonId);
      setLevels(prev => prev.map(l => {
        if (l.id !== levelId) return l;
        return {
          ...l,
          chapters: (l.chapters || []).map(c => {
            if (c.id !== chapterId) return c;
            return {
              ...c,
              lessons: (c.lessons || []).filter(les => les.id !== lessonId)
            };
          })
        };
      }));
      showToast('Cours supprimé avec succès', 'success');
    } catch (err) {
      showToast('Erreur suppression cours', 'error');
    }
  };

  // --- QCM DE FIN DE CHAPITRE ---
  const handleSaveChapterQuiz = async (levelId, chapterId, quizData) => {
    try {
      const updated = await api.updateChapterQuiz(levelId, chapterId, quizData);
      setLevels(prev => prev.map(l => {
        if (l.id !== levelId) return l;
        return {
          ...l,
          chapters: (l.chapters || []).map(c => {
            if (c.id !== chapterId) return c;
            return { ...c, quiz: updated, passing_score_percent: updated.passing_score };
          })
        };
      }));
      showToast('QCM de validation du chapitre configuré !', 'success');
      setIsQuizModalOpen(false);
      setSelectedQuizTarget(null);
    } catch (err) {
      showToast('Erreur enregistrement QCM chapitre', 'error');
    }
  };

  // --- TEST DE POSITIONNEMENT INITIAL ---
  const handleSavePlacementTest = async (testData) => {
    try {
      const updated = await api.updatePlacementTest(testData);
      setPlacementTest(updated);
      showToast('Test de positionnement initial mis à jour avec succès !', 'success');
    } catch (err) {
      showToast('Erreur mise à jour test positionnement', 'error');
    }
  };

  // --- APPRENANTS ---
  const handleAssignStudentLevel = async (studentId, levelId, score = null) => {
    try {
      const updated = await api.assignStudentLevel(studentId, levelId, score);
      setStudents(prev => prev.map(s => s.id === studentId ? { ...s, assigned_level_id: updated.assigned_level_id, placement_score: updated.placement_score } : s));
      showToast('Niveau de formation affecté à l’apprenant !', 'success');
    } catch (err) {
      showToast('Erreur affectation niveau', 'error');
    }
  };

  const handleToggleStudentStatus = async (studentId) => {
    try {
      const updated = await api.toggleStudentStatus(studentId);
      setStudents(prev => prev.map(s => s.id === studentId ? { ...s, status: updated.status } : s));
      showToast(`Statut apprenant : ${updated.status === 'active' ? 'Activé' : 'Suspendu'}`, 'info');
    } catch (err) {
      showToast('Erreur modification statut', 'error');
    }
  };

  const handleCreateStudent = async (studentData) => {
    try {
      const created = await api.createStudent(studentData);
      setStudents(prev => [created, ...prev]);
      setIsStudentModalOpen(false);
      showToast(`Apprenant ${created.full_name} inscrit avec succès !`, 'success');
    } catch (err) {
      showToast('Erreur inscription apprenant', 'error');
    }
  };

  return (
    <AdminContext.Provider
      value={{
        viewMode,
        setViewMode,
        visitorTab,
        setVisitorTab,
        activeTab,
        setActiveTab,
        adminUser,
        levels,
        courses: levels, // backward compatibility
        placementTest,
        students,
        analytics,
        settings,
        health,
        loading,
        refreshData: loadAllData,
        // Modals
        isLevelModalOpen,
        setIsLevelModalOpen,
        selectedLevel,
        setSelectedLevel,
        isChapterModalOpen,
        setIsChapterModalOpen,
        selectedChapterTarget,
        setSelectedChapterTarget,
        isLessonModalOpen,
        setIsLessonModalOpen,
        selectedLessonTarget,
        setSelectedLessonTarget,
        isQuizModalOpen,
        setIsQuizModalOpen,
        selectedQuizTarget,
        setSelectedQuizTarget,
        isStudentModalOpen,
        setIsStudentModalOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        handleLogin,
        // Handlers
        handleSaveLevel,
        handleDeleteLevel,
        handleTogglePublishLevel,
        handleSaveChapter,
        handleDeleteChapter,
        handleSaveLesson,
        handleDeleteLesson,
        handleSaveChapterQuiz,
        handleSavePlacementTest,
        handleAssignStudentLevel,
        handleToggleStudentStatus,
        handleCreateStudent,
        toast,
        showToast
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);
