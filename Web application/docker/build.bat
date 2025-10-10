@echo off
REM Script de build pour Windows
echo 🏗️  Building ChaseCart Docker Images...

REM Aller dans le répertoire Docker
cd /d "%~dp0"

REM Build des images
echo 📦 Building Frontend...
docker build -f frontend/Dockerfile -t chasecart-frontend ..

echo 📦 Building Backend...
docker build -f backend/Dockerfile -t chasecart-backend ..

echo ✅ Build completed!

REM Afficher les images créées
echo 📋 Created images:
docker images | findstr chasecart