# 🔧 Solution Rapide Railway Deployment

## Problème Identifié
Railway a des difficultés avec la structure multi-services. Voici la solution étape par étape :

## ✅ Solution 1: Déploiement Manuel Simple

### Étape 1: Backend uniquement
1. Créez un nouveau projet Railway pour le backend
2. Connectez votre repo GitHub  
3. Configurez le "Root Directory" = `Web application/backend`
4. Railway détectera automatiquement Node.js

### Étape 2: Frontend séparément  
1. Créez un second projet Railway pour le frontend
2. Même repo GitHub
3. "Root Directory" = `Web application/frontend` 
4. Variables d'environnement avec l'URL du backend

## ✅ Solution 2: Templates Railway

### Backend Template
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

### Frontend Template  
```json
{
  "$schema": "https://railway.app/railway.schema.json", 
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run preview -- --host 0.0.0.0 --port $PORT",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

## 🚀 Instructions Détaillées UI Railway

### Créer le Backend:
1. **Railway.app** → "New Project"
2. **"Deploy from GitHub repo"** 
3. **Sélectionner:** `eapata8/Capstone-project`
4. **Configure:** 
   - Service Name: `chasecart-backend`
   - Root Directory: `Web application/backend`
5. **Variables:**
   ```
   NODE_ENV=production
   PORT=5000
   FIREBASE_PROJECT_ID=votre-project-id
   ```
6. **Deploy** ✅

### Créer le Frontend:
1. **Même projet Railway** → "New Service"
2. **Même repo GitHub**
3. **Configure:**
   - Service Name: `chasecart-frontend` 
   - Root Directory: `Web application/frontend`
4. **Variables:**
   ```
   VITE_API_BASE_URL=https://[backend-url].railway.app
   VITE_FIREBASE_API_KEY=votre-api-key
   ... (autres variables Firebase)
   ```
5. **Deploy** ✅

## 🔥 Alternative Ultra-Simple: Render.com

Si Railway continue à poser problème:

1. **Render.com** → "New Web Service"
2. **Backend:** Repo + Root = `Web application/backend`
3. **Frontend:** Nouveau service + Root = `Web application/frontend`
4. **Auto-détection** des scripts npm ✅

## 📋 Variables Firebase à Configurer

```bash
# Backend
FIREBASE_PROJECT_ID=votre-project-id

# Frontend  
VITE_FIREBASE_API_KEY=AIzaSyB...
VITE_FIREBASE_AUTH_DOMAIN=projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre-project-id  
VITE_FIREBASE_STORAGE_BUCKET=projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc123
VITE_FIREBASE_MEASUREMENT_ID=G-ABC123XYZ
VITE_API_BASE_URL=https://backend-url.railway.app
```

## ⚡ Action Immédiate

**Recommandation:** Utilisez l'interface Railway directement car c'est plus fiable que le CLI pour la première configuration.

1. Allez sur **https://railway.app**
2. **New Project** → **Deploy from GitHub**
3. **Configuration manuelle** des services
4. ✅ **Plus stable et prévisible**