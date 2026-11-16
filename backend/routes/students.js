const express = require('express');
const router = express.Router();
const { db } = require('../db/postgres');

// GET /api/students - Liste de tous les apprenants avec leur niveau affecté
router.get('/', async (req, res) => {
  try {
    const students = await db.getUsers('student');
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Erreur récupération des apprenants' });
  }
});

// POST /api/students - Inscrire un apprenant
router.post('/', async (req, res) => {
  try {
    const { full_name, email, specialty, assigned_level_id, placement_score } = req.body;
    if (!email || !full_name) {
      return res.status(400).json({ error: 'Nom complet et email requis' });
    }
    const newUser = await db.createUser({
      full_name,
      email,
      specialty: specialty || 'Praticien Dermo-Cosmétique',
      assigned_level_id: assigned_level_id || null,
      placement_score: placement_score || null,
      role: 'student'
    });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de l’inscription' });
  }
});

// PATCH /api/students/:id/level - Assigner ou modifier le niveau de l'apprenant suite au QCM
router.patch('/:id/level', async (req, res) => {
  try {
    const { level_id, placement_score } = req.body;
    const user = await db.assignUserLevel(req.params.id, level_id, placement_score);
    if (!user) return res.status(404).json({ error: 'Apprenant introuvable' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Erreur affectation niveau' });
  }
});

// PATCH /api/students/:id/status - Activer ou suspendre
router.patch('/:id/status', async (req, res) => {
  try {
    const user = await db.toggleUserStatus(req.params.id);
    if (!user) return res.status(404).json({ error: 'Apprenant introuvable' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Erreur modification statut' });
  }
});

module.exports = router;
