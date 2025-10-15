# 🎯 Guide Déploiement Render.com avec Docker

## ✅ Railway Supprimé - Place à Render !

### 🚀 Étapes de Déploiement

#### 1. **Connexion Render**
1. Allez sur **[render.com](https://render.com)**
2. **"Get Started for Free"** 
3. **Connectez avec GitHub**

#### 2. **Déploiement Backend**
1. **"New"** → **"Web Service"**
2. **Connecter repository :** `eapata8/Capstone-project`
3. **Configuration :**
   ```
   Name: chasecart-backend
   Environment: Docker
   Dockerfile Path: ./Web application/docker/backend/Dockerfile
   Docker Context: ./Web application
   ```
4. **Variables d'environnement :**
   ```
   NODE_ENV=production
   FIREBASE_PROJECT_ID=chasecart-2329d
   ```
5. **"Create Web Service"** ✅

#### 3. **Déploiement Frontend**
1. **"New"** → **"Web Service"**
2. **Même repository :** `eapata8/Capstone-project`
3. **Configuration :**
   ```
   Name: chasecart-frontend
   Environment: Docker
   Dockerfile Path: ./Web application/docker/frontend/Dockerfile
   Docker Context: ./Web application
   ```
4. **Variables d'environnement :**
   ```
   VITE_API_BASE_URL=https://chasecart-backend.onrender.com
   VITE_FIREBASE_API_KEY=AIzaSyD0zh_y0_4QJWQXWqPvOdGjHE3Ua31ixnA
   VITE_FIREBASE_AUTH_DOMAIN=chasecart-2329d.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=chasecart-2329d
   VITE_FIREBASE_STORAGE_BUCKET=chasecart-2329d.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=895944263153
   VITE_FIREBASE_APP_ID=1:895944263153:web:03f83c344334b7b97db050
   VITE_FIREBASE_MEASUREMENT_ID=G-1M6WPJMBKP
   ```
5. **"Create Web Service"** ✅

## 🎉 Avantages Render avec Docker

- ✅ **Utilise vos Dockerfiles exactes**
- ✅ **Multi-stage build optimisé**
- ✅ **Nginx automatique (frontend)**
- ✅ **Sécurité (utilisateur non-root)**
- ✅ **Builds reproductibles**
- ✅ **Logs clairs et compréhensibles**

## 📋 URLs Finales

Après déploiement :
- **Backend :** https://chasecart-backend.onrender.com
- **Frontend :** https://chasecart-frontend.onrender.com
- **API :** https://chasecart-backend.onrender.com/api/products
- **Health :** https://chasecart-backend.onrender.com/health

## ⚡ Commandes Utiles

```bash
# Commiter les changements
git add .
git commit -m "Remove Railway, optimize for Render"
git push

# Render redéploie automatiquement !
```

## 🔧 Dépannage

Si problème :
1. **Logs Render** : Interface web → Service → Logs
2. **Health Check** : Vérifier `/health` endpoint
3. **Variables** : Vérifier configuration Firebase

**Render est beaucoup plus stable et prévisible que Railway ! 🚀**