# Script de diagnostic Docker pour Windows
# Vérification de l'installation et configuration Docker

Write-Host "🔍 Diagnostic Docker pour ChaseCart" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green
Write-Host ""

# Test 1: Vérifier si Docker est installé
Write-Host "1. Vérification de l'installation Docker..." -ForegroundColor Blue
try {
    $dockerVersion = docker --version
    Write-Host "   ✅ Docker installé: $dockerVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Docker non trouvé dans le PATH" -ForegroundColor Red
    Write-Host "   💡 Solutions possibles:" -ForegroundColor Yellow
    Write-Host "      - Installer Docker Desktop: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    Write-Host "      - Redémarrer le terminal après installation" -ForegroundColor Yellow
    Write-Host "      - Vérifier que Docker Desktop est démarré" -ForegroundColor Yellow
    exit 1
}

# Test 2: Vérifier si Docker Compose est disponible
Write-Host "2. Vérification de Docker Compose..." -ForegroundColor Blue
try {
    $composeVersion = docker compose version
    Write-Host "   ✅ Docker Compose disponible: $composeVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Docker Compose non disponible" -ForegroundColor Red
    Write-Host "   💡 Essayez 'docker-compose' au lieu de 'docker compose'" -ForegroundColor Yellow
}

# Test 3: Vérifier si Docker daemon fonctionne
Write-Host "3. Vérification du Docker daemon..." -ForegroundColor Blue
try {
    docker info | Out-Null
    Write-Host "   ✅ Docker daemon en cours d'exécution" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Docker daemon non accessible" -ForegroundColor Red
    Write-Host "   💡 Solutions possibles:" -ForegroundColor Yellow
    Write-Host "      - Démarrer Docker Desktop" -ForegroundColor Yellow
    Write-Host "      - Vérifier que la virtualisation est activée dans le BIOS" -ForegroundColor Yellow
    Write-Host "      - Redémarrer Docker Desktop" -ForegroundColor Yellow
}

# Test 4: Vérifier les fichiers du projet
Write-Host "4. Vérification des fichiers du projet..." -ForegroundColor Blue
$files = @(
    "docker-compose.yml",
    ".env",
    "frontend\Dockerfile",
    "backend\Dockerfile"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "   ✅ $file trouvé" -ForegroundColor Green
    } else {
        Write-Host "   ❌ $file manquant" -ForegroundColor Red
    }
}

# Test 5: Vérifier le service account Firebase
Write-Host "5. Vérification du service account Firebase..." -ForegroundColor Blue
$serviceAccount = "..\backend\src\serviceAccountKey.json"
if (Test-Path $serviceAccount) {
    Write-Host "   ✅ serviceAccountKey.json trouvé" -ForegroundColor Green
} else {
    Write-Host "   ❌ serviceAccountKey.json manquant" -ForegroundColor Red
    Write-Host "   💡 Téléchargez la clé depuis la console Firebase" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🎯 Instructions de déploiement:" -ForegroundColor Green
Write-Host "   1. Assurez-vous que Docker Desktop est démarré" -ForegroundColor Cyan
Write-Host "   2. Exécutez: .\deploy.ps1" -ForegroundColor Cyan
Write-Host "   3. Ou manuellement: docker compose up --build -d" -ForegroundColor Cyan

Read-Host "Appuyez sur Entrée pour continuer..."