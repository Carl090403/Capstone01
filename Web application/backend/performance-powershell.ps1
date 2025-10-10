# performance-powershell.ps1
# Script PowerShell pour mesurer la performance de Firebase

Write-Host "🚀 Test de Performance Firebase avec PowerShell" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""

# Fonction pour mesurer le temps d'exécution
function Measure-FirebaseCommand {
    param(
        [string]$Command,
        [string]$Description
    )
    
    Write-Host "📊 $Description" -ForegroundColor Cyan
    $startTime = Get-Date
    
    # Exécuter la commande
    try {
        Invoke-Expression $Command
        $endTime = Get-Date
        $duration = ($endTime - $startTime).TotalMilliseconds
        
        Write-Host "   ⏱️  Temps d'exécution: $([math]::Round($duration, 2)) ms" -ForegroundColor Yellow
        Write-Host ""
        
        return $duration
    }
    catch {
        Write-Host "   ❌ Erreur: $($_.Exception.Message)" -ForegroundColor Red
        return -1
    }
}

# Test 1: Test principal testfirestore
$time1 = Measure-FirebaseCommand "npm run test:testfirestore" "Test principal testfirestore"

# Test 2: Diagnostic complet
$time2 = Measure-FirebaseCommand "node diagnose-firebase.js" "Diagnostic complet Firebase"

# Test 3: Test du service account
$time3 = Measure-FirebaseCommand "node service-account-test.js" "Test service account"

# Test 4: Test de performance détaillé
$time4 = Measure-FirebaseCommand "node performance-test.js" "Test de performance détaillé"

# Résumé
Write-Host "🎯 RÉSUMÉ DES TEMPS D'EXÉCUTION" -ForegroundColor Green
Write-Host "===============================" -ForegroundColor Green

if ($time1 -gt 0) { Write-Host "📋 Test principal: $([math]::Round($time1, 2)) ms" -ForegroundColor White }
if ($time2 -gt 0) { Write-Host "🔍 Diagnostic: $([math]::Round($time2, 2)) ms" -ForegroundColor White }
if ($time3 -gt 0) { Write-Host "🔧 Service Account: $([math]::Round($time3, 2)) ms" -ForegroundColor White }
if ($time4 -gt 0) { Write-Host "⚡ Performance détaillé: $([math]::Round($time4, 2)) ms" -ForegroundColor White }

$totalTime = $time1 + $time2 + $time3 + $time4
if ($totalTime -gt 0) {
    Write-Host "🕒 Temps total: $([math]::Round($totalTime, 2)) ms" -ForegroundColor Magenta
    
    if ($totalTime -lt 10000) {
        Write-Host "🟢 PERFORMANCE EXCELLENTE" -ForegroundColor Green
    } elseif ($totalTime -lt 20000) {
        Write-Host "🟡 PERFORMANCE BONNE" -ForegroundColor Yellow
    } else {
        Write-Host "🔴 PERFORMANCE À OPTIMISER" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "✅ Test de performance terminé" -ForegroundColor Green