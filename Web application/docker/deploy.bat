@echo off
REM Script de déploiement pour Windows
echo 🚀 Deploying ChaseCart Application...

REM Aller dans le répertoire Docker
cd /d "%~dp0"

REM Vérifier si le fichier .env existe
if not exist ".env" (
    echo ⚠️  Fichier .env manquant!
    echo 🔧 Lancement de la configuration initiale...
    node setup.js
    echo.
)

REM Vérifier le service account Firebase
set SERVICE_ACCOUNT=..\backend\src\serviceAccountKey.json
if not exist "%SERVICE_ACCOUNT%" (
    echo ❌ Erreur: serviceAccountKey.json manquant!
    echo 📥 Téléchargez votre clé de service Firebase et placez-la dans:
    echo    %SERVICE_ACCOUNT%
    pause
    exit /b 1
)

REM Vérifier si Docker est installé
where docker >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Docker n'est pas installé ou pas dans le PATH!
    echo 📥 Veuillez installer Docker Desktop depuis: https://www.docker.com/products/docker-desktop
    echo.
    echo 💡 Après installation, redémarrez votre terminal et réessayez.
    pause
    exit /b 1
)

REM Arrêter les containers existants
echo 🛑 Stopping existing containers...
docker compose down

REM Build et démarrer les services
echo 🏗️  Building and starting services...
docker compose up --build -d

REM Attendre que les services soient prêts
echo ⏳ Waiting for services to be ready...
timeout /t 10 /nobreak

REM Vérifier le statut
echo 📊 Service status:
docker compose ps

REM Afficher les URLs d'accès
echo.
echo 🌐 Application URLs:
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo Reverse Proxy: http://localhost:80

echo.
echo 📝 Use 'docker compose logs -f' to view logs
pause