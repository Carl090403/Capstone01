# ChaseCart Docker Scripts

Scripts essentiels pour le déploiement de l'application ChaseCart.

## 📁 Structure

```
docker/
├── backend/          # Configuration Docker backend
├── frontend/         # Configuration Docker frontend  
├── nginx/            # Configuration Nginx
├── docker-compose.yml # Orchestration des services
├── deploy.ps1        # Script de déploiement principal
├── push.ps1          # Script pour pousser vers Docker Hub
└── test-api.ps1      # Script de test de l'API
```

## 🚀 Scripts Disponibles

### `deploy.ps1` - Déploiement Principal
Déploie l'application complète avec ordre de démarrage optimisé :
1. Démarre le backend en premier
2. Attend que le backend soit prêt (healthcheck)
3. Démarre le frontend
4. Démarre nginx comme reverse proxy
5. Vérifie que tous les services fonctionnent

```powershell
.\deploy.ps1
```

### `test-api.ps1` - Tests de l'API
Teste tous les endpoints et services :
- Health check via nginx
- API Products via nginx
- Frontend via nginx
- Backend direct

```powershell
.\test-api.ps1
```

### `push.ps1` - Publication Docker Hub
Pousse les images vers Docker Hub (eapata8/cegcapstoneproject).

```powershell
.\push.ps1
```

## 🌐 URLs de l'Application

- **Application principale** : http://localhost:80
- **API** : http://localhost:80/api/products
- **Health check** : http://localhost:80/health
- **Frontend direct** : http://localhost:3000
- **Backend direct** : http://localhost:5000

## 🛠️ Commandes Docker Utiles

```powershell
# Voir les logs
docker compose logs -f

# Arrêter tous les services  
docker compose down

# Redémarrer un service
docker compose restart [service]

# Voir le statut
docker compose ps
```