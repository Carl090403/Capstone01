# Guide d'installation Docker pour ChaseCart

## 🚨 Problème actuel
Docker n'est pas installé sur votre système Windows.

## 📥 Installation Docker Desktop

### Option 1: Installation manuelle (Recommandée)
1. **Télécharger Docker Desktop**
   - Aller sur: https://www.docker.com/products/docker-desktop
   - Télécharger la version Windows
   - Exécuter l'installateur

2. **Configuration après installation**
   - Redémarrer votre ordinateur si demandé
   - Lancer Docker Desktop
   - Attendre que Docker soit "Running" (icône verte)

### Option 2: Installation via winget (si disponible)
```powershell
winget install Docker.DockerDesktop
```

### Option 3: Installation via Chocolatey (si installé)
```powershell
choco install docker-desktop
```

## ✅ Vérification de l'installation

Après installation, testez dans PowerShell :
```powershell
docker --version
docker compose version
```

## 🚀 Déploiement ChaseCart

Une fois Docker installé :

1. **Diagnostic complet**
   ```powershell
   .\check-docker.ps1
   ```

2. **Déploiement automatique**
   ```powershell
   .\deploy.ps1
   ```

3. **Déploiement manuel**
   ```powershell
   docker compose up --build -d
   ```

## 🌐 URLs après déploiement

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Nginx**: http://localhost:80

## 🛠️ Commandes utiles

- **Voir les logs**: `docker compose logs -f`
- **Arrêter les services**: `docker compose down`
- **Redémarrer**: `docker compose restart`
- **Voir le statut**: `docker compose ps`

## ❓ Problèmes courants

### Docker daemon non accessible
- Vérifier que Docker Desktop est démarré
- Redémarrer Docker Desktop
- Vérifier la virtualisation dans le BIOS

### Erreurs de build
- Vérifier que tous les fichiers sont présents
- Nettoyer: `docker system prune -a`
- Rebuild: `docker compose up --build --force-recreate`

### Ports occupés
- Vérifier les ports avec: `netstat -an | findstr :3000`
- Arrêter les processus conflictuels
- Changer les ports dans `.env`