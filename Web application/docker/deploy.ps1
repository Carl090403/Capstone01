# Script de déploiement PowerShell pour ChaseCart
# Auteur: Script automatisé
# Date: 2025-10-15

Write-Host "🚀 Deploying ChaseCart Application..." -ForegroundColor Green

# Aller dans le répertoire Docker
Set-Location $PSScriptRoot

# Vérifier si Docker est installé
try {
    $dockerVersion = docker --version
    Write-Host "✅ Docker trouvé: $dockerVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker n'est pas installé ou pas accessible!" -ForegroundColor Red
    Write-Host "📥 Veuillez installer Docker Desktop depuis: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    Write-Host "💡 Après installation, redémarrez votre terminal et réessayez." -ForegroundColor Yellow
    Read-Host "Appuyez sur Entrée pour continuer..."
    exit 1
}

# Vérifier si le fichier .env existe
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  Fichier .env manquant!" -ForegroundColor Yellow
    Write-Host "🔧 Lancement de la configuration initiale..." -ForegroundColor Blue
    node setup.js
    Write-Host ""
}

# Vérifier le service account Firebase
$serviceAccount = "..\backend\src\serviceAccountKey.json"
if (-not (Test-Path $serviceAccount)) {
    Write-Host "❌ Erreur: serviceAccountKey.json manquant!" -ForegroundColor Red
    Write-Host "📥 Téléchargez votre clé de service Firebase et placez-la dans:" -ForegroundColor Yellow
    Write-Host "   $serviceAccount" -ForegroundColor Yellow
    Read-Host "Appuyez sur Entrée pour continuer..."
    exit 1
}

# Arrêter les containers existants
Write-Host "🛑 Stopping existing containers..." -ForegroundColor Blue
docker compose down

# Build et démarrer les services
Write-Host "🏗️  Building and starting services..." -ForegroundColor Blue
docker compose up --build -d

# Attendre que les services soient prêts
Write-Host "⏳ Waiting for services to be ready..." -ForegroundColor Blue
Start-Sleep -Seconds 10

# Vérifier le statut
Write-Host "📊 Service status:" -ForegroundColor Blue
docker compose ps

# Afficher les URLs d'accès
Write-Host ""
Write-Host "🌐 Application URLs:" -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "Reverse Proxy: http://localhost:80" -ForegroundColor Cyan

Write-Host ""
Write-Host "📝 Use 'docker compose logs -f' to view logs" -ForegroundColor Yellow
Write-Host "📝 Use 'docker compose down' to stop services" -ForegroundColor Yellow

Read-Host "Appuyez sur Entrée pour continuer..."