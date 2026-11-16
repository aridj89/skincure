const express = require('express');
const router = express.Router();
const { db } = require('../db/postgres');

// GET /api/analytics
router.get('/', async (req, res) => {
  try {
    const data = await db.getAnalytics();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Erreur récupération analytics' });
  }
});

module.exports = router;

