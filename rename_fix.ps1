$dir = "c:\Users\User\Pictures\RDR Herb"
$herbalDir = Join-Path $dir "herbal"

# Create herbal folder
if (!(Test-Path $herbalDir)) {
    New-Item -ItemType Directory -Path $herbalDir -Force | Out-Null
    Write-Host "Created folder: herbal/"
}

# Get all plant PNG files (exclude Alan Pedersson which stays in root)
$plantFiles = Get-ChildItem -Path $dir -Filter "*.png" | Where-Object {
    $_.Name -ne "Alan Pedersson.png"
}

# Move each plant image to herbal/
foreach ($file in $plantFiles) {
    $dest = Join-Path $herbalDir $file.Name
    if (!(Test-Path -LiteralPath $dest)) {
        Move-Item -LiteralPath $file.FullName -Destination $dest
        Write-Host "Moved: $($file.Name) -> herbal/$($file.Name)"
    } else {
        Write-Host "Already exists: herbal/$($file.Name)"
    }
}

# Rename typo files inside herbal/
$renames = @{
    "Budrock Root.png"          = "Burdock Root.png"
    "Dessert Sage.png"          = "Desert Sage.png"
    "Parrasol Mushroom.png"     = "Parasol Mushroom.png"
    "Praire Poppy.png"          = "Prairie Poppy.png"
    "Red Rasperry.png"          = "Red Raspberry.png"
    "Indian Tobaco.png"         = "Indian Tobacco.png"
    "Evergreen HuckleBerry.png" = "Evergreen Huckleberry.png"
    "Wild mint.png"             = "Wild Mint.png"
    "Wintergreen berry.png"     = "Wintergreen Berry.png"
}

Write-Host "`nRenaming typo files..."

# Handle double-space Texas BlueBonnet separately
$texasOld = Join-Path $herbalDir "Texas  BlueBonnet.png"
$texasNew = Join-Path $herbalDir "Texas Bluebonnet.png"
if (Test-Path -LiteralPath $texasOld) {
    [System.IO.File]::Move($texasOld, $texasNew)
    Write-Host "  Renamed: Texas  BlueBonnet.png -> Texas Bluebonnet.png"
}

foreach ($old in $renames.Keys) {
    $oldPath = Join-Path $herbalDir $old
    $newPath = Join-Path $herbalDir $renames[$old]
    if (Test-Path -LiteralPath $oldPath) {
        [System.IO.File]::Move($oldPath, $newPath)
        Write-Host "  Renamed: $old -> $($renames[$old])"
    }
}

Write-Host "`n=== Done! Contents of herbal/ folder ==="
Get-ChildItem $herbalDir -Filter "*.png" | Sort-Object Name | ForEach-Object { Write-Host "  $($_.Name)" }

Write-Host "`n=== Root folder files ==="
Get-ChildItem $dir -File | Sort-Object Name | ForEach-Object { Write-Host "  $($_.Name)" }

Write-Host "`nAll done! You can now open index.html in your browser."
Read-Host "Press Enter to close"
