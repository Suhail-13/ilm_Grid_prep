$ErrorActionPreference = "Stop"

$desktopDir   = Split-Path -Parent $PSScriptRoot
$pkgJsonPath  = Join-Path $desktopDir "package.json"
$unpackedDir  = Join-Path $desktopDir "dist\win-unpacked"
$stageDir     = Join-Path $desktopDir "dist\msix-stage"
$priStageDir  = Join-Path $desktopDir "dist\msix-pri-stage"
$manifestSrc  = Join-Path $desktopDir "msix\AppxManifest.xml"
$assetsSrc    = Join-Path $desktopDir "msix\Assets"

if (-not (Test-Path $pkgJsonPath))  { throw "Missing $pkgJsonPath" }
if (-not (Test-Path $unpackedDir))  { throw "Missing unpacked Electron directory: $unpackedDir" }
if (-not (Test-Path $manifestSrc))  { throw "Missing MSIX manifest template: $manifestSrc" }
if (-not (Test-Path $assetsSrc))    { throw "Missing MSIX visual assets folder: $assetsSrc" }

$pkg = Get-Content -Path $pkgJsonPath -Raw -Encoding UTF8 | ConvertFrom-Json
$msixCfg = if ($pkg.msix) { $pkg.msix } elseif ($pkg.build -and $pkg.build.msix) { $pkg.build.msix } else { $null }
$artifactName = if ($msixCfg -and $msixCfg.artifactName) { [string]$msixCfg.artifactName } else { "ilm-Grid-prep-Desktop.msix" }
if (-not $artifactName.EndsWith(".msix")) {
  throw "artifactName must end with .msix, got: $artifactName"
}
$outMsix = Join-Path $desktopDir ("dist\" + $artifactName)

# Verify Partner Center identity fields match package.json and manifest verbatim
$expectedName = "TechieVerse.ilmGridprep"
$expectedPub  = "CN=5FDF23E9-1231-43C7-8A9B-EDBFEA4AFB8D"
$expectedPDN  = "Techie Verse"
$manifestXml  = Get-Content -Path $manifestSrc -Raw -Encoding UTF8
if ($manifestXml -notmatch [regex]::Escape("Name=`"$expectedName`"")) { throw "Manifest Identity Name mismatch" }
if ($manifestXml -notmatch [regex]::Escape("Publisher=`"$expectedPub`"")) { throw "Manifest Identity Publisher mismatch" }
if ($manifestXml -notmatch [regex]::Escape("<PublisherDisplayName>$expectedPDN</PublisherDisplayName>")) { throw "Manifest PublisherDisplayName mismatch" }

# Verify executable exists inside win-unpacked
$exeName = "ilm Grid prep.exe"
if (-not (Test-Path (Join-Path $unpackedDir $exeName))) {
  $foundExe = Get-ChildItem -Path $unpackedDir -Filter "*.exe" -File | Select-Object -First 1
  if (-not $foundExe) { throw "No Electron executable found inside $unpackedDir" }
  $exeName = $foundExe.Name
  $manifestXml = $manifestXml -replace 'Executable="[^"]+"', ('Executable="' + $exeName + '"')
}

# Remove any stray non-MSIX installer artifacts at dist root
Get-ChildItem -Path (Join-Path $desktopDir "dist") -File -ErrorAction SilentlyContinue |
  Where-Object { $_.Extension -in @(".exe", ".apk", ".aab", ".msi", ".appx") } |
  Remove-Item -Force

if (Test-Path $stageDir)    { Remove-Item -Recurse -Force $stageDir }
if (Test-Path $priStageDir) { Remove-Item -Recurse -Force $priStageDir }
if (Test-Path $outMsix)     { Remove-Item -Force $outMsix }

New-Item -ItemType Directory -Force -Path $stageDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $stageDir "Assets") | Out-Null
New-Item -ItemType Directory -Force -Path $priStageDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $priStageDir "Assets") | Out-Null

# Stage unpacked Electron app + Assets + AppxManifest.xml
Copy-Item -Path (Join-Path $unpackedDir "*") -Destination $stageDir -Recurse -Force
Copy-Item -Path (Join-Path $assetsSrc "*")   -Destination (Join-Path $stageDir "Assets") -Recurse -Force
Copy-Item -Path (Join-Path $assetsSrc "*")   -Destination (Join-Path $priStageDir "Assets") -Recurse -Force

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $stageDir "AppxManifest.xml"), $manifestXml, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $priStageDir "AppxManifest.xml"), $manifestXml, $utf8NoBom)

# Locate Windows SDK x64 tools (makeappx.exe & makepri.exe)
function Find-WinSdkTool {
  param([string]$toolName)
  $cmd = Get-Command $toolName -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $kitsRoot = "C:\Program Files (x86)\Windows Kits\10\bin"
  if (Test-Path $kitsRoot) {
    $hit = Get-ChildItem -Path $kitsRoot -Filter $toolName -Recurse -File -ErrorAction SilentlyContinue |
      Where-Object { $_.FullName -match '\\x64\\' } |
      Sort-Object FullName -Descending |
      Select-Object -First 1
    if ($hit) { return $hit.FullName }
  }
  return $null
}

$makeAppx = Find-WinSdkTool "makeappx.exe"
if (-not $makeAppx) {
  throw "Windows SDK makeappx.exe not found. Run on windows-latest with Windows 10/11 SDK installed."
}
Write-Host "Using makeappx.exe: $makeAppx"

# Generate resources.pri so scale-200 and targetsize PNGs index cleanly for Microsoft Store
$makePri = Find-WinSdkTool "makepri.exe"
if ($makePri) {
  Write-Host "Using makepri.exe: $makePri"
  $priCfg = Join-Path $desktopDir "dist\priconfig.xml"
  & $makePri createconfig /cf $priCfg /dq en-US /pv 10.0.0 /o
  if ($LASTEXITCODE -ne 0) { throw "makepri createconfig failed with exit code $LASTEXITCODE" }
  & $makePri new /pr $priStageDir /cf $priCfg /mn (Join-Path $priStageDir "AppxManifest.xml") /of (Join-Path $stageDir "resources.pri") /in $expectedName /o
  if ($LASTEXITCODE -ne 0) { throw "makepri new failed with exit code $LASTEXITCODE" }
  Remove-Item -Force $priCfg -ErrorAction SilentlyContinue
} else {
  Write-Warning "makepri.exe not found; packing base visual assets without resources.pri."
}

# Pack unsigned Microsoft Store-ready MSIX (Microsoft Store re-signs automatically on Partner Center upload; no paid cert required)
& $makeAppx pack /o /d $stageDir /p $outMsix /v
if ($LASTEXITCODE -ne 0) { throw "makeappx pack failed with exit code $LASTEXITCODE" }
if (-not (Test-Path $outMsix) -or ((Get-Item $outMsix).Length -le 0)) {
  throw "MSIX output missing or empty: $outMsix"
}

# Clean temporary staging directories
Remove-Item -Recurse -Force $stageDir, $priStageDir -ErrorAction SilentlyContinue

$info = Get-Item $outMsix
Write-Host ("SUCCESS: Built {0} ({1} bytes / {2} MB)" -f $info.FullName, $info.Length, [Math]::Round($info.Length / 1048576.0, 2))
