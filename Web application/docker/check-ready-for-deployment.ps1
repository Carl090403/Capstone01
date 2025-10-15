# Script PowerShell pour vérifier la préparation au déploiement gratuit
# Usage: .\check-ready-for-deployment.ps1

Write-Host "🔍 Vérification Déploiement Gratuit ChaseCart" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green

$allGood = $true

# Aller à la racine du projet
$rootPath = "..\.."
Set-Location $rootPath

# Vérifier la structure du projet
Write-Host "📁 Vérification de la structure..." -ForegroundColor Yellow

$requiredFiles = @(
    "railway.json",
    "render.yaml", 
    "fly.toml",
    "Web application/frontend/package.json",
    "Web application/backend/package.json",
    "Web application/frontend/vercel.json"
)

foreach ($file in $requiredFiles) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file - MANQUANT" -ForegroundColor Red
        $allGood = $false
    }
}

# Vérifier les scripts package.json
Write-Host ""
Write-Host "📦 Vérification des scripts package.json..." -ForegroundColor Yellow

try {
    $frontendPkg = Get-Content "Web application/frontend/package.json" | ConvertFrom-Json
    if ($frontendPkg.scripts.start) {
        Write-Host "✅ Frontend: script 'start' présent" -ForegroundColor Green
    } else {
        Write-Host "❌ Frontend: script 'start' manquant" -ForegroundColor Red
        $allGood = $false
    }
    
    if ($frontendPkg.scripts.build) {
        Write-Host "✅ Frontend: script 'build' présent" -ForegroundColor Green
    } else {
        Write-Host "❌ Frontend: script 'build' manquant" -ForegroundColor Red
        $allGood = $false
    }
} catch {
    Write-Host "❌ Erreur lecture frontend/package.json" -ForegroundColor Red
    $allGood = $false
}

try {
    $backendPkg = Get-Content "Web application/backend/package.json" | ConvertFrom-Json
    if ($backendPkg.scripts.start) {
        Write-Host "✅ Backend: script 'start' présent" -ForegroundColor Green
    } else {
        Write-Host "❌ Backend: script 'start' manquant" -ForegroundColor Red
        $allGood = $false
    }
} catch {
    Write-Host "❌ Erreur lecture backend/package.json" -ForegroundColor Red
    $allGood = $false
}

# Vérifier les variables d'environnement
Write-Host ""
Write-Host "🔐 Vérification configuration Firebase..." -ForegroundColor Yellow

$firebaseFiles = @(
    "Web application/backend/src/serviceAccountKey.json"
)

foreach ($file in $firebaseFiles) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "⚠️  $file - Assurez-vous de configurer Firebase" -ForegroundColor Yellow
    }
}

# Vérifier Git
Write-Host ""
Write-Host "📦 Vérification Git..." -ForegroundColor Yellow

try {
    git status | Out-Null
    Write-Host "✅ Repository Git initialisé" -ForegroundColor Green
    
    $remotes = git remote -v 2>$null
    if ($remotes) {
        Write-Host "✅ Remote Git configuré" -ForegroundColor Green
        Write-Host "   Remote: $($remotes[0])" -ForegroundColor Cyan
    } else {
        Write-Host "⚠️  Aucun remote Git configuré" -ForegroundColor Yellow
        Write-Host "   Ajoutez avec: git remote add origin https://github.com/username/repo.git" -ForegroundColor Cyan
    }
} catch {
    Write-Host "❌ Git non initialisé" -ForegroundColor Red
    Write-Host "   Initialisez avec: git init && git add . && git commit -m 'Initial commit'" -ForegroundColor Cyan
    $allGood = $false
}

# Revenir au répertoire docker
Set-Location "Web application/docker"

# Résultat final
Write-Host ""
Write-Host "📋 RÉSUMÉ" -ForegroundColor Cyan
Write-Host "=========" -ForegroundColor Cyan

if ($allGood) {
    Write-Host "🎉 PRÊT POUR LE DÉPLOIEMENT !" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Commandes de déploiement disponibles:" -ForegroundColor Yellow
    Write-Host "   .\deploy-free.ps1 -Platform railway   # Recommandé pour POC" -ForegroundColor White
    Write-Host "   .\deploy-free.ps1 -Platform render    # Alternative stable" -ForegroundColor White
    Write-Host "   .\deploy-free.ps1 -Platform vercel    # Frontend uniquement" -ForegroundColor White
    Write-Host "   .\deploy-free.ps1 -Platform fly       # Plus avancé" -ForegroundColor White
    Write-Host ""
    Write-Host "💡 Pour un POC rapide, utilisez Railway !" -ForegroundColor Cyan
} else {
    Write-Host "❌ CORRECTIONS NÉCESSAIRES" -ForegroundColor Red
    Write-Host ""
    Write-Host "🔧 Actions à effectuer:" -ForegroundColor Yellow
    Write-Host "1. Corrigez les erreurs ci-dessus" -ForegroundColor White
    Write-Host "2. Configurez vos variables Firebase" -ForegroundColor White
    Write-Host "3. Poussez votre code sur GitHub" -ForegroundColor White
    Write-Host "4. Relancez cette vérification" -ForegroundColor White
}

Write-Host ""
Write-Host "📚 Guide complet: FREE_DEPLOYMENT_GUIDE.md" -ForegroundColor Cyan