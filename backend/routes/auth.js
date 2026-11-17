const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { db } = require('../db/postgres');

const JWT_SECRET = process.env.JWT_SECRET || 'skinecure-liquid-secret-2026';

// POST /api/auth/login
// Identifiants Administrateur :
// User     : admin
// Password : admin
router.post('/login', async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const identifier = (username || email || '').trim();
    
    // Accepte 'admin' ou 'admin@skinecure.com'
    const user = await db.getUserByIdentifier(identifier || 'admin');
    if (!user) {
      return res.status(401).json({ 
        error: 'Identifiant invalide. Utilisez User : admin' 
      });
    }

    // Vérification du mot de passe : 'admin'
    const isPasswordValid = 
      password === 'admin' || 
      password === 'admin123' || 
      (user.password && user.password === password);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        error: 'Mot de passe incorrect. Le mot de passe admin est : admin' 
      });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username || 'admin', email: user.email, role: user.role, name: user.full_name },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username || 'admin',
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
      const admin = await db.getUserByIdentifier('admin');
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
