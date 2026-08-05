@echo off
chcp 65001 >nul
echo ========================================
echo   Wild County - Memindahkan file gambar
echo ========================================
echo.

set "DIR=c:\Users\User\Pictures\RDR Herb"
set "HERBAL=%DIR%\herbal"

:: Buat folder herbal
if not exist "%HERBAL%" (
    mkdir "%HERBAL%"
    echo Folder herbal/ dibuat!
)

echo.
echo Memindahkan gambar ke folder herbal/...
echo.

:: Pindahkan semua PNG kecuali Alan Pedersson
for %%f in ("%DIR%\*.png") do (
    if /I not "%%~nxf"=="Alan Pedersson.png" (
        if not exist "%HERBAL%\%%~nxf" (
            move "%%f" "%HERBAL%\%%~nxf" >nul
            echo   Moved: %%~nxf
        ) else (
            echo   Skip: %%~nxf [sudah ada]
        )
    )
)

echo.
echo Memperbaiki nama file yang typo...
echo.

:: Rename typo files
if exist "%HERBAL%\Budrock Root.png" (
    ren "%HERBAL%\Budrock Root.png" "Burdock Root.png"
    echo   Renamed: Budrock Root -^> Burdock Root
)
if exist "%HERBAL%\Dessert Sage.png" (
    ren "%HERBAL%\Dessert Sage.png" "Desert Sage.png"
    echo   Renamed: Dessert Sage -^> Desert Sage
)
if exist "%HERBAL%\Parrasol Mushroom.png" (
    ren "%HERBAL%\Parrasol Mushroom.png" "Parasol Mushroom.png"
    echo   Renamed: Parrasol Mushroom -^> Parasol Mushroom
)
if exist "%HERBAL%\Praire Poppy.png" (
    ren "%HERBAL%\Praire Poppy.png" "Prairie Poppy.png"
    echo   Renamed: Praire Poppy -^> Prairie Poppy
)
if exist "%HERBAL%\Red Rasperry.png" (
    ren "%HERBAL%\Red Rasperry.png" "Red Raspberry.png"
    echo   Renamed: Red Rasperry -^> Red Raspberry
)
if exist "%HERBAL%\Indian Tobaco.png" (
    ren "%HERBAL%\Indian Tobaco.png" "Indian Tobacco.png"
    echo   Renamed: Indian Tobaco -^> Indian Tobacco
)
if exist "%HERBAL%\Evergreen HuckleBerry.png" (
    ren "%HERBAL%\Evergreen HuckleBerry.png" "Evergreen Huckleberry.png"
    echo   Renamed: Evergreen HuckleBerry -^> Evergreen Huckleberry
)
if exist "%HERBAL%\Wild mint.png" (
    ren "%HERBAL%\Wild mint.png" "Wild Mint.png"
    echo   Renamed: Wild mint -^> Wild Mint
)
if exist "%HERBAL%\Wintergreen berry.png" (
    ren "%HERBAL%\Wintergreen berry.png" "Wintergreen Berry.png"
    echo   Renamed: Wintergreen berry -^> Wintergreen Berry
)

:: Handle double-space Texas BlueBonnet
if exist "%HERBAL%\Texas  BlueBonnet.png" (
    move "%HERBAL%\Texas  BlueBonnet.png" "%HERBAL%\Texas Bluebonnet.png" >nul
    echo   Renamed: Texas BlueBonnet -^> Texas Bluebonnet
)

echo.
echo ========================================
echo   SELESAI! Semua file sudah dipindahkan.
echo   Silakan buka index.html di browser.
echo ========================================
echo.
pause
