ADIAT PL 2.1.6 — Instrukcja budowania ze źródeł (Windows)
==========================================================

Licencja: GNU General Public License v3 (GPL v3) — patrz plik LICENSE.
Projekt bazowy: Automated Drone Image Analysis Tool (crgrove / TEXSAR)
Repozytorium ADIAT PL: https://github.com/krS1337/adiat-pl

Wymagania wstępne
-----------------
1. Python 3.12 (x64) zainstalowany w systemie Windows.
2. Inno Setup 6 (do utworzenia instalatora EXE).

Budowanie krok po kroku
----------------------
1. Utwórz i aktywuj środowisko wirtualne:
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1

2. Zainstaluj zależności z pliku requirements.txt oraz PyInstaller:
   pip install -r requirements.txt pyinstaller

3. Skompiluj polskie tłumaczenia Qt (.ts -> .qm):
   .\.venv\Scripts\pyside6-lrelease.exe translations\app_pl.ts -qm translations\app_pl.qm
   (alternatywnie: .\.venv\Lib\site-packages\PySide6\lrelease.exe translations\app_pl.ts -qm translations\app_pl.qm)

4. Zbuduj pakiet wykonywalny (dist\ADIAT\ADIAT.exe):
   .\.venv\Scripts\python.exe -m PyInstaller --noconfirm app.spec

5. (Opcjonalnie) Zbuduj instalator Windows (adiatSetup_2.1.6_PL.exe):
   Uruchom Inno Setup Compiler na pliku installer.iss:
   & "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe" installer.iss

Uwagi dotyczące licencji
------------------------
Plik LICENSE (GNU GPL v3) jest automatycznie kopiowany zarówno do katalogu
aplikacji przez instalator (installer.iss), jak i do katalogu _internal przez
app.spec. Kody źródłowe udostępniane są zgodnie z sekcją 6 licencji GNU GPL v3.
