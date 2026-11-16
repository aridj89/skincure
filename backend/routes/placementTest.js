const express = require('express');
const router = express.Router();
const { db } = require('../db/postgres');

// GET /api/placement-test - Récupérer la configuration du QCM de positionnement
router.get('/', async (req, res) => {
  try {
    const test = await db.getPlacementTest();
    res.json(test);
  } catch (error) {
    res.status(500).json({ error: 'Erreur récupération test positionnement' });
  }
});

// PUT /api/placement-test - Mettre à jour le QCM de positionnement (questions & barème)
router.put('/', async (req, res) => {
  try {
    const updated = await db.updatePlacementTest(req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Erreur mise à jour test positionnement' });
  }
});

module.exports = router;

