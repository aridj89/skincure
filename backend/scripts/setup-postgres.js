require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

async function setupPostgres() {
  console.log('🔄 Tentative de connexion à PostgreSQL :', process.env.DATABASE_URL);
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 5000
  });

  try {
    const client = await pool.connect();
    console.log('✅ Connecté avec succès à PostgreSQL.');

    const sqlPath = path.resolve(__dirname, '../db/schema.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log('⚙️ Application du schéma SQL SkinCure...');
    await client.query(sql);
    console.log('✨ Schéma PostgreSQL SkinCure initialisé avec succès !');

    client.release();
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('❌ Échec de la configuration PostgreSQL :', err.message);
    console.error('Assurez-vous que le serveur PostgreSQL est en cours d’exécution et accessible via DATABASE_URL.');
    process.exit(1);
  }
}

setupPostgres();

