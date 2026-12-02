# Changelog — ADIAT PL (DronSztab)

Wszystkie istotne zmiany w polskiej wersji programu **ADIAT** rozwijanej na potrzeby **DronSztab**.

## [2.1.6] — 2026-12-02

### Dodano / Zmieniono
- **TermoAnaliza — obsługa zdjęć radiometrycznych DJI R-JPEG** (`app/core/services/thermal/TermoAnalizaExportService.py`):
  - Dodano wykrywanie zdjęć DJI (`is_dji_image()`) oraz odczyt temperatur za pomocą `DjiThermalParserService` (`_czytaj_dji()`), w tym obsługę Matrice 4T / M4TD (`1280×1024`), Mavic 3T, Matrice 30T, H30T, ZH20N oraz Mavic 2 Enterprise Advanced.
  - Rozszerzono parser metadanych XMP (`_wyciagnij_meta()`) o tagi `drone-dji:*` (kąty gimbala, wysokość względna, odległość dalmierza LRF, współrzędne GPS) oraz `tiff:Model`.
  - Przetestowano na rzeczywistym zdjęciu radiometrycznym z DJI Matrice 4T (`640×512`) oraz zestawem 37 testów automatycznych (`pytest`).
- Podbicie wersji aplikacji i instalatora do `2.1.6` (`app/__main__.py`, `installer.iss`, `README_BUDOWANIE.txt`).

## [2.1.5] — 2026-11-22

### Dodano
- Pierwsze wydanie polskiej wersji **ADIAT PL (DronSztab)** na bazie ADIAT 2.1.5 (TEXSAR):
  - Polskie tłumaczenie interfejsu (`translations/app_pl.ts`, `TranslationHelper.py`).
  - Moduł **TermoAnaliza** (`TermoAnalizaExportService.py`) generujący raporty CSV, KML oraz obrazy `*_anomalie.png` z rzutowaniem anomalii na współrzędne GPS.
  - Obsługa surowych zdjęć termowizyjnych Autel (`AutelRawThermalParserService.py`).
  - Okno „O programie” z informacją o licencji GNU GPL v3, automatyczne pakowanie `LICENSE` w instalatorze (`installer.iss`) oraz instrukcja budowania (`README_BUDOWANIE.txt`).
