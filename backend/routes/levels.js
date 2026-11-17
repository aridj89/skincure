const express = require('express');
const router = express.Router();
const { db } = require('../db/postgres');

// GET /api/levels - Récupérer tous les niveaux
router.get('/', async (req, res) => {
  try {
    const levels = await db.getLevels();
    res.json(levels);
  } catch (error) {
    res.status(500).json({ error: 'Erreur récupération des niveaux' });
  }
});

// GET /api/levels/:id
router.get('/:id', async (req, res) => {
  try {
    const level = await db.getLevelById(req.params.id);
    if (!level) return res.status(404).json({ error: 'Niveau introuvable' });
    res.json(level);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/levels - Créer un niveau
router.post('/', async (req, res) => {
  try {
    const level = await db.createLevel(req.body);
    res.status(201).json(level);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création du niveau' });
  }
});

// PUT /api/levels/:id - Mettre à jour un niveau
router.put('/:id', async (req, res) => {
  try {
    const updated = await db.updateLevel(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Niveau introuvable' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Erreur mise à jour niveau' });
  }
});

// DELETE /api/levels/:id
router.delete('/:id', async (req, res) => {
  try {
    const success = await db.deleteLevel(req.params.id);
    if (!success) return res.status(404).json({ error: 'Niveau introuvable' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Erreur suppression niveau' });
  }
});

// PATCH /api/levels/:id/publish
router.patch('/:id/publish', async (req, res) => {
  try {
    const level = await db.togglePublishLevel(req.params.id);
    if (!level) return res.status(404).json({ error: 'Niveau introuvable' });
    res.json(level);
  } catch (error) {
    res.status(500).json({ error: 'Erreur statut publication' });
  }
});

// --- CHAPITRES ---
// POST /api/levels/:levelId/chapters - Ajouter un chapitre
router.post('/:levelId/chapters', async (req, res) => {
  try {
    const chapter = await db.addChapter(req.params.levelId, req.body);
    if (!chapter) return res.status(404).json({ error: 'Niveau introuvable' });
    res.status(201).json(chapter);
  } catch (error) {
    res.status(500).json({ error: 'Erreur création chapitre' });
  }
});

// PUT /api/levels/:levelId/chapters/:chapterId
router.put('/:levelId/chapters/:chapterId', async (req, res) => {
  try {
    const chapter = await db.updateChapter(req.params.levelId, req.params.chapterId, req.body);
    if (!chapter) return res.status(404).json({ error: 'Chapitre introuvable' });
    res.json(chapter);
  } catch (error) {
    res.status(500).json({ error: 'Erreur mise à jour chapitre' });
  }
});

// DELETE /api/levels/:levelId/chapters/:chapterId
router.delete('/:levelId/chapters/:chapterId', async (req, res) => {
  try {
    const success = await db.deleteChapter(req.params.levelId, req.params.chapterId);
    if (!success) return res.status(404).json({ error: 'Chapitre introuvable' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Erreur suppression chapitre' });
  }
});

// --- COURS / LEÇONS (VIDÉO + PDF) ---
// POST /api/levels/:levelId/chapters/:chapterId/lessons - Ajouter un cours avec Vidéo + PDF
router.post('/:levelId/chapters/:chapterId/lessons', async (req, res) => {
  try {
    const lesson = await db.addLesson(req.params.levelId, req.params.chapterId, req.body);
    if (!lesson) return res.status(404).json({ error: 'Niveau ou chapitre introuvable' });
    res.status(201).json(lesson);
  } catch (error) {
    res.status(500).json({ error: 'Erreur création cours' });
  }
});

// PUT /api/levels/:levelId/chapters/:chapterId/lessons/:lessonId
router.put('/:levelId/chapters/:chapterId/lessons/:lessonId', async (req, res) => {
  try {
    const lesson = await db.updateLesson(req.params.levelId, req.params.chapterId, req.params.lessonId, req.body);
    if (!lesson) return res.status(404).json({ error: 'Cours introuvable' });
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ error: 'Erreur mise à jour cours' });
  }
});

// DELETE /api/levels/:levelId/chapters/:chapterId/lessons/:lessonId
router.delete('/:levelId/chapters/:chapterId/lessons/:lessonId', async (req, res) => {
  try {
    const success = await db.deleteLesson(req.params.levelId, req.params.chapterId, req.params.lessonId);
    if (!success) return res.status(404).json({ error: 'Cours introuvable' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Erreur suppression cours' });
  }
});

// --- QCM DE VALIDATION DE FIN DE CHAPITRE ---
// PUT /api/levels/:levelId/chapters/:chapterId/quiz - Configurer le QCM requis pour passer au chapitre suivant
router.put('/:levelId/chapters/:chapterId/quiz', async (req, res) => {
  try {
    const quiz = await db.updateChapterQuiz(req.params.levelId, req.params.chapterId, req.body);
    if (!quiz) return res.status(404).json({ error: 'Chapitre introuvable' });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: 'Erreur mise à jour QCM chapitre' });
  }
});

// POST /api/levels/:levelId/chapters/:chapterId/quiz/submit - Soumettre le QCM pour débloquer le chapitre suivant
router.post('/:levelId/chapters/:chapterId/quiz/submit', async (req, res) => {
  try {
    const result = await db.submitChapterQuiz(req.params.levelId, req.params.chapterId, req.body.answers || {});
    if (!result) return res.status(404).json({ error: 'Chapitre ou QCM introuvable' });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Erreur validation QCM' });
  }
});

module.exports = router;

