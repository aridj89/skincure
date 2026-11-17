require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { initDatabase, db } = require('./db/postgres');

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/levels', require('./routes/levels'));
app.use('/api/courses', require('./routes/levels')); // Alias pour compatibilité
app.use('/api/placement-test', require('./routes/placementTest'));
app.use('/api/students', require('./routes/students'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/contact', require('./routes/contact'));

// Platform Status & Diagnostics
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'SkinCure E-Learning Platform',
    version: '2.0.0',
    currency: 'DZD (Dinar Algérien / DA)',
    pedagogy: 'Niveaux > Chapitres > Cours (Vidéo + PDF) > QCM de Passage',
    database: db.isPostgres() ? 'PostgreSQL (Active)' : 'High-Performance Engine (Postgres Ready)',
    theme: 'Liquid Glass (Fluid Aesthetic)'
  });
});

// Boot Server
app.listen(PORT, '0.0.0.0', async () => {
  console.log(`===================================================`);
  console.log(`  🌊 SKINCURE E-LEARNING BACKEND RUNNING ON :${PORT} `);
  console.log(`  💧 Design Style: Liquid Glass Aesthetic`);
  console.log(`  🇩🇿 Devise: Dinar Algérien (DZD / DA)`);
  console.log(`  📚 Pédagogie: Niveaux > Chapitres > Cours (Vidéo + PDF) > QCM`);
  console.log(`===================================================`);
  await initDatabase();
});
