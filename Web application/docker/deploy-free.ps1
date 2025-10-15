# Script PowerShell pour déploiement gratuit ChaseCart POC
# Usage: .\deploy-free.ps1 -Platform railway|render|vercel

param(
    [Parameter(Mandatory=$true)]
    [ValidateSet("railway", "render", "vercel", "fly")]
    [string]$Platform
)

Write-Host "🆓 Déploiement Gratuit ChaseCart POC" -ForegroundColor Green
Write-Host "Plateforme: $Platform" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Green

switch ($Platform) {
    "railway" {
        Write-Host "🚂 Déploiement Railway.app" -ForegroundColor Yellow
        
        # Vérifier que railway CLI est installé
        try {
            npx @railway/cli --version | Out-Null
            Write-Host "✅ Railway CLI détecté" -ForegroundColor Green
        } catch {
            Write-Host "❌ Railway CLI non installé" -ForegroundColor Red
            Write-Host "Installez avec: npm install -g @railway/cli" -ForegroundColor Yellow
            Write-Host "Ou visitez: https://railway.app" -ForegroundColor Cyan
            exit 1
        }
        
        Write-Host "1. Login Railway..." -ForegroundColor Yellow
        npx @railway/cli login
        
        Write-Host "2. Aller à la racine du projet..." -ForegroundColor Yellow
        Set-Location "..\.."
        
        Write-Host "3. Création/link du projet..." -ForegroundColor Yellow
        Write-Host "Choisissez 'Create new project' si c'est votre première fois" -ForegroundColor Cyan
        npx @railway/cli link
        
        Write-Host "4. Déploiement automatique..." -ForegroundColor Yellow
        npx @railway/cli up
        
        Write-Host "5. Configuration des variables d'environnement..." -ForegroundColor Yellow
        Write-Host "Configurez vos variables Firebase dans le dashboard Railway" -ForegroundColor Cyan
        npx @railway/cli open
    }
    
    "render" {
        Write-Host "🎨 Déploiement Render.com" -ForegroundColor Yellow
        
        Write-Host "1. Poussez votre code sur GitHub" -ForegroundColor Yellow
        Write-Host "2. Allez sur https://render.com" -ForegroundColor Cyan
        Write-Host "3. Connectez votre repo GitHub" -ForegroundColor Cyan
        Write-Host "4. Render détectera automatiquement render.yaml" -ForegroundColor Cyan
        Write-Host "5. Configurez les variables d'environnement dans le dashboard" -ForegroundColor Cyan
        
        Write-Host ""
        Write-Host "📋 Variables à configurer:" -ForegroundColor Yellow
        Write-Host "- FIREBASE_PROJECT_ID" -ForegroundColor White
        Write-Host "- VITE_FIREBASE_API_KEY" -ForegroundColor White
        Write-Host "- VITE_FIREBASE_AUTH_DOMAIN" -ForegroundColor White
        Write-Host "- VITE_FIREBASE_PROJECT_ID" -ForegroundColor White
        Write-Host "- VITE_FIREBASE_STORAGE_BUCKET" -ForegroundColor White
        Write-Host "- VITE_FIREBASE_MESSAGING_SENDER_ID" -ForegroundColor White
        Write-Host "- VITE_FIREBASE_APP_ID" -ForegroundColor White
        Write-Host "- VITE_FIREBASE_MEASUREMENT_ID" -ForegroundColor White
    }
    
    "vercel" {
        Write-Host "▲ Déploiement Vercel (Frontend uniquement)" -ForegroundColor Yellow
        
        # Vérifier que vercel CLI est installé
        try {
            vercel --version | Out-Null
        } catch {
            Write-Host "❌ Vercel CLI non installé" -ForegroundColor Red
            Write-Host "Installez avec: npm install -g vercel" -ForegroundColor Yellow
            exit 1
        }
        
        Write-Host "1. Déploiement du frontend..." -ForegroundColor Yellow
        Set-Location "../frontend"
        vercel --prod
        
        Write-Host ""
        Write-Host "⚠️  Note: Vous devez déployer le backend séparément" -ForegroundColor Yellow
        Write-Host "Utilisez Railway ou Render pour le backend" -ForegroundColor Cyan
    }
    
    "fly" {
        Write-Host "🪰 Déploiement Fly.io" -ForegroundColor Yellow
        
        # Vérifier que flyctl est installé
        try {
            flyctl version | Out-Null
        } catch {
            Write-Host "❌ Fly CLI non installé" -ForegroundColor Red
            Write-Host "Installez avec: iwr https://fly.io/install.ps1 -useb | iex" -ForegroundColor Yellow
            exit 1
        }
        
        Write-Host "1. Login Fly.io..." -ForegroundColor Yellow
        flyctl auth login
        
        Write-Host "2. Lancement de l'app..." -ForegroundColor Yellow
        flyctl launch --copy-config --name chasecart-poc
        
        Write-Host "3. Configuration des secrets..." -ForegroundColor Yellow
        Write-Host "Configurez vos variables Firebase:" -ForegroundColor Cyan
        Write-Host "flyctl secrets set FIREBASE_PROJECT_ID=your_project_id" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "🎉 Déploiement initié!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Prochaines étapes:" -ForegroundColor Yellow
Write-Host "1. Configurez vos variables d'environnement Firebase" -ForegroundColor White
Write-Host "2. Testez votre application" -ForegroundColor White
Write-Host "3. Partagez l'URL de votre POC!" -ForegroundColor White