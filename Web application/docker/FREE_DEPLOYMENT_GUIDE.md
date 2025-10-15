# 🆓 Guide de Déploiement Gratuit ChaseCart (POC)

## 🎯 Plateformes Gratuites Recommandées

### 1. **Railway.app** ⭐ (Recommandé pour POC)
- **Gratuit** : 500h/mois + $5 de crédit
- **Domaine** : Sous-domaine gratuit (.railway.app)
- **SSL** : Automatique
- **Base de données** : PostgreSQL gratuite
- **Déploiement** : 1 commande

### 2. **Render.com** ⭐
- **Gratuit** : Service web gratuit
- **Domaine** : Sous-domaine gratuit (.onrender.com)
- **SSL** : Automatique
- **Limitation** : Se met en veille après 15min d'inactivité

### 3. **Fly.io**
- **Gratuit** : 3 micro VMs
- **Domaine** : Sous-domaine gratuit (.fly.dev)
- **SSL** : Automatique

### 4. **Vercel** (Frontend) + **Railway** (Backend)
- **Vercel** : Frontend illimité gratuit
- **Railway** : Backend gratuit
- **Domaines** : .vercel.app + .railway.app

## 🚀 Déploiement Ultra-Rapide

### Option 1: Railway.app (Le Plus Simple) ⭐

```powershell
# 1. Installer Railway CLI
npm install -g @railway/cli

# 2. Déployer en 1 commande
.\deploy-free.ps1 -Platform railway
```

**Résultat** : Votre app sera disponible à `https://chasecart-poc.railway.app` en 2 minutes !

### Option 2: Render.com (Zéro configuration)

1. **Poussez votre code sur GitHub**
2. **Allez sur [render.com](https://render.com)**
3. **"New" → "Web Service" → Connectez GitHub**
4. **Render détecte automatiquement `render.yaml`**
5. **✅ Déployé !**

**Résultat** : `https://chasecart-backend.onrender.com` & `https://chasecart-frontend.onrender.com`

### Option 3: Vercel (Frontend) + Railway (Backend)

```powershell
# Frontend sur Vercel
cd frontend
npm install -g vercel
vercel --prod

# Backend sur Railway  
.\deploy-free.ps1 -Platform railway
```

## 📋 Configuration Firebase (Toutes Plateformes)

Dans le dashboard de votre plateforme, ajoutez ces variables :

```
FIREBASE_PROJECT_ID=votre-projet-id
VITE_FIREBASE_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=votre-projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre-projet-id
VITE_FIREBASE_STORAGE_BUCKET=votre-projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

## ⚡ Déploiement en 3 Minutes

### Railway (Recommandé)

```bash
# 1. Login
npx @railway/cli login

# 2. Deploy
npx @railway/cli link
npx @railway/cli up

# 3. ✅ C'est tout !
```

### Render (Alternative)

1. **Fork le repo** sur GitHub
2. **Render.com** → "New Web Service" 
3. **Connecter le repo**
4. **Auto-deploy activé** ✅

## 🌐 URLs Finales de votre POC

Après déploiement, vous aurez :

- **Railway** : `https://chasecart-poc.railway.app`
- **Render** : `https://chasecart-frontend.onrender.com`
- **Vercel** : `https://chasecart-frontend.vercel.app`
- **Fly** : `https://chasecart-poc.fly.dev`

## 🔥 Avantages vs Inconvénients

| Plateforme | ✅ Avantages | ❌ Inconvénients |
|------------|-------------|------------------|
| **Railway** | Ultra-simple, domaine custom gratuit, base de données | Limite 500h/mois |
| **Render** | Très stable, SSL auto, GitHub auto-deploy | Se met en veille (15min) |
| **Vercel** | Frontend ultra-rapide, déploiement instantané | Backend payant |
| **Fly** | Plus de contrôle, global edge network | Configuration plus complexe |

## 🎯 Recommandation pour POC

**Railway.app** est parfait pour votre POC car :
- ✅ Déploiement en 2 minutes
- ✅ Backend + Frontend ensemble  
- ✅ Domaine gratuit avec SSL
- ✅ Variables d'environnement faciles
- ✅ Logs en temps réel
- ✅ 500h gratuites = largement suffisant pour POC

## 🚨 Limitations Gratuites à Connaître

- **Railway** : 500h/mois puis $5/mois
- **Render** : Se met en veille après 15min d'inactivité
- **Vercel** : Backend non inclus dans gratuit
- **Fly** : 3 VMs max, puis payant

## 🎉 Résultat Final

En moins de 5 minutes, vous aurez :
- ✅ Application déployée avec SSL
- ✅ Domaine public partageable  
- ✅ Backend + Frontend fonctionnels
- ✅ Firebase configuré
- ✅ Zéro coût pour POC

**Parfait pour démontrer votre projet ! 🚀**