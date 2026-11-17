const { spawn } = require('child_process');
const path = require('path');

console.log('====================================================');
console.log('  💧 LANCEMENT DE LA PLATEFORME SKINCURE E-LEARNING ');
console.log('  🇩🇿 Devise : Dinar Algérien (DA / DZD)              ');
console.log('  🌊 Style  : Liquid Glass Aesthetic                ');
console.log('====================================================');

const nodeBin = process.execPath || '/usr/local/bin/node';

// 1. Démarrer le Backend Express
const backendProcess = spawn(nodeBin, ['server.js'], {
  cwd: path.resolve(__dirname, 'backend'),
  stdio: 'inherit'
});

// 2. Démarrer le Frontend Vite
const frontendProcess = spawn(nodeBin, ['./node_modules/vite/bin/vite.js', '--port', '3000', '--host'], {
  cwd: path.resolve(__dirname, 'frontend'),
  stdio: 'inherit'
});

console.log('\n🚀 Services démarrés avec succès :');
console.log('👉 Frontend : http://localhost:3000');
console.log('👉 Backend  : http://localhost:5001/api/health\n');

process.on('SIGINT', () => {
  console.log('\n🛑 Arrêt des services SkinCure...');
  backendProcess.kill('SIGINT');
  frontendProcess.kill('SIGINT');
  process.exit(0);
});

process.on('SIGTERM', () => {
  backendProcess.kill('SIGTERM');
  frontendProcess.kill('SIGTERM');
  process.exit(0);
});
