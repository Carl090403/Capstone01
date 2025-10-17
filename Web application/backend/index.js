// index.js - Serveur Express complet et fonctionnel
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000; // Port configurable via environnement

console.log('🔧 Configuration des variables d\'environnement...');
console.log('✅ Variables d\'environnement chargées');

console.log('📦 Chargement des middlewares...');
app.use(cors());
app.use(express.json());
console.log('✅ Middlewares chargés');

// Chargement Firebase de manière sécurisée
console.log('🔥 Chargement de Firebase...');
let db = null;
let firebaseError = null;

try {
  db = require('./src/firebase');
  console.log('✅ Firebase chargé avec succès');
} catch (error) {
  firebaseError = error.message;
  console.log('❌ Erreur Firebase:', error.message);
}

// Chargement des routes
console.log('🛣️ Chargement des routes...');
try {
  if (db) {
    const userRoutes = require('./src/users/user.route');
    const productRoutes = require('./src/products/product.route');
    const scannerRoutes = require('./src/scanner/scanner.route');
    app.use('/api', userRoutes);
    app.use('/api', productRoutes);
    app.use('/api/scanner', scannerRoutes);
    console.log('✅ Routes chargées avec succès');
  } else {
    console.log('⚠️ Routes non chargées (Firebase indisponible)');
  }
} catch (error) {
  console.log('❌ Erreur chargement routes:', error.message);
}

// Endpoints de base
app.get('/health', (req, res) => {
  console.log('🏥 Health check appelé');
  res.json({ 
    status: 'OK', 
    message: 'Serveur Express complet fonctionnel!',
    timestamp: new Date().toISOString(),
    firebase: {
      loaded: !!db,
      error: firebaseError
    }
  });
});

// Route de health check pour Docker
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get('/status', (req, res) => {
  res.json({
    server: 'Express',
    version: 'Final',
    firebase: !!db,
    routes: !!db,
    timestamp: new Date().toISOString()
  });
});

const server = app.listen(PORT, (err) => {
  if (err) {
    console.error('❌ Erreur:', err);
    return;
  }
  console.log(`🚀 Serveur Express complet démarré sur http://localhost:${PORT}`);
  console.log(`📍 Health: http://localhost:${PORT}/health`);
  console.log(`📍 Status: http://localhost:${PORT}/status`);
  if (db) {
    console.log(`📍 Products API: http://localhost:${PORT}/api/products`);
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ Port ${PORT} occupé. Essayez de fermer les autres serveurs.`);
  } else {
    console.error('❌ Erreur serveur:', err);
  }
});

process.on('SIGINT', () => {
  console.log('\n🛑 Arrêt du serveur...');
  server.close(() => {
    console.log('✅ Serveur arrêté proprement');
    process.exit(0);
  });
});