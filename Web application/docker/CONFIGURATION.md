# 🔧 Configuration Personnalisée Docker

## Configuration Rapide pour Votre Compte

### 🚀 **Méthode Automatique (Recommandée)**

```bash
# Aller dans le répertoire docker
cd docker

# Configuration automatique
node setup.js

# Déploiement
./deploy.sh    # Linux/Mac
deploy.bat     # Windows
```

### ⚙️ **Configuration Manuelle**

#### 1. Copier le Template d'Environnement

```bash
cd docker
cp .env.example .env
```

#### 2. Modifier le Fichier `.env`

Éditez le fichier `.env` avec vos valeurs Firebase :

```bash
# === FIREBASE CONFIGURATION ===
FIREBASE_PROJECT_ID=votre-project-id
FIREBASE_API_KEY=votre-api-key
FIREBASE_AUTH_DOMAIN=votre-auth-domain
# ... autres valeurs
```

#### 3. Service Account Firebase

1. Allez dans la Console Firebase
2. Paramètres du projet → Comptes de service
3. Téléchargez la clé privée JSON
4. Placez-la dans : `backend/src/serviceAccountKey.json`

### 📋 **Checklist de Configuration**

- [ ] ✅ Configuration Firebase dans `.env`
- [ ] ✅ Service Account JSON téléchargé
- [ ] ✅ Ports configurés (éviter les conflits)
- [ ] ✅ Docker installé et fonctionnel

### 🔍 **Vérification de la Configuration**

```bash
# Vérifier les variables d'environnement
cat docker/.env

# Vérifier le service account
ls -la backend/src/serviceAccountKey.json

# Test Docker
docker --version
docker-compose --version
```

### 🌐 **URLs par Défaut**

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Reverse Proxy**: http://localhost:80

### 🔧 **Personnalisation des Ports**

Si les ports par défaut sont occupés, modifiez dans `.env` :

```bash
FRONTEND_PORT=3001
BACKEND_PORT=5001
NGINX_PORT=8080
```

### 🚨 **Problèmes Courants**

#### Port déjà utilisé
```bash
# Voir qui utilise le port
netstat -tulpn | grep :3000

# Changer le port dans .env
FRONTEND_PORT=3001
```

#### Service Account manquant
```bash
# Erreur: serviceAccountKey.json not found
# Solution: Télécharger depuis Firebase Console
```

#### Variables d'environnement non chargées
```bash
# Vérifier le format du fichier .env
# Pas d'espaces autour du =
# Pas de quotes pour les valeurs simples
```

### 💡 **Conseils de Sécurité**

1. **Jamais commit** le fichier `.env` (ajouté au .gitignore)
2. **Jamais commit** le `serviceAccountKey.json`
3. **Utiliser des variables d'environnement** en production
4. **Régénérer les clés** si compromises