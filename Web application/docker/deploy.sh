#!/bin/bash

# Script de déploiement complet
echo "🚀 Deploying ChaseCart Application..."

# Aller dans le répertoire Docker
cd "$(dirname "$0")"

# Vérifier si le fichier .env existe
if [ ! -f ".env" ]; then
    echo "⚠️  Fichier .env manquant!"
    echo "🔧 Lancement de la configuration initiale..."
    node setup.js
    echo ""
fi

# Charger les variables d'environnement
if [ -f ".env" ]; then
    export $(cat .env | grep -v '^#' | xargs)
    echo "✅ Variables d'environnement chargées"
fi

# Vérifier le service account Firebase
SERVICE_ACCOUNT="../backend/src/serviceAccountKey.json"
if [ ! -f "$SERVICE_ACCOUNT" ]; then
    echo "❌ Erreur: serviceAccountKey.json manquant!"
    echo "📥 Téléchargez votre clé de service Firebase et placez-la dans:"
    echo "   $SERVICE_ACCOUNT"
    exit 1
fi

# Arrêter les containers existants
echo "🛑 Stopping existing containers..."
docker-compose down

# Build et démarrer les services
echo "🏗️  Building and starting services..."
docker-compose up --build -d

# Attendre que les services soient prêts
echo "⏳ Waiting for services to be ready..."
sleep 10

# Vérifier le statut
echo "📊 Service status:"
docker-compose ps

# Afficher les URLs d'accès
echo ""
echo "🌐 Application URLs:"
echo "Frontend: http://localhost:${FRONTEND_PORT:-3000}"
echo "Backend:  http://localhost:${BACKEND_PORT:-5000}"
echo "Reverse Proxy: http://localhost:${NGINX_PORT:-80}"

# Test de santé
echo ""
echo "🏥 Health checks:"
curl -f "http://localhost:${FRONTEND_PORT:-3000}" > /dev/null 2>&1 && echo "✅ Frontend: OK" || echo "❌ Frontend: FAIL"
curl -f "http://localhost:${BACKEND_PORT:-5000}" > /dev/null 2>&1 && echo "✅ Backend: OK" || echo "❌ Backend: FAIL"

# Afficher les logs en temps réel (optionnel)
echo ""
echo "📝 Showing logs (Ctrl+C to stop):"
docker-compose logs -f