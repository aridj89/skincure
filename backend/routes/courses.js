const express = require('express');
const router = express.Router();
const { db } = require('../db/postgres');

// GET /api/courses - List courses
router.get('/', async (req, res) => {
  try {
    const { category, search, status } = req.query;
    const courses = await db.getCourses({ category, search, status });
    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: 'Impossible de récupérer les cours' });
  }
});

// GET /api/courses/:id - Course details
router.get('/:id', async (req, res) => {
  try {
    const course = await db.getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Formation introuvable' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/courses - Create course
router.post('/', async (req, res) => {
  try {
    const course = await db.createCourse(req.body);
    res.status(201).json(course);
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ error: 'Erreur lors de la création de la formation' });
  }
});

// PUT /api/courses/:id - Update course
router.put('/:id', async (req, res) => {
  try {
    const updated = await db.updateCourse(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Formation introuvable' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

// DELETE /api/courses/:id - Delete course
router.delete('/:id', async (req, res) => {
  try {
    const success = await db.deleteCourse(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Formation introuvable' });
    }
    res.json({ success: true, message: 'Formation supprimée' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});

// PATCH /api/courses/:id/publish - Toggle published status
router.patch('/:id/publish', async (req, res) => {
  try {
    const course = await db.togglePublish(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Formation introuvable' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la modification de publication' });
  }
});

// POST /api/courses/:id/modules - Add module
router.post('/:id/modules', async (req, res) => {
  try {
    const newModule = await db.addModule(req.params.id, req.body);
    if (!newModule) return res.status(404).json({ error: 'Formation introuvable' });
    res.status(201).json(newModule);
  } catch (error) {
    res.status(500).json({ error: 'Erreur création module' });
  }
});

// POST /api/courses/:id/modules/:moduleId/lessons - Add lesson
router.post('/:id/modules/:moduleId/lessons', async (req, res) => {
  try {
    const newLesson = await db.addLesson(req.params.id, req.params.moduleId, req.body);
    if (!newLesson) return res.status(404).json({ error: 'Module ou formation introuvable' });
    res.status(201).json(newLesson);
  } catch (error) {
    res.status(500).json({ error: 'Erreur création leçon' });
  }
});

module.exports = router;

