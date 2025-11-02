// firebase.js
const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config(); // charge les variables depuis .env

try {
  // Use the service account file directly for more reliable authentication
  const serviceAccount = require('./serviceAccountKey.json');
  
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  
  console.log('Firebase Admin initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase Admin:', error.message);
  process.exit(1);
}

const db = admin.firestore();

module.exports = db;
