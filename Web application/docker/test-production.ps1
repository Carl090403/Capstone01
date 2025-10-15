# Script PowerShell pour tester la configuration de production localement
# Usage: .\test-production.ps1

Write-Host "🧪 Test de Configuration Production ChaseCart" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green

# Vérifier que nous sommes dans le bon répertoire
if (-not (Test-Path "docker-compose.prod.yml")) {
    Write-Host "❌ Erreur: docker-compose.prod.yml non trouvé" -ForegroundColor Red
    exit 1
}

Write-Host "📦 1. Construction des images..." -ForegroundColor Yellow
docker compose -f docker-compose.prod.yml build

Write-Host "🔄 2. Arrêt des services existants..." -ForegroundColor Yellow
docker compose -f docker-compose.prod.yml down

Write-Host "🚀 3. Démarrage en mode test (sans SSL)..." -ForegroundColor Yellow
# Temporairement modifier nginx pour test local
$nginxContent = Get-Content "nginx\nginx.prod.conf" -Raw
$testNginxContent = $nginxContent -replace "listen 443 ssl http2;", "listen 80;" -replace "ssl_certificate.*", "" -replace "ssl_certificate_key.*", ""
$testNginxContent | Out-File "nginx\nginx.test.conf" -Encoding UTF8

# Copier docker-compose pour test
$dockerContent = Get-Content "docker-compose.prod.yml" -Raw
$testDockerContent = $dockerContent -replace "nginx.prod.conf", "nginx.test.conf" -replace "443:443", "8080:80"
$testDockerContent | Out-File "docker-compose.test.yml" -Encoding UTF8

# Démarrer les services
docker compose -f docker-compose.test.yml up -d

Write-Host "⏳ Attente que les services soient prêts..." -ForegroundColor Yellow
Start-Sleep -Seconds 30

Write-Host "🔍 Tests des endpoints..." -ForegroundColor Yellow

# Tests
$tests = @(
    @{ Name = "Health Check"; Url = "http://localhost:8080/health" },
    @{ Name = "Frontend"; Url = "http://localhost:8080/" },
    @{ Name = "API Products"; Url = "http://localhost:8080/api/products" }
)

foreach ($test in $tests) {
    try {
        $response = Invoke-WebRequest -Uri $test.Url -Method GET -TimeoutSec 10
        if ($response.StatusCode -eq 200) {
            Write-Host "✅ $($test.Name): OK ($(response.StatusCode))" -ForegroundColor Green
        } else {
            Write-Host "⚠️  $($test.Name): $(response.StatusCode)" -ForegroundColor Yellow
        }
    } catch {
        Write-Host "❌ $($test.Name): ERREUR - $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "📋 Services en cours d'exécution:" -ForegroundColor Yellow
docker compose -f docker-compose.test.yml ps

Write-Host ""
Write-Host "🧹 Pour nettoyer après les tests:" -ForegroundColor Cyan
Write-Host "   docker compose -f docker-compose.test.yml down"
Write-Host "   Remove-Item nginx\\nginx.test.conf"
Write-Host "   Remove-Item docker-compose.test.yml"