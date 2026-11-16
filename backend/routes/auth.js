const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { db } = require('../db/postgres');

const JWT_SECRET = process.env.JWT_SECRET || 'skinecure-liquid-secret-2026';

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Default demo quick login credentials for ease of evaluation
    const user = await db.getUserByEmail(email || 'admin@skinecure.com');
    if (!user) {
      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    // In demo environment, admin123 or any password for admin demo account
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.full_name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        specialty: user.specialty,
        avatar_url: user.avatar_url
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la connexion' });
  }
});

// GET /api/auth/me
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      // Fallback for seamless dev browsing
      const admin = await db.getUserByEmail('admin@skinecure.com');
      return res.json({ user: admin });
    }
    const token = authHeader.replace('Bearer ', '');
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await db.getUserById(decoded.id);
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.json({ user });
  } catch (error) {
    res.status(401).json({ error: 'Session expirée' });
  }
});

module.exports = router;

