#!/bin/bash

# Script de build pour tous les services Docker
echo "🏗️  Building ChaseCart Docker Images..."

# Aller dans le répertoire Docker
cd "$(dirname "$0")"

# Build des images
echo "📦 Building Frontend..."
docker build -f frontend/Dockerfile -t chasecart-frontend ..

echo "📦 Building Backend..."
docker build -f backend/Dockerfile -t chasecart-backend ..

echo "✅ Build completed!"

# Afficher les images créées
echo "📋 Created images:"
docker images | grep chasecart