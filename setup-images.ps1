# Copies all 6 generated dish photographs into public/images/
# Run from the project root in PowerShell: .\setup-images.ps1

$ErrorActionPreference = 'Stop'

$targetDir = Join-Path $PSScriptRoot 'public\images'
$galleryDir = Join-Path $targetDir 'gallery'
New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
New-Item -ItemType Directory -Force -Path $galleryDir | Out-Null

$baseDir = 'C:\Users\Prashant Sahu\.gemini\antigravity\brain\db26b390-794c-4c12-91f7-7cb8d78a4072'

$files = @(
  @{ Src = 'hero_ghee_dosa_1798286355007.jpg';             Dest = 'hero-ghee-dosa.jpg' },
  @{ Src = 'ghee_roast_dosa_editorial_v2_1798286876365.jpg'; Dest = 'neru-ghee-dosa.jpg' },
  @{ Src = 'podi_masala_dosa_editorial_1798286851988.jpg';   Dest = 'podi-masala-dosa.jpg' },
  @{ Src = 'ghee_podi_idli_editorial_1798286907332.jpg';     Dest = 'ghee-podi-idli.jpg' },
  @{ Src = 'medu_vada_editorial_1798286980310.jpg';              Dest = 'medu-vada.jpg' },
  @{ Src = 'south_indian_filter_coffee_1798286954390.jpg';       Dest = 'filter-coffee.jpg' },
  @{ Src = 'neru_cafe_storefront_enhanced_1798287083655.jpg';    Dest = 'gallery\neru-cafe-front.jpg' }
)

foreach ($file in $files) {
  $srcPath = Join-Path $baseDir $file.Src
  $destPath = Join-Path $targetDir $file.Dest
  if (Test-Path $srcPath) {
    Copy-Item -Path $srcPath -Destination $destPath -Force
    Write-Host "Copied $($file.Dest)" -ForegroundColor Green
  } else {
    Write-Warning "Source not found: $srcPath"
  }
}

Write-Host ""
Write-Host "All available dish photos copied into public\images\" -ForegroundColor Cyan
Write-Host "Later, replace any file with real Neru photos or add gallery photos to public\images\gallery\."
