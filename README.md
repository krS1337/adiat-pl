# ADIAT — polska wersja

Polska wersja ADIAT (Automated Drone Image Analysis Tool), (c) Texas Search and Rescue (TEXSAR), licencja GNU GPL v3 (pełny tekst w pliku [LICENSE](LICENSE)).

Zmiany DronSztab (2026): tłumaczenie na polski, wbudowana Termo Analiza, odczyt zdjęć termowizyjnych Autel (IRX).

Oryginał: https://github.com/crgrove/automated-drone-image-analysis-tool (bazą jest commit `b328c9d`, wersja 2.1.5).

Ta wersja odpowiada instalatorowi `adiatSetup_2.1.5_PL`.

Opis oryginalnego projektu (po angielsku): [README_ORYGINAL.md](README_ORYGINAL.md).

## Najważniejsze zmiany względem oryginału

- `translations/app_pl.ts` — polskie tłumaczenie interfejsu,
- `app/core/services/thermal/TermoAnalizaExportService.py` — Termo Analiza,
- `app/core/services/thermal/thermalParserServices/AutelRawThermalParserService.py` i zmiany w `AutelThermalParserService.py` — odczyt zdjęć termowizyjnych Autel (IRX),
- `installer.iss` — skrypt instalatora Inno Setup.

## Budowanie (Windows)

1. Python 3 i środowisko wirtualne:

   ```
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   pip install -r requirements-dev.txt
   ```

2. Program `exiftool.exe` nie jest dołączony do tego repozytorium — pobierz go z https://exiftool.org/ (albo z repozytorium oryginału) i zapisz jako `app\external\exiftool.exe`.

3. Kompilacja tłumaczeń (`.ts` → `.qm`):

   ```
   python scripts\extract_translations.py --compile-only
   ```

   albo bezpośrednio: `pyside6-lrelease translations\app_pl.ts` (i pozostałe pliki `.ts`).

4. Uruchomienie bez budowania: `python app`.

5. Paczka programu (PyInstaller): `pyinstaller app.spec` — wynik w `dist\ADIAT\`.

6. Instalator: otwórz `installer.iss` w Inno Setup i skompiluj (ścieżki w pliku wskazują na `C:\ADIAT\automated-drone-image-analysis-tool` — popraw je, jeśli źródła leżą gdzie indziej).
