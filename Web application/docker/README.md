# 🐳 Docker Configuration pour ChaseCart

Ce répertoire contient toute la configuration Docker pour l'application ChaseCart.

## 📁 Structure

```
docker/
├── frontend/
│   └── Dockerfile          # Image frontend avec assets intégrés
├── backend/
│   └── Dockerfile          # Image backend Node.js
├── nginx/
│   └── nginx.conf          # Configuration Nginx pour reverse proxy
├── docker-compose.yml      # Orchestration complète
├── build.sh/.bat          # Scripts de build
├── deploy.sh/.bat         # Scripts de déploiement
└── README.md              # Cette documentation
```

## 🚀 Utilisation Rapide

### Déploiement Complet (Recommandé)

```bash
# Linux/Mac
./deploy.sh

# Windows
deploy.bat
```

### Build Manuel

```bash
# Linux/Mac
./build.sh

# Windows  
build.bat

# Ou avec docker-compose
docker-compose build
```

### Démarrage des Services

```bash
# Démarrer tous les services
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter les services
docker-compose down
```

## 🌐 URLs d'Accès

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000  
- **Reverse Proxy**: http://localhost:80

## 📦 Services

### Frontend
- **Image**: Multi-stage build avec Node.js + Nginx
- **Assets**: Intégrés dans l'image Docker
- **Port**: 3000 → 80 (interne)
- **Optimisations**: Compression, cache, headers de sécurité

### Backend  
- **Image**: Node.js Alpine
- **Port**: 5000
- **Sécurité**: Utilisateur non-root
- **Environnement**: Production optimisé

### Nginx (Reverse Proxy)
- **Image**: Nginx Alpine
- **Port**: 80
- **Fonctions**: Load balancing, cache, compression

## 🔧 Configuration

### Variables d'Environnement

```bash
NODE_ENV=production
FIREBASE_PROJECT_ID=chasecart-2329d
```

### Volumes

- Service account Firebase monté en lecture seule
- Configuration Nginx partagée

### Réseaux

- Réseau isolé `app-network` pour communication inter-services

## 📊 Monitoring

### Vérifier le Statut

```bash
# Statut des containers
docker-compose ps

# Utilisation des ressources
docker stats

# Logs en temps réel
docker-compose logs -f [service_name]
```

### Health Checks

```bash
# Frontend
curl http://localhost:3000

# Backend
curl http://localhost:5000

# Assets
curl http://localhost:3000/assets/admin.png
```

## 🛠️ Développement

### Build d'un Service Spécifique

```bash
# Frontend seulement
docker-compose build frontend

# Backend seulement  
docker-compose build backend
```

### Mode Debug

```bash
# Démarrer avec logs visibles
docker-compose up

# Accéder à un container
docker exec -it <container_name> sh
```

## 🔒 Sécurité

- ✅ Images Alpine (légères et sécurisées)
- ✅ Utilisateurs non-root
- ✅ Headers de sécurité configurés
- ✅ Volumes en lecture seule pour les secrets
- ✅ Réseau isolé

## 🎯 Production

### Recommandations

1. **Secrets**: Utiliser Docker secrets ou variables d'environnement
2. **SSL**: Configurer HTTPS avec certificats
3. **Monitoring**: Ajouter des health checks
4. **Backup**: Sauvegarder les volumes de données
5. **Scaling**: Utiliser Docker Swarm ou Kubernetes

### Exemple Production

```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  frontend:
    deploy:
      replicas: 2
      resources:
        limits:
          memory: 512M
        reservations:
          memory: 256M
```

## 📝 Troubleshooting

### Problèmes Courants

**Port déjà utilisé**
```bash
# Voir les ports utilisés
netstat -tulpn | grep :3000

# Changer le port dans docker-compose.yml
ports:
  - "3001:80"
```

**Images non trouvées**
```bash
# Rebuild forcé
docker-compose build --no-cache
```

**Problème de permissions**
```bash
# Réinitialiser les permissions Docker (Linux)
sudo usermod -aG docker $USER
```