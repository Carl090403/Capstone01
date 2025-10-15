#!/usr/bin/env pwsh
# Script de test pour l'API ChaseCart

Write-Host "🧪 Test de l'API ChaseCart" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# Test 1: Health check via nginx
Write-Host "`n1️⃣ Test Health Check via Nginx..." -ForegroundColor Blue
try {
    $healthResponse = Invoke-WebRequest -Uri "http://localhost:80/health" -UseBasicParsing
    if ($healthResponse.StatusCode -eq 200) {
        Write-Host "✅ Health check OK (Code: $($healthResponse.StatusCode))" -ForegroundColor Green
    } else {
        Write-Host "❌ Health check échoué (Code: $($healthResponse.StatusCode))" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Erreur Health check: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 2: API Products via nginx
Write-Host "`n2️⃣ Test API Products via Nginx..." -ForegroundColor Blue
try {
    $productsResponse = Invoke-WebRequest -Uri "http://localhost:80/api/products" -UseBasicParsing
    if ($productsResponse.StatusCode -eq 200) {
        $products = $productsResponse.Content | ConvertFrom-Json
        Write-Host "✅ API Products OK (Code: $($productsResponse.StatusCode))" -ForegroundColor Green
        Write-Host "📦 Nombre de produits: $($products.count)" -ForegroundColor Cyan
        Write-Host "🎯 Premier produit: $($products.data[0].name)" -ForegroundColor Cyan
    } else {
        Write-Host "❌ API Products échoué (Code: $($productsResponse.StatusCode))" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Erreur API Products: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 3: Frontend via nginx
Write-Host "`n3️⃣ Test Frontend via Nginx..." -ForegroundColor Blue
try {
    $frontendResponse = Invoke-WebRequest -Uri "http://localhost:80" -UseBasicParsing
    if ($frontendResponse.StatusCode -eq 200) {
        Write-Host "✅ Frontend OK (Code: $($frontendResponse.StatusCode))" -ForegroundColor Green
        if ($frontendResponse.Content -match "ChaseCart") {
            Write-Host "✅ ChaseCart détecté dans le HTML" -ForegroundColor Green
        } else {
            Write-Host "⚠️ ChaseCart non trouvé dans le HTML" -ForegroundColor Yellow
        }
    } else {
        Write-Host "❌ Frontend échoué (Code: $($frontendResponse.StatusCode))" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Erreur Frontend: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 4: Backend direct
Write-Host "`n4️⃣ Test Backend Direct..." -ForegroundColor Blue
try {
    $backendResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/products" -UseBasicParsing
    if ($backendResponse.StatusCode -eq 200) {
        Write-Host "✅ Backend direct OK (Code: $($backendResponse.StatusCode))" -ForegroundColor Green
    } else {
        Write-Host "❌ Backend direct échoué (Code: $($backendResponse.StatusCode))" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Erreur Backend direct: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n🎯 Résumé des URLs:" -ForegroundColor Cyan
Write-Host "Frontend (via Nginx): http://localhost:80" -ForegroundColor White
Write-Host "API (via Nginx): http://localhost:80/api/products" -ForegroundColor White
Write-Host "Health (via Nginx): http://localhost:80/health" -ForegroundColor White
Write-Host "Backend direct: http://localhost:5000" -ForegroundColor White
Write-Host "Frontend direct: http://localhost:3000" -ForegroundColor White

Write-Host "`n✨ Tests terminés!" -ForegroundColor Green