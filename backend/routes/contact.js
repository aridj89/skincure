const express = require('express');
const router = express.Router();

let contactMessages = [];

// POST /api/contact - Envoyer un message depuis le site public visiteur
router.post('/', (req, res) => {
  try {
    const { name, email, phone, specialty, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Veuillez renseigner votre nom, email et votre message.' });
    }

    const newMessage = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: (phone || '').trim(),
      specialty: (specialty || 'Visiteur').trim(),
      subject: (subject || 'Demande de renseignement').trim(),
      message: message.trim(),
      created_at: new Date().toISOString()
    };

    contactMessages.unshift(newMessage);

    console.log(`📩 Nouveau message visiteur reçu de ${newMessage.name} (${newMessage.email})`);

    res.status(201).json({
      success: true,
      message: 'Votre message a été transmis avec succès à la direction pédagogique SkinCure.',
      inquiry: newMessage
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de l\'envoi du message' });
  }
});

// GET /api/contact - Liste des messages (pour l'admin)
router.get('/', (req, res) => {
  res.json(contactMessages);
});

module.exports = router;
