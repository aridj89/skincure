const express = require('express');
const router = express.Router();
const { db } = require('../db/postgres');

// GET /api/settings
router.get('/', async (req, res) => {
  try {
    const settings = await db.getSettings();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Erreur paramètres' });
  }
});

// PUT /api/settings
router.put('/', async (req, res) => {
  try {
    const updated = await db.updateSettings(req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Erreur mise à jour paramètres' });
  }
});

module.exports = router;

