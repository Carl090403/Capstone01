# 🚀 Guide de Déploiement ChaseCart sur Domaine Custom

## 📋 Étapes de Déploiement Complètes

### 1. **Préparation du Serveur**

#### Option A: DigitalOcean (Recommandé)
```bash
# 1. Créer un Droplet Ubuntu 22.04 (2GB RAM minimum)
# 2. Se connecter via SSH
ssh root@VOTRE_IP_SERVEUR

# 3. Installer Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
systemctl enable docker
systemctl start docker

# 4. Installer Docker Compose
apt update
apt install docker-compose-plugin
```

#### Option B: AWS EC2
```bash
# 1. Lancer une instance EC2 t3.small Ubuntu 22.04
# 2. Configurer le Security Group (ports 80, 443, 22)
# 3. Se connecter et installer Docker (même commandes qu'au-dessus)
```

### 2. **Configuration DNS**

Chez votre registraire (Godaddy, Namecheap, etc.) :

```
Type    Nom                  Valeur                    TTL
A       @                    [IP_DE_VOTRE_SERVEUR]     300
A       www                  [IP_DE_VOTRE_SERVEUR]     300
CNAME   api                  chasecart.com             300
```

### 3. **Déploiement sur le Serveur**

```bash
# 1. Cloner votre projet sur le serveur
git clone https://github.com/eapata8/Capstone-project.git
cd Capstone-project/Web\ application/docker/

# 2. Configurer les variables d'environnement
cp .env.production .env
nano .env  # Modifier avec vos vraies valeurs Firebase

# 3. Modifier le domaine dans les fichiers de config
sed -i 's/chasecart.com/VOTRE-DOMAINE.com/g' nginx.prod.conf
sed -i 's/chasecart.com/VOTRE-DOMAINE.com/g' docker-compose.prod.yml

# 4. Déployer
chmod +x deploy-production.sh
./deploy-production.sh
```

### 4. **Configuration des Variables d'Environnement**

Éditez le fichier `.env` avec vos vraies valeurs :

```bash
# Configuration générale
NODE_ENV=production
DOMAIN=votredomaine.com

# Firebase Configuration (récupérez ces valeurs depuis votre console Firebase)
VITE_FIREBASE_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=votre-projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre-projet-id
VITE_FIREBASE_STORAGE_BUCKET=votre-projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Backend Firebase
FIREBASE_PROJECT_ID=votre-projet-id

# SSL/Certbot
CERTBOT_EMAIL=votre-email@example.com
```

### 5. **Vérification du Déploiement**

```bash
# Vérifier que tous les services fonctionnent
docker compose -f docker-compose.prod.yml ps

# Voir les logs
docker compose -f docker-compose.prod.yml logs -f

# Tester les endpoints
curl https://votredomaine.com/health
curl https://votredomaine.com/api/products
```

### 6. **Configuration du Renouvellement SSL Automatique**

```bash
# Ajouter au crontab pour renouveler automatiquement
crontab -e

# Ajouter cette ligne (renouvellement tous les 12h)
0 */12 * * * docker compose -f /path/to/docker-compose.prod.yml run --rm certbot renew && docker compose -f /path/to/docker-compose.prod.yml restart nginx
```

## 🔧 Configuration Frontend pour la Production

Vérifiez que votre frontend utilise les bonnes URLs :

### `frontend/src/utils/baseURL.js`
```javascript
const baseURL = import.meta.env.VITE_API_BASE_URL || 
  (import.meta.env.PROD ? 'https://votredomaine.com/api' : 'http://localhost:5000/api');

export default baseURL;
```

## 🛡️ Sécurité et Monitoring

### 1. **Firewall**
```bash
# Configurer UFW
ufw allow ssh
ufw allow 80
ufw allow 443
ufw enable
```

### 2. **Monitoring**
```bash
# Installer htop pour monitorer les ressources
apt install htop

# Monitoring des logs
tail -f logs/chasecart_access.log
tail -f logs/chasecart_error.log
```

### 3. **Sauvegardes**
```bash
# Script de sauvegarde quotidien
#!/bin/bash
# backup.sh
DATE=$(date +%Y%m%d_%H%M%S)
tar -czf "backup_chasecart_$DATE.tar.gz" \
  docker-compose.prod.yml \
  nginx/ \
  ssl/ \
  .env

# Uploader vers cloud storage (optional)
```

## 🚨 Dépannage

### Problèmes Courants

1. **SSL ne fonctionne pas**
   ```bash
   # Vérifier les certificats
   docker compose -f docker-compose.prod.yml logs certbot
   
   # Regénérer les certificats
   docker compose -f docker-compose.prod.yml run --rm certbot
   ```

2. **Service inaccessible**
   ```bash
   # Vérifier les services
   docker compose -f docker-compose.prod.yml ps
   
   # Redémarrer un service
   docker compose -f docker-compose.prod.yml restart frontend
   ```

3. **Erreurs 502**
   ```bash
   # Vérifier les logs nginx
   docker compose -f docker-compose.prod.yml logs nginx
   
   # Vérifier la communication interne
   docker compose -f docker-compose.prod.yml exec nginx ping backend
   ```

## 📊 URLs Finales

Une fois déployé, votre application sera accessible à :

- **🌐 Site principal** : https://votredomaine.com
- **📱 API** : https://votredomaine.com/api/
- **💚 Health Check** : https://votredomaine.com/health
- **🔐 Auth** : https://votredomaine.com/api/auth/

## 💰 Coûts Estimés

- **VPS DigitalOcean** : 6$/mois (2GB RAM)
- **Domaine** : 10-15$/an
- **Total** : ~80$/an

## 🔄 Mise à Jour Continue

```bash
# Script de mise à jour
#!/bin/bash
# update.sh
git pull origin main
docker compose -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.prod.yml up -d
```