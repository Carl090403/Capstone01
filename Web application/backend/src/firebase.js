// firebase.js
const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config(); // charge les variables depuis .env

try {
  let credential;

  // Try to use environment variable first (for Render deployment)
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    console.log('Using Firebase credentials from environment variable');
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    credential = admin.credential.cert(serviceAccount);
  } 
  // Fallback to service account file (for local development)
  else {
    console.log('Using Firebase credentials from serviceAccountKey.json file');
    const serviceAccount = require('./serviceAccountKey.json');
    credential = admin.credential.cert(serviceAccount);
  }
  
  admin.initializeApp({
    credential: credential
  });
  
  console.log('Firebase Admin initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase Admin:', error.message);
  console.error('Make sure FIREBASE_SERVICE_ACCOUNT environment variable is set on Render');
  process.exit(1);
}

const db = admin.firestore();

module.exports = db;
