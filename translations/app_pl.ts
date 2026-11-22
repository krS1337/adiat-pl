<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="pl_PL">
<context>
    <name>AIPersonDetector</name>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="27" />
        <source>Confidence threshold for AI person detection.
Controls the minimum confidence level required to report a person detection.</source>
        <translation>Próg pewności dla wykrywania osób przez AI.
Określa minimalny poziom pewności wymagany do zgłoszenia wykrycia osoby.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="31" />
        <source>Confidence Threshold</source>
        <translation>Próg pewności</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="44" />
        <source>Adjust the confidence threshold for person detection.
• Range: 0% to 100% (slider -1 to 100, -1 displays as 0%)
• Default: 50%
The AI model assigns a confidence score to each person detection:
• Lower values (0-30%): Accept low-confidence detections (more detections, more false positives)
• Medium values (31-60%): Balanced detection (recommended for most cases)
• Higher values (61-100%): Only accept high-confidence detections (fewer detections, fewer false positives)
Confidence represents the AI model's certainty that a detected object is a person.
Start with 50% and adjust based on your accuracy requirements.</source>
        <translation>Dostosuj próg pewności wykrywania osób.
• Zakres: od 0% do 100% (suwak od -1 do 100, -1 wyświetla się jako 0%)
• Domyślnie: 50%
Model AI przypisuje wskaźnik pewności do każdego wykrycia osoby:
• Niższe wartości (0-30%): Akceptuj wykrycia o niskiej pewności (więcej wykryć, więcej fałszywych alarmów)
• Średnie wartości (31-60%): Zrównoważone wykrywanie (zalecane w większości przypadków)
• Wyższe wartości (61-100%): Akceptuj tylko wykrycia o wysokiej pewności (mniej wykryć, mniej fałszywych alarmów)
Pewność oznacza pewność modelu AI, że wykryty obiekt to osoba.
Zacznij od 50% i dostosuj według wymagań dotyczących dokładności.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="81" />
        <source>Current confidence threshold percentage.
Displays the value selected on the confidence slider (0-100%).
Detections below this confidence level will be filtered out.</source>
        <translation>Bieżąca wartość procentowa progu pewności.
Wyświetla wartość wybraną na suwaku pewności (0–100%).
Detekcje poniżej tego poziomu pewności zostaną odfiltrowane.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="86" />
        <source>50</source>
        <translation>50</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="100" />
        <source>GPU status and availability information.
Shows whether GPU acceleration is available for AI person detection.
• GPU Available: AI detection will use GPU for faster processing
• CPU Only: AI detection will use CPU (slower but still functional)
GPU acceleration significantly improves processing speed for AI models.</source>
        <translation>Informacje o stanie i dostępności GPU.
Pokazuje, czy akceleracja GPU jest dostępna dla detekcji osób przez AI.
• Dostępne GPU: Detekcja AI użyje GPU do szybszego przetwarzania
• Tylko CPU: Detekcja AI użyje CPU (wolniej, ale nadal funkcjonalnie)
Akceleracja GPU znacząco przyspiesza przetwarzanie dla modeli AI.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetector.ui" line="107" />
        <source>GPU Label</source>
        <translation>Etykieta GPU</translation>
    </message>
</context>
<context>
    <name>AIPersonDetectorControlWidget</name>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="54" />
        <source>Person Detection</source>
        <translation>Wykrywanie osób</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="55" />
        <source>Input &amp;&amp; Processing</source>
        <translation>Dane wejściowe &amp;&amp; Przetwarzanie</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="56" />
        <source>Frame</source>
        <translation>Klatka</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="57" />
        <source>Rendering &amp;&amp; Cleanup</source>
        <translation>Renderowanie i czyszczenie</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="78" />
        <source>Model</source>
        <translation>Model</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="80" />
        <source>Force CPU (disable DirectML)</source>
        <translation>Wymuś CPU (wyłącz DirectML)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="81" />
        <source>Use 1024 model (higher quality, slower)</source>
        <translation>Użyj modelu 1024 (wyższa jakość, wolniejszy)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="86" />
        <source>Detection</source>
        <translation>Detekcja</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/views/AIPersonDetectorControlWidget.py" line="91" />
        <source>Confidence Threshold:</source>
        <translation>Próg pewności:</translation>
    </message>
</context>
<context>
    <name>AIPersonDetectorController</name>
    <message>
        <location filename="../app/algorithms/images/AIPersonDetector/controllers/AIPersonDetectorController.py" line="81" />
        <source>GPU Not Available</source>
        <translation>Niedostępne GPU</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/AIPersonDetector/controllers/AIPersonDetectorController.py" line="87" />
        <source>GPU Available</source>
        <translation>Dostępne GPU</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/controllers/AIPersonDetectorController.py" line="91" />
        <source>FPS: {fps} | Processing: {ms}ms</source>
        <translation>FPS: {fps} | Przetwarzanie: {ms} ms</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/AIPersonDetector/controllers/AIPersonDetectorController.py" line="96" />
        <source>{status} | Tile fallback active</source>
        <translation>{status} | Aktywne kafelki zapasowe</translation>
    </message>
</context>
<context>
    <name>AIPersonDetectorWizard</name>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetectorWizard.ui" line="40" />
        <source>How confident should ADIAT be before marking something as a person?</source>
        <translation>Z jaką pewnością ADIAT ma oznaczać obiekt jako człowieka?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/AIPersonDetectorWizard.ui" line="56" />
        <source>Note: A higher setting may increase false positives.</source>
        <translation>Uwaga: Wyższa wartość może zwiększyć liczbę fałszywych alarmów.</translation>
    </message>
</context>
<context>
    <name>AIPersonDetectorWizardController</name>
    <message>
        <location filename="../app/algorithms/images/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="33" />
        <location filename="../app/algorithms/streaming/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="52" />
        <source>Very 
Confident</source>
        <translation>Bardzo 
pewny</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="34" />
        <location filename="../app/algorithms/streaming/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="53" />
        <source>Confident</source>
        <translation>Pewny</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="35" />
        <location filename="../app/algorithms/streaming/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="54" />
        <source>Balanced</source>
        <translation>Zrównoważony</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="36" />
        <location filename="../app/algorithms/streaming/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="55" />
        <source>Permissive</source>
        <translation>Liberalny</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="37" />
        <location filename="../app/algorithms/streaming/AIPersonDetector/controllers/AIPersonDetectorWizardController.py" line="56" />
        <source>Very 
Permissive</source>
        <translation>Bardzo 
pobłażliwy</translation>
    </message>
</context>
<context>
    <name>AOICommentDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICommentDialog.py" line="27" />
        <source>AOI Comment</source>
        <translation>Komentarz AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICommentDialog.py" line="37" />
        <source>Add a comment for this flagged AOI (max 256 characters):</source>
        <translation>Dodaj komentarz dla tego oznaczonego AOI (maks. 256 znaków):</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICommentDialog.py" line="44" />
        <source>Enter your comment here...</source>
        <translation>Wpisz swój komentarz tutaj...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICommentDialog.py" line="57" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICommentDialog.py" line="59" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
<context>
    <name>AOIController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="380" />
        <source>No AOI #{number} in this analysis.</source>
        <translation>Brak AOI #{number} w tej analizie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="393" />
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="403" />
        <source>AOI #{number} is hidden by the current filter.</source>
        <translation>AOI #{number} jest ukryty przez bieżący filtr.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="699" />
        <source>Comment saved</source>
        <translation>Komentarz zapisany</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="701" />
        <source>Comment cleared</source>
        <translation>Komentarz wyczyszczony</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="790" />
        <source>Copy Data</source>
        <translation>Kopiuj dane</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="796" />
        <source>Find Similar AOIs</source>
        <translation>Znajdź podobne AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="899" />
        <source>AOI data copied</source>
        <translation>Dane AOI skopiowane</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="986" />
        <source>Invalid image index</source>
        <translation>Nieprawidłowy indeks obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="991" />
        <source>Invalid AOI index</source>
        <translation>Nieprawidłowy indeks AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="1054" />
        <source>Could not calculate AOI location. Diagnostic info copied to clipboard!</source>
        <translation>Nie udało się obliczyć lokalizacji AOI. Informacje diagnostyczne skopiowano do schowka!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="1060" />
        <source>Could not calculate AOI location</source>
        <translation>Nie udało się obliczyć lokalizacji AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="1517" />
        <source>Temperature sorting unavailable (no thermal data)</source>
        <translation>Sortowanie według temperatury niedostępne (brak danych termowizyjnych)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="1869" />
        <source>Cannot Delete AOI</source>
        <translation>Nie można usunąć AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="1871" />
        <source>Only manually created AOIs can be deleted. Algorithm-detected AOIs cannot be deleted.</source>
        <translation>Tylko ręcznie utworzone AOI mogą zostać usunięte. AOI wykryte przez algorytm nie mogą być usunięte.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="1880" />
        <source>Delete AOI</source>
        <translation>Usuń AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIController.py" line="1882" />
        <source>Are you sure you want to delete this AOI? This action cannot be undone.</source>
        <translation>Czy na pewno chcesz usunąć ten AOI? Tej operacji nie można cofnąć.</translation>
    </message>
</context>
<context>
    <name>AOICreationDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICreationDialog.py" line="23" />
        <source>Create AOI</source>
        <translation>Utwórz AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICreationDialog.py" line="31" />
        <source>Create AOI?</source>
        <translation>Utworzyć AOI?</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICreationDialog.py" line="39" />
        <source>Yes</source>
        <translation>Tak</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOICreationDialog.py" line="43" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
<context>
    <name>AOIFilterDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="74" />
        <source>Filter AOIs</source>
        <translation>Filtruj AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="91" />
        <source>Filter Areas of Interest by flagged status, comments, color, and/or pixel area:</source>
        <translation>Filtruj obszary zainteresowania (AOI) według statusu oznaczenia, komentarzy, koloru i/lub powierzchni w pikselach:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="96" />
        <source>Flagged AOIs</source>
        <translation>Oznaczone AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="99" />
        <source>Show Only Flagged AOIs</source>
        <translation>Pokaż tylko oznaczone AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="103" />
        <source>Only AOIs marked with a flag will be displayed</source>
        <translation>Wyświetlane będą tylko AOI oznaczone flagą</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="111" />
        <source>Comment Filter</source>
        <translation>Filtr komentarzy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="115" />
        <source>Enable Comment Filter</source>
        <translation>Włącz filtr komentarzy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="122" />
        <source>Pattern:</source>
        <translation>Wzorzec:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="125" />
        <source>e.g., damage or crack</source>
        <translation>np. uszkodzenie lub pęknięcie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="133" />
        <source>Case-insensitive substring match (e.g. "blue" matches "blueface")</source>
        <translation>Dopasowanie fragmentu tekstu bez rozróżniania wielkości liter (np. „blue” pasuje do „blueface”)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="137" />
        <source>Only AOIs with non-empty comments matching the pattern will be shown</source>
        <translation>Pokazywane będą tylko AOI z niepustymi komentarzami pasującymi do wzorca</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="145" />
        <source>Color Filter</source>
        <translation>Filtr kolorów</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="149" />
        <source>Enable Color Filter</source>
        <translation>Włącz filtr kolorów</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="156" />
        <source>Show Only This Color</source>
        <translation>Pokaż tylko ten kolor</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="157" />
        <source>Exclude This Color</source>
        <translation>Wyklucz ten kolor</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="174" />
        <source>Target Hue:</source>
        <translation>Odcień docelowy:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="176" />
        <source>Select Color</source>
        <translation>Wybierz kolor</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="188" />
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="556" />
        <source>No color selected</source>
        <translation>Nie wybrano koloru</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="196" />
        <source>Hue Range (±):</source>
        <translation>Zakres odcienia (±):</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="214" />
        <source>AOIs with hue within ±range of target will be shown</source>
        <translation>Wyświetlone zostaną obszary AOI o odcieniu w zakresie ±zakres od docelowego</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="222" />
        <source>Pixel Area Filter</source>
        <translation>Filtr powierzchni pikseli</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="226" />
        <source>Enable Pixel Area Filter</source>
        <translation>Włącz filtr powierzchni w pikselach</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="233" />
        <source>Minimum Area (px):</source>
        <translation>Minimalna powierzchnia (px):</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="247" />
        <source>Maximum Area (px):</source>
        <translation>Maksymalna powierzchnia (px):</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="263" />
        <source>Temperature Filter</source>
        <translation>Filtr temperatury</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="267" />
        <source>Enable Temperature Filter</source>
        <translation>Włącz filtr temperatury</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="321" />
        <source>Temperature filtering unavailable (no thermal data)</source>
        <translation>Filtrowanie temperatury niedostępne (brak danych termowizyjnych)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="336" />
        <source>Spatial Filters</source>
        <translation>Filtry przestrzenne</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="341" />
        <source>Detection Density Heatmap</source>
        <translation>Mapa ciepła gęstości detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="347" />
        <source>Off</source>
        <translation>Wył.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="348" />
        <source>Filter Hot Zones</source>
        <translation>Filtruj gorące strefy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="349" />
        <source>Show Hot Zones Only</source>
        <translation>Pokaż tylko gorące strefy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="374" />
        <source>Threshold:</source>
        <translation>Próg:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="392" />
        <source>View Heatmap</source>
        <translation>Pokaż mapę ciepła</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="405" />
        <source>Heatmap filtering unavailable (image dimensions not in dataset)</source>
        <translation>Filtrowanie mapą cieplną niedostępne (brak wymiarów obrazu w zbiorze danych)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="418" />
        <source>Image Mask Filter</source>
        <translation>Filtr maski obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="422" />
        <source>Enable Image Mask Filter</source>
        <translation>Włącz filtr maski obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="429" />
        <source>Show Only Detections in Mask</source>
        <translation>Pokaż tylko detekcje w masce</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="430" />
        <source>Exclude Detections in Mask</source>
        <translation>Wyklucz detekcje w masce</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="449" />
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="630" />
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="690" />
        <source>No mask image selected</source>
        <translation>Nie wybrano obrazu maski</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="454" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="458" />
        <source>Clear</source>
        <translation>Wyczyść</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="465" />
        <source>White regions = areas of interest. Mask is scaled to each image's dimensions.</source>
        <translation>Białe obszary = obszary zainteresowania. Maska jest skalowana do wymiarów każdego obrazu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="483" />
        <source>Clear All Filters</source>
        <translation>Wyczyść wszystkie filtry</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="489" />
        <source>Apply</source>
        <translation>Zastosuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="494" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="531" />
        <source>Select Target Hue</source>
        <translation>Wybierz odcień docelowy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="607" />
        <source>Select Mask Image</source>
        <translation>Wybierz obraz maski</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="609" />
        <source>Images (*.png *.jpg *.jpeg *.bmp *.tiff);;All Files (*)</source>
        <translation>Obrazy (*.png *.jpg *.jpeg *.bmp *.tiff);;Wszystkie pliki (*)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="618" />
        <source>Invalid Image</source>
        <translation>Nieprawidłowy obraz</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="619" />
        <source>Could not load the selected image. Please choose a valid image file.</source>
        <translation>Nie udało się wczytać wybranego zdjęcia. Wybierz prawidłowy plik obrazu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="637" />
        <source>AOIs in high-density zones (above threshold) will be hidden</source>
        <translation>Obszary AOI w strefach o dużej gęstości (powyżej progu) zostaną ukryte</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="640" />
        <source>Only AOIs in high-density zones (above threshold) will be shown</source>
        <translation>Pokazywane będą tylko AOI w strefach o dużej gęstości (powyżej progu)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="643" />
        <source>Heatmap spatial filtering is disabled</source>
        <translation>Przestrzenne filtrowanie mapą cieplną jest wyłączone</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="649" />
        <source>Heatmap</source>
        <translation>Mapa cieplna</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOIFilterDialog.py" line="650" />
        <source>No heatmap data available. Ensure image dimensions are present in the dataset.</source>
        <translation>Brak danych mapy cieplnej. Upewnij się, że wymiary obrazu są obecne w zbiorze danych.</translation>
    </message>
</context>
<context>
    <name>AOINeighborGalleryDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="341" />
        <source>AOI in Neighboring Images</source>
        <translation>AOI na sąsiednich zdjęciach</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="380" />
        <source>Showing the {count} nearest images containing this AOI; there are more. Use mouse wheel to zoom, right-click drag to pan. Click a thumbnail to navigate to that image.</source>
        <translation>Wyświetlanie {count} najbliższych obrazów zawierających ten AOI; jest ich więcej. Użyj kółka myszy, aby powiększyć, przeciągnij prawym przyciskiem myszy, aby przesunąć. Kliknij miniaturę, aby przejść do danego obrazu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="385" />
        <source>Found AOI in {count} image(s). Use mouse wheel to zoom, right-click drag to pan. Click a thumbnail to navigate to that image.</source>
        <translation>Znaleziono AOI na {count} zdjęciach. Użyj kółka myszy, aby powiększyć, przeciągnij prawym przyciskiem myszy, aby przesunąć. Kliknij miniaturę, aby przejść do tego zdjęcia.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="414" />
        <source>Reset View</source>
        <translation>Resetuj widok</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="417" />
        <source>Reset zoom and fit all thumbnails in view</source>
        <translation>Resetuj powiększenie i dopasuj wszystkie miniatury do widoku</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="424" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
</context>
<context>
    <name>AOINeighborTrackingController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="192" />
        <source>No AOI Selected</source>
        <translation>Nie wybrano AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="193" />
        <source>Please select an AOI first by clicking on it in the thumbnail panel.</source>
        <translation>Najpierw wybierz AOI, klikając na niego w panelu miniatur.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="404" />
        <source>Cannot Calculate GPS</source>
        <translation>Nie można obliczyć GPS</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="406" />
        <source>Unable to calculate GPS coordinates for this AOI.

This may be due to missing image metadata (GPS, altitude, or camera info).</source>
        <translation>Nie można obliczyć współrzędnych GPS dla tego AOI.

Może to wynikać z braku metadanych obrazu (GPS, wysokość lub dane aparatu).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="225" />
        <source>Searching for AOI in neighboring images...</source>
        <translation>Wyszukiwanie AOI w sąsiednich obrazach...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="226" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="230" />
        <source>Tracking AOI</source>
        <translation>Śledzenie AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="297" />
        <source>Tracking Error</source>
        <translation>Błąd śledzenia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="298" />
        <source>An error occurred while tracking the AOI:
{error}</source>
        <translation>Wystąpił błąd podczas śledzenia AOI:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="436" />
        <source>No Neighbors Found</source>
        <translation>Nie znaleziono sąsiednich obiektów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="437" />
        <source>The AOI was not found in any neighboring images.</source>
        <translation>Nie znaleziono tego AOI na żadnych sąsiadujących obrazach.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="467" />
        <source>Search Error</source>
        <translation>Błąd poszukiwań</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="468" />
        <source>An error occurred during the search:
{error}</source>
        <translation>Wystąpił błąd podczas poszukiwania:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="584" />
        <source> (no detections)</source>
        <translation> (brak wykryć)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="599" />
        <source>Display Error</source>
        <translation>Błąd wyświetlania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="600" />
        <source>An error occurred while displaying results:
{error}</source>
        <translation>Wystąpił błąd podczas wyświetlania wyników:
{error}</translation>
    </message>
</context>
<context>
    <name>AOISimilarityController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="141" />
        <source>No AOI Selected</source>
        <translation>Nie wybrano AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="142" />
        <source>Please select an AOI first by clicking on it in the thumbnail panel.</source>
        <translation>Najpierw wybierz AOI, klikając na niego w panelu miniatur.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="159" />
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="311" />
        <source>Similarity Search Error</source>
        <translation>Błąd wyszukiwania podobieństwa</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="160" />
        <source>An error occurred while starting the similarity search:
{error}</source>
        <translation>Wystąpił błąd podczas uruchamiania wyszukiwania podobieństwa:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="171" />
        <source>Analyzing AOIs for visual similarity...</source>
        <translation>Analizowanie obszarów AOI pod kątem podobieństwa wizualnego...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="172" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="176" />
        <source>Find Similar AOIs</source>
        <translation>Znajdź podobne AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="233" />
        <source>Analyzing AOI {done} of {total}...</source>
        <translation>Analizowanie AOI {done} z {total}...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="278" />
        <source>No Similar AOIs</source>
        <translation>Brak podobnych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="279" />
        <source>No other AOIs could be analyzed for similarity.</source>
        <translation>Nie można było przeanalizować innych AOI pod kątem podobieństwa.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="312" />
        <source>The similarity search could not be completed:
{error}</source>
        <translation>Wyszukiwanie podobieństwa nie mogło zostać ukończone:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="418" />
        <source>Display Error</source>
        <translation>Błąd wyświetlania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="419" />
        <source>An error occurred while displaying results:
{error}</source>
        <translation>Wystąpił błąd podczas wyświetlania wyników:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="471" />
        <source>Flagged {count} AOI(s)</source>
        <translation>Oznaczono {count} AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="474" />
        <source>Removed flag from {count} AOI(s)</source>
        <translation>Usunięto oznaczenie z {count} AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="506" />
        <source>Comment saved on {count} AOI(s)</source>
        <translation>Zapisano komentarz w {count} AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/similarity/AOISimilarityController.py" line="509" />
        <source>Comment cleared on {count} AOI(s)</source>
        <translation>Wyczyszczono komentarz w {count} AOI</translation>
    </message>
</context>
<context>
    <name>AOISimilarityResultsDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="442" />
        <source>Similar AOIs</source>
        <translation>Podobne AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="479" />
        <source>Top {shown} of {total} AOIs ranked by similarity to {reference}. Use mouse wheel to zoom, right-click drag to pan. Click a thumbnail to jump to that AOI.</source>
        <translation>Najlepsze {shown} z {total} AOI uszeregowanych według podobieństwa do {reference}. Użyj kółka myszy do powiększania, przeciągnij prawym przyciskiem do przesuwania. Kliknij miniaturę, aby przejść do danego AOI.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="500" />
        <source>Select All</source>
        <translation>Zaznacz wszystko</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="504" />
        <source>Clear Selection</source>
        <translation>Wyczyść zaznaczenie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="508" />
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="556" />
        <source>{count} selected</source>
        <translation>Wybrano {count}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="514" />
        <source>Flag</source>
        <translation>Oznacz</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="515" />
        <source>Flag all checked AOIs</source>
        <translation>Oznacz wszystkie zaznaczone AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="520" />
        <source>Unflag</source>
        <translation>Usuń oznaczenie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="521" />
        <source>Remove the flag from all checked AOIs</source>
        <translation>Usuń oznaczenie ze wszystkich zaznaczonych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="526" />
        <source>Comment...</source>
        <translation>Komentarz...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="527" />
        <source>Add or edit the comment on all checked AOIs</source>
        <translation>Dodaj lub edytuj komentarz dla wszystkich zaznaczonych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="538" />
        <source>Reset View</source>
        <translation>Resetuj widok</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="541" />
        <source>Reset zoom and fit all thumbnails in view</source>
        <translation>Resetuj powiększenie i dopasuj wszystkie miniatury do widoku</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="546" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="581" />
        <source>AOI #{number}</source>
        <translation>AOI #{number}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="582" />
        <source>the selected AOI</source>
        <translation>wybrany AOI</translation>
    </message>
</context>
<context>
    <name>AOIUIComponent</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="250" />
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="346" />
        <source>AOI Information
Right-click to copy data to clipboard</source>
        <translation>Informacje o AOI
Kliknij prawym przyciskiem myszy, aby skopiować dane do schowka</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="256" />
        <source>

Score Type: {type}
Raw Score: {score} ({method})</source>
        <translation>

Typ oceny: {type}
Wynik surowy: {score} ({method})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="320" />
        <source>Confidence Score: {score:.1f}%</source>
        <translation>Wskaźnik pewności: {score:.1f}%</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="386" />
        <source>Unflag AOI</source>
        <translation>Usuń oznaczenie AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="386" />
        <source>Flag AOI</source>
        <translation>Oznacz AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="403" />
        <source>Comment:
{comment}

Click to edit comment</source>
        <translation>Komentarz:
{comment}

Kliknij, aby edytować komentarz</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="411" />
        <source>No comment yet.
Click to add a comment for this AOI.

Use comments to note important details, observations,
or actions needed for this detection.</source>
        <translation>Brak komentarza.
Kliknij, aby dodać komentarz dla tego AOI.

Używaj komentarzy do notowania ważnych szczegółów, obserwacji
lub działań wymaganych dla tej detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="428" />
        <source>Calculate and show GPS location for this AOI</source>
        <translation>Oblicz i pokaż lokalizację GPS dla tego AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="446" />
        <source>Delete this AOI</source>
        <translation>Usuń ten AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="484" />
        <source>Area</source>
        <translation>Obszar</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="484" />
        <source>Areas</source>
        <translation>Obszary</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="486" />
        <source>{filtered} of {total} {label}</source>
        <translation>{filtered} z {total} {label}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="495" />
        <source>Area of Interest</source>
        <translation>Obszar zainteresowania (AOI)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="497" />
        <source>Areas of Interest</source>
        <translation>Obszary zainteresowania (AOI)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="500" />
        <source>{count} {label}</source>
        <translation>{count} {label}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="643" />
        <source>Loading AOIs...</source>
        <translation>Wczytywanie AOI...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/aoi/AOIUIComponent.py" line="684" />
        <source>Loading AOIs... ({current}/{total})</source>
        <translation>Wczytywanie AOI... ({current}/{total})</translation>
    </message>
</context>
<context>
    <name>AlertManager</name>
    <message>
        <location filename="../app/core/services/AlertService.py" line="294" />
        <source>ADIAT - Color Detection Alerts</source>
        <translation>ADIAT — Alerty wykrycia koloru</translation>
    </message>
    <message>
        <location filename="../app/core/services/AlertService.py" line="569" />
        <source>ADIAT - Color Detection Alert</source>
        <translation>ADIAT — Alert wykrycia koloru</translation>
    </message>
    <message>
        <location filename="../app/core/services/AlertService.py" line="610" />
        <source>Detected {count} object(s)
Average confidence: {avg_confidence:.2f}
Total area: {area:.0f} pixels
</source>
        <translation>Wykryto {count} obiektów
Średnia pewność: {avg_confidence:.2f}
Łączna powierzchnia: {area:.0f} pikseli
</translation>
    </message>
    <message>
        <location filename="../app/core/services/AlertService.py" line="620" />
        <source>
Details:
</source>
        <translation>
Szczegóły:
</translation>
    </message>
    <message>
        <location filename="../app/core/services/AlertService.py" line="624" />
        <source>  #{index}: ({x},{y}) {w}x{h} conf:{confidence:.2f}
</source>
        <translation>  #{index}: ({x},{y}) {w}x{h} conf:{confidence:.2f}
</translation>
    </message>
    <message>
        <location filename="../app/core/services/AlertService.py" line="644" />
        <source>ADIAT - Detection Alert</source>
        <translation>ADIAT — Alert wykrycia</translation>
    </message>
</context>
<context>
    <name>AlgorithmParametersPage</name>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmParametersPage.py" line="165" />
        <source>{algorithm} Algorithm Settings</source>
        <translation>Ustawienia algorytmu {algorithm}</translation>
    </message>
</context>
<context>
    <name>AlgorithmSelectionPage</name>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="92" />
        <source>Are you using thermal images?</source>
        <translation>Czy używasz zdjęć termowizyjnych?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="156" />
        <source>Are you looking for anomalies within a specific temperature range?</source>
        <translation>Czy szukasz anomalii w określonym zakresie temperatur?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="159" />
        <source>Do you specifically want to detect people?</source>
        <translation>Czy zależy Ci konkretnie na wykrywaniu ludzi?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="168" />
        <source>Do you want to detect anomalies relative to local surroundings?</source>
        <translation>Czy chcesz wykrywać anomalie względem lokalnego otoczenia?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="185" />
        <source>Are you trying to find a specific color?</source>
        <translation>Czy próbujesz znaleźć konkretny kolor?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="190" />
        <source>Do you want to manually adjust the color range?</source>
        <translation>Czy chcesz ręcznie dostosować zakres kolorów?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="193" />
        <source>Do your images contain complex backgrounds or structures?</source>
        <translation>Czy Twoje zdjęcia zawierają złożone tła lub struktury?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="200" />
        <source>Do your images include shadows or areas with uneven lighting?</source>
        <translation>Czy Twoje zdjęcia zawierają cienie lub obszary o nierównomiernym oświetleniu?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/AlgorithmSelectionPage.py" line="226" />
        <source>Selected Algorithm: {algorithm}</source>
        <translation>Wybrany algorytm: {algorithm}</translation>
    </message>
</context>
<context>
    <name>AlignImageController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/AlignImageController.py" line="46" />
        <source>No image available to align</source>
        <translation>Brak dostępnego obrazu do wyrównania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AlignImageController.py" line="52" />
        <source>This image has no GPS data and cannot be aligned</source>
        <translation>Ten obraz nie ma danych GPS i nie może zostać dopasowany</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AlignImageController.py" line="84" />
        <source>Could not save the alignment</source>
        <translation>Nie udało się zapisać dopasowania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AlignImageController.py" line="95" />
        <source>Image alignment saved</source>
        <translation>Zapisano dopasowanie obrazu</translation>
    </message>
</context>
<context>
    <name>AlignImageDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="53" />
        <source>This saved alignment looks mirrored - re-place each corner handle on its matching photo corner (coloured squares).</source>
        <translation>To zapisane dopasowanie wygląda na odwrócone lustrzanie — umieść każdy uchwyt narożnika na odpowiadającym mu narożniku zdjęcia (kolorowe kwadraty).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="60" />
        <source>Align Image</source>
        <translation>Wyrównaj zdjęcie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="130" />
        <source>Rotate the drone image to line it up with the map. The small coloured squares mark the photo's corners - drag each corner handle onto the map where its matching-coloured photo corner belongs. For extra accuracy, add tie points: put the IMAGE end on a feature in the drone photo and the MAP end on the same feature on the map.</source>
        <translation>Obróć zdjęcie z drona, aby wyrównać je z mapą. Małe kolorowe kwadraty oznaczają narożniki zdjęcia – przeciągnij uchwyt każdego narożnika na mapę w miejsce odpowiadającego mu kolorem narożnika zdjęcia. Aby uzyskać większą dokładność, dodaj punkty wiążące: umieść koniec OBRAZ na charakterystycznym elemencie zdjęcia z drona, a koniec MAPA na tym samym elemencie na mapie.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="137" />
        <source>Rotation:</source>
        <translation>Obrót:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="138" />
        <source>Map opacity:</source>
        <translation>Przezroczystość mapy:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="139" />
        <source>FOV overlay opacity:</source>
        <translation>Przezroczystość nakładki FOV:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="140" />
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="192" />
        <source>Show Street Map</source>
        <translation>Pokaż mapę uliczną</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="141" />
        <source>Add Tie Point</source>
        <translation>Dodaj punkt wiążący</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="142" />
        <source>Reset</source>
        <translation>Resetuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="195" />
        <source>Show Satellite</source>
        <translation>Pokaż widok satelitarny</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="218" />
        <source>Corners look mirrored</source>
        <translation>Narożniki wyglądają na odwrócone lustrzanie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="220" />
        <source>The four corners appear mirrored - the drone image would map to the ground flipped.

Each corner handle is colour-matched to a corner of the drone photo (the small coloured squares). Make sure every handle sits where its matching photo corner belongs.</source>
        <translation>Cztery narożniki wydają się odbiciem lustrzanym — obraz z drona zostałby zmapowany na ziemi w odwróceniu.

Każdy uchwyt narożnika odpowiada kolorystycznie narożnikowi zdjęcia z drona (małe kolorowe kwadraty). Upewnij się, że każdy uchwyt znajduje się w miejscu odpowiadającego mu narożnika zdjęcia.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AlignImageDialog.py" line="230" />
        <source>Go Back and Fix</source>
        <translation>Wróć i popraw</translation>
    </message>
</context>
<context>
    <name>AlignImageView</name>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/AlignImageView.py" line="425" />
        <source>IMAGE</source>
        <translation>OBRAZ</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/AlignImageView.py" line="427" />
        <source>MAP</source>
        <translation>MAPA</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/AlignImageView.py" line="672" />
        <source>Remove Tie Point</source>
        <translation>Usuń punkt wiążący</translation>
    </message>
</context>
<context>
    <name>AltitudeController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/AltitudeController.py" line="98" />
        <source>meters</source>
        <translation>metry</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AltitudeController.py" line="98" />
        <source>feet</source>
        <translation>stopy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AltitudeController.py" line="109" />
        <source>Negative Altitude Detected</source>
        <translation>Wykryto ujemną wysokość</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AltitudeController.py" line="111" />
        <source>WARNING! Relative Altitude is negative. Enter an AGL altitude to be used for GSD calculations (in {unit}):</source>
        <translation>OSTRZEŻENIE! Wysokość względna jest ujemna. Wprowadź wysokość AGL do obliczeń GSD (w {unit}):</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AltitudeController.py" line="130" />
        <source>Override Altitude</source>
        <translation>Nadpisz wysokość</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AltitudeController.py" line="132" />
        <source>Enter a custom AGL altitude to be used for GSD calculations for all images (in {unit}):</source>
        <translation>Wprowadź własną wysokość AGL do obliczeń GSD dla wszystkich zdjęć (w {unit}):</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/AltitudeController.py" line="180" />
        <source>Custom AGL set to {value:.1f} {unit}</source>
        <translation>Własna wysokość AGL ustawiona na {value:.1f} {unit}</translation>
    </message>
</context>
<context>
    <name>AnalyzeService</name>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="161" />
        <source>Processing {count} files</source>
        <translation>Przetwarzanie {count} plików</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="205" />
        <source>Skipping {file} :: File is not an image</source>
        <translation>Pomijanie {file} :: Plik nie jest obrazem</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="210" />
        <source>All {count} images queued, processing started...</source>
        <translation>Wszystkie zdjęcia ({count}) w kolejce, rozpoczęto przetwarzanie...</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="268" />
        <source>{images} images with {aois} areas of interest identified</source>
        <translation>{images} obrazów ze zidentyfikowanymi {aois} obszarami zainteresowania</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="274" />
        <source>Total Processing Time: {seconds} seconds</source>
        <translation>Całkowity czas przetwarzania: {seconds} s</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="277" />
        <source>Total Images Processed: {count}</source>
        <translation>Łącznie przetworzonych obrazów: {count}</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="495" />
        <source>Unable to process {file} :: {error} ({percent}%)</source>
        <translation>Nie można przetworzyć {file} :: {error} ({percent}%)</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="518" />
        <source>{count} areas of interest identified in {file} ({percent}%)</source>
        <translation>Zidentyfikowano {count} obszarów zainteresowania w {file} ({percent}%)</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="535" />
        <source>No areas of interest identified in {file} ({percent}%)</source>
        <translation>Nie zidentyfikowano obszarów zainteresowania w {file} ({percent}%)</translation>
    </message>
    <message>
        <location filename="../app/core/services/AnalyzeService.py" line="617" />
        <source>--- Cancelling Image Processing ---</source>
        <translation>--- Anulowanie przetwarzania zdjęć ---</translation>
    </message>
<message><source>Skipped {count} non-radiometric file(s) (non-JPEG/TIFF)</source><translation>Pominięto {count} plików nieradiometrycznych (innych niż JPEG/TIFF)</translation></message></context>
<context>
    <name>BearingRecoveryDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="100" />
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="124" />
        <source>Missing Bearings Detected</source>
        <translation>Wykryto brakujące azymuty</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="132" />
        <source>Some images are missing bearing/heading information. We can estimate bearings from a flight track file (KML/GPX/CSV) or calculate them automatically from image GPS coordinates.</source>
        <translation>Niektóre obrazy nie zawierają informacji o azymucie/kursie. Możemy oszacować azymuty na podstawie pliku trasy lotu (KML/GPX/CSV) lub obliczyć je automatycznie ze współrzędnych GPS obrazów.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="150" />
        <source>📁 Load Track File (KML/GPX/CSV)</source>
        <translation>📁 Wczytaj plik trasy (KML/GPX/CSV)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="156" />
        <source>🧭 Auto-Calculate from Image GPS</source>
        <translation>🧭 Oblicz automatycznie z GPS obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="174" />
        <source>Preparing...</source>
        <translation>Przygotowywanie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="190" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="195" />
        <source>Skip</source>
        <translation>Pomiń</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="259" />
        <source>Select Track File</source>
        <translation>Wybierz plik trasy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="261" />
        <source>Track Files (*.kml *.gpx *.csv);;KML Files (*.kml);;GPX Files (*.gpx);;CSV Files (*.csv);;All Files (*.*)</source>
        <translation>Pliki tras (*.kml *.gpx *.csv);;Pliki KML (*.kml);;Pliki GPX (*.gpx);;Pliki CSV (*.csv);;Wszystkie pliki (*.*)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="345" />
        <source>Bearings set for {count} images ({source})</source>
        <translation>Ustawiono azymuty dla {count} zdjęć ({source})</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="350" />
        <source>, {count} flagged near turns</source>
        <translation>, {count} oznaczonych przy zakrętach</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="352" />
        <source>, {count} hover estimates</source>
        <translation>, {count} szacunków w zawisie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="354" />
        <source>, {count} time gaps</source>
        <translation>, {count} przerw czasowych</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="361" />
        <source>Bearing Calculation Complete</source>
        <translation>Zakończono obliczanie azymutu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="362" />
        <source>{summary}.</source>
        <translation>{summary}.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="389" />
        <source>Bearing Calculation Failed</source>
        <translation>Obliczanie azymutu nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="391" />
        <source>An error occurred during bearing calculation:

{error}

Please check your input files and try again.</source>
        <translation>Wystąpił błąd podczas obliczania azymutu:

{error}

Sprawdź pliki wejściowe i spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="411" />
        <source>Cancelled</source>
        <translation>Anulowano</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="422" />
        <source>Cancelling...</source>
        <translation>Anulowanie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="435" />
        <source>Bearing Recovery Not Needed</source>
        <translation>Odzyskiwanie azymutu nie jest potrzebne</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="437" />
        <source>Bearing recovery requires multiple images to calculate direction of travel.

With only one image, bearing recovery cannot be performed.</source>
        <translation>Odzyskiwanie azymutu wymaga wielu zdjęć do obliczenia kierunku lotu.

Dla pojedynczego zdjęcia odzyskiwanie azymutu nie może zostać wykonane.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="452" />
        <source>
&lt;h3&gt;What is Bearing Recovery?&lt;/h3&gt;

&lt;p&gt;&lt;b&gt;Bearing&lt;/b&gt; (also called heading, yaw, or course) is the direction the drone/camera
was pointing when an image was captured, measured in degrees clockwise from North (0-360°).&lt;/p&gt;

&lt;h4&gt;Why is it important?&lt;/h4&gt;
&lt;p&gt;Bearings are essential for:&lt;/p&gt;
&lt;ul&gt;
&lt;li&gt;Accurate georeferencing and mapping&lt;/li&gt;
&lt;li&gt;Proper image alignment and stitching&lt;/li&gt;
&lt;li&gt;Understanding camera field of view&lt;/li&gt;
&lt;li&gt;Analysis of detected objects in geographic context&lt;/li&gt;
&lt;/ul&gt;

&lt;h4&gt;Recovery Methods:&lt;/h4&gt;

&lt;p&gt;&lt;b&gt;Load Track File (KML/GPX/CSV)&lt;/b&gt;&lt;br/&gt;
Uses an external GPS track log from your drone or flight controller. The track contains
timestamped positions that allow precise bearing interpolation. Most accurate method.&lt;/p&gt;

&lt;p&gt;&lt;b&gt;Auto-Calculate from Image GPS&lt;/b&gt;&lt;br/&gt;
Estimates bearings using only the GPS coordinates embedded in your images. Analyzes the
flight pattern to determine direction of travel. Works well for systematic flight patterns
like lawn-mower surveys.&lt;/p&gt;

&lt;p&gt;&lt;b&gt;Skip&lt;/b&gt;&lt;br/&gt;
Proceed without bearing recovery. Some features may not work correctly.&lt;/p&gt;
        </source>
        <translation>
&lt;h3&gt;Czym jest odzyskiwanie azymutu?&lt;/h3&gt;

&lt;p&gt;&lt;b&gt;Azymut&lt;/b&gt; (nazywany również kursem lub kierunkiem) to kierunek, w którym zwrócony był dron/kamera
w momencie wykonania zdjęcia, mierzony w stopniach zgodnie z ruchem wskazówek zegara od północy (0-360°).&lt;/p&gt;

&lt;h4&gt;Dlaczego jest to ważne?&lt;/h4&gt;
&lt;p&gt;Azymuty są kluczowe dla:&lt;/p&gt;
&lt;ul&gt;
&lt;li&gt;Dokładnego georeferencjonowania i tworzenia map&lt;/li&gt;
&lt;li&gt;Prawidłowego dopasowywania i łączenia zdjęć&lt;/li&gt;
&lt;li&gt;Zrozumienia pola widzenia (FOV) kamery&lt;/li&gt;
&lt;li&gt;Analizy wykrytych obiektów w kontekście geograficznym&lt;/li&gt;
&lt;/ul&gt;

&lt;h4&gt;Metody odzyskiwania:&lt;/h4&gt;

&lt;p&gt;&lt;b&gt;Wczytaj plik trasy (KML/GPX/CSV)&lt;/b&gt;&lt;br/&gt;
Wykorzystuje zewnętrzny dziennik trasy GPS z drona lub kontrolera lotu. Trasa zawiera
pozycje ze znacznikami czasu, co pozwala na precyzyjną interpolację azymutu. Najdokładniejsza metoda.&lt;/p&gt;

&lt;p&gt;&lt;b&gt;Oblicz automatycznie z GPS zdjęć&lt;/b&gt;&lt;br/&gt;
Szacuje azymuty wyłącznie na podstawie współrzędnych GPS zapisanych w zdjęciach. Analizuje
wzorzec lotu, aby określić kierunek przemieszczania się. Działa dobrze przy systematycznych wzorcach lotu,
takich jak skanowanie pasowe (kosiarkowe).&lt;/p&gt;

&lt;p&gt;&lt;b&gt;Pomiń&lt;/b&gt;&lt;br/&gt;
Kontynuuj bez odzyskiwania azymutu. Niektóre funkcje mogą nie działać poprawnie.&lt;/p&gt;
        </translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/BearingRecoveryDialog.py" line="483" />
        <source>About Bearing Recovery</source>
        <translation>O odzyskiwaniu azymutu</translation>
    </message>
</context>
<context>
    <name>CacheLocationDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="35" />
        <source>Cache Not Found</source>
        <translation>Nie znaleziono pamięci podręcznej</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="47" />
        <source>Cached Data Not Found</source>
        <translation>Nie znaleziono danych w pamięci podręcznej</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="56" />
        <source>The following cached items were not found:
</source>
        <translation>Następujące elementy z pamięci podręcznej nie zostały znalezione:
</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="66" />
        <source>Without cached data, thumbnails and colors will be generated on-demand, which may cause delays when viewing results.

If you have previously processed this dataset and have an ADIAT_Results folder with cached data, you can locate it now to improve performance.</source>
        <translation>Bez danych w pamięci podręcznej miniatury i kolory będą generowane na żądanie, co może powodować opóźnienia podczas przeglądania wyników.

Jeśli ten zestaw danych był już wcześniej przetwarzany i posiadasz folder ADIAT_Results z danymi pamięci podręcznej, możesz go wskazać, aby poprawić wydajność.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="80" />
        <source>Locate Cache Folder...</source>
        <translation>Lokalizuj folder pamięci podręcznej...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="85" />
        <source>Skip (Generate On-Demand)</source>
        <translation>Pomiń (generuj na żądanie)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="122" />
        <source>Select ADIAT_Results Folder</source>
        <translation>Wybierz folder ADIAT_Results</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="136" />
        <source>Invalid Cache Folder</source>
        <translation>Nieprawidłowy folder pamięci podręcznej</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CacheLocationDialog.py" line="138" />
        <source>The selected folder does not contain thumbnail cache directory.

Expected to find:
  • .thumbnails/

Please select a valid ADIAT_Results folder.</source>
        <translation>Wybrany folder nie zawiera katalogu pamięci podręcznej miniatur.

Oczekiwano:
  • .thumbnails/

Wybierz prawidłowy folder ADIAT_Results.</translation>
    </message>
</context>
<context>
    <name>CalTopoAPIMapDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="42" />
        <source>Select CalTopo Map</source>
        <translation>Wybierz mapę CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="68" />
        <source>Select a CalTopo map:</source>
        <translation>Wybierz mapę CalTopo:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="77" />
        <source>Search:</source>
        <translation>Szukaj:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="79" />
        <source>Filter maps by name...</source>
        <translation>Filtruj mapy według nazwy...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="111" />
        <source>Update Credentials</source>
        <translation>Zaktualizuj dane uwierzytelniające</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="117" />
        <source>Select Map</source>
        <translation>Wybierz mapę</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="121" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="150" />
        <source>No account data available.</source>
        <translation>Brak dostępnych danych konta.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="515" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="540" />
        <source>Credentials Updated</source>
        <translation>Zaktualizowano poświadczenia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="516" />
        <source>Credentials have been updated and the map list has been refreshed.</source>
        <translation>Poświadczenia zostały zaktualizowane, a lista map odświeżona.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="521" />
        <source>Update Failed</source>
        <translation>Aktualizacja nie powiodła się</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="523" />
        <source>Failed to refresh account data with new credentials.

Please check your credentials and try again.</source>
        <translation>Nie udało się odświeżyć danych konta przy użyciu nowych poświadczeń.

Sprawdź poświadczenia i spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="530" />
        <source>Update Error</source>
        <translation>Błąd aktualizacji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="531" />
        <source>An error occurred while updating credentials:

{error}</source>
        <translation>Wystąpił błąd podczas aktualizacji poświadczeń:

{error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="542" />
        <source>Credentials have been updated. Please close and reopen this dialog to refresh the map list.</source>
        <translation>Poświadczenia zostały zaktualizowane. Zamknij i otwórz ponownie to okno, aby odświeżyć listę map.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="559" />
        <source>No Map Selected</source>
        <translation>Nie wybrano mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAPIMapDialog.py" line="560" />
        <source>Please select a map from the list.</source>
        <translation>Wybierz mapę z listy.</translation>
    </message>
</context>
<context>
    <name>CalTopoAuthDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="155" />
        <source>CalTopo Login &amp; Map Selection</source>
        <translation>Logowanie i wybór mapy CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="240" />
        <source>Current map: Not selected</source>
        <translation>Bieżąca mapa: Nie wybrano</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="244" />
        <source>(Login → Navigate to your map → Click 'I'm Logged In')</source>
        <translation>(Zaloguj się → Przejdź do mapy → Kliknij „Zalogowano”)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="258" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="799" />
        <source>I'm Logged In - Export Data</source>
        <translation>Jestem zalogowany - Eksportuj dane</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="260" />
        <source>Click this after logging in and navigating to your map</source>
        <translation>Kliknij to po zalogowaniu i przejściu do swojej mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="263" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="369" />
        <source>Initialization Error</source>
        <translation>Błąd inicjalizacji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="370" />
        <source>Failed to initialize CalTopo browser:
{error}</source>
        <translation>Nie udało się zainicjalizować przeglądarki CalTopo:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="414" />
        <source>Failed to Load</source>
        <translation>Nie udało się załadować</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="416" />
        <source>Failed to load CalTopo. Please check your internet connection and try again.</source>
        <translation>Nie udało się załadować CalTopo. Sprawdź połączenie z internetem i spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="447" />
        <source>Current map: {map_id}</source>
        <translation>Bieżąca mapa: {map_id}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="475" />
        <source>No Map Selected</source>
        <translation>Nie wybrano mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="477" />
        <source>Please navigate to a CalTopo map before capturing the session.

The map URL should contain a map ID (e.g., /m/ABC123 or #id=ABC123).</source>
        <translation>Przejdź do mapy CalTopo przed przechwyceniem sesji.

Adres URL mapy powinien zawierać identyfikator mapy (np. /m/ABC123 lub #id=ABC123).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="486" />
        <source>Browser Not Ready</source>
        <translation>Przeglądarka nie jest gotowa</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="487" />
        <source>The CalTopo browser is still loading. Please wait a moment and try again.</source>
        <translation>Przeglądarka CalTopo nadal się ładuje. Poczekaj chwilę i spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="493" />
        <source>Starting export...</source>
        <translation>Rozpoczynanie eksportu...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="511" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="762" />
        <source>Authentication Failed</source>
        <translation>Uwierzytelnianie nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="512" />
        <source>Browser not initialized. Please try again.</source>
        <translation>Przeglądarka nie została zainicjowana. Spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoAuthDialog.py" line="764" />
        <source>Could not read your CalTopo session.

Make sure you are signed in to CalTopo in this window and have opened your map, then click 'I'm Logged In - Export Data' again.</source>
        <translation>Nie udało się odczytać sesji CalTopo.

Upewnij się, że zalogowano się do CalTopo w tym oknie i otwarto mapę, a następnie kliknij ponownie 'Zalogowano — eksportuj dane'.</translation>
    </message>
</context>
<context>
    <name>CalTopoCredentialDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="33" />
        <source>CalTopo API Credentials</source>
        <translation>Poświadczenia CalTopo API</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="54" />
        <source>Enter new credential secret...</source>
        <translation>Wprowadź nowy sekret poświadczeń...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="76" />
        <source>CalTopo Team API Credentials</source>
        <translation>Poświadczenia CalTopo Team API</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="85" />
        <source>Enter your CalTopo Team API credentials.
These can be found in the Team Admin page under Service Accounts.</source>
        <translation>Wprowadź dane uwierzytelniające API zespołu CalTopo.
Można je znaleźć na stronie Team Admin w sekcji Service Accounts.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="97" />
        <source>How to get your API credentials</source>
        <translation>Jak uzyskać dane uwierzytelniające API</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="101" />
        <source>Opens CalTopo API documentation in your browser</source>
        <translation>Otwiera dokumentację API CalTopo w przeglądarce</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="107" />
        <source>Change credentials</source>
        <translation>Zmień poświadczenia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="114" />
        <source>Team ID:</source>
        <translation>ID zespołu:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="116" />
        <source>6-digit alphanumeric Team ID</source>
        <translation>6-znakowy alfanumeryczny identyfikator zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="123" />
        <source>Credential ID:</source>
        <translation>Identyfikator poświadczeń:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="125" />
        <source>Credential ID</source>
        <translation>Identyfikator poświadczeń</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="132" />
        <source>Credential Secret:</source>
        <translation>Sekret poświadczeń:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="134" />
        <source>Credential Secret (will be encrypted)</source>
        <translation>Sekret poświadczeń (zostanie zaszyfrowany)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="146" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="344" />
        <source>Test Credentials</source>
        <translation>Testuj dane uwierzytelniające</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="148" />
        <source>Test the credentials by calling the CalTopo API</source>
        <translation>Przetestuj dane uwierzytelniające, wywołując API CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="150" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="154" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="204" />
        <source>Enter credential secret...</source>
        <translation>Wprowadź sekret poświadczeń...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="226" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="230" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="234" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="286" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="290" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="294" />
        <source>Invalid Input</source>
        <translation>Nieprawidłowe dane wejściowe</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="226" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="286" />
        <source>Please enter a Team ID.</source>
        <translation>Wprowadź identyfikator zespołu (Team ID).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="230" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="290" />
        <source>Please enter a Credential ID.</source>
        <translation>Wprowadź identyfikator poświadczeń (Credential ID).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="234" />
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="294" />
        <source>Please enter a Credential Secret.</source>
        <translation>Wprowadź klucz tajny poświadczeń (Credential Secret).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="261" />
        <source>Invalid Credential Secret</source>
        <translation>Nieprawidłowy klucz uwierzytelniający (Secret)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="263" />
        <source>The Credential Secret cannot be used to sign a CalTopo request.

Copy it exactly as shown on the CalTopo Team Admin page under Service Accounts - it is a long base64 string, not the Credential ID or the Team ID.

Details: {error}</source>
        <translation>Credential Secret nie może zostać użyty do podpisania żądania CalTopo.

Skopiuj go dokładnie tak, jak pokazano na stronie CalTopo Team Admin w sekcji Service Accounts — jest to długi ciąg base64, a nie Credential ID ani Team ID.

Szczegóły: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="302" />
        <source>Testing...</source>
        <translation>Testowanie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="317" />
        <source>Credentials Valid</source>
        <translation>Poświadczenia prawidłowe</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="318" />
        <source>The credentials are valid and successfully authenticated with CalTopo API.</source>
        <translation>Dane uwierzytelniające są poprawne i pomyślnie uwierzytelniono w API CalTopo.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="323" />
        <source>Credentials Invalid</source>
        <translation>Poświadczenia nieprawidłowe</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="325" />
        <source>The credentials failed to authenticate with CalTopo API.

Please check:
• Team ID is correct
• Credential ID is correct
• Credential Secret is correct (copy it exactly as shown)
• Your service account has the required permissions</source>
        <translation>Uwierzytelnienie danych w API CalTopo nie powiodło się.

Sprawdź:
• Czy Team ID jest poprawny
• Czy Credential ID jest poprawny
• Czy Credential Secret jest poprawny (skopiuj go dokładnie tak, jak pokazano)
• Czy Twoje konto serwisowe ma wymagane uprawnienia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="336" />
        <source>Test Error</source>
        <translation>Błąd testu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoCredentialDialog.py" line="337" />
        <source>An error occurred while testing credentials:

{error}</source>
        <translation>Wystąpił błąd podczas testowania poświadczeń:

{error}</translation>
    </message>
</context>
<context>
    <name>CalTopoExportController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="487" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1292" />
        <source>Offline Mode Enabled</source>
        <translation>Tryb offline włączony</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="489" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1294" />
        <source>Offline Only is turned on in Preferences:

• Map tiles will not be retrieved.
• CalTopo integration is disabled.

Turn off Offline Only to export to CalTopo.</source>
        <translation>Opcja „Tylko offline” jest włączona w Preferencjach:

• Kafle mapy nie będą pobierane.
• Integracja z CalTopo jest wyłączona.

Wyłącz opcję „Tylko offline”, aby wyeksportować dane do CalTopo.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="500" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1305" />
        <source>Nothing Selected</source>
        <translation>Nic nie wybrano</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="502" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1307" />
        <source>Select at least one data type (flagged AOIs, drone/image locations, or coverage area) to export.</source>
        <translation>Wybierz co najmniej jeden typ danych (oznaczone AOI, pozycje drona/obrazów lub obszar pokrycia) do eksportu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="510" />
        <source>Preparing Export Data</source>
        <translation>Przygotowywanie danych do eksportu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="513" />
        <source>Preparing data for export...</source>
        <translation>Przygotowywanie danych do eksportu...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="514" />
        <source>Processing images and AOIs...</source>
        <translation>Przetwarzanie obrazów i AOI...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="559" />
        <source>Preparation Error</source>
        <translation>Błąd przygotowania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="561" />
        <source>An error occurred while preparing export data:

{error}</source>
        <translation>Wystąpił błąd podczas przygotowywania danych do eksportu:

{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="570" />
        <source>flagged AOIs</source>
        <translation>oznaczone AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="572" />
        <source>image locations</source>
        <translation>lokalizacje obrazów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="574" />
        <source>coverage area</source>
        <translation>obszar pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="578" />
        <source>No flagged AOIs, geotagged image locations, or coverage areas are available.
Flag some AOIs with the 'F' key or ensure your images have GPS metadata.</source>
        <translation>Brak oflagowanych AOI, geoznakowanych lokalizacji zdjęć lub obszarów pokrycia.
Oflaguj wybrane AOI klawiszem „F” lub upewnij się, że zdjęcia zawierają metadane GPS.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="584" />
        <source>Found {count} flagged AOI(s), but could not extract GPS coordinates.

This usually means:
• The images don't have GPS data in their EXIF metadata
• The image files have been moved or renamed

Please ensure your images have GPS coordinates embedded.</source>
        <translation>Znaleziono {count} oznaczonych AOI, ale nie udało się wyodrębnić współrzędnych GPS.

Zazwyczaj oznacza to, że:
• Zdjęcia nie posiadają danych GPS w metadanych EXIF
• Pliki zdjęć zostały przeniesione lub zmieniono ich nazwy

Upewnij się, że zdjęcia mają zapisane współrzędne GPS.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="592" />
        <source>No geotagged drone/image locations were found.
Ensure your images contain GPS metadata and try again.</source>
        <translation>Nie znaleziono geoznakowanych lokalizacji drona/zdjęć.
Upewnij się, że zdjęcia zawierają metadane GPS i spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="597" />
        <source>No coverage area polygons could be calculated.

This usually means:
• The images don't have GPS data in their EXIF metadata
• The images are not nadir (gimbal pitch must be between -85° and -95°)
• GSD (ground sample distance) could not be calculated

Please ensure your images have GPS coordinates and are nadir shots.</source>
        <translation>Nie udało się obliczyć wielokątów obszaru pokrycia.

Zazwyczaj oznacza to, że:
• Zdjęcia nie mają danych GPS w metadanych EXIF
• Zdjęcia nie są wykonane w pozycji pionowej nadir (pochylenie gimbala musi wynosić od -85° do -95°)
• Nie udało się obliczyć rozdzielczości terenowej (GSD)

Upewnij się, że zdjęcia mają współrzędne GPS i są ujęciami w dół (nadir).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="606" />
        <source>No {types} are available to export.</source>
        <translation>Brak dostępnych {types} do wyeksportowania.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="611" />
        <source>Nothing to Export</source>
        <translation>Brak danych do wyeksportowania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="636" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="679" />
        <source>No Map Selected</source>
        <translation>Nie wybrano mapy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="638" />
        <source>Please navigate to a CalTopo map before clicking 'I'm Logged In'.

The map URL should look like:
https://caltopo.com/map.html#...&amp;id=ABC123</source>
        <translation>Przejdź do mapy CalTopo przed kliknięciem „Zalogowano”.

Adres URL mapy powinien wyglądać następująco:
https://caltopo.com/map.html#...&amp;id=ABC123</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="681" />
        <source>No CalTopo map was selected, so there was nothing to export to.

Open your map in the CalTopo window before clicking 'I'm Logged In - Export Data'.</source>
        <translation>Nie wybrano mapy CalTopo, więc nie było dokąd wyeksportować danych.

Otwórz swoją mapę w oknie CalTopo przed kliknięciem „Jestem zalogowany - Eksportuj dane”.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1607" />
        <source>Nothing could be exported to CalTopo.

The reason was written to the log (adiat_logs.txt) and the console.</source>
        <translation>Nic nie zostało wyeksportowane do CalTopo.

Powód został zapisany w dzienniku (adiat_logs.txt) oraz w konsoli.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1616" />
        <source>Photos uploaded: {uploaded} of {total}.</source>
        <translation>Przesłane zdjęcia: {uploaded} z {total}.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1624" />
        <source>Successfully exported all {total} item(s) to CalTopo.

The items should now be visible on your map.</source>
        <translation>Pomyślnie wyeksportowano wszystkie elementy ({total}) do CalTopo.

Elementy powinny być teraz widoczne na mapie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1633" />
        <source>Exported {created} of {total} item(s) to CalTopo.{photos}

Details for anything that failed were written to the log (adiat_logs.txt) and the console.</source>
        <translation>Wyeksportowano {created} z {total} elementów do CalTopo.{photos}

Szczegóły dotyczące błędów zostały zapisane w dzienniku (adiat_logs.txt) oraz w konsoli.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1622" />
        <source>Export Successful</source>
        <translation>Eksport zakończony powodzeniem</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1631" />
        <source>Partial Success</source>
        <translation>Częściowe powodzenie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1605" />
        <source>Export Failed</source>
        <translation>Eksport nie powiódł się</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="717" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1372" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1567" />
        <source>Export Error</source>
        <translation>Błąd eksportu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="719" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1569" />
        <source>An error occurred during CalTopo export:

{error}</source>
        <translation>Wystąpił błąd podczas eksportu do CalTopo:

{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1049" />
        <source>Coverage area: {sqkm:.3f} km² ({acres:.2f} acres)
Area in square meters: {sqm:.0f} m²
Number of corners: {count}</source>
        <translation>Obszar pokrycia: {sqkm:.3f} km² ({acres:.2f} akrów)
Powierzchnia w metrach kwadratowych: {sqm:.0f} m²
Liczba narożników: {count}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1529" />
        <source>Exporting to CalTopo</source>
        <translation>Eksportowanie do CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1260" />
        <source>Logged Out</source>
        <translation>Wylogowano</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1261" />
        <source>Successfully logged out from CalTopo.</source>
        <translation>Pomyślnie wylogowano z CalTopo.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1420" />
        <source>Loading CalTopo Maps</source>
        <translation>Wczytywanie map CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1423" />
        <source>Connecting to CalTopo...</source>
        <translation>Łączenie z CalTopo...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1424" />
        <source>Fetching account data and maps...</source>
        <translation>Pobieranie danych konta i map...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1479" />
        <source>Connection Error</source>
        <translation>Błąd połączenia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1481" />
        <source>An error occurred while connecting to CalTopo API:

{error}</source>
        <translation>Wystąpił błąd podczas łączenia z CalTopo API:

{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="694" />
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1484" />
        <source>Authentication Failed</source>
        <translation>Uwierzytelnianie nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="695" />
        <source>No CalTopo session cookies were captured. Please log in and try again.</source>
        <translation>Nie przechwycono plików cookie sesji CalTopo. Zaloguj się i spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1374" />
        <source>An error occurred during CalTopo API export:

{error}</source>
        <translation>Wystąpił błąd podczas eksportu przez CalTopo API:

{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1486" />
        <source>CalTopo did not accept these credentials.

The reason was written to the log (adiat_logs.txt) and the console.

Would you like to re-enter your Team ID, Credential ID and Credential Secret?</source>
        <translation>CalTopo nie zaakceptowało tych poświadczeń.

Przyczyna została zapisana w dzienniku (adiat_logs.txt) i na konsoli.

Czy chcesz ponownie wprowadzić identyfikator zespołu (Team ID), identyfikator poświadczenia (Credential ID) i sekret poświadczenia (Credential Secret)?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1532" />
        <source>Exporting to CalTopo...</source>
        <translation>Eksportowanie do CalTopo...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CalTopoExportController.py" line="1533" />
        <source>Preparing data and exporting...</source>
        <translation>Przygotowywanie danych i eksportowanie...</translation>
    </message>
</context>
<context>
    <name>CalTopoMethodDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="34" />
        <source>CalTopo Export Method</source>
        <translation>Metoda eksportu do CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="52" />
        <source>Select CalTopo Export Method</source>
        <translation>Wybierz metodę eksportu CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="61" />
        <source>Choose how you want to authenticate with CalTopo:</source>
        <translation>Wybierz sposób uwierzytelniania w CalTopo:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="68" />
        <source>Export Method</source>
        <translation>Metoda eksportu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="72" />
        <source>API (Recommended for CalTopo Team Account)</source>
        <translation>API (zalecane dla konta zespołowego CalTopo)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="75" />
        <source>Use CalTopo Team API with service account credentials.
Best for Teams accounts with service accounts configured.</source>
        <translation>Użyj CalTopo Team API z danymi uwierzytelniającymi konta serwisowego.
Najlepsze dla kont Teams ze skonfigurowanymi kontami serwisowymi.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="79" />
        <source>Browser Login</source>
        <translation>Logowanie przez przeglądarkę</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="81" />
        <source>Use browser-based authentication.
Log in through an embedded browser window.</source>
        <translation>Użyj uwierzytelniania w przeglądarce.
Zaloguj się przez osadzone okno przeglądarki.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="96" />
        <source>API method requires Team ID and Credential Secret from your
CalTopo Team Admin page. Browser method uses your regular login.</source>
        <translation>Metoda API wymaga identyfikatora zespołu (Team ID) i sekretu poświadczeń ze strony
administracyjnej CalTopo Team. Metoda przeglądarkowa korzysta ze standardowego logowania.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="109" />
        <source>Continue</source>
        <translation>Kontynuuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/CalTopoMethodDialog.py" line="113" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
<context>
    <name>CleanupTab</name>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="32" />
        <source>Temporal Voting</source>
        <translation>Głosowanie czasowe</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="35" />
        <source>Enable Temporal Voting (reduce flicker)</source>
        <translation>Włącz głosowanie czasowe (redukcja migotania)</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="38" />
        <source>Smooths detections across frames using temporal consistency.
Detections must appear in N out of M consecutive frames to be confirmed.
Significantly reduces flickering false positives.
Recommended: ON for all use cases (default).</source>
        <translation>Wygładza detekcje między klatkami przy użyciu spójności czasowej.
Detekcje muszą pojawić się w N z M kolejnych klatek, aby zostały potwierdzone.
Znacząco redukuje migoczące fałszywe alarmy.
Zalecane: WŁĄCZONE we wszystkich zastosowaniach (domyślnie).</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="48" />
        <source>Window Frames (M):</source>
        <translation>Klatki okna (M):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="53" />
        <source>Size of temporal voting window (2-30 frames).
Detections must appear in N out of M consecutive frames.
Larger values = longer memory, more stable, slower response to new objects.
Smaller values = shorter memory, faster response, less stable.
Recommended: 5 for 30fps (~167ms window), 7 for 60fps.</source>
        <translation>Rozmiar czasowego okna głosowania (2-30 klatek).
Detekcje muszą pojawić się w N z M kolejnych klatek.
Większe wartości = dłuższa pamięć, większa stabilność, wolniejsza reakcja na nowe obiekty.
Mniejsze wartości = krótsza pamięć, szybsza reakcja, mniejsza stabilność.
Zalecane: 5 dla 30 kl./s (okno ~167 ms), 7 dla 60 kl./s.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="61" />
        <source>Threshold (N of M):</source>
        <translation>Próg (N z M):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="66" />
        <source>Number of frames within window where detection must appear (N of M).
Higher values = more stringent, filters transient false positives.
Lower values = more lenient, faster response to new objects.
Must be &lt;= Window Frames.
Recommended: 3 out of 5 (detection in 60% of frames).</source>
        <translation>Liczba klatek w oknie, w których musi pojawić się detekcja (N z M).
Wyższe wartości = bardziej rygorystyczne, filtruje chwilowe fałszywe alarmy.
Niższe wartości = bardziej tolerancyjne, szybsza reakcja na nowe obiekty.
Musi być &lt;= Klatki okna.
Zalecane: 3 z 5 (detekcja w 60% klatek).</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="78" />
        <source>Detection Cleanup</source>
        <translation>Czyszczenie detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="82" />
        <source>Enable Aspect Ratio Filtering</source>
        <translation>Włącz filtrowanie proporcji boków</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="85" />
        <source>Filter out very thin or stretched detections based on width/height.
Useful for removing wires, long shadows, or other non-object shapes.
Most users can leave this OFF unless you see many long skinny false detections.</source>
        <translation>Odfiltruj bardzo wąskie lub rozciągnięte detekcje na podstawie proporcji szerokości do wysokości.
Przydatne do usuwania przewodów, długich cieni lub innych nienależących do obiektów kształtów.
Większość użytkowników może pozostawić tę opcję WYŁĄCZONĄ, chyba że pojawia się wiele długich i cienkich fałszywych detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="94" />
        <source>Min Ratio:</source>
        <translation>Min. współczynnik proporcji:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="100" />
        <source>Minimum width/height ratio to keep (0.1-10.0).
Lower values = allow taller, thinner detections.
Higher values = require detections to be more square.
Example: 0.2 = reject if height is more than 5x width.</source>
        <translation>Minimalny stosunek szerokości do wysokości do zachowania (0.1-10.0).
Niższe wartości = dopuszczanie wyższych, węższych detekcji.
Wyższe wartości = wymaganie, aby detekcje były bardziej kwadratowe.
Przykład: 0.2 = odrzucenie, jeśli wysokość jest ponad 5x większa niż szerokość.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="107" />
        <source>Max Ratio:</source>
        <translation>Maks. współczynnik proporcji:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="113" />
        <source>Maximum width/height ratio to keep (0.1-20.0).
Lower values = reject very wide, thin detections.
Higher values = allow wider objects such as vehicles or long equipment.</source>
        <translation>Maksymalny stosunek szerokości do wysokości do zachowania (0.1-20.0).
Niższe wartości = odrzucanie bardzo szerokich, płaskich detekcji.
Wyższe wartości = dopuszczanie szerszych obiektów, takich jak pojazdy czy podłużny sprzęt.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="122" />
        <source>Detection Clustering</source>
        <translation>Grupowanie detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="125" />
        <source>Enable Detection Clustering</source>
        <translation>Włącz grupowanie detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="128" />
        <source>Optionally merge nearby detections into a single, larger detection.
Useful when one object appears as many small adjacent detections.
Most users can leave this OFF unless objects look fragmented.</source>
        <translation>Opcjonalnie łącz pobliskie detekcje w jedną większą detekcję.
Przydatne, gdy jeden obiekt pojawia się jako wiele małych, przylegających detekcji.
Większość użytkowników może pozostawić tę opcję WYŁĄCZONĄ, chyba że obiekty wydają się pofragmentowane.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="137" />
        <source>Clustering Distance (px):</source>
        <translation>Odległość grupowania (px):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/CleanupTab.py" line="142" />
        <source>Maximum distance between detection centers to merge them (0-500 pixels).
Lower values = only merge very close detections.
Higher values = merge detections that are farther apart (may over-merge).</source>
        <translation>Maksymalna odległość między środkami detekcji do ich połączenia (0-500 pikseli).
Niższe wartości = łączenie tylko bardzo bliskich detekcji.
Wyższe wartości = łączenie detekcji bardziej oddalonych (może łączyć zbyt wiele).</translation>
    </message>
</context>
<context>
    <name>ClickableColorSwatch</name>
    <message>
        <location filename="../app/algorithms/images/ColorRange/views/ColorRowWidget.py" line="55" />
        <location filename="../app/algorithms/images/ColorRange/views/ColorRowWizardWidget.py" line="64" />
        <location filename="../app/algorithms/Shared/views/HSVColorRowWidget.py" line="83" />
        <source>RGB: ({r}, {g}, {b})
Click to change color</source>
        <translation>RGB: ({r}, {g}, {b})
Kliknij, aby zmienić kolor</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRowWizardWidget.py" line="71" />
        <location filename="../app/algorithms/Shared/views/HSVColorRowWizardWidget.py" line="71" />
        <source>HSV: ({h}, {s}, {v})
Click to change color</source>
        <translation>HSV: ({h}, {s}, {v})
Kliknij, aby zmienić kolor</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/HSVColorRowWidget.py" line="78" />
        <source>HSV: ({h}°, {s}%, {v}%)
RGB: ({r}, {g}, {b})
Click to change color</source>
        <translation>HSV: ({h}°, {s}%, {v}%)
RGB: ({r}, {g}, {b})
Kliknij, aby zmienić kolor</translation>
    </message>
</context>
<context>
    <name>ColorAnomalyAndMotionDetectionControlWidget</name>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="67" />
        <source>Color Anomaly</source>
        <translation>Anomalia barwna</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="68" />
        <source>Motion Detection</source>
        <translation>Detekcja ruchu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="69" />
        <source>Fusion</source>
        <translation>Fuzja</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="77" />
        <source>Input &amp;&amp; Processing</source>
        <translation>Dane wejściowe &amp;&amp; Przetwarzanie</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="78" />
        <source>Frame</source>
        <translation>Klatka</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="79" />
        <source>Rendering &amp;&amp; Cleanup</source>
        <translation>Renderowanie i czyszczenie</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="146" />
        <source>Enable Motion Detection</source>
        <translation>Włącz detekcję ruchu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="149" />
        <source>Turn ON to highlight moving objects in the scene.
Most users can leave all other settings at their defaults.
Works best for stationary or slow-moving cameras and can be combined
with Color-Based Anomaly Detection for more robust results.</source>
        <translation>WŁĄCZ, aby podświetlać poruszające się obiekty w kadrze.
Większość użytkowników może pozostawić pozostałe ustawienia domyślne.
Działa najlepiej dla kamer stacjonarnych lub wolno poruszających się i może być łączone
z detekcją anomalii barwnych w celu uzyskania dokładniejszych wyników.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="162" />
        <source>Algorithm</source>
        <translation>Algorytm</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="167" />
        <source>Type:</source>
        <translation>Typ:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="169" />
        <source>FRAME_DIFF</source>
        <translation>FRAME_DIFF</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="170" />
        <source>MOG2</source>
        <translation>MOG2</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="171" />
        <source>KNN</source>
        <translation>KNN</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="174" />
        <source>Motion detection algorithm (advanced setting):

• FRAME_DIFF – Fast and simple; very sensitive to any motion.
• MOG2 – Balanced and adaptive (recommended for most scenes).
• KNN – More robust to noise and complex backgrounds.

If you are unsure, leave this set to MOG2.</source>
        <translation>Algorytm detekcji ruchu (ustawienie zaawansowane):

• FRAME_DIFF – Szybki i prosty; bardzo czuły na każdy ruch.
• MOG2 – Zrównoważony i adaptacyjny (zalecany dla większości scen).
• KNN – Bardziej odporny na szum i złożone tło.

Jeśli nie masz pewności, pozostaw ustawienie MOG2.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="185" />
        <source>Detection Parameters</source>
        <translation>Parametry detekcji</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="191" />
        <source>Motion Threshold:</source>
        <translation>Próg ruchu:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="196" />
        <source>Minimum pixel intensity change to consider as motion (1-255).
Lower values = more sensitive, detects subtle motion, more false positives.
Higher values = less sensitive, only strong motion, fewer false positives.
Recommended: 10 for general use, 5 for subtle motion, 15-20 for high contrast scenes.</source>
        <translation>Minimalna zmiana intensywności piksela uznawana za ruch (1-255).
Niższe wartości = większa czułość, wykrywa subtelny ruch, więcej fałszywych alarmów.
Wyższe wartości = mniejsza czułość, tylko wyraźny ruch, mniej fałszywych alarmów.
Zalecane: 10 do ogólnego użytku, 5 dla subtelnego ruchu, 15-20 dla scen o wysokim kontraście.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="204" />
        <source>Blur Kernel (odd):</source>
        <translation>Jądro rozmycia (nieparzyste):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="210" />
        <source>Gaussian blur kernel size (must be odd: 1, 3, 5, 7, etc.).
Smooths the frame before motion detection to reduce noise.
Larger values = more smoothing, less noise, less detail.
Smaller values = less smoothing, more detail, more noise.
Recommended: 5 for general use, 1 for no blur, 7-9 for noisy videos.</source>
        <translation>Rozmiar jądra rozmycia Gaussa (musi być nieparzysty: 1, 3, 5, 7 itd.).
Wygładza klatkę przed detekcją ruchu w celu redukcji szumów.
Wyższe wartości = większe wygładzenie, mniej szumów, mniej szczegółów.
Niższe wartości = mniejsze wygładzenie, więcej szczegółów, więcej szumów.
Zalecane: 5 do ogólnego użytku, 1 bez rozmycia, 7–9 dla zaszumionych wideo.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="219" />
        <source>Morphology Kernel:</source>
        <translation>Jądro morfologii:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="225" />
        <source>Morphological operation kernel size (odd numbers: 1, 3, 5, etc.).
Removes small noise and fills holes in detections.
Larger values = remove more noise, merge nearby detections.
Smaller values = preserve detail, keep detections separate.
Recommended: 3 for general use, 1 for precise edges, 5-7 for noisy videos.</source>
        <translation>Rozmiar jądra operacji morfologicznych (liczby nieparzyste: 1, 3, 5 itd.).
Usuwa drobny szum i wypełnia dziury w detekcjach.
Większe wartości = usunięcie większej ilości szumu, łączenie bliskich detekcji.
Mniejsze wartości = zachowanie szczegółów, utrzymanie detekcji oddzielnie.
Zalecane: 3 do ogólnego użytku, 1 dla precyzyjnych krawędzi, 5-7 dla zaszumionych wideo.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="236" />
        <source>Persistence Filter</source>
        <translation>Filtr trwałości</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="241" />
        <source>Window Frames (M):</source>
        <translation>Klatki okna (M):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="246" />
        <source>Size of temporal window for persistence filtering (2-30 frames).
Motion must appear in N out of M consecutive frames to be confirmed.
Larger values = longer memory, more stable, slower response.
Smaller values = shorter memory, faster response, more flicker.
Recommended: 3 for 30fps video (100ms window), 5 for 60fps.</source>
        <translation>Rozmiar okna czasowego dla filtru trwałości (2-30 klatek).
Ruch musi pojawić się w N z M kolejnych klatek, aby został potwierdzony.
Większe wartości = dłuższa pamięć, większa stabilność, wolniejsza reakcja.
Mniejsze wartości = krótsza pamięć, szybsza reakcja, większe migotanie.
Zalecane: 3 dla wideo 30 kl./s (okno 100 ms), 5 dla 60 kl./s.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="254" />
        <source>Threshold (N of M):</source>
        <translation>Próg (N z M):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="259" />
        <source>Number of frames within window where motion must appear (N of M).
Higher values = more stringent, filters flickering false positives.
Lower values = more lenient, detects brief/intermittent motion.
Must be ≤ Window Frames.
Recommended: 2 (motion in 2 of last 3 frames).</source>
        <translation>Liczba klatek w oknie, w których musi pojawić się ruch (N z M).
Wyższe wartości = bardziej rygorystyczne, filtruje migoczące fałszywe alarmy.
Niższe wartości = bardziej tolerancyjne, wykrywa krótki/przerywany ruch.
Musi być ≤ Klatki okna.
Zalecane: 2 (ruch w 2 z ostatnich 3 klatek).</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="270" />
        <source>Background Subtraction (MOG2/KNN)</source>
        <translation>Odejmowanie tła (MOG2/KNN)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="275" />
        <source>History Frames:</source>
        <translation>Klatki historii:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="280" />
        <source>Number of frames to learn background model (10-500).
Only applies to MOG2 and KNN algorithms.
Longer history = adapts slower to lighting changes, more stable.
Shorter history = adapts faster, less stable.
Recommended: 50 (~1.7 sec at 30fps) for general use.</source>
        <translation>Liczba klatek do nauki modelu tła (10-500).
Dotyczy tylko algorytmów MOG2 i KNN.
Dłuższa historia = wolniejsza adaptacja do zmian oświetlenia, większa stabilność.
Krótsza historia = szybsza adaptacja, mniejsza stabilność.
Zalecane: 50 (~1,7 s przy 30 kl./s) do ogólnego użytku.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="288" />
        <source>Variance Threshold:</source>
        <translation>Próg wariancji:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="293" />
        <source>Variance threshold for background/foreground classification (1.0-100.0).
Only applies to MOG2 and KNN algorithms.
Lower values = more sensitive, detects subtle changes, more false positives.
Higher values = less sensitive, only strong foreground objects.
Recommended: 10.0 for indoor, 15-20 for outdoor with varying lighting.</source>
        <translation>Próg wariancji do klasyfikacji tło/pierwszy plan (1.0-100.0).
Dotyczy tylko algorytmów MOG2 i KNN.
Niższe wartości = większa czułość, wykrywa subtelne zmiany, więcej fałszywych alarmów.
Wyższe wartości = mniejsza czułość, tylko wyraźne obiekty pierwszego planu.
Zalecane: 10.0 wewnątrz, 15-20 na zewnątrz przy zmiennym oświetleniu.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="301" />
        <source>Detect Shadows (slower)</source>
        <translation>Wykrywaj cienie (wolniej)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="303" />
        <source>Enables shadow detection in MOG2 background subtractor.
Helps distinguish shadows from actual objects (reduces false positives).
Adds ~10-20% processing overhead.
Recommended: ON for outdoor scenes with strong shadows, OFF for speed.</source>
        <translation>Włącza wykrywanie cieni w module odejmowania tła MOG2.
Pomaga odróżnić cienie od rzeczywistych obiektów (zmniejsza liczbę fałszywych alarmów).
Dodaje ~10–20% narzutu przetwarzania.
Zalecane: WŁĄCZONE dla scen plenerowych z silnymi cieniami, WYŁĄCZONE dla szybkości.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="313" />
        <source>Object Size Filter</source>
        <translation>Filtr wielkości obiektu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="318" />
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="454" />
        <source>Min Object Area (px):</source>
        <translation>Min. powierzchnia obiektu (px):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="323" />
        <source>Minimum detection area in pixels (1-100000).
Filters out very small detections such as noise, insects, or raindrops.
Lower values = detect smaller objects (more noise).
Higher values = only larger objects (less noise).
Recommended: 5-10 for person-sized motion, 50-100 for vehicles.</source>
        <translation>Minimalna powierzchnia detekcji w pikselach (1-100000).
Odfiltrowuje bardzo małe detekcje, takie jak szum, owady czy krople deszczu.
Niższe wartości = wykrywanie mniejszych obiektów (więcej szumu).
Wyższe wartości = tylko większe obiekty (mniej szumu).
Zalecane: 5-10 dla ruchu o wielkości człowieka, 50-100 dla pojazdów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="331" />
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="467" />
        <source>Max Object Area (px):</source>
        <translation>Maks. powierzchnia obiektu (px):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="336" />
        <source>Maximum detection area in pixels (10-1000000).
Filters out very large regions such as full-frame lighting changes or giant shadows.
Lower values = only small/medium objects.
Higher values = allow large objects.
Recommended: 1000 for people, 10000 for vehicles, higher for very large objects.</source>
        <translation>Maksymalna powierzchnia detekcji w pikselach (10-1000000).
Odfiltrowuje bardzo duże obszary, takie jak zmiany oświetlenia całego kadru lub potężne cienie.
Niższe wartości = tylko małe/średnie obiekty.
Wyższe wartości = dopuszczanie dużych obiektów.
Zalecane: 1000 dla ludzi, 10000 dla pojazdów, wyższe dla bardzo dużych obiektów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="347" />
        <source>Camera Movement Detection</source>
        <translation>Wykrywanie ruchu kamery</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="350" />
        <source>Pause on Camera Movement</source>
        <translation>Wstrzymaj przy ruchu kamery</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="353" />
        <source>Automatically pauses motion detection when camera is moving/panning.
Prevents false positives caused by camera movement (entire scene appears to move).
Detects camera movement by measuring percentage of frame with motion.
Recommended: ON for handheld/drone footage, OFF for stationary tripod cameras.</source>
        <translation>Automatycznie wstrzymuje wykrywanie ruchu, gdy kamera się porusza/obraca.
Zapobiega fałszywym alarmom wywołanym ruchem kamery (gdy cała scena wydaje się poruszać).
Wykrywa ruch kamery, mierząc procent klatki objęty ruchem.
Zalecane: WŁ. dla materiałów z drona/ręki, WYŁ. dla nieruchomych kamer na statywie.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="361" />
        <source>Threshold:</source>
        <translation>Próg:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="366" />
        <source>Percentage of frame with motion to consider as camera movement (1-100%).
If more than this % of pixels show motion, pause detection.
Lower values = detect camera movement sooner (more pauses).
Higher values = tolerate more motion before pausing (fewer pauses).
Recommended: 15% for drone/handheld, 30% for shaky tripod.</source>
        <translation>Procent klatki z ruchem uznawany za ruch kamery (1-100%).
Jeśli ruch wykazuje więcej niż ten % pikseli, detekcja zostanie wstrzymana.
Niższe wartości = wcześniejsze wykrywanie ruchu kamery (więcej wstrzymań).
Wyższe wartości = większa tolerancja ruchu przed wstrzymaniem (mniej wstrzymań).
Zalecane: 15% dla drona/z ręki, 30% dla niestabilnego statywu.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="380" />
        <source>Show Advanced Motion Settings</source>
        <translation>Pokaż zaawansowane ustawienia ruchu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="383" />
        <source>Advanced users can expand this to adjust the motion algorithm
and detailed thresholds (sensitivity, filters, background model).
If you are unsure, leave this unchecked and use the defaults.</source>
        <translation>Zaawansowani użytkownicy mogą to rozwinąć, aby dostosować algorytm ruchu
i szczegółowe progi (czułość, filtry, model tła).
Jeśli nie masz pewności, pozostaw to niezaznaczone i użyj ustawień domyślnych.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="402" />
        <source>Enable Color-Based Anomaly Detection</source>
        <translation>Włącz detekcję anomalii opartą na kolorze</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="405" />
        <source>Detects pixels whose colors are statistically rare in the frame.
Conceptually similar to MRMap's rarity-based detection for images.
Works well for: bright colored clothing, vehicles, equipment in natural scenes.
Can be combined with Motion Detection for more robust detection.</source>
        <translation>Wykrywa piksele, których kolory są statystycznie rzadkie w klatce.
Koncepcyjnie zbliżone do opartej na rzadkości detekcji obrazów w MRMap.
Sprawdza się przy: jaskrawej odzieży, pojazdach, sprzęcie w naturalnym otoczeniu.
Można łączyć z detekcją ruchu w celu uzyskania bardziej niezawodnych wyników.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="413" />
        <source>Color Rarity Settings</source>
        <translation>Ustawienia rzadkości koloru</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="418" />
        <source>Color Resolution (bins):</source>
        <translation>Rozdzielczość kolorów (przedziały):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="424" />
        <source>Controls how finely colors are grouped into histogram bins (3-8 bits).
Analogous to MRMap's color binning.
Lower values (3-4) = fewer bins → faster, more grouping, fewer but stronger detections.
Higher values (6-8) = more bins → slower, less grouping, more but weaker/smaller detections.
Recommended: 4-5 for a balanced number of detections; use lower for very clean results,
and higher only when you need to pull out very subtle color differences.</source>
        <translation>Określa dokładność grupowania kolorów w przedziały histogramu (3–8 bitów).
Odpowiednik podziału kolorów na przedziały w MRMap.
Niższe wartości (3–4) = mniej przedziałów → szybsze działanie, większe grupowanie, mniej, ale silniejszych detekcji.
Wyższe wartości (6–8) = więcej przedziałów → wolniejsze działanie, mniejsze grupowanie, więcej, ale słabszych/mniejszych detekcji.
Zalecane: 4–5 dla zrównoważonej liczby detekcji; wybierz niższą wartość dla bardzo czystych wyników,
a wyższą tylko wtedy, gdy musisz wyodrębnić bardzo subtelne różnice kolorystyczne.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="432" />
        <source>4 bits</source>
        <translation>4 bity</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="436" />
        <source>Rarity Threshold (% of colors):</source>
        <translation>Próg rzadkości (% kolorów):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="442" />
        <source>Sensitivity threshold for how rare a color must be to be flagged (0-100%).
Computed from the distribution of color-bin counts in the frame, similar in role
to MRMap's detection threshold.
Lower values (10-20%) = stricter: only very rare colors (fewer detections).
Medium values (25-40%) = balanced (recommended for general use).
Higher values (40-60%) = more sensitive: includes more common colors (more detections).</source>
        <translation>Próg czułości określający, jak rzadki musi być kolor, aby został oznaczony (0-100%).
Obliczany na podstawie rozkładu liczebności koszyków kolorów w klatce, o roli zbliżonej
do progu detekcji MRMap.
Niższe wartości (10-20%) = bardziej rygorystyczne: tylko bardzo rzadkie kolory (mniej detekcji).
Średnie wartości (25-40%) = zrównoważone (zalecane do ogólnego użytku).
Wyższe wartości (40-60%) = większa czułość: obejmuje powszechniejsze kolory (więcej detekcji).</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="459" />
        <source>Minimum area in pixels for a color anomaly to be treated as an object of interest.
Conceptually matches MRMap's minimum AOI area.
Lower values = detect smaller colored objects (more noise).
Higher values = only larger colored regions (less noise).
Recommended: 15 for person-sized targets, 50+ for vehicles or large objects.</source>
        <translation>Minimalna powierzchnia w pikselach, aby anomalia koloru była traktowana jako obiekt zainteresowania.
Koncepcyjnie odpowiada minimalnej powierzchni AOI w MRMap.
Niższe wartości = wykrywanie mniejszych kolorowych obiektów (więcej szumu).
Wyższe wartości = tylko większe obszary barwne (mniej szumu).
Zalecane: 15 dla celów wielkości człowieka, 50+ dla pojazdów lub dużych obiektów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="472" />
        <source>Maximum area in pixels for a color anomaly to be treated as an object of interest.
Conceptually matches MRMap's maximum AOI area.
Lower values = only detect smaller colored objects.
Higher values = allow larger colored regions.
Recommended: 50000 for general use, 10000 for small-object-only searches.</source>
        <translation>Maksymalna powierzchnia w pikselach, aby anomalia koloru była traktowana jako obiekt zainteresowania.
Koncepcyjnie odpowiada maksymalnej powierzchni AOI w MRMap.
Niższe wartości = wykrywanie tylko mniejszych kolorowych obiektów.
Wyższe wartości = dopuszczanie większych obszarów barwnych.
Zalecane: 50000 do ogólnego użytku, 10000 do poszukiwań wyłącznie małych obiektów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="480" />
        <source>Blob Detection Method:</source>
        <translation>Metoda wykrywania plam (blobów):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="482" />
        <source>Find Contours</source>
        <translation>Znajdź kontury</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="483" />
        <source>Connected Components</source>
        <translation>Spójne składowe</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="486" />
        <source>Method for extracting blob regions from the detection mask:

Find Contours: Traditional OpenCV contour detection (default).
  Better for irregular shapes, provides detailed contour outlines.

Connected Components: Uses cv2.connectedComponentsWithStats.
  Provides direct blob statistics in a single pass.</source>
        <translation>Metoda wyodrębniania obszarów plam (blob) z maski detekcji:

Find Contours: Tradycyjne wykrywanie konturów OpenCV (domyślne).
  Lepsze dla nieregularnych kształtów, zapewnia szczegółowe obrysy konturów.

Connected Components: Używa cv2.connectedComponentsWithStats.
  Zapewnia bezpośrednie statystyki plam w pojedynczym przebiegu.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="497" />
        <source>Color Space (Lighting Invariance)</source>
        <translation>Przestrzeń barw (niezmienniczość oświetlenia)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="502" />
        <source>Color Space:</source>
        <translation>Przestrzeń barw:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="504" />
        <source>RGB</source>
        <translation>RGB</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="505" />
        <source>HSV</source>
        <translation>HSV</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="506" />
        <source>LAB</source>
        <translation>LAB</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="509" />
        <source>Color space for histogram-based anomaly detection:

RGB: Uses all 3 color channels. Fast, but sensitive to lighting.
  A red shirt in shadow may not match a red shirt in sunlight.

HSV (Hue-based): Uses only Hue channel - lighting invariant.
  Red stays red regardless of brightness. Good for colored objects.
  Filters out grays/whites where hue is undefined.

LAB (a,b chromaticity): Uses a,b channels - lighting invariant, perceptually uniform.
  No discontinuity at red (unlike HSV). Best for search &amp; rescue.
  Filters out neutral grays where a,b are near zero.</source>
        <translation>Przestrzeń barw do wykrywania anomalii na podstawie histogramu:

RGB: Wykorzystuje wszystkie 3 kanały barwne. Szybka, ale wrażliwa na oświetlenie.
  Czerwona koszula w cieniu może nie pasować do czerwonej koszuli w słońcu.

HSV (oparta na odcieniu): Wykorzystuje tylko kanał odcienia (Hue) — niezmienna względem oświetlenia.
  Czerwień pozostaje czerwienią niezależnie od jasności. Dobra dla obiektów kolorowych.
  Odfiltrowuje szarości/biele, gdzie odcień jest niezdefiniowany.

LAB (chromatyczność a,b): Wykorzystuje kanały a,b — niezmienna względem oświetlenia, percepcyjnie jednolita.
  Brak nieciągłości w czerwieni (w przeciwieństwie do HSV). Najlepsza do poszukiwań i ratownictwa (SAR).
  Odfiltrowuje neutralne szarości, w których a,b są bliskie zera.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="522" />
        <source>HSV Min Saturation:</source>
        <translation>Minimalne nasycenie HSV:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="529" />
        <source>Minimum saturation for HSV mode (0-255).
Pixels below this saturation are ignored (grays, whites, blacks).
These have undefined/noisy hue values.
Lower = include more desaturated colors (may add noise).
Higher = only vivid colors (may miss faded/shadowed objects).
Recommended: 30-50 for general use.</source>
        <translation>Minimalne nasycenie dla trybu HSV (0-255).
Piksele poniżej tego nasycenia są ignorowane (szarości, biele, czernie).
Mają one niezdefiniowane/zaszumione wartości odcienia.
Niższe = uwzględnia bardziej odbarwione kolory (może dodać szum).
Wyższe = tylko żywe kolory (może pominąć wyblakłe/zacienione obiekty).
Zalecane: 30-50 do ogólnego użytku.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="542" />
        <source>LAB Min Chroma:</source>
        <translation>LAB Min. chrominancja:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="549" />
        <source>Minimum chroma (color intensity) for LAB mode (0-128).
Chroma = distance from neutral gray in a,b plane.
Pixels below this are ignored (near-neutral grays).
Lower = include more muted colors.
Higher = only vivid, saturated colors.
Recommended: 10-20 for general use.</source>
        <translation>Minimalna chrominancja (intensywność koloru) dla trybu LAB (0-128).
Chroma = odległość od neutralnej szarości na płaszczyźnie a,b.
Piksele poniżej tej wartości są ignorowane (bliskie neutralnym szarościom).
Niższe = uwzględnia bardziej stonowane kolory.
Wyższe = tylko żywe, nasycone kolory.
Zalecane: 10-20 do ogólnego użytku.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="567" />
        <source>Color Match Expansion</source>
        <translation>Rozszerzenie dopasowania koloru</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="570" />
        <source>Allow Similar Colors (Hue Expansion)</source>
        <translation>Zezwalaj na podobne kolory (rozszerzenie odcienia)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="573" />
        <source>Lets the detector treat similar colors as the same object.
For example, a red jacket that looks slightly orange in some frames will still be grouped together.
Turn this OFF if you only care about one very specific color shade.
Turn this ON if you want a whole family of colors (e.g., any warm reds/oranges).</source>
        <translation>Pozwala detektorowi traktować podobne kolory jako ten sam obiekt.
Na przykład czerwona kurtka, która w niektórych klatkach wydaje się lekko pomarańczowa, nadal zostanie zgrupowana.
Wyłącz tę opcję (OFF), jeśli zależy Ci tylko na jednym, bardzo konkretnym odcieniu.
Włącz tę opcję (ON), jeśli szukasz całej grupy barw (np. dowolnych ciepłych czerwieni/pomarańczy).</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="581" />
        <source>Color Match Range:</source>
        <translation>Zakres dopasowania koloru:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="586" />
        <source>How wide to stretch the color match around each detected color.
Smaller values = stay very close to the original color (more specific).
Larger values = include a wider range of similar colors (more forgiving).
Recommended: low values for precise colors, higher values when lighting or camera color shifts a lot.</source>
        <translation>Jak szeroko rozszerzyć dopasowanie barwy wokół każdego wykrytego koloru.
Mniejsze wartości = pozostawanie bardzo blisko oryginalnego koloru (większa precyzja).
Większe wartości = uwzględnienie szerszego zakresu podobnych kolorów (większa tolerancja).
Zalecane: niskie wartości dla precyzyjnych barw, wyższe wartości przy dużych zmianach oświetlenia lub balansu bieli.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="592" />
        <source>±5 (~10°)</source>
        <translation>±5 (~10°)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="599" />
        <source>Color Exclusion</source>
        <translation>Wykluczanie kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="602" />
        <source>Enable Color Exclusion</source>
        <translation>Włącz wykluczanie kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="605" />
        <source>Exclude specific background colors from color anomaly detection.
Useful for ignoring dominant scene colors such as grass, sky, or buildings.
Click on the color wheel below to choose colors to ignore.
Selected colors are highlighted with a dark border.</source>
        <translation>Wyklucz określone kolory tła z detekcji anomalii koloru.
Przydatne do ignorowania dominujących kolorów sceny, takich jak trawa, niebo czy budynki.
Kliknij na koło kolorów poniżej, aby wybrać kolory do ignorowania.
Wybrane kolory są wyróżnione ciemną obwódką.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="613" />
        <source>Click on color wheel to exclude colors (20° steps, 0-360°):</source>
        <translation>Kliknij na koło barw, aby wykluczyć kolory (kroki co 20°, 0-360°):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="618" />
        <source>Click on any color segment to toggle exclusion on/off.
Segments represent broad color ranges (e.g., blues, greens, reds).
Use this to teach the system which background colors to ignore.</source>
        <translation>Kliknij dowolny segment koloru, aby włączyć/wyłączyć wykluczenie.
Segmenty reprezentują szerokie zakresy kolorów (np. błękity, zielenie, czerwienie).
Użyj tego, aby nauczyć system, które kolory tła ma ignorować.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="635" />
        <source>Detection Fusion</source>
        <translation>Fuzja detekcji</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="638" />
        <source>Enable Fusion (when both motion and color enabled)</source>
        <translation>Włącz fuzję (gdy włączony jest ruch i kolor)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="641" />
        <source>Combines motion and color detections when both are enabled.
Only active when both Motion and Color detection are ON.
Different modes control how detections are merged.
Recommended: ON for robust multi-modal detection.</source>
        <translation>Łączy wykrycia ruchu i kolorów, gdy oba są włączone.
Aktywne tylko wtedy, gdy włączone jest zarówno wykrywanie ruchu, jak i kolorów.
Różne tryby sterują sposobem scalania detekcji.
Zalecane: WŁ. dla niezawodnej detekcji wielomodalnej.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="649" />
        <source>Fusion Mode:</source>
        <translation>Tryb fuzji:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="651" />
        <source>UNION</source>
        <translation>UNION</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="652" />
        <source>INTERSECTION</source>
        <translation>INTERSECTION</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="653" />
        <source>COLOR_PRIORITY</source>
        <translation>PRIORYTET_KOLORU</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="654" />
        <source>MOTION_PRIORITY</source>
        <translation>MOTION_PRIORITY</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="657" />
        <source>How to combine motion and color detections:

• UNION: Show all detections from both (most detections).
  Use for: Maximum coverage, don't miss anything.

• INTERSECTION: Only show detections found by both (fewest false positives).
  Use for: High confidence, reduce false positives.

• COLOR_PRIORITY: Show color detections + motion detections that match color.
  Use for: Trust color more (e.g., bright colored objects).

• MOTION_PRIORITY: Show motion detections + color detections that match motion.
  Use for: Trust motion more (e.g., moving camouflaged objects).</source>
        <translation>Jak łączyć detekcje ruchu i koloru:

• UNION: Pokaż wszystkie detekcje z obu metod (najwięcej detekcji).
  Zastosowanie: Maksymalne pokrycie, niczego nie przegapić.

• INTERSECTION: Pokaż tylko detekcje znalezione przez obie metody (najmniej fałszywych alarmów).
  Zastosowanie: Wysoka pewność, redukcja fałszywych alarmów.

• COLOR_PRIORITY: Pokaż detekcje koloru + detekcje ruchu pasujące do koloru.
  Zastosowanie: Większe zaufanie do koloru (np. jaskrawe obiekty).

• MOTION_PRIORITY: Pokaż detekcje ruchu + detekcje koloru pasujące do ruchu.
  Zastosowanie: Większe zaufanie do ruchu (np. poruszające się obiekty zakamuflowane).</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="757" />
        <source>{value} bits</source>
        <translation>{value} bitów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/views/ColorAnomalyAndMotionDetectionControlWidget.py" line="770" />
        <source>±{value} (~{degrees}°)</source>
        <translation>±{value} (~{degrees}°)</translation>
    </message>
</context>
<context>
    <name>ColorAnomalyAndMotionDetectionController</name>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/controllers/ColorAnomalyAndMotionDetectionController.py" line="142" />
        <source>FPS: {fps} | Processing: {time}ms</source>
        <translation>FPS: {fps} | Przetwarzanie: {time} ms</translation>
    </message>
</context>
<context>
    <name>ColorAnomalyAndMotionDetectionWizard</name>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="12" />
        <source>Color Anomaly Detection</source>
        <translation>Wykrywanie anomalii barwnych</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="16" />
        <source>Enable Color Anomaly Detection</source>
        <translation>Włącz detekcję anomalii koloru</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="27" />
        <source>How aggressively should ADIAT be searching for anomalies?</source>
        <translation>Jak agresywnie ADIAT ma szukać anomalii?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="38" />
        <source>Note: A higher setting will find more potential anomalies but may also increase false positives.</source>
        <translation>Uwaga: Wyższa wartość pozwoli znaleźć więcej potencjalnych anomalii, ale może również zwiększyć liczbę fałszywych alarmów.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="56" />
        <source>Motion Detection</source>
        <translation>Detekcja ruchu</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="65" />
        <source>Do you want to enable motion detection?</source>
        <translation>Czy chcesz włączyć detekcję ruchu?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="73" />
        <source>No</source>
        <translation>Nie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorAnomalyAndMotionDetectionWizard.ui" line="79" />
        <source>Yes</source>
        <translation>Tak</translation>
    </message>
</context>
<context>
    <name>ColorAnomalyAndMotionDetectionWizardController</name>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/controllers/ColorAnomalyAndMotionDetectionWizardController.py" line="48" />
        <source>Very 
Conservative</source>
        <translation>Bardzo 
zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/controllers/ColorAnomalyAndMotionDetectionWizardController.py" line="49" />
        <source>Conservative</source>
        <translation>Zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/controllers/ColorAnomalyAndMotionDetectionWizardController.py" line="50" />
        <source>Moderate</source>
        <translation>Umiarkowany</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/controllers/ColorAnomalyAndMotionDetectionWizardController.py" line="51" />
        <source>Aggressive</source>
        <translation>Agresywna</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorAnomalyAndMotionDetection/controllers/ColorAnomalyAndMotionDetectionWizardController.py" line="52" />
        <source>Very 
Aggressive</source>
        <translation>Bardzo 
agresywny</translation>
    </message>
</context>
<context>
    <name>ColorDetectionControlWidget</name>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="76" />
        <source>Color Selection</source>
        <translation>Wybór koloru</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="77" />
        <source>Detection</source>
        <translation>Detekcja</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="78" />
        <source>Input &amp;&amp; Processing</source>
        <translation>Dane wejściowe &amp;&amp; Przetwarzanie</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="79" />
        <source>Frame</source>
        <translation>Klatka</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="80" />
        <source>Rendering &amp;&amp; Cleanup</source>
        <translation>Renderowanie i czyszczenie</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="108" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="111" />
        <source>Add a new color range to detect.
Choose from HSV Color Picker, Image, List, or Recent Colors.
You can add multiple color ranges to detect different colors simultaneously.</source>
        <translation>Dodaj nowy zakres kolorów do wykrywania.
Wybierz z próbnika kolorów HSV, obrazu, listy lub ostatnich kolorów.
Możesz dodać wiele zakresów kolorów, aby wykrywać różne kolory jednocześnie.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="131" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="134" />
        <source>View HSV color ranges for all configured colors.
Opens a viewer dialog for each color range showing
the hue, saturation, and value ranges that will be detected.
Useful for understanding and fine-tuning multi-color detection.</source>
        <translation>Wyświetl zakresy kolorów HSV dla wszystkich skonfigurowanych barw.
Otwiera okno dialogowe dla każdego zakresu barw, pokazując
zakresy odcienia, nasycenia i jasności, które będą wykrywane.
Przydatne do zrozumienia i dostrajania detekcji wielobarwnej.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="157" />
        <source>No colors configured. Add at least one color to start detection.</source>
        <translation>Nie skonfigurowano żadnych kolorów. Dodaj co najmniej jeden kolor, aby rozpocząć detekcję.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="178" />
        <source>Min Object Area (px):</source>
        <translation>Min. powierzchnia obiektu (px):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="184" />
        <source>Minimum detection area in pixels (10-50000).
Filters out very small detections (noise, small objects, fragments).
Lower values = detect smaller objects, more detections, more noise.
Higher values = only large objects, fewer detections, less noise.
Recommended: 100 for general use, 50 for small objects, 200-500 for large objects.</source>
        <translation>Minimalna powierzchnia detekcji w pikselach (10-50000).
Odfiltrowuje bardzo małe detekcje (szum, drobne obiekty, fragmenty).
Niższe wartości = wykrywanie mniejszych obiektów, więcej detekcji, więcej szumu.
Wyższe wartości = tylko duże obiekty, mniej detekcji, mniej szumu.
Zalecane: 100 do ogólnego użytku, 50 dla małych obiektów, 200-500 dla dużych obiektów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="193" />
        <source>Max Object Area (px):</source>
        <translation>Maks. powierzchnia obiektu (px):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="199" />
        <source>Maximum detection area in pixels (100-500000).
Filters out very large detections (shadows, lighting changes, entire scene).
Lower values = only small/medium objects.
Higher values = allow large objects, may include unwanted large regions.
Recommended: 100000 for general use, 50000 for small objects, 200000+ for large objects.</source>
        <translation>Maksymalna powierzchnia detekcji w pikselach (100-500000).
Odfiltrowuje bardzo duże detekcje (cienie, zmiany oświetlenia, całą scenę).
Niższe wartości = tylko małe/średnie obiekty.
Wyższe wartości = dopuszczanie dużych obiektów, mogą objąć niepożądane duże obszary.
Zalecane: 100000 do ogólnego użytku, 50000 dla małych obiektów, 200000+ dla dużych obiektów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="208" />
        <source>Confidence Threshold:</source>
        <translation>Próg pewności:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="215" />
        <source>Minimum confidence score to accept a detection (0-100%).
Confidence is calculated from:
• Size score: area relative to max area
• Shape score: solidity (how compact/regular the shape is)
• Final: average of both scores

Lower values (0-30%) = accept more detections, including weak/fragmented ones.
Higher values (70-100%) = only high-quality detections, well-formed shapes.
Recommended: 50% for balanced filtering, 30% for more detections, 70% for strict quality.</source>
        <translation>Minimalny próg pewności do zaakceptowania detekcji (0-100%).
Pewność jest obliczana na podstawie:
• Oceny rozmiaru: powierzchnia w stosunku do powierzchni maksymalnej
• Oceny kształtu: zwartość (jak spójny/regularny jest kształt)
• Wynik końcowy: średnia z obu ocen

Niższe wartości (0-30%) = akceptacja większej liczby detekcji, w tym słabych/pofragmentowanych.
Wyższe wartości (70-100%) = tylko detekcje wysokiej jakości o regularnych kształtach.
Zalecane: 50% dla zrównoważonego filtrowania, 30% dla większej liczby detekcji, 70% dla rygorystycznej jakości.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="226" />
        <source>50%</source>
        <translation>50%</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="342" />
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="395" />
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="430" />
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="665" />
        <source>Color_{index}</source>
        <translation>Kolor_{index}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/views/ColorDetectionControlWidget.py" line="513" />
        <source>Color Ranges: {count} colors</source>
        <translation>Zakresy kolorów: {count} kol.</translation>
    </message>
</context>
<context>
    <name>ColorDetectionController</name>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/controllers/ColorDetectionController.py" line="134" />
        <source>FPS: {fps} | Processing: {time}ms</source>
        <translation>FPS: {fps} | Przetwarzanie: {time} ms</translation>
    </message>
</context>
<context>
    <name>ColorDetectionWizard</name>
    <message>
        <location filename="../resources/views/algorithms/ColorDetectionWizard.ui" line="16" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
</context>
<context>
    <name>ColorDetectionWizardController</name>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/controllers/ColorDetectionWizardController.py" line="52" />
        <source>No Colors Selected</source>
        <translation>Nie wybrano kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/controllers/ColorDetectionWizardController.py" line="62" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/controllers/ColorDetectionWizardController.py" line="244" />
        <source>Color Ranges: {count} colors</source>
        <translation>Zakresy kolorów: {count} kol.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/streaming/ColorDetection/controllers/ColorDetectionWizardController.py" line="329" />
        <source>Please add at least one color to detect.</source>
        <translation>Dodaj co najmniej jeden kolor do wykrycia.</translation>
    </message>
</context>
<context>
    <name>ColorHistogramController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/ColorHistogramController.py" line="57" />
        <source>Hue Histogram Unavailable</source>
        <translation>Histogram odcienia niedostępny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/ColorHistogramController.py" line="59" />
        <source>No color image data is available for the current image.</source>
        <translation>Brak danych obrazu barwnego dla bieżącego zdjęcia.</translation>
    </message>
</context>
<context>
    <name>ColorHistogramDialog</name>
    <message>
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="14" />
        <source>Hue Histogram</source>
        <translation>Histogram odcienia</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="23" />
        <source>Hue distribution of all pixels vs. AOI pixels. Hovering the chart highlights matching pixels in the image.</source>
        <translation>Rozkład odcienia wszystkich pikseli w porównaniu z pikselami AOI. Najechanie na wykres podświetla pasujące piksele na obrazie.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="32" />
        <source>AOIs Only</source>
        <translation>Tylko AOI</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="52" />
        <source>Reset Zoom</source>
        <translation>Resetuj powiększenie</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="61" />
        <source>Drag on the histogram or use the mouse wheel to zoom. Double-click or use Reset Zoom to return to the full range.</source>
        <translation>Przeciągnij po histogramie lub użyj kółka myszy, aby powiększyć. Kliknij dwukrotnie lub użyj Resetuj powiększenie, aby powrócić do pełnego zakresu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="74" />
        <source>Visible Hue Range</source>
        <translation>Widoczny zakres odcieni</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="64" />
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="174" />
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="127" />
        <source>Hover over the histogram to inspect a hue band.</source>
        <translation>Najedź kursorem na histogram, aby zbadać pasmo odcienia.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="61" />
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="85" />
        <source>Minimum: --</source>
        <translation>Minimum: --</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="62" />
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="92" />
        <source>Maximum: --</source>
        <translation>Maksimum: --</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ColorHistogramDialog.ui" line="115" />
        <source>Reset Range</source>
        <translation>Resetuj zakres</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="30" />
        <source>No hue histogram data available</source>
        <translation>Brak danych histogramu odcienia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="180" />
        <source>Hover hue: {value}°</source>
        <translation>Wskazywany odcień: {value}°</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="188" />
        <source>Minimum: {minimum}°</source>
        <translation>Minimum: {minimum}°</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ColorHistogramDialog.py" line="193" />
        <source>Maximum: {maximum}°</source>
        <translation>Maksimum: {maximum}°</translation>
    </message>
</context>
<context>
    <name>ColorListDialog</name>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="30" />
        <source>Select Color from List</source>
        <translation>Wybierz kolor z listy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="42" />
        <source>Search:</source>
        <translation>Szukaj:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="44" />
        <source>Filter by name or uses…</source>
        <translation>Filtruj według nazwy lub zastosowań…</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="56" />
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="61" />
        <source>Name</source>
        <translation>Nazwa</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="56" />
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="61" />
        <source>RGB</source>
        <translation>RGB</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="56" />
        <source>HSV</source>
        <translation>HSV</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="56" />
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="61" />
        <source>Uses</source>
        <translation>Użycia</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorListDialog.py" line="73" />
        <source>Use Color</source>
        <translation>Użyj koloru</translation>
    </message>
</context>
<context>
    <name>ColorPickerDialog</name>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerDialog.py" line="35" />
        <source>Select Color from Image</source>
        <translation>Wybierz kolor z obrazu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerDialog.py" line="55" />
        <source>Use Color</source>
        <translation>Użyj koloru</translation>
    </message>
</context>
<context>
    <name>ColorPickerImageViewer</name>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="97" />
        <source>Load Image</source>
        <translation>Wczytaj obraz</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="102" />
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="290" />
        <source>Color Selector</source>
        <translation>Wybór koloru</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="159" />
        <source>Select Image</source>
        <translation>Wybierz obraz</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="173" />
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="230" />
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="588" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="174" />
        <source>Could not load image: {path}</source>
        <translation>Nie udało się wczytać zdjęcia: {path}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="231" />
        <source>Error loading image: {error}</source>
        <translation>Błąd ładowania zdjęcia: {error}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="286" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="358" />
        <source>RGB: ({r}, {g}, {b}) {hex} | HSV: ({h}°, {s}%, {v}%)</source>
        <translation>RGB: ({r}, {g}, {b}) {hex} | HSV: ({h}°, {s}%, {v}%)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="445" />
        <source>RGB: ({r}, {g}, {b}) {hex} | HSV: {h}°, {s}%, {v}% (hover)</source>
        <translation>RGB: ({r}, {g}, {b}) {hex} | HSV: {h}°, {s}%, {v}% (kursor)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorPickerImageViewer.py" line="589" />
        <source>Error setting image: {error}</source>
        <translation>Błąd ustawiania zdjęcia: {error}</translation>
    </message>
</context>
<context>
    <name>ColorRange</name>
    <message>
        <location filename="../resources/views/algorithms/ColorRange.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorRange.ui" line="42" />
        <source>Add a new color range to detect. Each color can have its own RGB range tolerances.</source>
        <translation>Dodaj nowy zakres kolorów do wykrywania. Każdy kolor może mieć własne tolerancje zakresu RGB.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorRange.ui" line="45" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorRange.ui" line="52" />
        <source>color.png</source>
        <translation>color.png</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorRange.ui" line="83" />
        <source>Opens the Range Viewer window to:
- See the range of colors that will be searched for in the image analysis.
Use this to see what colors are going to be detected and optimize the color ranges before processing.</source>
        <translation>Otwiera okno Przeglądarki zakresów, aby:
- Zobaczyć zakres kolorów, które będą wyszukiwane podczas analizy obrazu.
Użyj tego, aby podejrzeć wykrywane kolory i zoptymalizować zakresy kolorów przed przetwarzaniem.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorRange.ui" line="88" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ColorRange.ui" line="95" />
        <source>eye.png</source>
        <translation>eye.png</translation>
    </message>
</context>
<context>
    <name>ColorRangeController</name>
    <message>
        <location filename="../app/algorithms/images/ColorRange/controllers/ColorRangeController.py" line="43" />
        <source>No Colors Selected</source>
        <translation>Nie wybrano kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ColorRange/controllers/ColorRangeController.py" line="324" />
        <source>Please add at least one color to detect.</source>
        <translation>Dodaj co najmniej jeden kolor do wykrycia.</translation>
    </message>
</context>
<context>
    <name>ColorRangeDialog</name>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="39" />
        <source>HSV Color Range Selection</source>
        <translation>Wybór zakresu kolorów HSV</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="122" />
        <source>Color Range Selection</source>
        <translation>Wybór zakresu kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="206" />
        <source>Preview</source>
        <translation>Podgląd</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="210" />
        <source>Original Image</source>
        <translation>Oryginalny obraz</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="216" />
        <source>Original image preview.
Shows the unmodified input image for reference.
Use this to compare with the filtered result below.</source>
        <translation>Podgląd oryginalnego obrazu.
Pokazuje niezmodyfikowany obraz wejściowy jako punkt odniesienia.
Służy do porównania z poniższym wynikiem filtrowania.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="222" />
        <source>Filtered Result</source>
        <translation>Przefiltrowany wynik</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="228" />
        <source>Filtered result preview.
Shows pixels that match your current HSV color range settings.
Updates in real-time as you adjust the color and range values.
Matching pixels are shown, non-matching pixels appear black.</source>
        <translation>Podgląd przefiltrowanego wyniku.
Pokazuje piksele pasujące do bieżących ustawień zakresu kolorów HSV.
Aktualizuje się w czasie rzeczywistym podczas zmiany wartości koloru i zakresu.
Pasujące piksele są widoczne, niepasujące są czarne.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="235" />
        <source>Show mask only</source>
        <translation>Pokaż tylko maskę</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="237" />
        <source>Toggle between masked color result and grayscale mask.
• Unchecked (default): Shows the original image with matching colors visible
• Checked: Shows a black and white mask where white = matching pixels
Use the mask view to clearly see which pixels are being detected.</source>
        <translation>Przełącz między kolorowym wynikiem z maską a maską w odcieniach szarości.
• Niezaznaczone (domyślnie): Pokazuje oryginalny obraz z widocznymi pasującymi kolorami
• Zaznaczone: Pokazuje czarno-białą maskę, gdzie biel = pasujące piksele
Użyj widoku maski, aby dokładnie zobaczyć wykrywane piksele.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="244" />
        <source>Original:</source>
        <translation>Oryginał:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="246" />
        <source>Result:</source>
        <translation>Wynik:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="262" />
        <source>Pick from Image...</source>
        <translation>Pobierz z obrazu...</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="268" />
        <source>Test on Image</source>
        <translation>Testuj na obrazie</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="270" />
        <source>Test current HSV range settings on the loaded image.
Manually triggers a preview update to see detection results.
Preview updates automatically as you adjust settings.</source>
        <translation>Przetestuj bieżące ustawienia zakresu HSV na załadowanym obrazie.
Ręcznie wyzwala odświeżenie podglądu wyników detekcji.
Podgląd aktualizuje się automatycznie podczas zmiany ustawień.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="280" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="282" />
        <source>Cancel color selection.
Discards all changes and closes the dialog without applying the color range.</source>
        <translation>Anuluj wybór koloru.
Odrzuca wszystkie zmiany i zamyka okno bez stosowania zakresu kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="287" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="289" />
        <source>Apply color selection.
Saves the current HSV color range settings and closes the dialog.
The selected color range will be used for image analysis.</source>
        <translation>Zastosuj wybór koloru.
Zapisuje bieżące ustawienia zakresu kolorów HSV i zamyka okno.
Wybrany zakres kolorów zostanie użyty do analizy zdjęć.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="309" />
        <source>Custom Colors</source>
        <translation>Własne kolory</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="312" />
        <source>Standard Dialog...</source>
        <translation>Standardowe okno dialogowe...</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="318" />
        <source>Add Current</source>
        <translation>Dodaj bieżący</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="381" />
        <source>Select Color</source>
        <translation>Wybierz kolor</translation>
    </message>
</context>
<context>
    <name>ColorRangeViewer</name>
    <message>
        <location filename="../resources/views/algorithms/RangeViewer.ui" line="14" />
        <source>Color Range Viewer</source>
        <translation>Przeglądarka zakresu kolorów</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RangeViewer.ui" line="37" />
        <source>Selected images for viewing.
Shows images that you've chosen to view in the range viewer.
Click on images below to add or remove them from this section.</source>
        <translation>Obrazy wybrane do przeglądania.
Pokazuje obrazy wybrane do wyświetlenia w przeglądarce zakresów.
Kliknij poniższe obrazy, aby dodać je lub usunąć z tej sekcji.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RangeViewer.ui" line="42" />
        <source>Selected</source>
        <translation>Wybrano</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RangeViewer.ui" line="76" />
        <source>Available images for viewing.
Shows all images from the input folder that are available to select.
Click on images to move them to the Selected section above.</source>
        <translation>Dostępne zdjęcia do przeglądania.
Pokazuje wszystkie zdjęcia z folderu wejściowego, które można wybrać.
Kliknij zdjęcia, aby przenieść je do sekcji Wybrane powyżej.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RangeViewer.ui" line="81" />
        <source>Unselected</source>
        <translation>Niezaznaczony</translation>
    </message>
</context>
<context>
    <name>ColorRangeWizard</name>
    <message>
        <location filename="../resources/views/algorithms/ColorRangeWizard.ui" line="16" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
</context>
<context>
    <name>ColorRangeWizardController</name>
    <message>
        <location filename="../app/algorithms/images/ColorRange/controllers/ColorRangeWizardController.py" line="69" />
        <source>No Colors Selected</source>
        <translation>Nie wybrano kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ColorRange/controllers/ColorRangeWizardController.py" line="79" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ColorRange/controllers/ColorRangeWizardController.py" line="258" />
        <source>Please add at least one color to detect.</source>
        <translation>Dodaj co najmniej jeden kolor do wykrycia.</translation>
    </message>
</context>
<context>
    <name>ColorSwatchButton</name>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="596" />
        <source>RGB: ({r}, {g}, {b})</source>
        <translation>RGB: ({r}, {g}, {b})</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/ColorRangeDialog.py" line="609" />
        <source>Empty slot - add a custom color</source>
        <translation>Puste pole — dodaj własny kolor</translation>
    </message>
</context>
<context>
    <name>CoordinateController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="122" />
        <source>GPS Coordinates: {coords}</source>
        <translation>Współrzędne GPS: {coords}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="148" />
        <source>📋 Copy coordinates</source>
        <translation>📋 Kopiuj współrzędne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="152" />
        <source>🗺️ Open in Google Maps</source>
        <translation>🗺️ Otwórz w Google Maps</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="156" />
        <source>🌍 View in Google Earth</source>
        <translation>🌍 Pokaż w Google Earth</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="160" />
        <source>📱 Send via WhatsApp</source>
        <translation>📱 Wyślij przez WhatsApp</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="164" />
        <source>📨 Send via Telegram</source>
        <translation>📨 Wyślij przez Telegram</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="236" />
        <source>Coordinates copied</source>
        <translation>Współrzędne skopiowane</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="246" />
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="260" />
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="323" />
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="343" />
        <source>Coordinates unavailable</source>
        <translation>Współrzędne niedostępne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="330" />
        <source>Coordinate: {lat}, {lon} — {maps}</source>
        <translation>Współrzędne: {lat}, {lon} — {maps}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="350" />
        <source>Coordinates: {lat}, {lon}</source>
        <translation>Współrzędne: {lat}, {lon}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="390" />
        <source>No bearing info available</source>
        <translation>Brak informacji o azymucie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="412" />
        <source>North-Oriented View (Rotated {angle:.1f}°)</source>
        <translation>Widok zorientowany na północ (Obrócony o {angle:.1f}°)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="444" />
        <source>Original bearing: {bearing:.1f}° | Rotation applied: {rotation:.1f}°</source>
        <translation>Pierwotny azymut: {bearing:.1f}° | Zastosowany obrót: {rotation:.1f}°</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="454" />
        <source>↑ NORTH</source>
        <translation>↑ PÓŁNOC</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="463" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/CoordinateController.py" line="474" />
        <source>Error: {error}</source>
        <translation>Błąd: {error}</translation>
    </message>
</context>
<context>
    <name>CoordinatorWindow</name>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="39" />
        <source>Search Coordinator</source>
        <translation>Koordynator poszukiwań</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="58" />
        <source>Create New Search</source>
        <translation>Utwórz nowe poszukiwania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="63" />
        <source>Open Existing Search</source>
        <translation>Otwórz istniejące poszukiwania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="68" />
        <source>Save Search</source>
        <translation>Zapisz poszukiwania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="74" />
        <source>Add Batches to Search</source>
        <translation>Dodaj partie do poszukiwań</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="78" />
        <source>Add more batch XML files to the current search project</source>
        <translation>Dodaj więcej plików XML partii do bieżącego projektu poszukiwań</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="96" />
        <source>Dashboard</source>
        <translation>Panel główny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="100" />
        <source>Batch Status</source>
        <translation>Status partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="104" />
        <source>AOI Analysis</source>
        <translation>Analiza AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="112" />
        <source>Review Selected Batch</source>
        <translation>Weryfikuj wybraną partię</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="116" />
        <source>Open the selected batch's results in the Viewer to review (same as double-clicking the batch).</source>
        <translation>Otwórz wyniki wybranej partii w Przeglądarce do weryfikacji (tak samo jak podwójne kliknięcie partii).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="122" />
        <source>Load Review XML</source>
        <translation>Wczytaj plik XML przeglądu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="128" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="658" />
        <source>Export Consolidated Results</source>
        <translation>Eksportuj skonsolidowane wyniki</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="140" />
        <source>Project Information</source>
        <translation>Informacje o projekcie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="145" />
        <source>No project loaded</source>
        <translation>Nie załadowano projektu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="147" />
        <source>Project:</source>
        <translation>Projekt:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="152" />
        <source>Created by:</source>
        <translation>Utworzone przez:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="157" />
        <source>Date:</source>
        <translation>Data:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="176" />
        <source>Total Batches</source>
        <translation>Łącznie partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="177" />
        <source>Total Images</source>
        <translation>Łącznie obrazów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="178" />
        <source>Total Reviews</source>
        <translation>Łącznie przeglądów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="179" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="327" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="361" />
        <source>Reviewers</source>
        <translation>Weryfikatorzy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="189" />
        <source>Review Progress</source>
        <translation>Postęp weryfikacji</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="194" />
        <source>Overall Completion:</source>
        <translation>Całkowite ukończenie:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="199" />
        <source>0%</source>
        <translation>0%</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="213" />
        <source>Not Reviewed</source>
        <translation>Nieprzejrzane</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="222" />
        <source>In Progress</source>
        <translation>W toku</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="231" />
        <source>Complete</source>
        <translation>Ukończono</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="239" />
        <source>AOI Summary</source>
        <translation>Podsumowanie AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="247" />
        <source>Total AOIs</source>
        <translation>Łącznie AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="255" />
        <source>Flagged AOIs</source>
        <translation>Oznaczone AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="262" />
        <source>Active Reviewers</source>
        <translation>Aktywni weryfikatorzy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="264" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="714" />
        <source>No reviewers yet</source>
        <translation>Brak recenzentów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="312" />
        <source>Batch review status and assignments. Load reviewer XMLs to update progress. Double-click a batch to open its results in the Viewer.</source>
        <translation>Status przeglądu partii i przypisania. Wczytaj pliki XML weryfikatorów, aby zaktualizować postęp. Kliknij dwukrotnie partię, aby otworzyć jej wyniki w Przeglądarce.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="323" />
        <source>Batch ID</source>
        <translation>ID partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="324" />
        <source>Algorithm</source>
        <translation>Algorytm</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="325" />
        <source>Images</source>
        <translation>Obrazy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="326" />
        <source>Reviews</source>
        <translation>Weryfikacje</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="328" />
        <source>Status</source>
        <translation>Status</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="349" />
        <source>Consolidated AOI data from all reviews. Shows flag counts and reviewer comments.</source>
        <translation>Skonsolidowane dane AOI ze wszystkich przeglądów. Pokazuje liczbę oznaczeń i komentarze weryfikatorów.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="358" />
        <source>Image</source>
        <translation>Obraz</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="359" />
        <source>Location</source>
        <translation>Lokalizacja</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="360" />
        <source>Flag Count</source>
        <translation>Liczba oznaczeń</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="362" />
        <source>Comments</source>
        <translation>Komentarze</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="379" />
        <source>New Search Project</source>
        <translation>Nowy projekt poszukiwawczy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="380" />
        <source>Enter project name:</source>
        <translation>Wprowadź nazwę projektu:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="389" />
        <source>Coordinator Information</source>
        <translation>Informacje o koordynatorze</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="390" />
        <source>Enter your name:</source>
        <translation>Wprowadź swoje imię i nazwisko:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="399" />
        <source>Select Batch Files</source>
        <translation>Wybierz pliki partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="400" />
        <source>Select Initial Batch XML Files</source>
        <translation>Wybierz początkowe pliki XML partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="403" />
        <source>You can select multiple ADIAT_Data.xml files from different folders.

Tips:
• Hold Ctrl (Windows/Linux) or Cmd (Mac) to select multiple files
• You can add more batches later using 'Add Batches to Search' button
• Each batch should be a processed ADIAT_Data.xml file</source>
        <translation>Możesz wybrać wiele plików ADIAT_Data.xml z różnych folderów.

Wskazówki:
• Przytrzymaj Ctrl (Windows/Linux) lub Cmd (Mac), aby wybrać wiele plików
• Możesz dodać więcej partii później za pomocą przycisku „Dodaj partie do wyszukiwania”
• Każda partia powinna być przetworzonym plikiem ADIAT_Data.xml</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="417" />
        <source>Select Batch ADIAT_Data.xml Files (Hold Ctrl to select multiple)</source>
        <translation>Wybierz pliki partii ADIAT_Data.xml (przytrzymaj Ctrl, aby wybrać wiele)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="419" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="434" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="558" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="605" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="660" />
        <source>XML Files (*.xml)</source>
        <translation>Pliki XML (*.xml)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="432" />
        <source>Save Search Project</source>
        <translation>Zapisz projekt poszukiwań</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="444" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="473" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="517" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="577" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="641" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="667" />
        <source>Success</source>
        <translation>Sukces</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="445" />
        <source>Search project '{project}' created successfully!</source>
        <translation>Projekt poszukiwań „{project}” został utworzony pomyślnie!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="452" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="456" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="492" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="506" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="521" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="647" />
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="671" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="453" />
        <source>Failed to save project file.</source>
        <translation>Nie udało się zapisać pliku projektu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="456" />
        <source>Failed to create project.</source>
        <translation>Nie udało się utworzyć projektu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="462" />
        <source>Open Search Project</source>
        <translation>Otwórz projekt poszukiwawczy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="464" />
        <source>Search Project Files (ADIAT_Search_*.xml);;All XML Files (*.xml)</source>
        <translation>Pliki projektów poszukiwań (ADIAT_Search_*.xml);;Wszystkie pliki XML (*.xml)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="474" />
        <source>Project loaded successfully!</source>
        <translation>Projekt został wczytany pomyślnie!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="493" />
        <source>Search project file not found:
{path}</source>
        <translation>Nie znaleziono pliku projektu poszukiwań:
{path}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="507" />
        <source>Failed to load project file.</source>
        <translation>Nie udało się załadować pliku projektu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="518" />
        <source>Project saved successfully!</source>
        <translation>Projekt został zapisany pomyślnie!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="521" />
        <source>Failed to save project.</source>
        <translation>Nie udało się zapisać projektu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="528" />
        <source>No Project</source>
        <translation>Brak projektu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="529" />
        <source>Please create or open a project first.</source>
        <translation>Najpierw utwórz lub otwórz projekt.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="536" />
        <source>Add Batches</source>
        <translation>Dodaj partie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="537" />
        <source>Add More Batch XML Files</source>
        <translation>Dodaj więcej plików XML partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="540" />
        <source>Select additional ADIAT_Data.xml batch files to add to this search.

Tips:
• Hold Ctrl (Windows/Linux) or Cmd (Mac) to select multiple files
• Files can be in different folders
• Each batch should be a processed ADIAT_Data.xml file
• New batches will be numbered sequentially</source>
        <translation>Wybierz dodatkowe pliki partii ADIAT_Data.xml do dodania do tych poszukiwań.

Wskazówki:
• Przytrzymaj klawisz Ctrl (Windows/Linux) lub Cmd (Mac), aby wybrać wiele plików
• Pliki mogą znajdować się w różnych folderach
• Każda partia powinna być przetworzonym plikiem ADIAT_Data.xml
• Nowe partie zostaną ponumerowane sekwencyjnie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="556" />
        <source>Select Batch ADIAT_Data.xml Files to Add (Hold Ctrl to select multiple)</source>
        <translation>Wybierz pliki partii ADIAT_Data.xml do dodania (przytrzymaj Ctrl, aby wybrać wiele)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="579" />
        <source>Successfully added {count} batch(es) to the project!
Total batches: {total}</source>
        <translation>Pomyślnie dodano {count} partii do projektu!
Łączna liczba partii: {total}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="589" />
        <source>No Batches Added</source>
        <translation>Nie dodano żadnych partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="591" />
        <source>No batches were added. Check that the XML files are valid ADIAT_Data.xml files.</source>
        <translation>Nie dodano żadnych partii. Sprawdź, czy pliki XML są prawidłowymi plikami ADIAT_Data.xml.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="603" />
        <source>Select Reviewer's ADIAT_Data.xml File</source>
        <translation>Wybierz plik ADIAT_Data.xml weryfikatora</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="616" />
        <source>No Batches</source>
        <translation>Brak partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="617" />
        <source>No batches found in project.</source>
        <translation>Nie znaleziono partii w projekcie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="625" />
        <source>Select Batch</source>
        <translation>Wybierz partię</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="626" />
        <source>Which batch does this review belong to?</source>
        <translation>Do której partii należy ten przegląd?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="642" />
        <source>Review data loaded and merged successfully!</source>
        <translation>Dane weryfikacji zostały wczytane i połączone pomyślnie!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="648" />
        <source>Failed to load review data.</source>
        <translation>Nie udało się załadować danych weryfikacji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="668" />
        <source>Consolidated results exported to:
{path}</source>
        <translation>Skonsolidowane wyniki wyeksportowano do:
{path}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="671" />
        <source>Failed to export results.</source>
        <translation>Nie udało się wyeksportować wyników.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="697" />
        <source>{value}%</source>
        <translation>{value}%</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="758" />
        <source>No Batch Selected</source>
        <translation>Nie wybrano partii</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/coordinator/CoordinatorWindow.py" line="759" />
        <source>Select a batch in the table, then click Review Selected Batch.</source>
        <translation>Wybierz partię w tabeli, a następnie kliknij Weryfikuj wybraną partię.</translation>
    </message>
</context>
<context>
    <name>CoverageExtentExportController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="129" />
        <source>Generate Coverage Extent KML</source>
        <translation>Generuj KML zasięgu pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="131" />
        <source>Generate a KML file showing the geographic coverage extent of all images?

This will create polygon(s) representing the area covered by all images. Overlapping image areas will be merged into a single polygon.</source>
        <translation>Czy wygenerować plik KML przedstawiający geograficzny zasięg pokrycia wszystkich zdjęć?

Spowoduje to utworzenie wielokątów reprezentujących obszar objęty wszystkimi zdjęciami. Nakładające się obszary zdjęć zostaną połączone w jeden wielokąt.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="145" />
        <source>Save Coverage Extent KML</source>
        <translation>Zapisz KML zasięgu pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="147" />
        <source>KML files (*.kml)</source>
        <translation>Pliki KML (*.kml)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="160" />
        <source>Generating Coverage Extent KML</source>
        <translation>Generowanie KML zasięgu pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="163" />
        <source>Calculating coverage extent...</source>
        <translation>Obliczanie zasięgu pokrycia...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="209" />
        <source>Error generating coverage extent KML</source>
        <translation>Błąd generowania pliku KML zasięgu pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="215" />
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="263" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="216" />
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="264" />
        <source>Failed to generate coverage extent KML:
{error}</source>
        <translation>Nie udało się wygenerować pliku KML zasięgu pokrycia:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="246" />
        <source>Coverage extent generation cancelled</source>
        <translation>Generowanie zasięgu pokrycia anulowane</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="257" />
        <source>Error generating coverage extent</source>
        <translation>Błąd generowania zasięgu pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="270" />
        <source>No valid images found for coverage extent calculation</source>
        <translation>Nie znaleziono prawidłowych zdjęć do obliczenia zasięgu pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="276" />
        <source>Coverage Extent</source>
        <translation>Zasięg pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="278" />
        <source>Could not calculate coverage extent.

Images processed: {processed}
Images skipped: {skipped}

Images may be skipped for the following reasons:
  • Missing GPS data in EXIF
  • No valid GSD (missing altitude/focal length)
  • Gimbal not nadir (must be -85° to -95°)</source>
        <translation>Nie udało się obliczyć zasięgu pokrycia.

Przetworzone zdjęcia: {processed}
Pominięte zdjęcia: {skipped}

Zdjęcia mogły zostać pominięte z następujących powodów:
  • Brak danych GPS w EXIF
  • Brak prawidłowego GSD (brak wysokości/ogniskowej)
  • Gimbal nie jest skierowany w nadir (musi wynosić od -85° do -95°)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="300" />
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="301" />
        <source>{value:.2f} acres</source>
        <translation>{value:.2f} akrów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="305" />
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="306" />
        <source>{value:.3f} km²</source>
        <translation>{value:.3f} km²</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="309" />
        <source>Coverage extent KML saved: {area}</source>
        <translation>Zapisano KML zasięgu pokrycia: {area}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="318" />
        <source>

Images may be skipped for:
  • Missing GPS data
  • No valid GSD
  • Gimbal not nadir</source>
        <translation>

Zdjęcia mogą zostać pominięte z powodu:
  • Brakujących danych GPS
  • Braku prawidłowego GSD
  • Gimbal nie jest w pozycji pionowej (nadir)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="326" />
        <source>Coverage Extent KML Generated</source>
        <translation>Wygenerowano KML zasięgu pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/CoverageExtentExportController.py" line="328" />
        <source>Coverage extent KML file created successfully!

File: {file}
Images processed: {processed}
Images skipped: {skipped}
Coverage areas: {areas}
Total area: {area}{skip_info}</source>
        <translation>Plik KML zasięgu pokrycia został pomyślnie utworzony!

Plik: {file}
Przetworzone zdjęcia: {processed}
Pominięte zdjęcia: {skipped}
Obszary pokrycia: {areas}
Całkowita powierzchnia: {area}{skip_info}</translation>
    </message>
</context>
<context>
    <name>DetectionRowWidget</name>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="62" />
        <source>CLASS</source>
        <translation>KLASA</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="74" />
        <source>--%</source>
        <translation>--%</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="81" />
        <source>--, --</source>
        <translation>--, --</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="88" />
        <source>--:--:--</source>
        <translation>--:--:--</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="95" />
        <source>Feed: --</source>
        <translation>Kanał: --</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="109" />
        <source>View</source>
        <translation>Widok</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="112" />
        <source>Open the full-size thumbnail and metadata.</source>
        <translation>Otwórz miniaturę w pełnym rozmiarze i metadane.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="119" />
        <source>Copy GPS</source>
        <translation>Kopiuj GPS</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/detection_row.ui" line="122" />
        <source>Copy the detection's coordinates to the clipboard in the operator-preferred format.</source>
        <translation>Kopiuj współrzędne detekcji do schowka w formacie preferowanym przez operatora.</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/DetectionRowWidget.py" line="115" />
        <source>{name} ({code})</source>
        <translation>{name} ({code})</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/DetectionRowWidget.py" line="124" />
        <source>Feed: {feed}</source>
        <translation>Kanał: {feed}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/DetectionRowWidget.py" line="132" />
        <source>Aircraft serial: {sn}</source>
        <translation>Numer seryjny drona: {sn}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/DetectionRowWidget.py" line="150" />
        <source>no
thumb</source>
        <translation>brak
miniatury</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/DetectionRowWidget.py" line="156" />
        <source>bad
thumb</source>
        <translation>błędna
miniatura</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/DetectionRowWidget.py" line="224" />
        <source>Detection</source>
        <translation>Detekcja</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/DetectionRowWidget.py" line="283" />
        <source>No image available.</source>
        <translation>Brak dostępnego obrazu.</translation>
    </message>
</context>
<context>
    <name>DirectoriesPage</name>
    <message>
        <location filename="../app/core/controllers/images/guidePages/DirectoriesPage.py" line="55" />
        <source>Select Input Directory</source>
        <translation>Wybierz katalog wejściowy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/DirectoriesPage.py" line="72" />
        <source>Select Output Directory</source>
        <translation>Wybierz katalog wyjściowy</translation>
    </message>
</context>
<context>
    <name>ExportProgressDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ExportProgressDialog.py" line="65" />
        <source>Processing...</source>
        <translation>Przetwarzanie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ExportProgressDialog.py" line="79" />
        <source>Starting...</source>
        <translation>Uruchamianie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ExportProgressDialog.py" line="83" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ExportProgressDialog.py" line="135" />
        <source>Cancelling...</source>
        <translation>Anulowanie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ExportProgressDialog.py" line="136" />
        <source>Cancellation requested...</source>
        <translation>Zażądano anulowania...</translation>
    </message>
</context>
<context>
    <name>FlightPairingDialog</name>
    <message>
        <location filename="../resources/views/flight/flight_pairing.ui" line="14" />
        <source>Add Flight Feed</source>
        <translation>Dodaj strumień lotu</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_pairing.ui" line="27" />
        <source>Ask the drone operator to read out the 6-character pairing code shown on their controller.</source>
        <translation>Poproś operatora drona o podanie 6-znakowego kodu parowania wyświetlonego na kontrolerze.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_pairing.ui" line="40" />
        <source>e.g. K3F7PM</source>
        <translation>np. K3F7PM</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_pairing.ui" line="85" />
        <source>Pairing…</source>
        <translation>Parowanie…</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_pairing.ui" line="98" />
        <source>Looking up code, exchanging keys, gathering ICE candidates.</source>
        <translation>Wyszukiwanie kodu, wymiana kluczy, zbieranie kandydatów ICE.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_pairing.ui" line="135" />
        <source>Pairing failed</source>
        <translation>Parowanie nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightPairingDialog.py" line="69" />
        <location filename="../resources/views/flight/flight_pairing.ui" line="200" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_pairing.ui" line="207" />
        <source>Connect</source>
        <translation>Połącz</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightPairingDialog.py" line="67" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightPairingDialog.py" line="85" />
        <source>drone has {current}/{limit} viewers</source>
        <translation>dron ma {current}/{limit} widzów</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightPairingDialog.py" line="98" />
        <source>known device — same fingerprint as last pair</source>
        <translation>znane urządzenie — ten sam identyfikator co przy ostatnim parowaniu</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightPairingDialog.py" line="101" />
        <source>new device</source>
        <translation>nowe urządzenie</translation>
    </message>
</context>
<context>
    <name>FlightTile</name>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="460" />
        <source>Feed {code}</source>
        <translation>Kanał {code}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="298" />
        <source>Choose recording directory</source>
        <translation>Wybierz katalog nagrań</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="328" />
        <source>REC ● {filename}</source>
        <translation>REC ● {filename}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="333" />
        <source>REC error: {msg}</source>
        <translation>Błąd nagrywania (REC): {msg}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="341" />
        <source>REC failed to start</source>
        <translation>Nie udało się rozpocząć nagrywania (REC)</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="355" />
        <source>Recording saved</source>
        <translation>Nagranie zapisane</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="364" />
        <location filename="../app/core/views/flight/FlightTile.py" line="383" />
        <source>Network: {state}</source>
        <translation>Sieć: {state}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="377" />
        <source>latency: {ms:.0f}ms</source>
        <translation>opóźnienie: {ms:.0f}ms</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="379" />
        <source>latency: --</source>
        <translation>opóźnienie: --</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="457" />
        <source>{name} · {code}</source>
        <translation>{name} · {code}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="482" />
        <source>Aircraft serial: {sn}</source>
        <translation>Numer seryjny drona: {sn}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="520" />
        <source>Rename Feed</source>
        <translation>Zmień nazwę źródła</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="522" />
        <source>Nickname for this drone (persists across new pairing codes via the aircraft serial number). Leave blank to clear.</source>
        <translation>Przydomek dla tego drona (utrzymuje się między nowymi kodami parowania na podstawie numeru seryjnego). Pozostaw puste, aby wyczyścić.</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="554" />
        <source>Initializing</source>
        <translation>Inicjalizacja</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="555" />
        <source>Connecting</source>
        <translation>Łączenie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="556" />
        <location filename="../app/core/views/flight/FlightTile.py" line="557" />
        <source>Connected</source>
        <translation>Połączono</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="558" />
        <source>Disconnected</source>
        <translation>Rozłączono</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="559" />
        <source>Failed</source>
        <translation>Nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="560" />
        <source>Closed</source>
        <translation>Zamknięte</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="574" />
        <source>Rename Feed...</source>
        <translation>Zmień nazwę źródła...</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="591" />
        <source>Restore</source>
        <translation>Przywróć</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="595" />
        <source>Maximize</source>
        <translation>Maksymalizuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="580" />
        <source>Full Screen</source>
        <translation>Pełny ekran</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="601" />
        <source>Mute Detections in Gallery</source>
        <translation>Wycisz detekcje w galerii</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="617" />
        <source>Stop Recording</source>
        <translation>Zatrzymaj nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="621" />
        <source>Start Recording…</source>
        <translation>Rozpocznij nagrywanie…</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="625" />
        <source>Reconnect</source>
        <translation>Połącz ponownie</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightTile.py" line="631" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
</context>
<context>
    <name>FlightTileContents</name>
    <message>
        <location filename="../resources/views/flight/flight_tile.ui" line="44" />
        <source>Waiting for video…</source>
        <translation>Oczekiwanie na wideo…</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_tile.ui" line="90" />
        <source>Network: new</source>
        <translation>Sieć: nowa</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_tile.ui" line="97" />
        <source>0x0</source>
        <translation>0x0</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_tile.ui" line="104" />
        <source>0 fps</source>
        <translation>0 kl./s</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_tile.ui" line="111" />
        <source>0 kbps</source>
        <translation>0 kb/s</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_tile.ui" line="118" />
        <source>latency: --</source>
        <translation>opóźnienie: --</translation>
    </message>
</context>
<context>
    <name>FlightTileController</name>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="191" />
        <source>Looking up code {code} and connecting to the drone.</source>
        <translation>Wyszukiwanie kodu {code} i łączenie z dronem.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="266" />
        <source>Name this device</source>
        <translation>Nazwij to urządzenie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="268" />
        <source>Give this publisher a name so you can recognise it next time (e.g. 'Operator A's M4E').</source>
        <translation>Nadaj nazwę temu nadawcy, aby móc go rozpoznać następnym razem (np. 'M4E Operatora A').</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="286" />
        <source>Device '{label}' presented a different DTLS fingerprint than the last time you paired with it. This could mean the controller was reset, a different controller is using the label, or somebody is impersonating it.

Reject if you weren't expecting this.</source>
        <translation>Urządzenie '{label}' przedstawiło inny odcisk palca DTLS niż podczas ostatniego parowania. Może to oznaczać zresetowanie kontrolera, użycie tej samej etykiety przez inny kontroler lub próbę podszycia się.

Odrzuć, jeśli nie było to oczekiwane.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="453" />
        <source>Pairing ended before video could start. Ask the operator to generate a new code and try again.</source>
        <translation>Parowanie zakończyło się przed uruchomieniem wideo. Poproś operatora o wygenerowanie nowego kodu i spróbuj ponownie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="294" />
        <source>Fingerprint mismatch — '{label}'</source>
        <translation>Niezgodność odcisku palca — '{label}'</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="303" />
        <source>Fingerprint changed on {ts}; previous identity was overwritten after operator review.</source>
        <translation>Odcisk palca zmienił się {ts}; poprzednia tożsamość została nadpisana po weryfikacji przez operatora.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightTileController.py" line="395" />
        <source>This drone already has {current} viewers connected (maximum {limit}). Ask one to disconnect, or try again later.</source>
        <translation>Ten dron ma już {current} podłączonych widzów (maksymalnie {limit}). Poproś kogoś o rozłączenie lub spróbuj ponownie później.</translation>
    </message>
</context>
<context>
    <name>FlightViewerController</name>
    <message>
        <location filename="../app/core/controllers/flight/FlightViewerController.py" line="499" />
        <source>New flight session</source>
        <translation>Nowa sesja lotu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightViewerController.py" line="501" />
        <source>Mobile started a new flight under code {code}. The previous session's detections are still saved on this computer. Discard them, or keep them archived?</source>
        <translation>Aplikacja mobilna rozpoczęła nowy lot pod kodem {code}. Detekcje z poprzedniej sesji są nadal zapisane na tym komputerze. Odrzucić je czy zachować w archiwum?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightViewerController.py" line="627" />
        <source>Image Analysis</source>
        <translation>Analiza obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightViewerController.py" line="650" />
        <source>Streaming Detector</source>
        <translation>Detektor strumieniowy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightViewerController.py" line="667" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/flight/FlightViewerController.py" line="668" />
        <source>Failed to open {target}:
{error}</source>
        <translation>Nie udało się otworzyć {target}:
{error}</translation>
    </message>
</context>
<context>
    <name>FlightViewerWindow</name>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="14" />
        <source>ADIAT Flight Viewer</source>
        <translation>Przeglądarka lotów ADIAT</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="21" />
        <source>Add a feed to begin.  Use Add Feed in the toolbar.</source>
        <translation>Dodaj strumień, aby rozpocząć. Użyj opcji „Dodaj strumień” na pasku narzędzi.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="76" />
        <source>Main Toolbar</source>
        <translation>Główny pasek narzędzi</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="97" />
        <source>+ Add Feed</source>
        <translation>+ Dodaj strumień</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="49" />
        <source>Menu</source>
        <translation>Menu</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="66" />
        <source>Help</source>
        <translation>Pomoc</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="100" />
        <source>Pair with an ADIAT Mobile drone controller using a 6-character code.</source>
        <translation>Sparuj z kontrolerem drona ADIAT Mobile za pomocą 6-znakowego kodu.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="105" />
        <source>Mission Gallery</source>
        <translation>Galeria misji</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="114" />
        <source>Show or hide the aggregate Mission Gallery panel.</source>
        <translation>Pokaż lub ukryj zbiorczy panel Galerii misji.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="119" />
        <source>Save Layout</source>
        <translation>Zapisz układ</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="122" />
        <source>Save the current dock arrangement for next session.</source>
        <translation>Zapisz bieżący układ paneli dokowalnych na następną sesję.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="127" />
        <source>Restore Layout</source>
        <translation>Przywróć układ</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="130" />
        <source>Apply the last saved dock arrangement.</source>
        <translation>Zastosuj ostatnio zapisany układ paneli.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="135" />
        <source>Close Viewer</source>
        <translation>Zamknij przeglądarkę</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="140" />
        <source>Map</source>
        <translation>Mapa</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="149" />
        <source>Show or hide the detection map dock.</source>
        <translation>Pokaż lub ukryj dokowalny panel mapy detekcji.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="154" />
        <source>Open Image Analysis</source>
        <translation>Otwórz analizę obrazu</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="157" />
        <source>Switch to the Image Analysis window for post-flight image review.</source>
        <translation>Przełącz na okno analizy obrazu do przeglądu zdjęć polotowych.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="162" />
        <source>Open Streaming Detector</source>
        <translation>Otwórz detektor strumieniowy</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="165" />
        <source>Switch to the Streaming Detector window for RTMP / HDMI capture sessions.</source>
        <translation>Przełącz na okno detektora strumieniowego dla sesji przechwytywania RTMP / HDMI.</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="170" />
        <source>ADIAT Help</source>
        <translation>Pomoc ADIAT</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/flight_viewer.ui" line="173" />
        <source>Open the ADIAT documentation in your browser.</source>
        <translation>Otwórz dokumentację ADIAT w przeglądarce.</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/FlightViewerWindow.py" line="274" />
        <source>Rename Feed...</source>
        <translation>Zmień nazwę źródła...</translation>
    </message>
</context>
<context>
    <name>FrameTab</name>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="52" />
        <source>Enable Processing Region Mask</source>
        <translation>Włącz maskę obszaru przetwarzania</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="55" />
        <source>Enable to restrict detection processing to a specific region of the video.
Useful for excluding edges, UI overlays, or focusing on specific areas.
Improves performance by not processing masked regions.</source>
        <translation>Włącz, aby ograniczyć przetwarzanie detekcji do określonego obszaru wideo.
Przydatne do wykluczania krawędzi, nakładek interfejsu lub skupienia się na konkretnych obszarach.
Zwiększa wydajność dzięki pomijaniu zamaskowanych obszarów.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="67" />
        <source>Enable Frame Buffer</source>
        <translation>Włącz bufor klatek</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="69" />
        <source>Exclude a uniform border from all edges of the video.
Enter the number of pixels to exclude from each edge.
The inner area will be processed for detections.</source>
        <translation>Wyklucz jednolity margines od wszystkich krawędzi wideo.
Wprowadź liczbę pikseli do wykluczenia z każdej krawędzi.
Obszar wewnętrzny zostanie poddany detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="77" />
        <source>Frame Buffer Settings</source>
        <translation>Ustawienia bufora klatek</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="82" />
        <source>Buffer (pixels):</source>
        <translation>Bufor (piksele):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="87" />
        <source>Number of pixels to exclude from all edges (0-1000).
A value of 50 excludes 50 pixels from top, bottom, left, and right.
Useful for removing UI overlays or camera lens distortion at edges.
This value is based on the original video resolution.</source>
        <translation>Liczba pikseli do wykluczenia ze wszystkich krawędzi (0-1000).
Wartość 50 wyklucza po 50 pikseli od góry, dołu, lewej i prawej strony.
Przydatne do usuwania nakładek interfejsu (OSD) lub zniekształceń obiektywu na krawędziach.
Wartość odnosi się do oryginalnej rozdzielczości wideo.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="97" />
        <source>Enable Image Mask</source>
        <translation>Włącz maskę obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="99" />
        <source>Load a black/white image as a custom mask.
White areas will be processed, black areas excluded.
The mask will be scaled to match the video resolution.</source>
        <translation>Wczytaj czarno-biały obraz jako własną maskę.
Białe obszary będą przetwarzane, czarne wykluczone.
Maska zostanie przeskalowana do rozdzielczości wideo.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="107" />
        <source>Image Mask Settings</source>
        <translation>Ustawienia maski obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="114" />
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="211" />
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="332" />
        <source>No mask image selected</source>
        <translation>Nie wybrano obrazu maski</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="117" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="118" />
        <source>Select a black/white image file to use as mask</source>
        <translation>Wybierz czarno-biały plik obrazu do użycia jako maska</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="121" />
        <source>Clear</source>
        <translation>Wyczyść</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="122" />
        <source>Clear the selected mask image</source>
        <translation>Wyczyść wybrane zdjęcie maski</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="128" />
        <source>White = Process, Black = Exclude</source>
        <translation>Biały = Przetwarzaj, Czarny = Wyklucz</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="136" />
        <source>Visualization</source>
        <translation>Wizualizacja</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="139" />
        <source>Show mask overlay on video</source>
        <translation>Pokaż nakładkę maski na wideo</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="142" />
        <source>Display the processing region on the rendered video.
Frame mode: Shows a cyan rectangle outline of the processed area.
Image mask: Shows a semi-transparent overlay of excluded regions.</source>
        <translation>Wyświetla obszar przetwarzania na renderowanym wideo.
Tryb klatki: Pokazuje błękitny zarys prostokąta przetworzonego obszaru.
Maska obrazu: Pokazuje półprzezroczystą nakładkę wykluczonych obszarów.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="226" />
        <source>Invalid Image</source>
        <translation>Nieprawidłowy obraz</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="227" />
        <source>{error}</source>
        <translation>{error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="229" />
        <source>Could not load the selected image. Please choose a valid image file.</source>
        <translation>Nie udało się wczytać wybranego zdjęcia. Wybierz prawidłowy plik obrazu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="238" />
        <source>Aspect Ratio Mismatch</source>
        <translation>Niezgodność proporcji obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/FrameTab.py" line="240" />
        <source>{error}

The mask will be scaled to fit, which may cause distortion.

Do you want to continue?</source>
        <translation>{error}

Maska zostanie przeskalowana w celu dopasowania, co może spowodować zniekształcenia.

Czy chcesz kontynuować?</translation>
    </message>
</context>
<context>
    <name>GPSMapController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="104" />
        <source>No GPS data found in images</source>
        <translation>Nie znaleziono danych GPS na zdjęciach</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="189" />
        <source>POD overlay cleared — the elevation/canopy source changed. Recalculate to refresh it.</source>
        <translation>Nakładka POD wyczyszczona — źródło wysokości/koron drzew uległo zmianie. Przelicz ponownie, aby odświeżyć.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="200" />
        <source>Downloading tiles is disabled in Offline Only mode</source>
        <translation>Pobieranie kafelków jest wyłączone w trybie Tylko offline</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="231" />
        <source>Calculate POD Coverage?</source>
        <translation>Obliczyć pokrycie POD?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="232" />
        <source>Coverage data is ready. Calculate the probability-of-detection heatmap for this mission now? (May take several minutes.)</source>
        <translation>Dane pokrycia są gotowe. Czy obliczyć teraz mapę ciepła prawdopodobieństwa detekcji (POD) dla tej misji? (Może to zająć kilka minut).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="291" />
        <source>Your local USGS 3DEP tiles only partially cover this mission.</source>
        <translation>Twoje lokalne kafelki USGS 3DEP tylko częściowo pokrywają tę misję.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="294" />
        <source>Your local USGS 3DEP tiles do not cover this mission.</source>
        <translation>Twoje lokalne kafelki USGS 3DEP nie pokrywają tej misji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="298" />
        <source>Local Elevation Coverage</source>
        <translation>Lokalne pokrycie danymi wysokościowymi</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="300" />
        <source>Frames outside the local tiles will use online AWS Terrain Tiles (~30 m) elevation instead. You can download 1 m tiles for this area first, or continue with the fallback.</source>
        <translation>Klatki poza lokalnymi kafelkami użyją wysokości z internetowych kafelków AWS Terrain Tiles (~30 m). Możesz najpierw pobrać kafelki 1 m dla tego obszaru lub kontynuować z rozwiązaniem zastępczym.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="303" />
        <source>Download Tiles...</source>
        <translation>Pobierz kafelki...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="305" />
        <source>Continue</source>
        <translation>Kontynuuj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="334" />
        <source>POD calculation is unavailable</source>
        <translation>Obliczanie POD jest niedostępne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="353" />
        <source>The tile downloader is unavailable</source>
        <translation>Pobieranie kafelków jest niedostępne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="383" />
        <source>Download Canopy Data?</source>
        <translation>Pobrać dane koron drzew?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="384" />
        <source>No canopy-height data is configured for this mission.

Download elevation and canopy tiles for this area now so the canopy overlay and terrain-aware detection coverage can use them?

This downloads Meta/WRI canopy height (1 m) and sets it as the canopy source, replacing any LANDFIRE selection (LANDFIRE tiles must be added manually).</source>
        <translation>Dla tej misji nie skonfigurowano danych wysokości koron drzew.

Pobrać teraz kafle wysokości terenu i koron drzew dla tego obszaru, aby nakładka koron drzew i pokrycie detekcji uwzględniające ukształtowanie terenu mogły z nich korzystać?

Spowoduje to pobranie danych wysokości koron drzew Meta/WRI (1 m) i ustawienie ich jako źródła koron drzew, zastępując wybór LANDFIRE (kafle LANDFIRE należy dodać ręcznie).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="579" />
        <source>Not covered — no looks</source>
        <translation>Brak pokrycia — brak obserwacji</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="580" />
        <source>Terrain occlusion</source>
        <translation>Zasłonięcie przez teren</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="581" />
        <source>Canopy</source>
        <translation>Korony drzew</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="582" />
        <source>Image resolution (GSD)</source>
        <translation>Rozdzielczość obrazu (GSD)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="583" />
        <source>None</source>
        <translation>Brak</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="585" />
        <source>Unknown</source>
        <translation>Nieznany</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="603" />
        <source>{value} ft</source>
        <translation>{value} ft</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="605" />
        <source>{value} m</source>
        <translation>{value} m</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="606" />
        <source>Altitude basis: takeoff elevation {elev}</source>
        <translation>Podstawa wysokości: wysokość startu {elev}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="608" />
        <source>Altitude basis: reported AGL (approximate over terrain)</source>
        <translation>Podstawa wysokości: zgłoszona AGL (przybliżona względem terenu)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="789" />
        <source>Building canopy overlay...</source>
        <translation>Budowanie nakładki koron drzew...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="815" />
        <source>No canopy data covers this area</source>
        <translation>Brak danych o koronach drzew dla tego obszaru</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="875" />
        <source>POD: {pod}% (beta)   Looks: {looks}</source>
        <translation>POD: {pod}% (beta)   Spojrzenia: {looks}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="878" />
        <source>Limiting factor: {factor}</source>
        <translation>Czynnik ograniczający: {factor}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="917" />
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="930" />
        <source>Image {n}</source>
        <translation>Obraz {n}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="918" />
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="933" />
        <source>View {name}</source>
        <translation>Pokaż {name}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="890" />
        <source>Find location in images</source>
        <translation>Znajdź lokalizację na zdjęciach</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="937" />
        <source>{name} (no flagged AOIs)</source>
        <translation>{name} (brak oznaczonych AOI)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/GPSMapController.py" line="1072" />
        <source>GPS coordinate not in any images</source>
        <translation>Współrzędna GPS nie występuje na żadnym zdjęciu</translation>
    </message>
</context>
<context>
    <name>GPSMapDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="54" />
        <source>GPS Map View</source>
        <translation>Widok mapy GPS</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="108" />
        <source>Zoom In (+)</source>
        <translation>Przybliż (+)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="112" />
        <source>Zoom Out (-)</source>
        <translation>Oddal (-)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="116" />
        <source>Fit All (F)</source>
        <translation>Dopasuj całość (F)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="120" />
        <source>Rotate (R)</source>
        <translation>Obróć (R)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="128" />
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="338" />
        <source>Satellite View</source>
        <translation>Widok satelitarny</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="135" />
        <source>POD Overlay</source>
        <translation>Nakładka POD</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="139" />
        <source>Run a map export with the POD option to generate this overlay</source>
        <translation>Uruchom eksport mapy z opcją POD, aby wygenerować tę nakładkę</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="144" />
        <source>POD (beta)</source>
        <translation>POD (beta)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="145" />
        <source>Look count</source>
        <translation>Liczba obserwacji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="146" />
        <source>Canopy height</source>
        <translation>Wysokość koron drzew</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="156" />
        <source>POD overlay opacity</source>
        <translation>Przezroczystość nakładki POD</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="162" />
        <source>Download Canopy Tiles</source>
        <translation>Pobierz kafelki koron drzew</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="169" />
        <source>Calculate POD</source>
        <translation>Oblicz POD</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="171" />
        <source>Compute the terrain-aware probability-of-detection heatmap for this mission (may take several minutes)</source>
        <translation>Oblicz mapę ciepła prawdopodobieństwa wykrycia (POD) z uwzględnieniem terenu dla tej misji (może to potrwać kilka minut)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="179" />
        <source>Click point to select • Drag to pan • Scroll to zoom</source>
        <translation>Kliknij punkt, aby wybrać • Przeciągnij, aby przesunąć • Przewijaj, aby przybliżyć</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="263" />
        <source>Downloading tiles is disabled in Offline Only mode</source>
        <translation>Pobieranie kafelków jest wyłączone w trybie Tylko offline</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="265" />
        <source>Download elevation and canopy-height tiles for this mission's area</source>
        <translation>Pobierz kafelki wysokości terenu i koron drzew dla obszaru tej misji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="335" />
        <source>Map View</source>
        <translation>Widok mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="372" />
        <source>⚠ {error}</source>
        <translation>⚠ {error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="382" />
        <source>Map Tile Loading Issue</source>
        <translation>Problem z ładowaniem kafli mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GPSMapDialog.py" line="384" />
        <source>{error}

The map will continue to work with cached tiles where available.</source>
        <translation>{error}

Mapa będzie nadal działać z kafelkami z pamięci podręcznej, jeśli są dostępne.</translation>
    </message>
</context>
<context>
    <name>GPSMapView</name>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/GPSMapView.py" line="1216" />
        <source>Copy Data</source>
        <translation>Kopiuj dane</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/GPSMapView.py" line="1777" />
        <location filename="../app/core/views/images/viewer/widgets/GPSMapView.py" line="1888" />
        <source>Zoom FOV</source>
        <translation>Pole widzenia powiększenia (Zoom FOV)</translation>
    </message>
</context>
<context>
    <name>GalleryUIComponent</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/gallery/GalleryUIComponent.py" line="369" />
        <source>0 AOIs</source>
        <translation>0 AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/gallery/GalleryUIComponent.py" line="410" />
        <source>AOI</source>
        <translation>AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/gallery/GalleryUIComponent.py" line="410" />
        <source>AOIs</source>
        <translation>AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/gallery/GalleryUIComponent.py" line="412" />
        <location filename="../app/core/controllers/images/viewer/gallery/GalleryUIComponent.py" line="435" />
        <source>{count} {label}</source>
        <translation>{count} {label}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/gallery/GalleryUIComponent.py" line="430" />
        <source>Area of Interest</source>
        <translation>Obszar zainteresowania (AOI)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/gallery/GalleryUIComponent.py" line="432" />
        <source>Areas of Interest</source>
        <translation>Obszary zainteresowania (AOI)</translation>
    </message>
</context>
<context>
    <name>GeneralSettingsPage</name>
    <message>
        <location filename="../app/core/controllers/images/guidePages/GeneralSettingsPage.py" line="121" />
        <source>Select AOI Highlight Color</source>
        <translation>Wybierz kolor wyróżnienia AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/GeneralSettingsPage.py" line="159" />
        <source>Benchmark Complete</source>
        <translation>Test wydajności zakończony</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/GeneralSettingsPage.py" line="161" />
        <source>Detected {count} CPU core(s).

Recommended number of processes: {recommended}

The slider has been set to {recommended} processes.</source>
        <translation>Wykryto {count} rdzeni procesora.

Zalecana liczba procesów: {recommended}

Suwak został ustawiony na {recommended} procesów.</translation>
    </message>
</context>
<context>
    <name>GridReviewController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/grid/GridReviewController.py" line="151" />
        <source>Grid review works in single-image mode — exit the gallery first.</source>
        <translation>Weryfikacja w siatce działa w trybie pojedynczego zdjęcia — najpierw wyjdź z galerii.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/grid/GridReviewController.py" line="273" />
        <source>This image keeps its existing grid — the new size applies to unstarted images.</source>
        <translation>Ten obraz zachowuje dotychczasową siatkę — nowy rozmiar dotyczy nierozpoczętych obrazów.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/grid/GridReviewController.py" line="320" />
        <source>Apply Grid to All Images</source>
        <translation>Zastosuj siatkę do wszystkich zdjęć</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/grid/GridReviewController.py" line="322" />
        <source>{n} image(s) already have review progress recorded at a different grid size.

Reset their progress and apply {rows}×{cols} to them too?

Yes resets them; No keeps them at their current size.</source>
        <translation>{n} obrazów ma już zarejestrowany postęp przeglądu przy innym rozmiarze siatki.

Zresetować ich postęp i zastosować do nich również {rows}×{cols}?

Tak zresetuje; Nie zachowa ich bieżący rozmiar.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/grid/GridReviewController.py" line="391" />
        <source>Image fully reviewed — advancing</source>
        <translation>Obraz w pełni przejrzany — przejście dalej</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/grid/GridReviewController.py" line="628" />
        <source>cell {cell}/{cells} — image {image}/{images} — run {percent}% reviewed</source>
        <translation>komórka {cell}/{cells} — obraz {image}/{images} — seria przejrzana w {percent}%</translation>
    </message>
</context>
<context>
    <name>GridReviewDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GridReviewDialog.py" line="52" />
        <source>Suggested: {rows}×{cols} (person ≈ {px} px on screen at cell zoom)</source>
        <translation>Sugerowane: {rows}×{cols} (człowiek ≈ {px} px na ekranie w powiększeniu komórki)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/GridReviewDialog.py" line="55" />
        <source>Suggested: {rows}×{cols}</source>
        <translation>Sugerowane: {rows}×{cols}</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="14" />
        <source>Grid Review Settings</source>
        <translation>Ustawienia weryfikacji w siatce</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="23" />
        <source>Choose how many cells the review grid divides each image into. Smaller cells mean a higher zoom per cell.</source>
        <translation>Wybierz, na ile komórek siatka przeglądu dzieli każde zdjęcie. Mniejsze komórki oznaczają większe powiększenie pojedynczej komórki.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="32" />
        <source>Rows</source>
        <translation>Wiersze</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="52" />
        <source>Columns</source>
        <translation>Kolumny</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="74" />
        <source>Mark cells reviewed when advancing (Space)</source>
        <translation>Oznaczaj komórki jako przejrzane przy przechodzeniu dalej (Spacja)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="84" />
        <source>Draw a 3×3 guide inside the active cell to focus your scan. Visual only — it does not change what gets reviewed.</source>
        <translation>Rysuje siatkę pomocniczą 3×3 wewnątrz aktywnej komórki, aby ułatwić przeszukiwanie. Funkcja wyłącznie wizualna — nie wpływa na zakres weryfikacji.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="87" />
        <source>Show 3×3 focus guide inside each cell</source>
        <translation>Pokaż siatkę ostrości 3×3 wewnątrz każdej komórki</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="97" />
        <source>Apply the chosen rows and columns to every image in this dataset, not just the current one. Images you have already started reviewing keep their progress unless you confirm a reset.</source>
        <translation>Zastosuj wybraną liczbę wierszy i kolumn do każdego zdjęcia w tym zestawie danych, nie tylko do bieżącego. Zdjęcia, których przeglądanie już rozpoczęto, zachowują swój postęp, chyba że potwierdzisz zresetowanie.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="100" />
        <source>Apply this grid size to all images</source>
        <translation>Zastosuj ten rozmiar siatki do wszystkich zdjęć</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="112" />
        <source>No grid suggestion available (image GSD unknown).</source>
        <translation>Brak sugestii siatki (nieznane GSD obrazu).</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/GridReviewDialog.ui" line="119" />
        <source>Use Suggestion</source>
        <translation>Użyj sugestii</translation>
    </message>
</context>
<context>
    <name>HSVColorRange</name>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="27" />
        <source>Select a target color from an image to detect.
Opens a color picker that allows you to:
• Load an image from the input folder
• Click on pixels to sample colors
• Automatically calculates HSV values
• Sets Hue, Saturation, and Value ranges
The selected color becomes the center of your HSV detection range.
Adjust the +/- range values to capture color variations.</source>
        <translation>Wybierz kolor docelowy z obrazu do wykrycia.
Otwiera selektor kolorów, który umożliwia:
• Wczytanie obrazu z folderu wejściowego
• Klikanie na piksele w celu pobrania próbki koloru
• Automatyczne obliczanie wartości HSV
• Ustawianie zakresów odcienia, nasycenia i jasności
Wybrany kolor staje się centrum zakresu detekcji HSV.
Dostosuj wartości zakresu +/-, aby uchwycić zmienność kolorów.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="37" />
        <source> Pick Color</source>
        <translation> Wybierz kolor</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="44" />
        <source>color.png</source>
        <translation>color.png</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="57" />
        <source>Visual preview of the currently selected target color.
Shows the center color of your HSV detection range.
The actual detection will match colors within the specified +/- ranges around this color.</source>
        <translation>Wizualny podgląd aktualnie wybranego koloru docelowego.
Pokazuje kolor środkowy zakresu detekcji HSV.
Rzeczywista detekcja dopasuje kolory w podanych zakresach +/- wokół tego koloru.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="92" />
        <source>Hue range tolerance for color detection.
Hue represents the actual color (red, green, blue, etc.) on a 0-179 scale.
Adjust the -/+ values to allow variation in the color hue.</source>
        <translation>Tolerancja zakresu odcienia przy wykrywaniu kolorów.
Odcień reprezentuje właściwą barwę (czerwony, zielony, niebieski itp.) w skali 0-179.
Dostosuj wartości -/+, aby dopuścić odchylenia odcienia barwy.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="97" />
        <source>Hue Range</source>
        <translation>Zakres odcienia</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="109" />
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="215" />
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="315" />
        <source>-</source>
        <translation>-</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="121" />
        <source>Lower hue range tolerance.
• Range: 0 to 179
• Default: 20
Subtracts from the target hue value to define the lower bound.
Lower values = stricter color matching, higher values = more color variation accepted.
Example: Target hue 100, minus 20 = detects hues from 80-100.</source>
        <translation>Dolna tolerancja zakresu odcienia.
• Zakres: 0 do 179
• Domyślnie: 20
Odejmowana od docelowej wartości odcienia w celu określenia dolnej granicy.
Niższe wartości = bardziej rygorystyczne dopasowanie, wyższe wartości = akceptacja większych odchyleń barwy.
Przykład: Odcień docelowy 100, minus 20 = wykrywa odcienie od 80 do 100.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="147" />
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="250" />
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="350" />
        <source>+</source>
        <translation>+</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="159" />
        <source>Upper hue range tolerance.
• Range: 0 to 179
• Default: 20
Adds to the target hue value to define the upper bound.
Lower values = stricter color matching, higher values = more color variation accepted.
Example: Target hue 100, plus 20 = detects hues from 100-120.</source>
        <translation>Górna tolerancja zakresu odcienia.
• Zakres: 0 do 179
• Domyślnie: 20
Dodawana do odcienia docelowego w celu określenia górnej granicy.
Niższe wartości = bardziej rygorystyczne dopasowanie koloru, wyższe wartości = akceptacja większej zmienności koloru.
Przykład: Odcień docelowy 100, plus 20 = wykrywa odcienie od 100 do 120.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="198" />
        <source>Saturation range tolerance for color detection.
Saturation represents color intensity (0=gray, 255=fully saturated) on a 0-255 scale.
Adjust the -/+ values to allow variation in color intensity.</source>
        <translation>Tolerancja zakresu nasycenia dla detekcji kolorów.
Nasycenie oznacza intensywność koloru (0=szary, 255=pełne nasycenie) w skali 0-255.
Dostosuj wartości -/+, aby dopuścić zmienność intensywności koloru.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="203" />
        <source>Saturation Range</source>
        <translation>Zakres nasycenia</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="227" />
        <source>Lower saturation range tolerance.
• Range: 0 to 255
• Default: 50
Subtracts from the target saturation value to define the lower bound.
Lower values = requires vivid colors, higher values = accepts faded/washed out colors.
Example: Target saturation 150, minus 50 = detects saturations from 100-150.</source>
        <translation>Dolna tolerancja zakresu nasycenia.
• Zakres: 0 do 255
• Domyślnie: 50
Odejmowana od docelowej wartości nasycenia w celu określenia dolnej granicy.
Niższe wartości = wymaga żywych kolorów, wyższe wartości = dopuszcza kolory wyblakłe/sprane.
Przykład: Nasycenie docelowe 150, minus 50 = wykrywa nasycenie od 100 do 150.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="262" />
        <source>Upper saturation range tolerance.
• Range: 0 to 255
• Default: 50
Adds to the target saturation value to define the upper bound.
Lower values = requires exact saturation, higher values = accepts more saturated colors.
Example: Target saturation 150, plus 50 = detects saturations from 150-200.</source>
        <translation>Górna tolerancja zakresu nasycenia.
• Zakres: 0 do 255
• Domyślnie: 50
Dodawana do docelowego nasycenia w celu określenia górnej granicy.
Niższe wartości = wymagane dokładne nasycenie, wyższe wartości = akceptacja bardziej nasyconych kolorów.
Przykład: Nasycenie docelowe 150, plus 50 = wykrywa nasycenie od 150 do 200.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="298" />
        <source>Value (brightness) range tolerance for color detection.
Value represents brightness (0=black, 255=bright) on a 0-255 scale.
Adjust the -/+ values to allow variation in brightness.</source>
        <translation>Tolerancja zakresu wartości (jasności) dla detekcji koloru.
Wartość reprezentuje jasność (0=czerń, 255=jasność) w skali 0-255.
Dostosuj wartości -/+, aby zezwolić na zmienność jasności.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="303" />
        <source>Value Range</source>
        <translation>Zakres jasności (Value)</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="327" />
        <source>Lower value (brightness) range tolerance.
• Range: 0 to 255
• Default: 50
Subtracts from the target brightness value to define the lower bound.
Lower values = requires bright pixels, higher values = accepts darker pixels.
Example: Target value 200, minus 50 = detects brightness from 150-200.</source>
        <translation>Dolna tolerancja zakresu jasności (Value).
• Zakres: 0 do 255
• Domyślnie: 50
Odejmowana od docelowej wartości jasności w celu określenia dolnej granicy.
Niższe wartości = wymaga jasnych pikseli, wyższe wartości = dopuszcza ciemniejsze piksele.
Przykład: Jasność docelowa 200, minus 50 = wykrywa jasność od 150 do 200.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="362" />
        <source>Upper value (brightness) range tolerance.
• Range: 0 to 255
• Default: 50
Adds to the target brightness value to define the upper bound.
Lower values = requires exact brightness, higher values = accepts brighter pixels.
Example: Target value 200, plus 50 = detects brightness from 200-250.</source>
        <translation>Górna tolerancja zakresu jasności (wartości).
• Zakres: 0 do 255
• Domyślnie: 50
Dodawana do docelowej wartości jasności w celu określenia górnej granicy.
Niższe wartości = wymagana dokładna jasność, wyższe wartości = akceptacja jaśniejszych pikseli.
Przykład: Jasność docelowa 200, plus 50 = wykrywa jasność od 200 do 250.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="410" />
        <source>Opens the Range Viewer window to:
- See the range of colors that will be searched for in the image analysis.
Use this to see what colors are going to be detected and optimize the color ranges before processing.</source>
        <translation>Otwiera okno Przeglądarki zakresów, aby:
- Zobaczyć zakres kolorów, które będą wyszukiwane podczas analizy obrazu.
Użyj tego, aby podejrzeć wykrywane kolory i zoptymalizować zakresy kolorów przed przetwarzaniem.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="415" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRange.ui" line="422" />
        <source>eye.png</source>
        <translation>eye.png</translation>
    </message>
</context>
<context>
    <name>HSVColorRangeAssistant</name>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="661" />
        <source>HSV Color Range Assistant - Click Selection</source>
        <translation>Asystent zakresu kolorów HSV — Wybór kliknięciem</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="694" />
        <source>Interactive image viewer with color selection.

NAVIGATION:
• Mouse wheel: Zoom in/out
• Left-click drag: Pan around image
• Double-click: Fit image to view

COLOR SELECTION:
• Hold CTRL + Left-click: Select similar colors
• Hold CTRL+SHIFT + Left-click: Remove/erase selection
• [ ] keys: Adjust selection radius
• CTRL+Z: Undo last selection
• CTRL+SHIFT+Z: Redo

DISPLAY:
• White overlay = selected pixels
• Yellow text = HSV values at cursor position
• Circular cursor appears when holding CTRL</source>
        <translation>Interaktywna przeglądarka obrazów z wyborem kolorów.

NAWIGACJA:
• Kółko myszy: Przybliżanie/oddalanie
• Przeciąganie lewym przyciskiem myszy: Przesuwanie obrazu
• Podwójne kliknięcie: Dopasuj obraz do widoku

WYBÓR KOLORU:
• Przytrzymaj CTRL + LPM: Zaznacz podobne kolory
• Przytrzymaj CTRL+SHIFT + LPM: Usuń/wymaż zaznaczenie
• Klawisze [ ]: Dostosuj promień zaznaczenia
• CTRL+Z: Cofnij ostatnie zaznaczenie
• CTRL+SHIFT+Z: Ponów

WYŚWIETLANIE:
• Biała nakładka = zaznaczone piksele
• Żółty tekst = wartości HSV na pozycji kursora
• Okrągły kursor pojawia się po przytrzymaniu klawisza CTRL</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="741" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="743" />
        <source>Browse for an image file to load.
Opens a file dialog to select an image from your computer.
• Supported formats: PNG, JPG, JPEG, BMP
• Load an image to start selecting colors
The image will be displayed in the main viewer on the left.</source>
        <translation>Wyszukaj plik obrazu do wczytania.
Otwiera okno dialogowe wyboru pliku z komputera.
• Obsługiwane formaty: PNG, JPG, JPEG, BMP
• Wczytaj zdjęcie, aby rozpocząć wybieranie kolorów
Zdjęcie zostanie wyświetlone w głównej przeglądarce po lewej stronie.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="753" />
        <source>Reset</source>
        <translation>Resetuj</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="755" />
        <source>Reset all selections and start over.
• Clears all selected pixels (white overlay)
• Resets HSV ranges to defaults
• Clears the mask preview
• Undoable with CTRL+Z
Use this to start fresh without reloading the image.</source>
        <translation>Zresetuj wszystkie zaznaczenia i zacznij od nowa.
• Czyści wszystkie zaznaczone piksele (biała nakładka)
• Przywraca domyślne zakresy HSV
• Czyści podgląd maski
• Można cofnąć za pomocą CTRL+Z
Użyj tego, aby zacząć od nowa bez ponownego ładowania obrazu.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="766" />
        <source>Selection Radius:</source>
        <translation>Promień zaznaczenia:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="768" />
        <source>Size of the circular selection cursor.
Determines how many pixels are sampled when you CTRL+Click.</source>
        <translation>Rozmiar okrągłego kursora zaznaczania.
Określa, ile pikseli jest próbkowanych po kliknięciu z wciśniętym klawiszem CTRL.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="777" />
        <source>Set the selection cursor radius in pixels.
• Range: 1-50 pixels
• Default: 1 pixel (single pixel selection)
Larger radius:
• Samples more pixels when clicking
• Averages colors within the circle
• Good for selecting gradients or textured areas
Smaller radius:
• More precise selection
• Better for solid colors
Keyboard shortcuts: [ decrease, ] increase by 2 pixels</source>
        <translation>Ustaw promień kursora zaznaczania w pikselach.
• Zakres: 1-50 pikseli
• Domyślnie: 1 piksel (zaznaczanie pojedynczego piksela)
Większy promień:
• Pobiera próbki większej liczby pikseli po kliknięciu
• Uśrednia kolory wewnątrz okręgu
• Dobry do zaznaczania gradientów lub obszarów teksturowanych
Mniejszy promień:
• Bardziej precyzyjne zaznaczanie
• Lepszy dla jednolitych kolorów
Skróty klawiszowe: [ zmniejsza, ] zwiększa o 2 piksele</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="793" />
        <source>Color Tolerance:</source>
        <translation>Tolerancja kolorów:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="795" />
        <source>HSV color matching tolerance.
Controls how similar colors must be to get selected.</source>
        <translation>Tolerancja dopasowania kolorów HSV.
Określa, jak zbliżone muszą być kolory, aby zostały zaznaczone.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="803" />
        <source>Set color tolerance for similar pixel detection.
• Range: 0-50
• Default: 2
When you CTRL+Click, pixels are selected if their HSV values are within this tolerance:
• 0: Exact match only (very strict)
• 2-5: Small variations (recommended for most cases)
• 10+: Large variations (may select too many colors)
Higher tolerance:
• Selects more similar colors
• Good for images with lighting variation
• May include unwanted colors
Lower tolerance:
• More precise color matching
• May miss some pixels of target color</source>
        <translation>Ustaw tolerancję koloru dla detekcji podobnych pikseli.
• Zakres: 0-50
• Domyślnie: 2
Gdy klikniesz z wciśniętym klawiszem CTRL, piksele są zaznaczane, jeśli ich wartości HSV mieszczą się w tej tolerancji:
• 0: Tylko dokładne dopasowanie (bardzo rygorystyczne)
• 2-5: Niewielkie różnice (zalecane w większości przypadków)
• 10+: Duże różnice (może zaznaczyć zbyt wiele kolorów)
Wyższa tolerancja:
• Zaznacza więcej podobnych kolorów
• Dobra dla obrazów ze zmiennym oświetleniem
• Może obejmować niepożądane kolory
Niższa tolerancja:
• Bardziej precyzyjne dopasowanie kolorów
• Może pominąć część pikseli koloru docelowego</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="825" />
        <source>CTRL+Click: Select similar colors | CTRL+SHIFT+Click: Remove | [ ] : Radius</source>
        <translation>CTRL+Klik: Zaznacz podobne kolory | CTRL+SHIFT+Klik: Usuń | [ ] : Promień</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="831" />
        <source>Help</source>
        <translation>Pomoc</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="833" />
        <source>Show detailed help and instructions.
Opens a dialog with:
• Step-by-step usage instructions
• Navigation controls explanation
• Color selection techniques
• Keyboard shortcuts reference
Click here if you're unsure how to use this tool.</source>
        <translation>Pokaż szczegółową pomoc i instrukcje.
Otwiera okno dialogowe zawierające:
• Instrukcje krok po kroku
• Wyjaśnienie elementów sterowania nawigacją
• Techniki doboru kolorów
• Zestawienie skrótów klawiszowych
Kliknij tutaj, jeśli nie masz pewności, jak korzystać z tego narzędzia.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="859" />
        <source>Selected Color</source>
        <translation>Wybrany kolor</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="861" />
        <source>Average color of all selected pixels.
Shows the center/mean color that will be used for HSV range detection.</source>
        <translation>Średni kolor wszystkich zaznaczonych pikseli.
Pokazuje środkowy/średni kolor, który zostanie użyty do wykrywania zakresu HSV.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="866" />
        <source>Color:</source>
        <translation>Kolor:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="868" />
        <source>Visual preview of the average selected color.
This is the center color calculated from all selected pixels.</source>
        <translation>Wizualny podgląd średniego zaznaczonego koloru.
Jest to kolor środkowy obliczony ze wszystkich zaznaczonych pikseli.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="876" />
        <source>Color swatch showing the average of all selected pixels.
This becomes the center color for HSV range detection.</source>
        <translation>Próbka koloru pokazująca średnią ze wszystkich zaznaczonych pikseli.
Staje się ona kolorem środkowym do wykrywania zakresu HSV.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="881" />
        <source>HEX:</source>
        <translation>HEX:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="883" />
        <source>Hexadecimal representation of the selected color.
Format: #RRGGBB</source>
        <translation>Szesnastkowa reprezentacja wybranego koloru.
Format: #RRGGBB</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="889" />
        <source>Hex color code of the average selected color.
Can be used to identify the exact RGB color value.</source>
        <translation>Szesnastkowy kod koloru średniej zaznaczonej barwy.
Może służyć do identyfikacji dokładnej wartości RGB.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="894" />
        <source>HSV:</source>
        <translation>HSV:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="896" />
        <source>HSV values of the selected color.
H = Hue (0-360°), S = Saturation (0-100%), V = Value (0-100%)</source>
        <translation>Wartości HSV zaznaczonego koloru.
H = Odcień (0-360°), S = Nasycenie (0-100%), V = Jasność (0-100%)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="902" />
        <source>HSV color values of the average selected color.
This is the center point of your color range.</source>
        <translation>Wartości barwne HSV średniego zaznaczonego koloru.
Jest to punkt centralny Twojego zakresu kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="910" />
        <source>HSV Ranges</source>
        <translation>Zakresy HSV</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="912" />
        <source>HSV color range configuration.
Defines the detection range for each HSV channel.
Center values are calculated from selected pixels.
Buffer values add extra tolerance to catch color variations.</source>
        <translation>Konfiguracja zakresu kolorów HSV.
Definiuje zakres detekcji dla każdego kanału HSV.
Wartości centralne są obliczane z zaznaczonych pikseli.
Wartości buforów dodają dodatkową tolerancję na zmienność barw.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="920" />
        <source>Channel</source>
        <translation>Kanał</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="921" />
        <source>HSV color channel (Hue, Saturation, Value)</source>
        <translation>Kanał koloru HSV (Odcień, Nasycenie, Wartość)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="924" />
        <source>Center</source>
        <translation>Środek</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="925" />
        <source>Average value of selected pixels for this channel</source>
        <translation>Średnia wartość zaznaczonych pikseli dla tego kanału</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="928" />
        <source>- Buffer</source>
        <translation>- Bufor</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="929" />
        <source>Extra tolerance below center value (lower bound buffer)</source>
        <translation>Dodatkowa tolerancja poniżej wartości centralnej (bufor dolnej granicy)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="932" />
        <source>+ Buffer</source>
        <translation>+ Bufor</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="933" />
        <source>Extra tolerance above center value (upper bound buffer)</source>
        <translation>Dodatkowa tolerancja powyżej wartości centralnej (bufor górnej granicy)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="936" />
        <source>Final Range</source>
        <translation>Zakres końcowy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="937" />
        <source>Complete detection range (min-max) after applying buffers</source>
        <translation>Pełny zakres wykrywania (min-max) po zastosowaniu buforów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="941" />
        <source>Hue:</source>
        <translation>Odcień:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="942" />
        <source>Hue channel (color type): 0-360 degrees on color wheel</source>
        <translation>Kanał odcienia (typ koloru): 0-360 stopni na kole barw</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="947" />
        <source>Center hue value (average of selected pixels).
Automatically calculated from your selection.
Range: 0-360° (red=0°, green=120°, blue=240°)</source>
        <translation>Środkowa wartość odcienia (średnia z zaznaczonych pikseli).
Obliczana automatycznie z zaznaczenia.
Zakres: 0-360° (czerwony=0°, zielony=120°, niebieski=240°)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="957" />
        <source>Hue lower bound buffer (subtract from center).
• Range: 0-360°
• Adds tolerance below the center hue
• Larger values detect more hues in the minus direction
• Keep narrow to avoid detecting unwanted colors
WARNING: Total hue range (minus + plus) &gt; 60° may cause false positives</source>
        <translation>Bufor dolnej granicy odcienia (odejmowany od środka).
• Zakres: 0-360°
• Dodaje tolerancję poniżej odcienia centralnego
• Większe wartości wykrywają więcej odcieni w kierunku ujemnym
• Utrzymuj wąski zakres, aby uniknąć wykrywania niepożądanych kolorów
OSTRZEŻENIE: Łączny zakres odcienia (minus + plus) &gt; 60° może powodować fałszywe alarmy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="971" />
        <source>Hue upper bound buffer (add to center).
• Range: 0-360°
• Adds tolerance above the center hue
• Larger values detect more hues in the plus direction
• Keep narrow to avoid detecting unwanted colors
WARNING: Total hue range (minus + plus) &gt; 60° may cause false positives</source>
        <translation>Bufor górnej granicy odcienia (dodawany do środka).
• Zakres: 0-360°
• Dodaje tolerancję powyżej odcienia centralnego
• Większe wartości wykrywają więcej odcieni w kierunku dodatnim
• Utrzymuj wąski zakres, aby uniknąć wykrywania niepożądanych kolorów
OSTRZEŻENIE: Łączny zakres odcienia (minus + plus) &gt; 60° może powodować fałszywe alarmy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="983" />
        <source>Final hue detection range.
Shows the complete min-max hue range that will be detected.
Calculated as: (center - minus buffer) to (center + plus buffer)</source>
        <translation>Końcowy zakres detekcji odcienia (Hue).
Pokazuje pełny zakres min-max odcienia, który będzie wykrywany.
Obliczany jako: (środek - dolny bufor) do (środek + górny bufor)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="990" />
        <source>WARNING: Too wide of a Hue range can result in false positives!</source>
        <translation>OSTRZEŻENIE: Zbyt szeroki zakres odcienia może skutkować fałszywymi wykryciami!</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="994" />
        <source>Hue range warning.
Your total hue range exceeds 60°.
Wide hue ranges may detect many different colors.
Consider narrowing the buffers for more accurate detection.</source>
        <translation>Ostrzeżenie o zakresie odcienia.
Twój łączny zakres odcienia przekracza 60°.
Szerokie zakresy odcienia mogą wykrywać wiele różnych kolorów.
Rozważ zawężenie buforów dla dokładniejszego wykrywania.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1002" />
        <source>Sat:</source>
        <translation>Nas.:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1003" />
        <source>Saturation channel (color intensity): 0-100%</source>
        <translation>Kanał nasycenia (intensywność koloru): 0-100%</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1008" />
        <source>Center saturation value (average of selected pixels).
Automatically calculated from your selection.
Range: 0-100% (0%=gray, 100%=vivid color)</source>
        <translation>Środkowa wartość nasycenia (średnia z zaznaczonych pikseli).
Obliczana automatycznie z zaznaczenia.
Zakres: 0-100% (0%=szary, 100%=żywy kolor)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1018" />
        <source>Saturation lower bound buffer (subtract from center).
• Range: 0-100%
• Adds tolerance below the center saturation
• Larger values detect more desaturated/grayish colors
• Be careful: very low saturation includes gray colors
WARNING: Lower bound &lt; 25% may include unwanted gray/desaturated colors</source>
        <translation>Bufor dolnej granicy nasycenia (odejmowany od środka).
• Zakres: 0-100%
• Dodaje tolerancję poniżej nasycenia centralnego
• Większe wartości wykrywają bardziej odbarwione/szarawe kolory
• Uwaga: bardzo niskie nasycenie obejmuje kolory szare
OSTRZEŻENIE: Dolna granica &lt; 25% może obejmować niepożądane szare/odbarwione kolory</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1032" />
        <source>Saturation upper bound buffer (add to center).
• Range: 0-100%
• Adds tolerance above the center saturation
• Larger values detect more saturated/vivid colors
• Higher saturation generally safe to increase</source>
        <translation>Bufor górnej granicy nasycenia (dodawany do środka).
• Zakres: 0-100%
• Dodaje tolerancję powyżej nasycenia centralnego
• Większe wartości wykrywają bardziej nasycone/żywe kolory
• Zwiększenie górnego nasycenia jest z reguły bezpieczne</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1043" />
        <source>Final saturation detection range.
Shows the complete min-max saturation range that will be detected.
Calculated as: (center - minus buffer) to (center + plus buffer)</source>
        <translation>Końcowy zakres detekcji nasycenia (Saturation).
Pokazuje pełny zakres min-max nasycenia, który będzie wykrywany.
Obliczany jako: (środek - dolny bufor) do (środek + górny bufor)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1050" />
        <source>WARNING: Too low of a Saturation level can result in false positives!</source>
        <translation>OSTRZEŻENIE: Zbyt niski poziom nasycenia może skutkować fałszywymi wykryciami!</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1054" />
        <source>Saturation range warning.
Your lower saturation bound is below 25%.
Low saturation includes grayish/washed out colors.
May detect unwanted gray or desaturated objects.</source>
        <translation>Ostrzeżenie o zakresie nasycenia.
Twoja dolna granica nasycenia wynosi poniżej 25%.
Niskie nasycenie obejmuje szarawe/wyblakłe kolory.
Może to spowodować wykrywanie niepożądanych szarych lub odbarwionych obiektów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1062" />
        <source>Val:</source>
        <translation>Jasność (Val):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1063" />
        <source>Value channel (brightness): 0-100%</source>
        <translation>Kanał wartości (jasność): 0-100%</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1068" />
        <source>Center value/brightness (average of selected pixels).
Automatically calculated from your selection.
Range: 0-100% (0%=black, 100%=bright)</source>
        <translation>Środkowa wartość jasności (średnia z zaznaczonych pikseli).
Obliczana automatycznie z zaznaczenia.
Zakres: 0-100% (0%=czarny, 100%=jasny)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1078" />
        <source>Value lower bound buffer (subtract from center).
• Range: 0-100%
• Adds tolerance below the center brightness
• Larger values detect darker versions of the color
• Be careful: very low value includes very dark/black colors
WARNING: Lower bound &lt; 25% may include unwanted shadows or dark objects</source>
        <translation>Bufor dolnej granicy jasności (odejmij od środka).
• Zakres: 0-100%
• Dodaje tolerancję poniżej jasności środkowej
• Większe wartości wykrywają ciemniejsze odcienie koloru
• Zachowaj ostrożność: bardzo niska wartość uwzględnia kolory bardzo ciemne/czarne
OSTRZEŻENIE: Dolna granica &lt; 25% może objąć niepożądane cienie lub ciemne obiekty</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1092" />
        <source>Value upper bound buffer (add to center).
• Range: 0-100%
• Adds tolerance above the center brightness
• Larger values detect brighter versions of the color
• Higher brightness generally safe to increase</source>
        <translation>Bufor górnej granicy jasności (dodaj do środka).
• Zakres: 0-100%
• Dodaje tolerancję powyżej jasności środkowej
• Większe wartości wykrywają jaśniejsze warianty koloru
• Zwiększenie wyższej jasności jest na ogół bezpieczne</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1103" />
        <source>Final value/brightness detection range.
Shows the complete min-max brightness range that will be detected.
Calculated as: (center - minus buffer) to (center + plus buffer)</source>
        <translation>Końcowy zakres detekcji wartości/jasności (Value).
Pokazuje pełny zakres min-max jasności, który będzie wykrywany.
Obliczany jako: (środek - dolny bufor) do (środek + górny bufor)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1110" />
        <source>WARNING: Too low of a Value level can result in false positives!</source>
        <translation>OSTRZEŻENIE: Zbyt niski poziom jasności może skutkować fałszywymi wykryciami!</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1114" />
        <source>Value range warning.
Your lower value bound is below 25%.
Low value includes very dark colors.
May detect unwanted shadows or dark objects.</source>
        <translation>Ostrzeżenie zakresu jasności.
Dolna granica jasności jest poniżej 25%.
Niska wartość uwzględnia bardzo ciemne kolory.
Może wykrywać niepożądane cienie lub ciemne obiekty.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1124" />
        <source>Statistics</source>
        <translation>Statystyki</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1126" />
        <source>Statistics about your current selection.
Shows how many pixels are selected and what percentage of the image they represent.</source>
        <translation>Statystyki dotyczące bieżącego zaznaczenia.
Pokazuje, ile pikseli jest zaznaczonych i jaki procent obrazu reprezentują.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1130" />
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1225" />
        <source>Selected Pixels: 0</source>
        <translation>Wybrane piksele: 0</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1132" />
        <source>Number of pixels currently selected.
Shows the total count of white-highlighted pixels in the main viewer.
Updates in real-time as you select colors.</source>
        <translation>Liczba aktualnie zaznaczonych pikseli.
Pokazuje łączną liczbę pikseli podświetlonych na biało w głównej przeglądarce.
Aktualizuje się w czasie rzeczywistym podczas wybierania kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1137" />
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1226" />
        <source>Coverage: 0%</source>
        <translation>Pokrycie: 0%</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1139" />
        <source>Percentage of image covered by selection.
Shows what portion of the total image is selected.
• Low %: Precise selection, may miss some target pixels
• High %: Broad selection, may include unwanted areas</source>
        <translation>Procent obrazu objęty zaznaczeniem.
Pokazuje, jaka część całego obrazu została zaznaczona.
• Niski %: Precyzyjne zaznaczenie, może pominąć część pikseli celu
• Wysoki %: Szerokie zaznaczenie, może zawierać niepożądane obszary</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1148" />
        <source>Mask Preview</source>
        <translation>Podgląd maski</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1150" />
        <source>Black and white preview of the detection mask.
Shows what pixels will be detected with current HSV ranges and buffers.</source>
        <translation>Czarno-biały podgląd maski wykrywania.
Pokazuje, które piksele zostaną wykryte przy bieżących zakresach HSV i buforach.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1161" />
        <source>Grayscale mask preview.
• White pixels: Will be detected with current settings
• Black pixels: Will NOT be detected
Updates automatically when you adjust buffers.
Use this to verify your HSV range captures the target without false positives.</source>
        <translation>Podgląd maski w odcieniach szarości.
• Białe piksele: Zostaną wykryte przy bieżących ustawieniach
• Czarne piksele: NIE zostaną wykryte
Aktualizuje się automatycznie przy zmianie buforów.
Użyj tego, aby sprawdzić, czy zakres HSV obejmuje cel bez fałszywych alarmów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1179" />
        <source>Select Image</source>
        <translation>Wybierz obraz</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1180" />
        <source>Images (*.png *.jpg *.jpeg *.bmp)</source>
        <translation>Obrazy (*.png *.jpg *.jpeg *.bmp)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1237" />
        <source>Selected Pixels: {0:,}</source>
        <translation>Wybrane piksele: {0:,}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1238" />
        <source>Coverage: {0:.1f}%</source>
        <translation>Pokrycie: {0:.1f}%</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1476" />
        <source>
&lt;h2&gt;HSV Color Range Assistant - Help&lt;/h2&gt;

&lt;p&gt;This tool helps you pick the HSV color range of a specific color in a photo.
Click on the BROWSE button to open an image.&lt;/p&gt;

&lt;h3&gt;Navigation:&lt;/h3&gt;
&lt;p&gt;• Use the mouse scroll wheel to zoom in/out of the image&lt;br&gt;
• Use the left mouse button to drag the image around and pan it&lt;/p&gt;

&lt;h3&gt;Color Selection:&lt;/h3&gt;
&lt;p&gt;• Hold the &lt;b&gt;CTRL/OPTION key&lt;/b&gt; while left clicking on a color in the image that you want to select&lt;br&gt;
• All pixels in the image that share that HSV color value will be selected and highlighted in white&lt;/p&gt;

&lt;h3&gt;Selection Radius:&lt;/h3&gt;
        &lt;p&gt;You can adjust the Selection Radius of the mouse cursor to be larger or smaller.
        When you CTRL click it will select all colors within that radius of the mouse cursor.&lt;/p&gt;

&lt;h3&gt;Corrections:&lt;/h3&gt;
&lt;p&gt;If you make a mistake you can UNDO the last selection or you can press the RESET button to start over.&lt;/p&gt;

&lt;h3&gt;Mask Preview:&lt;/h3&gt;
        &lt;p&gt;On the right side the Mask Preview section will show you what pixels in the image were selected.
        If you see pixels outside of your target object that you are selecting that means you may need to
        adjust the Color Tolerance or be more careful with your selections.&lt;/p&gt;
</source>
        <translation>
&lt;h2&gt;Asystent zakresu kolorów HSV — Pomoc&lt;/h2&gt;

&lt;p&gt;To narzędzie pomaga dobrać zakres kolorów HSV dla konkretnego koloru na zdjęciu.
Kliknij przycisk PRZEGLĄDAJ, aby otworzyć zdjęcie.&lt;/p&gt;

&lt;h3&gt;Nawigacja:&lt;/h3&gt;
&lt;p&gt;• Użyj kółka myszy, aby przybliżać/oddalać zdjęcie&lt;br&gt;
• Użyj lewego przycisku myszy, aby przeciągać i przesuwać zdjęcie&lt;/p&gt;

&lt;h3&gt;Wybór koloru:&lt;/h3&gt;
&lt;p&gt;• Przytrzymaj &lt;b&gt;klawisz CTRL/OPTION&lt;/b&gt; i kliknij lewym przyciskiem myszy kolor na zdjęciu, który chcesz wybrać&lt;br&gt;
• Wszystkie piksele na zdjęciu o tej samej wartości koloru HSV zostaną zaznaczone i podświetlone na biało&lt;/p&gt;

&lt;h3&gt;Promień zaznaczenia:&lt;/h3&gt;
        &lt;p&gt;Możesz powiększyć lub zmniejszyć promień zaznaczenia kursora myszy.
        Po kliknięciu z wciśniętym klawiszem CTRL zostaną zaznaczone wszystkie kolory w tym promieniu od kursora myszy.&lt;/p&gt;

&lt;h3&gt;Korekty:&lt;/h3&gt;
&lt;p&gt;Jeśli się pomylisz, możesz COFNĄĆ ostatnie zaznaczenie lub nacisnąć przycisk RESETUJ, aby zacząć od nowa.&lt;/p&gt;

&lt;h3&gt;Podgląd maski:&lt;/h3&gt;
        &lt;p&gt;Po prawej stronie sekcja Podgląd maski pokazuje, które piksele na zdjęciu zostały zaznaczone.
        Jeśli widzisz zaznaczone piksele poza obiektem docelowym, może to oznaczać,
        że należy dostosować tolerancję kolorów lub dokładniej dokonywać zaznaczeń.&lt;/p&gt;
</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRangeAssistant.py" line="1504" />
        <source>HSV Color Range Assistant - Help</source>
        <translation>Asystent zakresu kolorów HSV — Pomoc</translation>
    </message>
</context>
<context>
    <name>HSVColorRangeController</name>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeController.py" line="97" />
        <source>No Colors Selected</source>
        <translation>Nie wybrano kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeController.py" line="120" />
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeController.py" line="125" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeController.py" line="176" />
        <source>Hue Expansion</source>
        <translation>Rozszerzenie odcienia</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeController.py" line="178" />
        <source>When enabled, expand each AOI through neighbors whose hue is within +/- {0}
(OpenCV units) of the mean hue of the original detected pixels.
Pixels with saturation below {1}% or value below {2}% are excluded.</source>
        <translation>Gdy włączone, rozszerza każdy AOI o sąsiadujące piksele, których odcień mieści się w granicach +/- {0}
(jednostki OpenCV) od średniego odcienia pierwotnie wykrytych pikseli.
Piksele o nasyceniu poniżej {1}% lub jasności poniżej {2}% są wykluczane.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeController.py" line="468" />
        <source>Please add at least one color to detect.</source>
        <translation>Dodaj co najmniej jeden kolor do wykrycia.</translation>
    </message>
</context>
<context>
    <name>HSVColorRangeWizard</name>
    <message>
        <location filename="../resources/views/algorithms/HSVColorRangeWizard.ui" line="16" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
</context>
<context>
    <name>HSVColorRangeWizardController</name>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeWizardController.py" line="53" />
        <source>No Colors Selected</source>
        <translation>Nie wybrano kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeWizardController.py" line="63" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeWizardController.py" line="99" />
        <source>Hue Expansion</source>
        <translation>Rozszerzenie odcienia</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeWizardController.py" line="101" />
        <source>When enabled, expand each AOI through neighbors whose hue is within +/- {0}
(OpenCV units) of the mean hue of the original detected pixels.
Pixels with saturation below {1}% or value below {2}% are excluded.</source>
        <translation>Gdy włączone, rozszerza każdy AOI o sąsiadujące piksele, których odcień mieści się w granicach +/- {0}
(jednostki OpenCV) od średniego odcienia pierwotnie wykrytych pikseli.
Piksele o nasyceniu poniżej {1}% lub jasności poniżej {2}% są wykluczane.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/controllers/HSVColorRangeWizardController.py" line="408" />
        <source>Please add at least one color to detect.</source>
        <translation>Dodaj co najmniej jeden kolor do wykrycia.</translation>
    </message>
</context>
<context>
    <name>HSVColorRowWizardWidget</name>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVColorRowWizardWidget.py" line="392" />
        <location filename="../app/algorithms/Shared/views/HSVColorRowWizardWidget.py" line="392" />
        <source>H: {h_min}-{h_max}°, S: {s_min}-{s_max}, V: {v_min}-{v_max}</source>
        <translation>H: {h_min}-{h_max}°, S: {s_min}-{s_max}, V: {v_min}-{v_max}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/HSVColorRowWizardWidget.py" line="212" />
        <source>Match
Tolerance:</source>
        <translation>Tolerancja
dopasowania:</translation>
    </message>
</context>
<context>
    <name>HSVRangePickerWidget</name>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="90" />
        <source>HEX:</source>
        <translation>HEX:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="93" />
        <source>Hexadecimal color code input.
Enter colors as hex codes (e.g., #FF0000 for red).</source>
        <translation>Wprowadzanie szesnastkowego kodu koloru.
Wprowadź kolory jako kody hex (np. #FF0000 dla czerwonego).</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="102" />
        <source>Enter a hexadecimal color code.
• Format: #RRGGBB (e.g., #FF0000 for red, #00FF00 for green)
• Also accepts short format: #RGB (e.g., #F00 for red)
Type or paste a hex code to quickly set a specific color.
The color will be converted to HSV automatically.</source>
        <translation>Wprowadź szesnastkowy kod koloru (HEX).
• Format: #RRGGBB (np. #FF0000 dla czerwonego, #00FF00 dla zielonego)
• Akceptuje także format skrócony: #RGB (np. #F00 dla czerwonego)
Wpisz lub wklej kod HEX, aby szybko ustawić konkretny kolor.
Kolor zostanie automatycznie przekonwertowany na HSV.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="111" />
        <source>Reset to Default</source>
        <translation>Przywróć domyślne</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="114" />
        <source>Reset to default color and ranges.
• Color: Pure red (H:0°, S:100%, V:100%)
• Hue range: ±20° (total 40° range)
• Saturation range: ±20%
• Value range: ±20%
Use this to start over with standard settings.</source>
        <translation>Przywróć domyślny kolor i zakresy.
• Kolor: Czysta czerwień (H:0°, S:100%, V:100%)
• Zakres odcienia: ±20° (łączny zakres 40°)
• Zakres nasycenia: ±20%
• Zakres jasności: ±20%
Użyj tego, aby zacząć od nowa ze standardowymi ustawieniami.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="137" />
        <source>Saturation / Value</source>
        <translation>Nasycenie / Jasność</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="141" />
        <source>Saturation and Value (brightness) selector.
Saturation controls color intensity (left=gray, right=vivid).
Value controls brightness (bottom=dark, top=bright).</source>
        <translation>Wybór nasycenia i jasności (Value).
Nasycenie kontroluje intensywność koloru (lewo=szary, prawo=żywy).
Jasność kontroluje luminancję (dół=ciemny, góra=jasny).</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="149" />
        <source>Interactive Saturation/Value selector.
• Click anywhere to set the center color's saturation and brightness
• White circle = current center color position
• White rectangle = detection range (adjustable)
• Drag white corner handles to adjust saturation/value ranges
• Horizontal range = saturation tolerance
• Vertical range = value/brightness tolerance
Larger ranges detect more color variations but may include unwanted colors.</source>
        <translation>Interaktywny selektor Nasycenia/Jasności.
• Kliknij w dowolnym miejscu, aby ustawić nasycenie i jasność koloru środkowego
• Białe koło = bieżąca pozycja koloru środkowego
• Biały prostokąt = zakres wykrywania (regulowany)
• Przeciągaj białe narożne uchwyty, aby dostosować zakresy nasycenia/jasności
• Zakres poziomy = tolerancja nasycenia
• Zakres pionowy = tolerancja jasności
Większe zakresy wykrywają więcej wariantów kolorów, ale mogą uwzględniać niepożądane kolory.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="165" />
        <source>Hue</source>
        <translation>Odcień</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="169" />
        <source>Hue (color type) selector.
Hue represents the actual color: red, orange, yellow, green, cyan, blue, purple, magenta.</source>
        <translation>Wybór odcienia (typu koloru).
Odcień reprezentuje właściwą barwę: czerwony, pomarańczowy, żółty, zielony, cyjan, niebieski, fioletowy, magenta.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="176" />
        <source>Interactive Hue color ring selector.
• Click on the ring to select a hue (color type)
• White line = current center hue
• Gray arcs and lines = hue detection range (adjustable)
• Drag white circle handles to adjust hue range
• Left handle = lower bound (minus range)
• Right handle = upper bound (plus range)
Warning: Hue ranges wider than 60° may detect too many colors.</source>
        <translation>Interaktywny selektor pierścienia odcienia barwy.
• Kliknij na pierścień, aby wybrać odcień (typ koloru)
• Biała linia = bieżący odcień centralny
• Szare łuki i linie = zakres wykrywania odcienia (regulowany)
• Przeciągaj białe okrągłe uchwyty, aby dostosować zakres odcienia
• Lewy uchwyt = dolna granica (zakres ujemny)
• Prawy uchwyt = górna granica (zakres dodatni)
Ostrzeżenie: Zakresy odcienia szersze niż 60° mogą wykrywać zbyt wiele kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="205" />
        <source>Use Image</source>
        <translation>Użyj obrazu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="208" />
        <source>Open HSV Color Range Assistant.
Advanced tool for selecting colors from an image:
• Load an image from your input folder
• Click on pixels to sample colors
• Automatically calculates optimal HSV ranges
• See real-time preview of detection results
Recommended for finding the best color range for your target.</source>
        <translation>Otwórz Asystenta zakresu kolorów HSV.
Zaawansowane narzędzie do wybierania barw ze zdjęcia:
• Wczytaj obraz z folderu wejściowego
• Klikaj piksele, aby pobierać próbki kolorów
• Automatycznie oblicza optymalne zakresy HSV
• Zobacz podgląd wyników detekcji w czasie rzeczywistym
Zalecane do znalezienia optymalnego zakresu kolorów dla poszukiwanego celu.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="219" />
        <source>Pick Screen Color</source>
        <translation>Pobierz kolor z ekranu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="222" />
        <source>Pick a color from anywhere on your screen.
Opens a color picker that lets you:
• Click anywhere on your screen to sample a color
• Sample from other applications or images
The picked color will be set as the center color.
Ranges remain unchanged - adjust manually after picking.</source>
        <translation>Pobierz kolor z dowolnego miejsca na ekranie.
Otwiera selektor kolorów, który umożliwia:
• Kliknięcie w dowolnym miejscu na ekranie w celu pobrania próbki koloru
• Pobieranie próbek z innych aplikacji lub obrazów
Pobrany kolor zostanie ustawiony jako kolor centralny.
Zakresy pozostają bez zmian – dostosuj je ręcznie po pobraniu.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="232" />
        <source>Add to Custom Colors</source>
        <translation>Dodaj do kolorów niestandardowych</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="235" />
        <source>Save current color to Custom Colors palette.
Adds the current center color to the first empty slot in Custom Colors.
• Only saves the color, not the ranges
• Click saved colors to quickly reuse them
• Custom colors persist across sessions
Useful for building a palette of frequently used colors.</source>
        <translation>Zapisz bieżący kolor do palety Kolorów niestandardowych.
Dodaje bieżący kolor centralny do pierwszego wolnego miejsca w Kolorach niestandardowych.
• Zapisuje tylko kolor, bez zakresów
• Kliknij zapisane kolory, aby szybko użyć ich ponownie
• Kolory niestandardowe są zachowywane między sesjami
Przydatne do tworzenia palety często używanych kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="253" />
        <source>Basic Colors:</source>
        <translation>Kolory podstawowe:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="256" />
        <source>Preset basic color palette.
Quick access to common colors like red, orange, yellow, green, cyan, blue, purple, and grayscale.
Click any color swatch to set it as the center color.</source>
        <translation>Wstępnie zdefiniowana podstawowa paleta kolorów.
Szybki dostęp do popularnych kolorów, takich jak czerwony, pomarańczowy, żółty, zielony, cyjan, niebieski, fioletowy i skala szarości.
Kliknij dowolną próbkę koloru, aby ustawić ją jako kolor centralny.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="264" />
        <source>Basic color swatches.
Click any color to quickly set it as your center color.
• Top row: Primary colors and tints
• Bottom row: Grayscale and darker shades
Useful for quickly selecting standard colors.</source>
        <translation>Próbki kolorów podstawowych.
Kliknij dowolny kolor, aby szybko ustawić go jako kolor środkowy.
• Górny rząd: Kolory podstawowe i odcienie jasne
• Dolny rząd: Skala szarości i odcienie ciemne
Przydatne do szybkiego wybierania standardowych kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="274" />
        <source>Custom Colors:</source>
        <translation>Własne kolory:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="277" />
        <source>Your saved custom color palette.
Colors you've saved using 'Add to Custom Colors' button.
Click any saved color to reuse it.</source>
        <translation>Twoja zapisana niestandardowa paleta kolorów.
Kolory zapisane przyciskiem „Dodaj do kolorów niestandardowych”.
Kliknij dowolny zapisany kolor, aby użyć go ponownie.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="285" />
        <source>Custom color swatches.
Click any color to set it as your center color.
• Empty slots shown as gray
• Use 'Add to Custom Colors' button to save current color
• Custom colors persist across sessions
Build your own palette of frequently used colors.</source>
        <translation>Próbki własnych kolorów.
Kliknij dowolny kolor, aby ustawić go jako kolor centralny.
• Puste pola są widoczne jako szare
• Użyj przycisku 'Dodaj do własnych kolorów', aby zapisać bieżący kolor
• Własne kolory są zachowywane między sesjami
Zbuduj własną paletę często używanych kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="461" />
        <source>Current HSV color range summary.
Shows the center color and detection ranges in real-time.
Warning indicators appear when ranges may cause detection issues.</source>
        <translation>Bieżące podsumowanie zakresu kolorów HSV.
Pokazuje kolor centralny i zakresy detekcji w czasie rzeczywistym.
Wskaźniki ostrzegawcze pojawiają się, gdy zakresy mogą powodować problemy z detekcją.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="470" />
        <source>Center HSV:</source>
        <translation>Środkowe HSV:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="470" />
        <source>Hue Range:</source>
        <translation>Zakres odcienia:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="470" />
        <source>Sat Range:</source>
        <translation>Zakres nasycenia:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="470" />
        <source>Val Range:</source>
        <translation>Zakres jasności (Val):</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="472" />
        <source>Current center HSV color values.
H = Hue (0-360°), S = Saturation (0-100%), V = Value/brightness (0-100%).</source>
        <translation>Bieżące wartości centralnego koloru HSV.
H = Odcień (0–360°), S = Nasycenie (0–100%), V = Wartość/jasność (0–100%).</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="473" />
        <source>Hue detection range (minus/plus from center).
Total range = minus + plus. Warning shown if total &gt; 60°.</source>
        <translation>Zakres wykrywania odcienia (minus/plus od środka).
Łączny zakres = minus + plus. Ostrzeżenie wyświetlane, gdy suma &gt; 60°.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="474" />
        <source>Saturation detection range (minus/plus from center).
Warning shown if lower bound &lt; 25%.</source>
        <translation>Zakres detekcji nasycenia (minus/plus od środka).
Ostrzeżenie pojawia się, gdy dolna granica &lt; 25%.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="475" />
        <source>Value detection range (minus/plus from center).
Warning shown if lower bound &lt; 25%.</source>
        <translation>Zakres detekcji jasności (minus/plus od środka).
Ostrzeżenie wyświetlane, jeśli dolna granica &lt; 25%.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="497" />
        <source>⚠ Too wide!</source>
        <translation>⚠ Zbyt szeroki!</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="502" />
        <source>Hue range warning.
Your hue range is wider than 60° total.
Wide hue ranges may detect too many different colors.
Consider narrowing the range for more accurate detection.</source>
        <translation>Ostrzeżenie o zakresie odcienia.
Twój łączny zakres odcienia przekracza 60°.
Szerokie zakresy odcienia mogą wykrywać zbyt wiele różnych kolorów.
Rozważ zawężenie zakresu dla dokładniejszego wykrywania.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="510" />
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="523" />
        <source>⚠ Too low!</source>
        <translation>⚠ Zbyt niski!</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="515" />
        <source>Saturation range warning.
Your saturation lower bound is below 25%.
Low saturation includes grayish/washed out colors.
May detect unintended gray or desaturated colors.</source>
        <translation>Ostrzeżenie o zakresie nasycenia.
Dolna granica nasycenia wynosi poniżej 25%.
Niskie nasycenie obejmuje szarawe/wyblakłe kolory.
Może to spowodować wykrywanie niezamierzonych szarych lub odbarwionych kolorów.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/HSVColorRange/views/HSVRangePickerWidget.py" line="528" />
        <source>Value range warning.
Your value lower bound is below 25%.
Low value includes very dark colors.
May detect shadows or dark unintended objects.</source>
        <translation>Ostrzeżenie zakresu jasności.
Dolna granica jasności jest poniżej 25%.
Niska wartość uwzględnia bardzo ciemne kolory.
Może wykrywać cienie lub ciemne niezamierzone obiekty.</translation>
    </message>
</context>
<context>
    <name>HeatmapViewerDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="34" />
        <source>AOI Detection Heatmap</source>
        <translation>Mapa cieplna wykryć AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="59" />
        <source>Threshold</source>
        <translation>Próg</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="62" />
        <source>Percentile:</source>
        <translation>Percentyl:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="81" />
        <source>Grid Resolution</source>
        <translation>Rozdzielczość siatki</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="86" />
        <source>Low (100)</source>
        <translation>Niska (100)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="87" />
        <source>Medium (200)</source>
        <translation>Średnia (200)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="88" />
        <source>High (400)</source>
        <translation>Wysoka (400)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="114" />
        <source>Hot zones (colored) show high-density detection areas. Gray zones are below the threshold. Adjust the threshold to control what counts as a hot zone.</source>
        <translation>Gorące strefy (kolorowe) pokazują obszary o dużej gęstości detekcji. Szare strefy są poniżej progu. Dostosuj próg, aby kontrolować, co jest uznawane za gorącą strefę.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="126" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HeatmapViewerDialog.py" line="150" />
        <source>No heatmap data available</source>
        <translation>Brak danych mapy cieplnej</translation>
    </message>
</context>
<context>
    <name>HelpDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HelpDialog.py" line="25" />
        <source>Viewer Help</source>
        <translation>Pomoc przeglądarki</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/HelpDialog.py" line="60" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
</context>
<context>
    <name>ImageAdjustmentDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="83" />
        <source>Image Adjustment</source>
        <translation>Korekta obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="96" />
        <source>Adjustments</source>
        <translation>Korekty</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="124" />
        <source>Exposure:</source>
        <translation>Ekspozycja:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="127" />
        <source>Highlights:</source>
        <translation>Wyróżnienia:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="130" />
        <source>Shadows:</source>
        <translation>Cienie:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="133" />
        <source>Clarity:</source>
        <translation>Przejrzystość:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="136" />
        <source>Radius:</source>
        <translation>Promień:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="146" />
        <source>Reset</source>
        <translation>Resetuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="147" />
        <source>Apply</source>
        <translation>Zastosuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ImageAdjustmentDialog.py" line="148" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
</context>
<context>
    <name>ImageAnalysisGuide</name>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="14" />
        <source>Image Analysis Guide</source>
        <translation>Przewodnik analizy obrazu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="39" />
        <source>Welcome to ADIAT</source>
        <translation>Witamy w ADIAT</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="67" />
        <source>Select a results file from a previous analysis: an ADIAT_Data.xml result, or a batch's Search Coordinator project (ADIAT_Search_*.xml).</source>
        <translation>Wybierz plik wyników z poprzedniej analizy: plik wynikowy ADIAT_Data.xml lub projekt Koordynatora poszukiwań partii (ADIAT_Search_*.xml).</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="79" />
        <source>No file selected</source>
        <translation>Nie wybrano pliku</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="94" />
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="266" />
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="307" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="123" />
        <source>What would you like to do?</source>
        <translation>Co chcesz zrobić?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="160" />
        <source>Start New Image Analysis</source>
        <translation>Rozpocznij nową analizę obrazu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="178" />
        <source>Review Existing Image Analysis</source>
        <translation>Przeglądaj istniejącą analizę obrazu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="223" />
        <source>Select Directories</source>
        <translation>Wybierz katalogi</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="245" />
        <source>Where are the images you want to analyze?</source>
        <translation>Gdzie znajdują się obrazy, które chcesz przeanalizować?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="286" />
        <source>Where do you want ADIAT to store the output files?</source>
        <translation>Gdzie ADIAT ma zapisać pliki wyjściowe?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="348" />
        <source>Image Capture Information</source>
        <translation>Informacje o wykonaniu zdjęcia</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="370" />
        <source>What drone/camera was used to capture images?</source>
        <translation>Jaki dron/aparat został użyty do wykonania zdjęć?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="400" />
        <source>At what above ground level (AGL) altitude was the drone flying?</source>
        <translation>Na jakiej wysokości nad poziomem gruntu (AGL) leciał dron?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="452" />
        <source>ft</source>
        <translation>ft</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="457" />
        <source>m</source>
        <translation>m</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="495" />
        <source>Estimated Ground Sampling Distance (GSD):</source>
        <translation>Szacowana rozdzielczość terenowa (GSD):</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="516" />
        <source>&lt;!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.0//EN" "http://www.w3.org/TR/REC-html40/strict.dtd"&gt;
&lt;html&gt;&lt;head&gt;&lt;meta name="qrichtext" content="1" /&gt;&lt;meta charset="utf-8" /&gt;&lt;style type="text/css"&gt;
p, li { white-space: pre-wrap; }
hr { height: 1px; border-width: 0; }
li.unchecked::marker { content: "\2610"; }
li.checked::marker { content: "\2612"; }
&lt;/style&gt;&lt;/head&gt;&lt;body style=" font-family:'Segoe UI'; font-size:11pt; font-weight:400; font-style:normal;"&gt;
&lt;p style="-qt-paragraph-type:empty; margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px; font-family:'MS Shell Dlg 2'; font-size:9pt;"&gt;&lt;br /&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.0//EN" "http://www.w3.org/TR/REC-html40/strict.dtd"&gt;
&lt;html&gt;&lt;head&gt;&lt;meta name="qrichtext" content="1" /&gt;&lt;meta charset="utf-8" /&gt;&lt;style type="text/css"&gt;
p, li { white-space: pre-wrap; }
hr { height: 1px; border-width: 0; }
li.unchecked::marker { content: "\2610"; }
li.checked::marker { content: "\2612"; }
&lt;/style&gt;&lt;/head&gt;&lt;body style=" font-family:'Segoe UI'; font-size:11pt; font-weight:400; font-style:normal;"&gt;
&lt;p style="-qt-paragraph-type:empty; margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px; font-family:'MS Shell Dlg 2'; font-size:9pt;"&gt;&lt;br /&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="526" />
        <source>--</source>
        <translation>--</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="565" />
        <source>Search Target Size</source>
        <translation>Rozmiar celu poszukiwań</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="590" />
        <source>Approximately how large are the objects you're wanting to identify?</source>
        <translation>Jakiej w przybliżeniu wielkości są obiekty, które chcesz zidentyfikować?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="621" />
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;More Examples:&lt;/span&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1 sqft – Hat, Helmet, Plastic Bag &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;3 sqft – Cat, Daypack &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;6 sqft – Large Pack, Medium Dog &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;12 sqft – Sleeping Bag, Large Dog &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;50 sqft – Small Boat, 2-Person Tent &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;200 sqft – Car/SUV, Small Pickup Truck, Large Tent &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1000 sqft – House &lt;/li&gt;&lt;/ul&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;Więcej przykładów:&lt;/span&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1 sqft – Czapka, kask, plastikowa torba &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;3 sqft – Kot, mały plecak &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;6 sqft – Duży plecak, średni pies &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;12 sqft – Śpiwór, duży pies &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;50 sqft – Mała łódź, namiot 2-osobowy &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;200 sqft – Samochód/SUV, mały pickup, duży namiot &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1000 sqft – Dom &lt;/li&gt;&lt;/ul&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="660" />
        <source>ALGORITHM SELECTION GUIDE</source>
        <translation>PORADNIK WYBORU ALGORYTMU</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="682" />
        <source>Are you using thermal images?</source>
        <translation>Czy używasz zdjęć termowizyjnych?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="727" />
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1114" />
        <source>Yes</source>
        <translation>Tak</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="758" />
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1099" />
        <source>No</source>
        <translation>Nie</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="831" />
        <source>Reset</source>
        <translation>Resetuj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/ImageAnalysisGuide.py" line="147" />
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="888" />
        <source>Algorithm Parameters</source>
        <translation>Parametry algorytmu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="918" />
        <source>General Settings</source>
        <translation>Ustawienia ogólne</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="940" />
        <source>What color should be used to highlight Areas of Interest (AOIs)?</source>
        <translation>Jaki kolor powinien być używany do wyróżniania obszarów zainteresowania (AOI)?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="960" />
        <source>Select Color</source>
        <translation>Wybierz kolor</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1009" />
        <source>How many images should be processed at the same time?</source>
        <translation>Ile obrazów ma być przetwarzanych jednocześnie?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1033" />
        <source>Run Benchmark</source>
        <translation>Uruchom test wydajności</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1056" />
        <source>What resolution should images be processed at?</source>
        <translation>W jakiej rozdzielczości obrazy powinny być przetwarzane?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1084" />
        <source>Were the images captured in different lighting conditions?</source>
        <translation>Czy zdjęcia zostały wykonane w różnych warunkach oświetleniowych?</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1177" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1189" />
        <source>Skip this wizard in the future</source>
        <translation>Pomiń ten kreator w przyszłości</translation>
    </message>
    <message>
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1217" />
        <source>Back</source>
        <translation>Wstecz</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/ImageAnalysisGuide.py" line="261" />
        <location filename="../app/core/controllers/images/ImageAnalysisGuide.py" line="266" />
        <location filename="../app/core/controllers/images/ImageAnalysisGuide.py" line="272" />
        <location filename="../resources/views/images/ImageAnalysisGuide.ui" line="1229" />
        <source>Continue</source>
        <translation>Kontynuuj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/ImageAnalysisGuide.py" line="102" />
        <source>ADIAT Image Analysis Guide</source>
        <translation>Poradnik analizy zdjęć ADIAT</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/ImageAnalysisGuide.py" line="256" />
        <source>Load Results</source>
        <translation>Wczytaj wyniki</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/ImageAnalysisGuide.py" line="269" />
        <source>Start Processing</source>
        <translation>Rozpocznij przetwarzanie</translation>
    </message>
</context>
<context>
    <name>ImageCapturePage</name>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="78" />
        <source>Select Drone/Camera</source>
        <translation>Wybierz drona/kamerę</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="82" />
        <source>No drones available</source>
        <translation>Brak dostępnych dronów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="126" />
        <source>Other</source>
        <translation>Inne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="162" />
        <source>Error loading drone data</source>
        <translation>Błąd ładowania danych drona</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="240" />
        <source>-- (Invalid camera data)</source>
        <translation>-- (Nieprawidłowe dane kamery)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="473" />
        <source>{sensor_name}: Focal length not found in image EXIF</source>
        <translation>{sensor_name}: Nie znaleziono ogniskowej w danych EXIF obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="475" />
        <source>{sensor_name}: Select input directory to extract focal length from images</source>
        <translation>{sensor_name}: Wybierz katalog wejściowy, aby wyodrębnić ogniskową ze zdjęć</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="482" />
        <source>-- (Missing camera data)</source>
        <translation>-- (Brak danych kamery)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="483" />
        <source>Unable to calculate GSD. Sensor dimensions found, but:</source>
        <translation>Nie można obliczyć GSD. Znaleziono wymiary matrycy, ale:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="484" />
        <source>• Focal length is required (available from image EXIF data)</source>
        <translation>• Wymagana jest ogniskowa (dostępna z danych EXIF obrazu)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="485" />
        <source>GSD calculation requires an actual image file to extract focal length.</source>
        <translation>Obliczenie GSD wymaga rzeczywistego pliku zdjęcia w celu odczytania ogniskowej.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="491" />
        <source>-- (Error)</source>
        <translation>-- (Błąd)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="523" />
        <source>Sensor {n}</source>
        <translation>Sensor {n}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="525" />
        <source>Primary</source>
        <translation>Główny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ImageCapturePage.py" line="527" />
        <source>Sensor</source>
        <translation>Sensor</translation>
    </message>
</context>
<context>
    <name>ImageLoadController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/image/ImageLoadController.py" line="118" />
        <source>(Image {current} of {total})</source>
        <translation>(Zdjęcie {current} z {total})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/image/ImageLoadController.py" line="474" />
        <source>Error Loading Image</source>
        <translation>Błąd ładowania zdjęcia</translation>
    </message>
</context>
<context>
    <name>InputProcessingTab</name>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="31" />
        <source>Processing Resolution</source>
        <translation>Rozdzielczość przetwarzania</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="36" />
        <source>Resolution:</source>
        <translation>Rozdzielczość:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="41" />
        <source>Original</source>
        <translation>Oryginał</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="52" />
        <source>Custom</source>
        <translation>Własne</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="61" />
        <source>Select a preset resolution for processing. Lower resolutions are faster but less detailed.
'Original' uses the video's native resolution (no downsampling).
720P (1280x720) provides excellent balance between speed and detection accuracy.
Select 'Custom' to manually set width and height.</source>
        <translation>Wybierz wstępnie zdefiniowaną rozdzielczość do przetwarzania. Niższe rozdzielczości są szybsze, ale mniej szczegółowe.
„Oryginał” używa natywnej rozdzielczości wideo (bez zmniejszania próbkowania).
720P (1280x720) zapewnia doskonałą równowagę między szybkością a dokładnością detekcji.
Wybierz „Niestandardowa”, aby ręcznie ustawić szerokość i wysokość.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="71" />
        <source>Width:</source>
        <translation>Szerokość:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="78" />
        <source>Custom processing width in pixels (320-3840).
Only enabled when 'Custom' resolution is selected.
Lower values = faster processing, less detail.</source>
        <translation>Własna szerokość przetwarzania w pikselach (320–3840).
Aktywna tylko po wybraniu rozdzielczości 'Własna'.
Niższe wartości = szybsze przetwarzanie, mniej szczegółów.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="84" />
        <source>Height:</source>
        <translation>Wysokość:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="91" />
        <source>Custom processing height in pixels (240-2160).
Only enabled when 'Custom' resolution is selected.
Lower values = faster processing, less detail.</source>
        <translation>Własna wysokość przetwarzania w pikselach (240–2160).
Aktywna tylko po wybraniu rozdzielczości 'Własna'.
Niższe wartości = szybsze przetwarzanie, mniej szczegółów.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="107" />
        <source>Performance Options</source>
        <translation>Opcje wydajności</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="112" />
        <source>Frame Rate:</source>
        <translation>Klatkaż (FPS):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="118" />
        <source>Source FPS</source>
        <translation>FPS źródła</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="133" />
        <source>Limit the frame rate for processing.

• Source FPS - Follow the source cadence (live sources may apply a safety cap)
• 30 FPS - Good balance of smoothness and performance
• 25 FPS - Standard for PAL video
• 20 FPS - Reduced CPU usage
• 15 FPS - Lower CPU usage
• 10 FPS - Significant CPU savings
• 5 FPS - Maximum CPU savings, may miss fast objects

Lower frame rates reduce CPU usage but may miss fast-moving objects.
Detections persist between skipped frames for visual continuity.</source>
        <translation>Ogranicz liczbę klatek na sekundę (FPS) podczas przetwarzania.

• Źródłowy FPS - Zgodnie z klatkażem źródła (źródła na żywo mogą stosować limit bezpieczeństwa)
• 30 FPS - Dobre zbalansowanie płynności i wydajności
• 25 FPS - Standard dla wideo PAL
• 20 FPS - Zmniejszone użycie procesora CPU
• 15 FPS - Niższe użycie procesora CPU
• 10 FPS - Znaczna oszczędność procesora CPU
• 5 FPS - Maksymalna oszczędność procesora CPU, ryzyko pominięcia szybkich obiektów

Niższy klatkaż zmniejsza użycie procesora, ale może pominąć szybko poruszające się obiekty.
Detekcje są utrzymywane między pominiętymi klatkami dla zachowania ciągłości wizualnej.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="148" />
        <source>Render at Processing Resolution (faster for high-res)</source>
        <translation>Renderuj w rozdzielczości przetwarzania (szybciej dla wysokich rozdzielczości)</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/InputProcessingTab.py" line="151" />
        <source>Renders detection overlays at processing resolution instead of original video resolution.
Significantly faster for high-resolution videos (1080p+) with minimal visual impact.
Example: Processing at 720p but video is 4K - renders at 720p then upscales.
Recommended: ON for high-res videos, OFF for native 720p or lower.</source>
        <translation>Renderuje nakładki detekcji w rozdzielczości przetwarzania zamiast oryginalnej rozdzielczości wideo.
Znacznie szybsze dla wideo o wysokiej rozdzielczości (1080p+) przy minimalnym wpływie na jakość obrazu.
Przykład: Przetwarzanie w 720p, ale wideo w 4K – renderuje w 720p, a następnie skaluje w górę.
Zalecane: WŁĄCZONE dla wideo o wysokiej rozdzielczości, WYŁĄCZONE dla natywnego 720p lub niższego.</translation>
    </message>
</context>
<context>
    <name>LoadingDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/LoadingDialog.py" line="12" />
        <source>Generating Report</source>
        <translation>Generowanie raportu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/LoadingDialog.py" line="29" />
        <source>Report generation in progress...</source>
        <translation>Trwa generowanie raportu...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/LoadingDialog.py" line="33" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
<context>
    <name>MRMap</name>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="29" />
        <source>Number of segments to divide each image into for MR Map analysis.
Each segment is processed independently for multi-resolution feature detection.
Performance impact:
• Higher number of segments: INCREASES processing time (more segments to analyze)
• Lower number of segments: DECREASES processing time (fewer segments to analyze)
• 1 segment: Fastest processing (analyzes whole image once)
Higher segment counts improve detection in images with varying features.</source>
        <translation>Liczba segmentów, na które dzielone jest każde zdjęcie do analizy MR Map.
Każdy segment jest przetwarzany niezależnie w celu detekcji cech w wielu rozdzielczościach.
Wpływ na wydajność:
• Większa liczba segmentów: ZWIĘKSZA czas przetwarzania (więcej segmentów do analizy)
• Mniejsza liczba segmentów: SKRACA czas przetwarzania (mniej segmentów do analizy)
• 1 segment: Najszybsze przetwarzanie (analizuje cały obraz naraz)
Większa liczba segmentów poprawia wykrywanie na zdjęciach o zróżnicowanych cechach.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="38" />
        <source>Image Segments:</source>
        <translation>Segmenty obrazu:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="56" />
        <source>Select the number of segments to divide each image into.
• Options: 1, 2, 4, 6, 9, 16, 25, 36 segments
• Default: 1 (analyze entire image as one segment)
The MR Map (Multi-Resolution Map) algorithm analyzes features at multiple scales:
• 1 segment: Process whole image (best for small images or uniform content)
• More segments: Analyze local regions independently (better for large images)
Higher segment counts improve detection in images with varying features across the scene.
Recommended: 4-9 segments for typical drone imagery.</source>
        <translation>Wybierz liczbę segmentów, na które ma zostać podzielony każdy obraz.
• Opcje: 1, 2, 4, 6, 9, 16, 25, 36 segmentów
• Domyślnie: 1 (analizuj cały obraz jako jeden segment)
Algorytm MR Map (Multi-Resolution Map) analizuje cechy w wielu skalach:
• 1 segment: Przetwarzanie całego obrazu (najlepsze dla małych obrazów lub jednolitej zawartości)
• Więcej segmentów: Niezależna analiza lokalnych obszarów (lepsza dla dużych obrazów)
Wyższa liczba segmentów poprawia detekcję na obrazach o zróżnicowanych cechach w obrębie sceny.
Zalecane: 4-9 segmentów dla typowych zdjęć z drona.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="67" />
        <source>1</source>
        <translation>1</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="72" />
        <source>2</source>
        <translation>2</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="77" />
        <source>4</source>
        <translation>4</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="82" />
        <source>6</source>
        <translation>6</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="87" />
        <source>9</source>
        <translation>9</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="92" />
        <source>16</source>
        <translation>16</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="97" />
        <source>25</source>
        <translation>25</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="102" />
        <source>36</source>
        <translation>36</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="131" />
        <source>Color Space:</source>
        <translation>Przestrzeń barw:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="149" />
        <source>Select the color space for MR Map analysis.
The MR Map algorithm analyzes features in different color representations:
• LAB: Perceptually uniform color space (default, better for color difference analysis)
• RGB: Standard red-green-blue color space (good for general use)
• HSV: Hue-Saturation-Value color space (better for color-based feature detection)
Different color spaces can improve detection depending on the image content.
Recommended: LAB for most cases, HSV for color-rich imagery.</source>
        <translation>Wybierz przestrzeń barw dla analizy MR Map.
Algorytm MR Map analizuje cechy w różnych reprezentacjach kolorów:
• LAB: Percepcyjnie jednolita przestrzeń barw (domyślna, lepsza do analizy różnic barwnych)
• RGB: Standardowa przestrzeń barw czerwony-zielony-niebieski (dobra do ogólnych zastosowań)
• HSV: Przestrzeń barw odcień-nasycenie-jasność (lepsza do detekcji cech opartych na barwie)
Różne przestrzenie barw mogą poprawić detekcję w zależności od zawartości obrazu.
Zalecane: LAB w większości przypadków, HSV dla obrazów bogatych w kolory.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="159" />
        <source>LAB</source>
        <translation>LAB</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="164" />
        <source>RGB</source>
        <translation>RGB</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="169" />
        <source>HSV</source>
        <translation>HSV</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="198" />
        <source>Window size for multi-resolution analysis.
Determines the spatial scale of features to detect.</source>
        <translation>Rozmiar okna do analizy wielorozdzielczej.
Określa przestrzenną skalę cech do wykrycia.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="202" />
        <source>Window Size:</source>
        <translation>Rozmiar okna:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="209" />
        <source>Set the window size for multi-resolution analysis.
• Range: 1 to 10
• Default: 5
The MR Map algorithm analyzes features at multiple spatial scales using sliding windows:
• Smaller values (1-3): Detect fine details and small features
• Medium values (4-6): Balanced detection (recommended for most cases)
• Larger values (7-10): Detect larger features and patterns
Window size affects the spatial resolution of feature detection.
Larger windows provide more context but may miss small objects.</source>
        <translation>Ustaw rozmiar okna dla analizy wielorozdzielczej (MR Map).
• Zakres: od 1 do 10
• Domyślnie: 5
Algorytm MR Map analizuje cechy w wielu skalach przestrzennych za pomocą przesuwnych okien:
• Mniejsze wartości (1-3): Wykrywanie drobnych szczegółów i małych cech
• Średnie wartości (4-6): Zrównoważona detekcja (zalecana w większości przypadków)
• Większe wartości (7-10): Wykrywanie większych cech i wzorców
Rozmiar okna wpływa na rozdzielczość przestrzenną detekcji cech.
Większe okna zapewniają szerszy kontekst, ale mogą pominąć małe obiekty.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="254" />
        <source>Detection threshold for MR Map feature detection.
Controls the sensitivity of feature detection across multiple resolutions.</source>
        <translation>Próg detekcji dla cech MR Map.
Określa czułość detekcji cech w wielu rozdzielczościach.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="258" />
        <source>Threshold:</source>
        <translation>Próg:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="271" />
        <source>Adjust the detection threshold for MR Map algorithm.
• Range: 1 to 200
• Default: 100
• Slider is inverted: LEFT = higher threshold, RIGHT = lower threshold
The MR Map algorithm detects features at multiple spatial resolutions:
• Lower values (1-50): Very sensitive, detects many features (may include noise)
• Medium values (51-150): Balanced detection (recommended for most cases)
• Higher values (151-200): Less sensitive, only detects prominent features
Threshold controls how distinct a feature must be to be detected.
Note: Slider appearance is inverted - move left for stricter, right for more lenient.</source>
        <translation>Dostosuj próg wykrywania dla algorytmu MR Map.
• Zakres: od 1 do 200
• Domyślnie: 100
• Suwak jest odwrócony: LEWO = wyższy próg, PRAWO = niższy próg
Algorytm MR Map wykrywa cechy w wielu rozdzielczościach przestrzennych:
• Niższe wartości (1-50): Bardzo czuły, wykrywa wiele cech (może zawierać szum)
• Średnie wartości (51-150): Zrównoważone wykrywanie (zalecane w większości przypadków)
• Wyższe wartości (151-200): Mniej czuły, wykrywa tylko wyraźne cechy
Próg określa, jak wyraźna musi być cecha, aby została wykryta.
Uwaga: Działanie suwaka jest odwrócone — przesuń w lewo, aby zaostrzyć kryteria, w prawo, aby je złagodzić.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="326" />
        <source>Current threshold value for MR Map feature detection.
Displays the value selected on the threshold slider (1-200).
Lower values = more sensitive detection.</source>
        <translation>Bieżąca wartość progowa detekcji cech MR Map.
Wyświetla wartość wybraną na suwaku progu (1–200).
Niższe wartości = bardziej czuła detekcja.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMap.ui" line="331" />
        <source>100</source>
        <translation>100</translation>
    </message>
</context>
<context>
    <name>MRMapController</name>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapController.py" line="40" />
        <source>Detection Expansion (optional)</source>
        <translation>Rozszerzanie detekcji (opcjonalne)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapController.py" line="48" />
        <source>Threshold Expansion</source>
        <translation>Rozszerzenie progu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapController.py" line="50" />
        <source>When enabled, expand each AOI to also include pixels with histogram bin-counts
below (threshold + {0}). Pixels inside the cluster rectangle are added unconditionally;
pixels outside are added if they are connected through other qualifying pixels.</source>
        <translation>Gdy włączone, rozszerza każdy AOI, aby obejmował także piksele o zliczeniach koszyka histogramu
poniżej (próg + {0}). Piksele wewnątrz prostokąta klastra są dodawane bezwarunkowo;
piksele na zewnątrz są dodawane, jeśli są połączone przez inne kwalifikujące się piksele.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapController.py" line="57" />
        <source>Hue Expansion</source>
        <translation>Rozszerzenie odcienia</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapController.py" line="59" />
        <source>When enabled, expand each AOI through neighbors whose hue is within +/- {0}
(OpenCV units) of the mean hue of the original detected pixels.
Pixels with saturation below {1}% or value below {2}% are excluded.</source>
        <translation>Gdy włączone, rozszerza każdy AOI o sąsiadujące piksele, których odcień mieści się w granicach +/- {0}
(jednostki OpenCV) od średniego odcienia pierwotnie wykrytych pikseli.
Piksele o nasyceniu poniżej {1}% lub jasności poniżej {2}% są wykluczane.</translation>
    </message>
</context>
<context>
    <name>MRMapWizard</name>
    <message>
        <location filename="../resources/views/algorithms/MRMapWizard.ui" line="21" />
        <source>Do your images contain complex scenes with buildings, vehicles, or mixed manmade ground cover?</source>
        <translation>Czy Twoje zdjęcia zawierają złożone sceny z budynkami, pojazdami lub zróżnicowanym pokryciem terenu pochodzenia sztucznego?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMapWizard.ui" line="41" />
        <source>No</source>
        <translation>Nie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMapWizard.ui" line="56" />
        <source>Yes</source>
        <translation>Tak</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMapWizard.ui" line="92" />
        <source>How aggressively should ADIAT be searching for anomalies?</source>
        <translation>Jak agresywnie ADIAT ma szukać anomalii?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MRMapWizard.ui" line="105" />
        <source>Note: A higher setting will find more potential anomalies but may also increase false positives.</source>
        <translation>Uwaga: Wyższa wartość pozwoli znaleźć więcej potencjalnych anomalii, ale może również zwiększyć liczbę fałszywych alarmów.</translation>
    </message>
</context>
<context>
    <name>MRMapWizardController</name>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="39" />
        <source>Very 
Conservative</source>
        <translation>Bardzo 
zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="40" />
        <source>Conservative</source>
        <translation>Zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="41" />
        <source>Moderate</source>
        <translation>Umiarkowany</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="42" />
        <source>Aggressive</source>
        <translation>Agresywna</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="43" />
        <source>Very 
Aggressive</source>
        <translation>Bardzo 
agresywny</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="60" />
        <source>Detection Expansion (optional)</source>
        <translation>Rozszerzanie detekcji (opcjonalne)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="67" />
        <source>Threshold Expansion</source>
        <translation>Rozszerzenie progu</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="69" />
        <source>When enabled, expand each AOI to also include pixels with histogram bin-counts
below (threshold + {0}). Pixels inside the cluster rectangle are added unconditionally;
pixels outside are added if they are connected through other qualifying pixels.</source>
        <translation>Gdy włączone, rozszerza każdy AOI, aby obejmował także piksele o zliczeniach koszyka histogramu
poniżej (próg + {0}). Piksele wewnątrz prostokąta klastra są dodawane bezwarunkowo;
piksele na zewnątrz są dodawane, jeśli są połączone przez inne kwalifikujące się piksele.</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="76" />
        <source>Hue Expansion</source>
        <translation>Rozszerzenie odcienia</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MRMap/controllers/MRMapWizardController.py" line="78" />
        <source>When enabled, expand each AOI through neighbors whose hue is within +/- {0}
(OpenCV units) of the mean hue of the original detected pixels.
Pixels with saturation below {1}% or value below {2}% are excluded.</source>
        <translation>Gdy włączone, rozszerza każdy AOI o sąsiadujące piksele, których odcień mieści się w granicach +/- {0}
(jednostki OpenCV) od średniego odcienia pierwotnie wykrytych pikseli.
Piksele o nasyceniu poniżej {1}% lub jasności poniżej {2}% są wykluczane.</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="22" />
        <source>Automated Drone Image Analysis Tool  v1.2 - Sponsored by TEXSAR</source>
        <translation>Automated Drone Image Analysis Tool  v1.2 — sponsorowane przez TEXSAR</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="52" />
        <source>Browse for the output folder to save analysis results.
Opens a folder selection dialog.
Choose an empty folder or create a new one to avoid overwriting existing files.</source>
        <translation>Wskaż folder wyjściowy do zapisu wyników analizy.
Otwiera okno wyboru folderu.
Wybierz pusty folder lub utwórz nowy, aby uniknąć nadpisania istniejących plików.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="57" />
        <location filename="../resources/views/images/MainWindow.ui" line="133" />
        <location filename="../resources/views/images/MainWindow.ui" line="597" />
        <source> Select</source>
        <translation> Wybierz</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="64" />
        <location filename="../resources/views/images/MainWindow.ui" line="140" />
        <source>folder.png</source>
        <translation>folder.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="76" />
        <source>Path to the output folder for saving analysis results.
Click the Select button to browse for a destination folder.
Results include:
• Processed images with detected objects marked
• CSV file with detection coordinates and metadata
• KML file for viewing results in mapping applications
• Additional algorithm-specific output files</source>
        <translation>Ścieżka do folderu wyjściowego do zapisu wyników analizy.
Kliknij przycisk Wybierz, aby wskazać folder docelowy.
Wyniki obejmują:
• Przetworzone obrazy z oznaczonymi wykrytymi obiektami
• Plik CSV ze współrzędnymi detekcji i metadanymi
• Plik KML do przeglądania wyników w aplikacjach mapowych
• Dodatkowe pliki wynikowe specyficzne dla danego algorytmu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="97" />
        <source>Select the folder containing images to analyze.
Supported formats: JPG, PNG, TIFF, and other common image formats.</source>
        <translation>Wybierz folder zawierający obrazy do analizy.
Obsługiwane formaty: JPG, PNG, TIFF i inne popularne formaty obrazów.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="101" />
        <source>Input Folder:</source>
        <translation>Folder wejściowy:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="113" />
        <source>Select the destination folder for analysis results.
Output includes processed images with marked detections and CSV data files.</source>
        <translation>Wybierz folder docelowy dla wyników analizy.
Wyniki obejmują przetworzone obrazy z oznaczonymi detekcjami oraz pliki danych CSV.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="117" />
        <source>Output Folder:</source>
        <translation>Folder wyjściowy:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="129" />
        <source>Browse for the input folder containing images to analyze.
Opens a folder selection dialog.</source>
        <translation>Wskaż folder wejściowy zawierający zdjęcia do analizy.
Otwiera okno wyboru folderu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="152" />
        <source>Path to the input folder containing images for analysis.
Click the Select button to browse for a folder.
All supported image files in this folder will be processed.</source>
        <translation>Ścieżka do folderu wejściowego zawierającego obrazy do analizy.
Kliknij przycisk Wybierz, aby wskazać folder.
Wszystkie obsługiwane pliki obrazów w tym folderze zostaną przetworzone.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="209" />
        <source>Minimum object size in pixels for detection filtering.
Objects smaller than this will be ignored.</source>
        <translation>Minimalny rozmiar obiektu w pikselach dla filtrowania detekcji.
Obiekty mniejsze niż ta wartość będą ignorowane.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="213" />
        <source>Min Object Area (px):</source>
        <translation>Min. powierzchnia obiektu (px):</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="225" />
        <source>Set the minimum object area in pixels for detection filtering.
• Range: 1 to 999 pixels
• Default: 10 pixels
Objects smaller than this threshold will be filtered out and not detected.
• Lower values: Detect smaller objects (may increase false positives)
• Higher values: Only detect larger objects (reduces noise)
Use to filter out small artifacts and noise in detection results.</source>
        <translation>Ustaw minimalną powierzchnię obiektu w pikselach do filtrowania detekcji.
• Zakres: od 1 do 999 pikseli
• Domyślnie: 10 pikseli
Obiekty mniejsze niż ten próg zostaną odfiltrowane i nie będą wykrywane.
• Niższe wartości: Wykrywanie mniejszych obiektów (może zwiększyć liczbę fałszywych alarmów)
• Wyższe wartości: Wykrywanie tylko większych obiektów (redukuje szum)
Służy do odfiltrowywania drobnych artefaktów i szumów w wynikach detekcji.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="269" />
        <source>Maximum object size in pixels for detection filtering.
Objects larger than this will be ignored.</source>
        <translation>Maksymalny rozmiar obiektu w pikselach dla filtrowania detekcji.
Obiekty większe niż ta wartość będą ignorowane.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="273" />
        <source>Max Object Area (px):</source>
        <translation>Maks. powierzchnia obiektu (px):</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="288" />
        <source>Set the maximum object area in pixels for detection filtering.
• Range: 0 to 99999 pixels
• Default: 0 (None - no maximum filter applied)
• Special value: 0 displays as "None"
Objects larger than this threshold will be filtered out and not detected.
• Lower values: Only detect smaller objects
• Higher values: Allow detection of larger objects
• Set to 0 (None): No maximum size filtering
Use to exclude very large false positive detections like shadows or terrain features.</source>
        <translation>Ustaw maksymalną powierzchnię obiektu w pikselach do filtrowania detekcji.
• Zakres: od 0 do 99999 pikseli
• Domyślnie: 0 (Brak – brak filtru maksymalnego)
• Wartość specjalna: 0 wyświetla się jako „Brak”
Obiekty większe niż ten próg zostaną odfiltrowane i nie będą wykrywane.
• Niższe wartości: Wykrywanie tylko mniejszych obiektów
• Wyższe wartości: Dopuszczanie detekcji większych obiektów
• Ustawienie na 0 (Brak): Brak filtrowania maksymalnego rozmiaru
Służy do wykluczania bardzo dużych fałszywych detekcji, takich jak cienie czy formy terenu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="299" />
        <source>None</source>
        <translation>Brak</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="323" />
        <source>Disable the maximum size filter and allow detections of any size.</source>
        <translation>Wyłącz filtr maksymalnego rozmiaru i zezwalaj na detekcje dowolnej wielkości.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="326" />
        <source>No max limit</source>
        <translation>Bez górnego limitu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="359" />
        <source>Color used to mark and identify detected objects in output images.
Click the color button to select a different color.</source>
        <translation>Kolor używany do oznaczania i identyfikacji wykrytych obiektów na zdjęciach wyjściowych.
Kliknij przycisk koloru, aby wybrać inny kolor.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="363" />
        <source>Object Identifer Color:</source>
        <translation>Kolor identyfikatora obiektu:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="370" />
        <source>Select the color used to mark detected objects in output images.
• Default: Green (RGB: 0, 255, 0)
Click to open a color picker dialog and choose a different marker color.
The selected color will be used for:
• Drawing circles/rectangles around detected objects
• Highlighting AOI locations on output images
• Creating visual markers in the results viewer
Choose a color that contrasts well with your image content for best visibility.</source>
        <translation>Wybierz kolor używany do oznaczania wykrytych obiektów na obrazach wyjściowych.
• Domyślny: Zielony (RGB: 0, 255, 0)
Kliknij, aby otworzyć okno wyboru koloru i wybrać inny kolor znacznika.
Wybrany kolor będzie używany do:
• Rysowania okręgów/prostokątów wokół wykrytych obiektów
• Wyróżniania lokalizacji AOI na obrazach wyjściowych
• Tworzenia wizualnych znaczników w przeglądarce wyników
Wybierz kolor dobrze kontrastujący z zawartością obrazu dla najlepszej widoczności.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="395" />
        <source>Maximum number of parallel processes to use for image analysis.
More processes = faster processing but higher CPU/memory usage.</source>
        <translation>Maksymalna liczba równoległych procesów używanych do analizy obrazu.
Więcej procesów = szybsze przetwarzanie, ale wyższe zużycie procesora/pamięci.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="399" />
        <source>Max Processes: </source>
        <translation>Maks. liczba procesów: </translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="417" />
        <source>Set the maximum number of parallel processes for image analysis.
• Range: 1 to 20 processes
• Default: 10 processes
The application uses multiprocessing to analyze multiple images simultaneously:
• Higher values: Faster processing (uses more CPU cores and memory)
• Lower values: Slower processing (uses fewer system resources)
• Recommended: Set to number of CPU cores or slightly higher
• For systems with limited RAM, reduce this value to prevent memory issues
Each process analyzes one image at a time, so more processes = more parallel image processing.</source>
        <translation>Ustaw maksymalną liczbę procesów równoległych do analizy obrazów.
• Zakres: od 1 do 20 procesów
• Domyślnie: 10 procesów
Aplikacja wykorzystuje wieloprocesowość do jednoczesnej analizy wielu obrazów:
• Wyższe wartości: Szybsze przetwarzanie (wykorzystuje więcej rdzeni CPU i pamięci RAM)
• Niższe wartości: Wolniejsze przetwarzanie (zużywa mniej zasobów systemowych)
• Zalecane: Ustaw na liczbę rdzeni CPU lub nieco wyższą
• W systemach z ograniczoną pamięcią RAM zmniejsz tę wartość, aby uniknąć problemów z pamięcią
Każdy proces analizuje jeden obraz na raz, więc więcej procesów = więcej równolegle przetwarzanych obrazów.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="446" />
        <source>Resolution at which images are processed.
Lower resolutions = faster processing but may miss small objects.</source>
        <translation>Rozdzielczość, w której przetwarzane są obrazy.
Niższe rozdzielczości = szybsze przetwarzanie, ale mogą pominąć małe obiekty.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="450" />
        <source>Processing Resolution:</source>
        <translation>Rozdzielczość przetwarzania:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="468" />
        <source>Select processing resolution as percentage of original image size:
• 100%: Original resolution (no scaling, highest quality, slowest)
• 75%: High quality (~56% of pixels, ~1.8x faster)
• 50%: Balanced quality (25% of pixels, ~4x faster) - RECOMMENDED
• 33%: Fast processing (~11% of pixels, ~9x faster)
• 25%: Very fast (6% of pixels, ~16x faster)
• 10%: Ultra fast (1% of pixels, ~100x faster)

Percentage scaling preserves original aspect ratio.
Works with any image size, orientation, or aspect ratio.

Min/Max Area values are always specified in original resolution.
All results are returned in original resolution coordinates.</source>
        <translation>Wybierz rozdzielczość przetwarzania jako procent oryginalnego rozmiaru obrazu:
• 100%: Oryginalna rozdzielczość (bez skalowania, najwyższa jakość, najwolniejsza)
• 75%: Wysoka jakość (~56% pikseli, ~1,8x szybciej)
• 50%: Zrównoważona jakość (25% pikseli, ~4x szybciej) – ZALECANE
• 33%: Szybkie przetwarzanie (~11% pikseli, ~9x szybciej)
• 25%: Bardzo szybkie (6% pikseli, ~16x szybciej)
• 10%: Ultra szybkie (1% pikseli, ~100x szybciej)

Skalowanie procentowe zachowuje oryginalne proporcje boków.
Działa z dowolnym rozmiarem obrazu, orientacją lub proporcjami.

Wartości minimalnej/maksymalnej powierzchni są zawsze podawane w oryginalnej rozdzielczości.
Wszystkie wyniki są zwracane we współrzędnych oryginalnej rozdzielczości.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="530" />
        <source>Enable histogram normalization preprocessing on images before detection.
Histogram normalization adjusts image colors to match a reference image:
• Equalizes lighting and color differences across images
• Corrects for varying sun angles, shadows, and atmospheric conditions
• Standardizes color appearance across image set
• Improves consistency of detection results
When enabled, select a reference image with ideal lighting/color conditions.
Useful when processing images taken at different times or under varying conditions.</source>
        <translation>Włącz wstępną normalizację histogramu zdjęć przed detekcją.
Normalizacja histogramu dopasowuje kolory zdjęcia do zdjęcia referencyjnego:
• Wyrównuje różnice w oświetleniu i kolorystyce na różnych zdjęciach
• Koryguje zmienne kąty padania promieni słonecznych, cienie i warunki atmosferyczne
• Ujednolica wygląd kolorów w całym zestawie zdjęć
• Poprawia spójność wyników detekcji
Po włączeniu wybierz zdjęcie referencyjne o optymalnych warunkach oświetleniowych/kolorystycznych.
Przydatne przy przetwarzaniu zdjęć wykonanych o różnych porach lub w zmiennych warunkach.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="540" />
        <source>Normalize Histograms</source>
        <translation>Normalizuj histogramy</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="555" />
        <source>Select the reference image for histogram normalization.
All images will be adjusted to match this image's color distribution.</source>
        <translation>Wybierz obraz referencyjny do normalizacji histogramu.
Wszystkie obrazy zostaną dopasowane do rozkładu kolorów tego obrazu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="559" />
        <source>Reference Image:</source>
        <translation>Obraz referencyjny:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="571" />
        <source>Path to the reference image for histogram normalization.
Click the Select button to choose an image.
Choose an image with ideal lighting and color conditions:
• Clear, well-lit image from your dataset
• Representative of the desired appearance
• Typical lighting conditions for your mission
All other images will be color-adjusted to match this reference.</source>
        <translation>Ścieżka do obrazu referencyjnego do normalizacji histogramu.
Kliknij przycisk Wybierz, aby wskazać obraz.
Wybierz obraz o idealnym oświetleniu i kolorystyce:
• Wyraźne, dobrze doświetlone zdjęcie z zestawu danych
• Reprezentatywne dla pożądanego wyglądu
• Typowe warunki oświetleniowe dla danej misji
Wszystkie pozostałe obrazy zostaną dopasowane kolorystycznie do tego wzorca.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="592" />
        <source>Browse for a reference image for histogram normalization.
Opens an image file selection dialog.
Select a representative image with good lighting and typical color conditions.</source>
        <translation>Wyszukaj obraz referencyjny do normalizacji histogramu.
Otwiera okno wyboru pliku obrazu.
Wybierz reprezentatywne zdjęcie o dobrym oświetleniu i typowych warunkach barwnych.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="604" />
        <source>image.png</source>
        <translation>image.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="642" />
        <source>Select the detection algorithm to use for image analysis.

Each algorithm has specific strengths and use cases:

• HSV Color Range: Best for detecting specific colored objects
• Color Range (RGB): Alternative color detection using RGB color space
• RX Anomaly: Statistical detection for unusual/anomalous objects
• Thermal Anomaly: Detects temperature anomalies in thermal imagery
• Thermal Range: Temperature-based detection in thermal images
• Matched Filter: Target-based detection using spectral matching
• MR Map: Multi-resolution feature detection at various scales
• AI Person Detector: Machine learning for detecting people

Hover over the algorithm dropdown for detailed descriptions of each algorithm.</source>
        <translation>Wybierz algorytm detekcji do analizy obrazu.

Każdy algorytm ma określone zalety i zastosowania:

• Zakres kolorów HSV: Najlepszy do wykrywania obiektów o określonych kolorach
• Zakres kolorów (RGB): Alternatywna detekcja kolorów w przestrzeni barw RGB
• RX Anomaly: Statystyczna detekcja nietypowych/anomalnych obiektów
• Anomalia termiczna: Wykrywa anomalie temperatury na obrazach termowizyjnych
• Zakres temperatur: Detekcja oparta na temperaturze na obrazach termowizyjnych
• Matched Filter: Detekcja oparta na wzorcu za pomocą dopasowania widmowego
• MR Map: Wielorozdzielcza detekcja cech w różnych skalach
• AI Person Detector: Uczenie maszynowe do wykrywania osób

Najedź kursorem na listę rozwijaną algorytmów, aby zobaczyć szczegółowe opisy każdego z nich.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="658" />
        <source>Algorithm:</source>
        <translation>Algorytm:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="682" />
        <source>Select the detection algorithm for your image analysis task.
Each algorithm has unique strengths and optimal use cases:

═══════════════════════════════════════════════════
HSV COLOR RANGE
═══════════════════════════════════════════════════
What it does: Detects objects by specific color ranges using HSV color space
Strengths:
• Best for detecting brightly colored objects (orange, yellow, red clothing)
• Robust to lighting variations (HSV separates color from brightness)
• Highly customizable with per-channel ranges
• Interactive color selection tools available
Weaknesses:
• Requires careful color range tuning for optimal results
• May struggle with color variations in shadows
• Not effective for colorless or camouflaged objects
Best for: Search &amp; Rescue (colored clothing, equipment), colored vehicles, tents, colored tarps

═══════════════════════════════════════════════════
COLOR RANGE (RGB)
═══════════════════════════════════════════════════
What it does: Detects objects by RGB color ranges
Strengths:
• Simple and intuitive RGB color specification
• Fast processing speed
• Good for basic color-based detection
Weaknesses:
• More sensitive to lighting changes than HSV
• RGB channels mix color and brightness information
• Less flexible than HSV for complex color variations
Best for: Controlled lighting situations, quick basic color detection, simple scenarios

═══════════════════════════════════════════════════
RX ANOMALY
═══════════════════════════════════════════════════
What it does: Statistical anomaly detection - finds pixels that are unusual compared to background
Strengths:
• Detects objects that don't match the background (no target sample needed)
• Excellent for finding camouflaged or partially hidden objects
• Works across all image types (RGB, thermal, multispectral)
• Automatically adapts to scene characteristics
• Good for detecting subtle differences
Weaknesses:
• May detect natural anomalies (rocks, vegetation changes)
• Requires tuning sensitivity to balance detection vs false positives
• Higher segment counts significantly increase processing time
• Less effective in highly varied/cluttered backgrounds
Best for: Missing person searches (human among vegetation), camouflaged objects, unknown targets, anything unusual in the scene

═══════════════════════════════════════════════════
THERMAL ANOMALY
═══════════════════════════════════════════════════
What it does: Detects temperature anomalies in thermal imagery (hot/cold spots)
Strengths:
• Finds temperature outliers automatically (no specific temp needed)
• Excellent for detecting heat sources (people, animals, fires)
• Works day or night with thermal cameras
• Detects through light vegetation
• Adjustable for hot, cold, or both types of anomalies
Weaknesses:
• Requires thermal (FLIR) imagery
• May detect sun-heated objects (rocks, vehicles)
• Temperature gradients can cause false positives
• Affected by ambient temperature and weather
Best for: Night searches, detecting people/animals by body heat, finding heat sources, cold spot detection

═══════════════════════════════════════════════════
THERMAL RANGE
═══════════════════════════════════════════════════
What it does: Temperature-based detection within a specific temperature range
Strengths:
• Precise temperature-based detection
• Excellent for finding humans (body temp ~35-40°C / 95-104°F)
• Filters out non-target temperatures effectively
• Works day or night with thermal cameras
• Very reliable when target temperature is known
Weaknesses:
• Requires thermal (FLIR) imagery with temperature data
• Must know target temperature range in advance
• Ambient conditions affect target temperature
• May miss targets in extreme weather (hypothermia cases)
Best for: Human detection (known body temp), specific temperature targets, fire detection (high temp range)

═══════════════════════════════════════════════════
MATCHED FILTER
═══════════════════════════════════════════════════
What it does: Target-based detection using spectral signature matching
Strengths:
• Very precise when you have a target sample
• Uses spectral/color "signature" of target for matching
• Reduces false positives by matching known target characteristics
• Good for detecting specific object types
Weaknesses:
• Requires a reference image or color sample of the target
• Less effective if target appearance varies significantly
• Lighting differences can affect matching accuracy
• Not suitable for unknown targets
Best for: Finding specific known objects (specific vehicle color, specific clothing), when you have a target sample to match

═══════════════════════════════════════════════════
MR MAP (Multi-Resolution Map)
═══════════════════════════════════════════════════
What it does: Multi-resolution feature detection at various spatial scales
Strengths:
• Detects features at multiple scales simultaneously
• Good for finding objects of varying sizes
• Effective for complex scene analysis
• Can detect both large and small features in one pass
Weaknesses:
• More computationally intensive
• Requires careful parameter tuning
• Higher segment counts significantly increase processing time
• May produce more false positives requiring filtering
Best for: Complex scenes with varying object sizes, when target size is unknown, general feature mapping

═══════════════════════════════════════════════════
AI PERSON DETECTOR
═══════════════════════════════════════════════════
What it does: Deep learning AI model trained specifically to detect people
Strengths:
• Extremely accurate for detecting people in various poses
• Works with partial visibility and varied clothing
• No color/temperature requirements - works on regular RGB images
• Trained on millions of images for robust detection
• Detects people in complex backgrounds
• Minimal parameter tuning needed
Weaknesses:
• Only detects people (not vehicles, equipment, etc.)
• Computationally intensive - slower processing
• Requires adequate image resolution
• May struggle with very distant/small people
• Less effective with heavy occlusion
Best for: Search &amp; Rescue operations (missing persons), people counting, situations where only human detection is needed

═══════════════════════════════════════════════════
ALGORITHM SELECTION GUIDE
═══════════════════════════════════════════════════
• For colorful objects (bright clothing, gear): HSV Color Range
• For thermal cameras searching people: Thermal Range or Thermal Anomaly
• For camouflaged or hidden subjects: RX Anomaly
• For detecting people specifically: AI Person Detector
• When you have a target sample: Matched Filter
• For unknown targets that stand out: RX Anomaly or Thermal Anomaly
• For fastest processing: Color Range (RGB) or HSV Color Range
• For most accurate people detection: AI Person Detector</source>
        <translation>Wybierz algorytm detekcji do analizy obrazu.
Każdy algorytm ma unikalne zalety i optymalne zastosowania:

═══════════════════════════════════════════════════
ZAKRES KOLORÓW HSV
═══════════════════════════════════════════════════
Działanie: Wykrywa obiekty na podstawie określonych zakresów kolorów w przestrzeni barw HSV
Zalety:
• Najlepszy do wykrywania jaskrawo ubarwionych obiektów (pomarańczowa, żółta, czerwona odzież)
• Odporny na zmiany oświetlenia (HSV oddziela kolor od jasności)
• Wysoce konfigurowalny z osobnymi zakresami dla każdego kanału
• Dostępne interaktywne narzędzia doboru kolorów
Wady:
• Wymaga dokładnego dostrojenia zakresu kolorów dla optymalnych wyników
• Może mieć trudności ze zmianami kolorów w cieniach
• Nieskuteczny w przypadku obiektów bezbarwnych lub zamaskowanych
Najlepszy do: Działań poszukiwawczo-ratowniczych SAR (kolorowa odzież, sprzęt), kolorowych pojazdów, namiotów, kolorowych plandek

═══════════════════════════════════════════════════
ZAKRES KOLORÓW (RGB)
═══════════════════════════════════════════════════
Działanie: Wykrywa obiekty na podstawie zakresów kolorów RGB
Zalety:
• Proste i intuicyjne definiowanie kolorów RGB
• Duża szybkość przetwarzania
• Dobry do podstawowej detekcji opartej na kolorze
Wady:
• Bardziej wrażliwy na zmiany oświetlenia niż HSV
• Kanały RGB łączą informację o kolorze i jasności
• Mniej elastyczny niż HSV w przypadku złożonych wariantów kolorystycznych
Najlepszy do: Kontrolowanych warunków oświetleniowych, szybkiej podstawowej detekcji kolorów, prostych scenariuszy

═══════════════════════════════════════════════════
RX ANOMALY
═══════════════════════════════════════════════════
Działanie: Statystyczna detekcja anomalii – wyszukuje piksele nietypowe w porównaniu z tłem
Zalety:
• Wykrywa obiekty niepasujące do tła (nie wymaga próbki celu)
• Doskonały do znajdowania zamaskowanych lub częściowo ukrytych obiektów
• Działa na wszystkich typach obrazów (RGB, termowizja, wielospektralne)
• Automatycznie dostosowuje się do charakterystyki sceny
• Dobry do wykrywania subtelnych różnic
Wady:
• Może wykrywać anomalie naturalne (skały, zmiany roślinności)
• Wymaga dostrojenia czułości, aby zrównoważyć detekcję i fałszywe alarmy
• Wyższa liczba segmentów znacząco wydłuża czas przetwarzania
• Mniej skuteczny w bardzo zróżnicowanym/zaśmieconym tle
Najlepszy do: Poszukiwań osób zaginionych (człowiek wśród roślinności), obiektów zamaskowanych, nieznanych celów, wszelkich nietypowych elementów sceny

═══════════════════════════════════════════════════
ANOMALIA TERMICZNA
═══════════════════════════════════════════════════
Działanie: Wykrywa anomalie temperatury na obrazach termowizyjnych (gorące/zimne punkty)
Zalety:
• Automatycznie znajduje punkty odstające pod względem temperatury (brak wymogu konkretnej temp.)
• Doskonały do wykrywania źródeł ciepła (ludzie, zwierzęta, pożary)
• Działa w dzień i w nocy z kamerami termowizyjnymi
• Wykrywa przez rzadką roślinność
• Możliwość ustawienia na anomalie gorące, zimne lub oba typy
Wady:
• Wymaga obrazów termowizyjnych (FLIR)
• Może wykrywać obiekty nagrzane słońcem (kamienie, pojazdy)
• Gradienty temperatury mogą powodować fałszywe alarmy
• Podatny na wpływ temperatury otoczenia i pogody
Najlepszy do: Poszukiwań nocnych, wykrywania ludzi/zwierząt po cieple ciała, znajdowania źródeł ciepła, detekcji zimnych punktów

═══════════════════════════════════════════════════
ZAKRES TEMPERATUR
═══════════════════════════════════════════════════
Działanie: Detekcja oparta na temperaturze w określonym przedziale temperatur
Zalety:
• Precyzyjna detekcja oparta na temperaturze
• Doskonały do znajdowania ludzi (temperatura ciała ~35-40°C / 95-104°F)
• Skutecznie odfiltrowuje temperatury spoza zakresu celu
• Działa w dzień i w nocy z kamerami termowizyjnymi
• Bardzo niezawodny, gdy temperatura celu jest znana
Wady:
• Wymaga obrazów termowizyjnych (FLIR) z danymi temperaturowymi
• Wymaga wcześniejszej znajomości zakresu temperatur celu
• Warunki otoczenia wpływają na temperaturę celu
• Może pominąć cele w skrajnych warunkach pogodowych (przypadki hipotermii)
Najlepszy do: Wykrywania ludzi (znana temperatura ciała), celów o określonej temperaturze, wykrywania pożarów (wysoki zakres temperatur)

═══════════════════════════════════════════════════
MATCHED FILTER
═══════════════════════════════════════════════════
Działanie: Detekcja celu za pomocą dopasowania sygnatury widmowej
Zalety:
• Bardzo precyzyjny, gdy dostępna jest próbka celu
• Wykorzystuje widmową/barwną „sygnaturę” celu do dopasowania
• Zmniejsza liczbę fałszywych alarmów dzięki dopasowaniu znanych cech celu
• Dobry do wykrywania określonych typów obiektów
Wady:
• Wymaga obrazu referencyjnego lub próbki koloru celu
• Mniej skuteczny, gdy wygląd celu znacznie się różni
• Różnice w oświetleniu mogą wpływać na dokładność dopasowania
• Nie nadaje się do nieznanych celów
Najlepszy do: Znajdowania określonych znanych obiektów (konkretny kolor pojazdu, konkretna odzież), gdy dostępna jest próbka wzorca celu

═══════════════════════════════════════════════════
MR MAP (Multi-Resolution Map)
═══════════════════════════════════════════════════
Działanie: Wielorozdzielcza detekcja cech w różnych skalach przestrzennych
Zalety:
• Wykrywa cechy w wielu skalach jednocześnie
• Dobry do znajdowania obiektów o zróżnicowanych rozmiarach
• Skuteczny w analizie złożonych scen
• Może wykrywać zarówno duże, jak i małe cechy w jednym przebiegu
Wady:
• Bardziej wymagający obliczeniowo
• Wymaga dokładnego dostrojenia parametrów
• Wyższa liczba segmentów znacząco wydłuża czas przetwarzania
• Może generować więcej fałszywych alarmów wymagających filtrowania
Najlepszy do: Złożonych scen ze zróżnicowanymi rozmiarami obiektów, gdy rozmiar celu jest nieznany, ogólnego mapowania cech

═══════════════════════════════════════════════════
AI PERSON DETECTOR
═══════════════════════════════════════════════════
Działanie: Model głębokiego uczenia AI wyszkolony specjalnie do wykrywania osób
Zalety:
• Niezwykle precyzyjny w wykrywaniu osób w różnych pozach
• Działa przy częściowej widoczności i zróżnicowanym ubiorze
• Brak wymagań dotyczących koloru/temperatury – działa na zwykłych obrazach RGB
• Przeszkolony na milionach obrazów w celu solidnej detekcji
• Wykrywa ludzi w złożonym tle
• Wymaga minimalnego dostrajania parametrów
Wady:
• Wykrywa tylko ludzi (nie wykrywa pojazdów, sprzętu itp.)
• Wymagający obliczeniowo – wolniejsze przetwarzanie
• Wymaga odpowiedniej rozdzielczości obrazu
• Może mieć trudności z bardzo odległymi/małymi postaciami
• Mniej skuteczny przy silnym przesłonięciu (okluzji)
Najlepszy do: Działań poszukiwawczo-ratowniczych SAR (osoby zaginione), liczenia ludzi, sytuacji wymagających wyłącznie detekcji człowieka

═══════════════════════════════════════════════════
PRZEWODNIK WYBORU ALGORYTMU
═══════════════════════════════════════════════════
• Kolorowe obiekty (jaskrawa odzież, sprzęt): Zakres kolorów HSV
• Kamery termowizyjne w poszukiwaniu ludzi: Zakres temperatur lub Anomalia termiczna
• Zamaskowane lub ukryte osoby: RX Anomaly
• Precyzyjne wykrywanie osób: AI Person Detector
• Posiadana próbka wzorca celu: Matched Filter
• Nieznane obiekty wyróżniające się z tła: RX Anomaly lub Anomalia termiczna
• Najszybsze przetwarzanie: Zakres kolorów (RGB) lub Zakres kolorów HSV
• Najdokładniejsze wykrywanie ludzi: AI Person Detector</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="894" />
        <source>Start processing images with the selected algorithm.
Requirements before starting:
• Input folder must be selected with valid images
• Output folder must be selected
• Algorithm must be selected
• All required algorithm parameters must be configured
Processing will:
• Analyze all images in the input folder using the selected algorithm
• Apply global filters (min/max area, K-Means, histogram normalization)
• Save results to output folder (marked images, CSV, KML files)
• Display progress and results in the output window
Click Cancel during processing to stop the analysis.</source>
        <translation>Rozpocznij przetwarzanie obrazów wybranym algorytmem.
Wymagania przed rozpoczęciem:
• Folder wejściowy z prawidłowymi obrazami musi być wybrany
• Folder wyjściowy musi być wybrany
• Algorytm musi być wybrany
• Wszystkie wymagane parametry algorytmu muszą być skonfigurowane
Przetwarzanie obejmuje:
• Analizę wszystkich obrazów w folderze wejściowym przy użyciu wybranego algorytmu
• Zastosowanie filtrów globalnych (powierzchnia min/maks, K-średnich, normalizacja histogramu)
• Zapis wyników w folderze wyjściowym (oznaczone obrazy, pliki CSV, KML)
• Wyświetlanie postępu i wyników w oknie wyjściowym
Kliknij Anuluj podczas przetwarzania, aby zatrzymać analizę.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="918" />
        <source>Start</source>
        <translation>Start</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="949" />
        <source>Cancel the currently running image analysis process.
Stops processing immediately and safely terminates all worker processes.
Effects of canceling:
• All running analysis processes are stopped
• Partial results are saved up to the cancellation point
• Images already processed will have output files in the output folder
• Processing can be restarted after cancellation
• Returns to the ready state
Use when you need to stop processing to adjust settings or fix issues.</source>
        <translation>Anuluj aktualnie uruchomiony proces analizy zdjęć.
Natychmiast zatrzymuje przetwarzanie i bezpiecznie kończy wszystkie procesy robocze.
Skutki anulowania:
• Wszystkie uruchomione procesy analizy zostają zatrzymane
• Częściowe wyniki są zapisywane do momentu anulowania
• Zdjęcia już przetworzone będą miały pliki wyjściowe w folderze wyjściowym
• Przetwarzanie można wznowić po anulowaniu
• Powrót do stanu gotowości
Użyj, gdy musisz zatrzymać przetwarzanie, aby dostosować ustawienia lub naprawić problemy.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="963" />
        <source> Cancel</source>
        <translation> Anuluj</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="970" />
        <source>cancel.png</source>
        <translation>cancel.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="998" />
        <source>Open the Results Viewer to review detection results.
Available after processing completes successfully.
The Results Viewer provides:
• Interactive image browsing with detected objects highlighted
• Side-by-side comparison of original and processed images
• Navigation through all processed images
• AOI (Area of Interest) details and metadata
• GPS coordinates for detected objects
• Export options for selected detections
• Zoom and pan capabilities
• Filtering and sorting of detection results
Use to review, verify, and export analysis results.</source>
        <translation>Otwórz Przeglądarkę Wyników, aby przejrzeć wyniki detekcji.
Dostępne po pomyślnym zakończeniu przetwarzania.
Przeglądarka Wyników zapewnia:
• Interaktywne przeglądanie zdjęć z wyróżnionymi wykrytymi obiektami
• Porównanie obrazu oryginalnego i przetworzonego obok siebie
• Nawigację po wszystkich przetworzonych obrazach
• Szczegóły i metadane obszarów zainteresowania (AOI)
• Współrzędne GPS wykrytych obiektów
• Opcje eksportu dla wybranych detekcji
• Możliwość przybliżania i przesuwania
• Filtrowanie i sortowanie wyników detekcji
Używaj do przeglądania, weryfikacji i eksportu wyników analizy.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1744" />
        <location filename="../resources/views/images/MainWindow.ui" line="1018" />
        <source> View Results</source>
        <translation> Pokaż wyniki</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1028" />
        <source>search</source>
        <translation>szukaj</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1085" />
        <source>Menu</source>
        <translation>Menu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1098" />
        <source>Help</source>
        <translation>Pomoc</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1111" />
        <source>Image Analysis Wizard</source>
        <translation>Kreator analizy obrazu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1114" />
        <source>Launch the Image Analysis Guide wizard to configure analysis settings.
Opens a step-by-step wizard to:
• Select input and output directories
• Configure image capture settings (drone, altitude, GSD)
• Set target object size
• Choose detection algorithm
• Configure algorithm-specific parameters
• Set general processing options
The wizard will close this window and open with all settings pre-populated.</source>
        <translation>Uruchom kreator Przewodnika analizy obrazu, aby skonfigurować ustawienia analizy.
Otwiera kreator krok po kroku, aby:
• Wybrać katalog wejściowy i wyjściowy
• Skonfigurować parametry wykonania zdjęć (dron, wysokość, GSD)
• Ustawić rozmiar poszukiwanego obiektu
• Wybrać algorytm detekcji
• Skonfigurować parametry wybranego algorytmu
• Ustawić ogólne opcje przetwarzania
Kreator zamknie to okno i otworzy się ze wstępnie wypełnionymi ustawieniami.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1132" />
        <source>Load Results File</source>
        <translation>Wczytaj plik wyników</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1135" />
        <source>Load a previously saved results file for viewing.
Opens a file dialog to select a results file (.pkl format).
Loads the analysis results and opens the Results Viewer.
Use this to review results from previous analysis sessions without reprocessing.</source>
        <translation>Wczytaj wcześniej zapisany plik wyników do przeglądania.
Otwiera okno dialogowe wyboru pliku wyników (format .pkl).
Wczytuje wyniki analizy i otwiera Przeglądarkę Wyników.
Użyj tego, aby przejrzeć wyniki z poprzednich sesji analizy bez ponownego przetwarzania.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1148" />
        <source>Load Results Folder</source>
        <translation>Wczytaj folder wyników</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1151" />
        <source>Scan a folder recursively for ADIAT_DATA.XML files.
Displays all found results in a dialog for easy browsing.
Use this to quickly find and open results from multiple analysis sessions.</source>
        <translation>Skanuj folder rekurencyjnie w poszukiwaniu plików ADIAT_DATA.XML.
Wyświetla wszystkie znalezione wyniki w oknie dialogowym ułatwiającym przeglądanie.
Służy do szybkiego wyszukiwania i otwierania wyników z wielu sesji analizy.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1163" />
        <source>Preferences</source>
        <translation>Preferencje</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1166" />
        <source>Open the Preferences dialog to configure application settings.
Adjust global settings including:
• Application theme (Light/Dark)
• Max AOI warning threshold
• AOI circle radius for clustering
• Coordinate system format (Lat/Long, UTM)
• Temperature unit (Fahrenheit/Celsius)
• Distance unit (Meters/Feet)
• Drone sensor configuration file
All changes are saved automatically.</source>
        <translation>Otwórz okno Preferencji, aby skonfigurować ustawienia aplikacji.
Dostosuj ustawienia globalne, w tym:
• Motyw aplikacji (Jasny/Ciemny)
• Próg ostrzegania o maksymalnej liczbie AOI
• Promień okręgu klastrowania AOI
• Format układu współrzędnych (Szer/Dług, UTM)
• Jednostka temperatury (Fahrenheit/Celsjusz)
• Jednostka odległości (Metry/Stopy)
• Plik konfiguracji sensora drona
Wszystkie zmiany są zapisywane automatycznie.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1185" />
        <source>Video Parser</source>
        <translation>Parser wideo</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1188" />
        <source>Open the Video Parser utility to extract frames from video files.
Convert video footage into individual frame images for analysis.
Features:
• Extract frames at specified time intervals
• Optional SRT file support for GPS metadata
• Supports common video formats (MP4, AVI, MOV, etc.)
• Embeds location data into extracted frames
Use to prepare video footage for image-based analysis.</source>
        <translation>Otwórz narzędzie Parser wideo, aby wyodrębnić klatki z plików wideo.
Konwertuj materiał wideo na pojedyncze klatki obrazu do analizy.
Funkcje:
• Wyodrębnianie klatek w określonych odstępach czasu
• Opcjonalna obsługa plików SRT z metadanymi GPS
• Obsługa popularnych formatów wideo (MP4, AVI, MOV itp.)
• Osadzanie danych lokalizacyjnych w wyodrębnionych klatkach
Służy do przygotowania materiału wideo do analizy obrazu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1205" />
        <source>Streaming Detector</source>
        <translation>Detektor strumieniowy</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1208" />
        <source>Switch to the Streaming Detector</source>
        <translation>Przełącz na detektor strumieniowy</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1218" />
        <source>Flight Viewer</source>
        <translation>Przeglądarka lotu</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1221" />
        <source>Open the Flight Viewer to pair with ADIAT Mobile drone controllers and watch their live feeds.</source>
        <translation>Otwórz Przeglądarkę Lotu, aby sparować kontrolery drona ADIAT Mobile i oglądać ich transmisje na żywo.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1231" />
        <source>Real-Time Anomaly Detection</source>
        <translation>Wykrywanie anomalii w czasie rzeczywistym</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1234" />
        <source>Open the Real-Time Anomaly Detection window for advanced live analysis.
Combines multiple detection algorithms for comprehensive real-time anomaly detection.
Features:
• Motion detection with background subtraction
• Color quantization anomaly detection
• Advanced streaming video processing
• Detection fusion and temporal filtering
• Real-time performance optimization
• Multi-threaded processing for better performance
• Enhanced detection accuracy through algorithm combination
Designed for detecting unusual objects, movement, and colors in real-time video streams.</source>
        <translation>Otwórz okno Detekcji anomalii w czasie rzeczywistym do zaawansowanej analizy na żywo.
Łączy wiele algorytmów wykrywania w celu wszechstronnej detekcji anomalii na żywo.
Funkcje:
• Detekcja ruchu z odejmowaniem tła
• Detekcja anomalii kwantyzacji kolorów
• Zaawansowane przetwarzanie strumieniowego wideo
• Fuzja detekcji i filtrowanie czasowe
• Optymalizacja wydajności w czasie rzeczywistym
• Przetwarzanie wielowątkowe dla wyższej wydajności
• Zwiększona dokładność detekcji dzięki łączeniu algorytmów
Zaprojektowane do wykrywania nietypowych obiektów, ruchu i kolorów w strumieniach wideo na żywo.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1254" />
        <source>Search Coordinator</source>
        <translation>Koordynator poszukiwań</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1257" />
        <source>Open the Search Coordinator window for managing multi-batch review projects.
Features:
• Create and manage search projects with multiple batches
• Track reviewer progress across multiple image sets
• Consolidate review results from multiple reviewers
• View dashboard with search status and metrics
• Export consolidated results
• Manage batch assignments and reviewer coordination
Ideal for large-scale searches with multiple reviewers and image batches.</source>
        <translation>Otwórz okno Koordynatora Poszukiwań do zarządzania projektami przeglądu wielopartiowego.
Funkcje:
• Tworzenie i zarządzanie projektami poszukiwań z wieloma partiami
• Śledzenie postępów recenzentów w wielu zestawach zdjęć
• Konsolidacja wyników przeglądu od wielu recenzentów
• Pulpit ze statusem i wskaźnikami poszukiwań
• Eksport skonsolidowanych wyników
• Zarządzanie przydziałem partii i koordynacją recenzentów
Idealne do poszukiwań na dużą skalę z wieloma weryfikatorami i partiami zdjęć.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1273" />
        <source>Ctrl+Shift+C</source>
        <translation>Ctrl+Shift+C</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1278" />
        <source>Manual</source>
        <translation>Ręczny</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1281" />
        <source>Open the online help documentation in your web browser.
Access comprehensive documentation, tutorials, and user guides.
Provides detailed information on all features and algorithms.</source>
        <translation>Otwórz dokumentację pomocy online w przeglądarce internetowej.
Uzyskaj dostęp do szczegółowej dokumentacji, samouczków i podręczników użytkownika.
Zawiera wyczerpujące informacje o wszystkich funkcjach i algorytmach.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1293" />
        <source>Check for Updates</source>
        <translation>Sprawdź aktualizacje</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1296" />
        <source>Check the update feed for a newer ADIAT installer.
If an update is available, you can download and launch the installer from here.</source>
        <translation>Sprawdź kanał aktualizacji pod kątem nowszego instalatora ADIAT.
Jeśli aktualizacja jest dostępna, możesz pobrać i uruchomić instalator z tego miejsca.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1307" />
        <source>Community Forum</source>
        <translation>Forum społeczności</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1310" />
        <source>Join the community Discord server for support and discussions.
Connect with other users, share experiences, and get help.
Ask questions, report issues, and suggest new features.</source>
        <translation>Dołącz do serwera Discord społeczności, aby uzyskać wsparcie i dyskutować.
Nawiąż kontakt z innymi użytkownikami, dziel się doświadczeniami i uzyskaj pomoc.
Zadawaj pytania, zgłaszaj problemy i proponuj nowe funkcje.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/MainWindow.ui" line="1322" />
        <source>YouTube Channel</source>
        <translation>Kanał YouTube</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="89" />
        <source>Automated Drone Image Analysis Tool v{version} - Sponsored by TEXSAR</source>
        <translation>Automated Drone Image Analysis Tool v{version} — sponsorowane przez TEXSAR</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="288" />
        <source>Select the detection algorithm for your image analysis task:

HSV COLOR RANGE: Detects brightly colored objects (clothing, vehicles, tents)
  • Best for: Colored objects in varying lighting conditions
  • Limitation: Requires color tuning, not for camouflaged objects

COLOR RANGE (RGB): Simple RGB color detection, fast processing
  • Best for: Basic color detection in controlled lighting
  • Limitation: Sensitive to lighting changes

RX ANOMALY: Finds objects that don't match background (no sample needed)
  • Best for: Camouflaged/hidden subjects, unknown targets
  • Limitation: May detect natural anomalies, slower with more segments

THERMAL ANOMALY: Detects hot/cold spots in thermal imagery
  • Best for: Night searches, detecting people/animals by body heat
  • Limitation: Requires thermal camera, may detect sun-heated objects

TEMPERATURE RESIDUAL ANOMALY: Detects local delta-T outliers using radiometric residuals
  • Best for: Isolating rare hot/cold thermal signatures in mixed backgrounds
  • Limitation: Requires radiometric thermal data, can be sensitive to threshold choice

THERMAL RANGE: Temperature-based detection (e.g., 35-40°C for humans)
  • Best for: Human detection with thermal camera (known body temp)
  • Limitation: Requires thermal camera, must know target temperature

MATCHED FILTER: Matches targets using color signature from sample
  • Best for: Specific known objects when you have a target sample
  • Limitation: Requires reference image, not for unknown targets

MR MAP: Multi-resolution detection for objects of varying sizes
  • Best for: Complex scenes with unknown target sizes
  • Limitation: Slower processing, more false positives

AI PERSON DETECTOR: Deep learning model for accurate people detection
  • Best for: Search &amp; Rescue, finding people in any clothing/pose
  • Limitation: Only detects people, slower processing</source>
        <translation>Wybierz algorytm detekcji dopasowany do sytuacji w terenie (najedź kursorem na pozycję na liście, aby zobaczyć szczegóły):

• LOKALNA ANOMALIA TERMICZNA (Temperature Residual Anomaly) — ZALECANY W LESIE I PRZY WYCHŁODZENIU:
  Wykrywa lokalne różnice temperatur względem bezpośredniego otoczenia (oraz tworzy raport TermoAnalizy).
  Dla osoby wychłodzonej (np. po ~2 dniach): Typ = „Powyżej średniej”, Czułość = 6–7, Min. pow. = 2–4 px, Maks. pow. = 250–400 px.

• GLOBALNA ANOMALIA TERMICZNA (Temperature Anomaly):
  Porównuje temperaturę z całym kafelkiem obrazu — dobra w nocy nad jednolitym polem, łąką lub wodą.

• ZAKRES TEMPERATUR (Temperature Range):
  Sztywny przedział w °C (np. 25–38°C) — tylko na otwarty teren dla osób niewychłodzonych.

• ZAKRES KOLORÓW (HSV):
  Najlepszy w dzień, gdy znasz kolor kurtki, plecaka lub namiotu (radzi sobie z cieniami drzew).

• ANOMALIA BARWNA (RX Anomaly):
  Poszukiwania dzienne, gdy NIE znasz koloru ubrania zaginionego.

• DETEKTOR OSÓB AI:
  Rozpoznaje sylwetkę człowieka na polanach, drogach i otwartym terenie (RGB oraz Termowizja).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="384" />
        <source>Select AOI Highlight Color</source>
        <translation>Wybierz kolor wyróżnienia AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="398" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="416" />
        <source>Select Directory</source>
        <translation>Wybierz katalog</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="433" />
        <source>Select a Reference Image</source>
        <translation>Wybierz obraz referencyjny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="435" />
        <source>Images (*.png *.jpg)</source>
        <translation>Obrazy (*.png *.jpg)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="496" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="528" />
        <source>Value Adjusted</source>
        <translation>Skorygowana jasność</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="498" />
        <source>Maximum area has been adjusted to {value} pixels to maintain valid range.
(Minimum area must be less than maximum area)</source>
        <translation>Maksymalna powierzchnia została dostosowana do {value} pikseli, aby zachować prawidłowy zakres.
(Minimalna powierzchnia musi być mniejsza od maksymalnej)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="530" />
        <source>Minimum area has been adjusted to {value} pixels to maintain valid range.
(Maximum area must be greater than minimum area)</source>
        <translation>Minimalna powierzchnia została dostosowana do {value} pikseli, aby zachować prawidłowy zakres.
(Maksymalna powierzchnia musi być większa od minimalnej)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="644" />
        <source>Please set the input and output directories.</source>
        <translation>Ustaw katalog wejściowy i wyjściowy.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="651" />
        <source>--- Starting image processing ---</source>
        <translation>--- Rozpoczynanie przetwarzania zdjęć ---</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="847" />
        <source>Could not parse XML file. Check file paths in "{file_name}"</source>
        <translation>Nie udało się przetworzyć pliku XML. Sprawdź ścieżki plików w "{file_name}"</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="870" />
        <source>Area of Interest Limit ({limit}) exceeded. Continue?</source>
        <translation>Przekroczono limit obszarów zainteresowania (AOI) ({limit}). Kontynuować?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="873" />
        <source>Area of Interest Limit Exceeded</source>
        <translation>Przekroczono limit obszarów zainteresowania (AOI)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="925" />
        <source>--- Image Processing Completed ---</source>
        <translation>--- Zakończono przetwarzanie zdjęć ---</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="926" />
        <source>Image processing complete</source>
        <translation>Przetwarzanie obrazu zakończone</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="929" />
        <source>{count} images with areas of interest identified</source>
        <translation>{count} obrazów ze zidentyfikowanymi obszarami zainteresowania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="935" />
        <source>No areas of interest identified</source>
        <translation>Nie zidentyfikowano obszarów zainteresowania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1019" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="1561" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="1584" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="1614" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="1630" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="1646" />
        <location filename="../app/core/controllers/images/MainWindow.py" line="1662" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1039" />
        <source>Open Recent Results</source>
        <translation>Otwórz ostatnie wyniki</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1083" />
        <source>(no results opened yet)</source>
        <translation>(brak otwartych wyników)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1099" />
        <source>This results file no longer exists:
{path}</source>
        <translation>Ten plik wyników już nie istnieje:
{path}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1116" />
        <source>Select File</source>
        <translation>Wybierz plik</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1116" />
        <source>XML Files (*.xml);;All Files (*)</source>
        <translation>Pliki XML (*.xml);;Wszystkie pliki (*)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1137" />
        <source>Select Results Folder</source>
        <translation>Wybierz folder wyników</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1170" />
        <source>Failed to scan folder: {error}</source>
        <translation>Nie udało się przeskanować folderu: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1192" />
        <source>No Results Found</source>
        <translation>Nie znaleziono wyników</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1193" />
        <source>No ADIAT_DATA.XML files were found in the selected folder.</source>
        <translation>W wybranym folderze nie znaleziono plików ADIAT_DATA.XML.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1210" />
        <source>Failed to display results: {error}</source>
        <translation>Nie udało się wyświetlić wyników: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1221" />
        <source>Scan failed: {error}</source>
        <translation>Skanowanie nie powiodło się: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1264" />
        <source>Failed to open viewer: {error}</source>
        <translation>Nie udało się otworzyć przeglądarki: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1295" />
        <source>The selected file is not a valid XML file: {path}</source>
        <translation>Wybrany plik nie jest prawidłowym plikiem XML: {path}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1507" />
        <source>Error Loading Results</source>
        <translation>Błąd ładowania wyników</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1508" />
        <source>Failed to load results file:
{error}</source>
        <translation>Nie udało się załadować pliku wyników:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1562" />
        <source>Failed to open Streaming Detector:
{error}</source>
        <translation>Nie udało się otworzyć detektora strumieniowego:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1585" />
        <source>Failed to open Flight Viewer:
{error}</source>
        <translation>Nie udało się otworzyć przeglądarki lotu:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1615" />
        <source>Failed to open Search Coordinator:
{error}</source>
        <translation>Nie udało się otworzyć koordynatora poszukiwań:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1631" />
        <source>Failed to open Help documentation:
{error}</source>
        <translation>Nie udało się otworzyć dokumentacji pomocy:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1647" />
        <source>Failed to open Community Help:
{error}</source>
        <translation>Nie udało się otworzyć pomocy społeczności:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1663" />
        <source>Failed to open YouTube Channel:
{error}</source>
        <translation>Nie udało się otworzyć kanału YouTube:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1738" />
        <source> Open Search Coordinator</source>
        <translation> Otwórz Koordynatora Poszukiwań</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1740" />
        <source>Open the Search Coordinator to review every batch in this run.</source>
        <translation>Otwórz Koordynatora Poszukiwań, aby przejrzeć każdą partię w tej serii.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1746" />
        <source>Open the Results Viewer to review detection results.</source>
        <translation>Otwórz Przeglądarkę Wyników, aby przejrzeć wyniki detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/MainWindow.py" line="1833" />
        <source>Invalid Value</source>
        <translation>Nieprawidłowa wartość</translation>
    </message>
<message><source>Batch mode - analyze each subfolder of the input folder as a separate batch</source><translation>Tryb wsadowy (Batch) — analizuj każdy podfolder folderu wejściowego jako osobną partię</translation></message><message><source>When enabled, the Input Folder is treated as a parent directory.
Every subfolder containing images is analyzed as its own batch with
its own results, written under the Output Folder. If one folder
fails, the remaining folders are still processed.</source><translation>Gdy włączone, Folder wejściowy jest traktowany jako katalog nadrzędny.
Każdy podfolder zawierający zdjęcia zostanie przeanalizowany jako osobna partia (sektor)
z własnymi wynikami zapisanymi w Folderze wyjściowym. Jeśli jeden podfolder
zakończy się błędem, pozostałe zostaną normalnie przetworzone.</translation></message><message><source>--- Obraz widzialny (RGB) ---</source><translation>--- Obraz widzialny (RGB) ---</translation></message><message><source>--- Termowizja ---</source><translation>--- Termowizja ---</translation></message><message><source>Color Range (RGB)</source><translation>Zakres kolorów (RGB)</translation></message><message><source>Color Range (HSV)</source><translation>Zakres kolorów (HSV)</translation></message><message><source>Matched Filter</source><translation>Filtr dopasowany (Matched Filter)</translation></message><message><source>RX Anomaly</source><translation>Anomalia barwna (RX Anomaly)</translation></message><message><source>MRMap</source><translation>Mapa wielorozdzielcza (MRMap)</translation></message><message><source>AI Person Detector</source><translation>Detektor osób AI (sieć neuronowa)</translation></message><message><source>Temperature Range</source><translation>Zakres temperatur (Termowizja)</translation></message><message><source>Temperature Anomaly</source><translation>Globalna anomalia termiczna (Termowizja)</translation></message><message><source>Temperature Residual Anomaly</source><translation>Lokalna anomalia termiczna (Termowizja — las / wychłodzenie)</translation></message><message><source>--- Batch start cancelled ---</source><translation>--- Uruchomienie trybu wsadowego anulowane ---</translation></message><message><source>--- Batch Processing Completed ---</source><translation>--- Przetwarzanie wsadowe zakończone ---</translation></message><message><source>Batch processing complete</source><translation>Przetwarzanie wsadowe zakończone</translation></message><message><source>Processing image {completed} of {total}</source><translation>Przetwarzanie zdjęcia {completed} z {total}</translation></message><message><source>Processing image {completed} of {total} - about {eta} remaining</source><translation>Przetwarzanie zdjęcia {completed} z {total} — pozostało ok. {eta}</translation></message><message><source>About ADIAT...</source><translation>O programie ADIAT...</translation></message><message><source>About ADIAT</source><translation>O programie ADIAT</translation></message></context>
<context>
    <name>MapDock</name>
    <message>
        <location filename="../app/core/views/flight/MapDock.py" line="263" />
        <source>Map</source>
        <translation>Mapa</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/MapDock.py" line="360" />
        <source>QtWebEngine not available — install PySide6-Addons for the interactive map. Showing list view instead.</source>
        <translation>QtWebEngine jest niedostępne — zainstaluj PySide6-Addons dla mapy interaktywnej. Wyświetlanie widoku listy.</translation>
    </message>
</context>
<context>
    <name>MapExportDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="34" />
        <source>Map Export Options</source>
        <translation>Opcje eksportu mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="45" />
        <source>Configure Map Export</source>
        <translation>Konfiguruj eksport mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="53" />
        <source>Export Type</source>
        <translation>Typ eksportu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="56" />
        <source>KML File</source>
        <translation>Plik KML</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="58" />
        <source>Export to a KML file for use in Google Earth, etc.</source>
        <translation>Eksportuj do pliku KML do użycia w Google Earth itp.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="60" />
        <source>CalTopo</source>
        <translation>CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="61" />
        <source>Export directly to a CalTopo map</source>
        <translation>Eksportuj bezpośrednio do mapy CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="73" />
        <source>Data to Include</source>
        <translation>Dane do uwzględnienia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="76" />
        <source>Drone/Image Locations</source>
        <translation>Lokalizacje drona / zdjęć</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="78" />
        <source>Include markers for each drone image location</source>
        <translation>Dołącz znaczniki dla lokalizacji każdego zdjęcia z drona</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="80" />
        <source>Flagged Areas of Interest</source>
        <translation>Oznaczone obszary zainteresowania (AOI)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="82" />
        <source>Include markers for flagged AOIs</source>
        <translation>Dołącz znaczniki dla oflagowanych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="84" />
        <source>Coverage Area</source>
        <translation>Obszar pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="86" />
        <source>Include polygon(s) showing the geographic coverage extent</source>
        <translation>Dołącz wielokąt(y) pokazujące zasięg pokrycia geograficznego</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="88" />
        <source>Include images without flagged AOIs</source>
        <translation>Dołącz zdjęcia bez oflagowanych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="90" />
        <source>If unchecked, only export locations for images that have flagged AOIs</source>
        <translation>Jeśli odznaczone, eksportuj lokalizacje tylko dla zdjęć z oflagowanymi AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="101" />
        <source>Probability of Detection (POD)</source>
        <translation>Prawdopodobieństwo wykrycia (POD)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="104" />
        <source>POD coverage heatmap (terrain-aware)</source>
        <translation>Mapa ciepła pokrycia POD (uwzględniająca rzeźbę terenu)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="107" />
        <source>Compute a terrain and canopy aware probability-of-detection raster for the whole mission (all non-hidden images, independent of the selections above). KML exports embed the heatmap in the KML/KMZ as an image overlay; the GeoTIFF products (coverage_pod.tif, coverage_looks.tif, coverage_gaps.geojson, stats.json) are also written — the GeoTIFF can be imported into CalTopo Map Sheets. May take several minutes.</source>
        <translation>Oblicz raster prawdopodobieństwa wykrycia (POD) z uwzględnieniem terenu i koron drzew dla całej misji (wszystkie nieukryte zdjęcia, niezależnie od powyższych wyborów). Eksport KML osadza mapę ciepła w pliku KML/KMZ jako nakładkę obrazu; zapisywane są także produkty GeoTIFF (coverage_pod.tif, coverage_looks.tif, coverage_gaps.geojson, stats.json) — plik GeoTIFF można zaimportować do arkuszy map CalTopo. Może to potrwać kilka minut.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="114" />
        <source>Show on map when complete</source>
        <translation>Pokaż na mapie po zakończeniu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="125" />
        <source>CalTopo Options</source>
        <translation>Opcje CalTopo</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="128" />
        <source>Include Images</source>
        <translation>Dołącz obrazy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="130" />
        <source>Upload photos to CalTopo markers (CalTopo only)</source>
        <translation>Prześlij zdjęcia do znaczników CalTopo (tylko CalTopo)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="135" />
        <source>Photo for flagged AOIs:</source>
        <translation>Zdjęcie dla oznaczonych AOI:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="137" />
        <source>Large Image (with zoom insets)</source>
        <translation>Duży obraz (z powiększonymi wstawkami)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="138" />
        <source>AOI Thumbnail Only</source>
        <translation>Tylko miniatura AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="139" />
        <source>Both</source>
        <translation>Oba</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="142" />
        <source>Large Image uploads the same multi-zoom composite used in the PDF report
(full image with 3x and 6x insets). AOI Thumbnail uploads a zoomed crop
centered on the detection. Both uploads each.</source>
        <translation>Opcja Duży obraz przesyła tę samą kompozycję o wielu powiększeniach, co w raporcie PDF
(pełny obraz ze wstawkami 3x i 6x). Miniatura AOI przesyła powiększony wycinek
wyśrodkowany na detekcji. Opcja Obie przesyła oba te elementy.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="173" />
        <source>Export</source>
        <translation>Eksportuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MapExportDialog.py" line="177" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
<context>
    <name>MatchedFilter</name>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilter.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilter.ui" line="42" />
        <source>Add a new color signature for matched filter detection. Each color can have its own threshold value.</source>
        <translation>Dodaj nową sygnaturę koloru do wykrywania filtrem dopasowanym. Każdy kolor może mieć własną wartość progową.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilter.ui" line="45" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilter.ui" line="52" />
        <source>color.png</source>
        <translation>color.png</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilter.ui" line="83" />
        <source>Opens the Range Viewer window to:
- See the range of colors that will be searched for in the image analysis.
Use this to see what colors are going to be detected and optimize the thresholds before processing.</source>
        <translation>Otwiera okno Przeglądarki zakresów, aby:
- Zobaczyć zakres kolorów, które będą wyszukiwane podczas analizy obrazu.
Użyj tego, aby podejrzeć wykrywane kolory i zoptymalizować progi przed przetwarzaniem.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilter.ui" line="88" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilter.ui" line="95" />
        <source>eye.png</source>
        <translation>eye.png</translation>
    </message>
</context>
<context>
    <name>MatchedFilterController</name>
    <message>
        <location filename="../app/algorithms/images/MatchedFilter/controllers/MatchedFilterController.py" line="42" />
        <source>No Colors Selected</source>
        <translation>Nie wybrano kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MatchedFilter/controllers/MatchedFilterController.py" line="299" />
        <source>Please add at least one color to detect.</source>
        <translation>Dodaj co najmniej jeden kolor do wykrycia.</translation>
    </message>
</context>
<context>
    <name>MatchedFilterWizard</name>
    <message>
        <location filename="../resources/views/algorithms/MatchedFilterWizard.ui" line="16" />
        <source>Add Color</source>
        <translation>Dodaj kolor</translation>
    </message>
</context>
<context>
    <name>MatchedFilterWizardController</name>
    <message>
        <location filename="../app/algorithms/images/MatchedFilter/controllers/MatchedFilterWizardController.py" line="47" />
        <source>No Targets Selected</source>
        <translation>Nie wybrano celów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MatchedFilter/controllers/MatchedFilterWizardController.py" line="57" />
        <source>View Range</source>
        <translation>Pokaż zakres</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/MatchedFilter/controllers/MatchedFilterWizardController.py" line="218" />
        <source>Please add at least one target color to detect.</source>
        <translation>Dodaj co najmniej jeden kolor docelowy do wykrycia.</translation>
    </message>
</context>
<context>
    <name>MeasureDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="71" />
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="228" />
        <source>Measure Distance</source>
        <translation>Zmierz odległość</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="85" />
        <source>Measure Shadow</source>
        <translation>Zmierz cień</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="87" />
        <source>When checked, the two clicks estimate the height of a vertical object from its shadow. Click the base of the object first, then the tip of its shadow.</source>
        <translation>Gdy zaznaczone, dwa kliknięcia szacują wysokość pionowego obiektu na podstawie jego cienia. Kliknij najpierw podstawę obiektu, a następnie wierzchołek jego cienia.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="94" />
        <source>Ground Sample Distance</source>
        <translation>Rozdzielczość terenowa (GSD)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="97" />
        <source>GSD:</source>
        <translation>GSD:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="99" />
        <source>Enter GSD value</source>
        <translation>Wprowadź wartość GSD</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="103" />
        <source>cm/px</source>
        <translation>cm/px</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="111" />
        <source>Measurement</source>
        <translation>Pomiar</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="114" />
        <source>Distance:</source>
        <translation>Odległość:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="115" />
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="126" />
        <source>--</source>
        <translation>--</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="124" />
        <source>Shadow Height Estimate</source>
        <translation>Oszacowanie wysokości cienia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="135" />
        <source>Use Anyway</source>
        <translation>Użyj mimo to</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="137" />
        <source>Force the estimate with the current base/tip clicks even though the drawn line doesn't match the expected shadow direction. Use only when you're confident the geometry is correct.</source>
        <translation>Wymuś oszacowanie przy bieżących punktach podstawy/końca, nawet jeśli narysowana linia nie odpowiada oczekiwanemu kierunkowi cienia. Używaj tylko wtedy, gdy masz pewność co do poprawności geometrii.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="181" />
        <source>Click the BASE of the object first, then the TIP of its shadow.</source>
        <translation>Kliknij najpierw PODSTAWĘ obiektu, a następnie CZUBEK jego cienia.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="185" />
        <source>Click on the image to place the first point,
then click again to place the second point.</source>
        <translation>Kliknij na zdjęcie, aby umieścić pierwszy punkt,
a następnie kliknij ponownie, aby umieścić drugi punkt.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="158" />
        <source>Clear</source>
        <translation>Wyczyść</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="160" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="228" />
        <source>Measure Shadow Height</source>
        <translation>Zmierz wysokość cienia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="415" />
        <source>Image metadata unavailable</source>
        <translation>Metadane obrazu niedostępne</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="467" />
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="553" />
        <source>Rejected</source>
        <translation>Odrzucone</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/MeasureDialog.py" line="577" />
        <source>No GSD value</source>
        <translation>Brak wartości GSD</translation>
    </message>
</context>
<context>
    <name>MediaSelector</name>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="14" />
        <source>Automated Drone Image Analysis Tool (ADIAT)</source>
        <translation>Automated Drone Image Analysis Tool (ADIAT)</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="31" />
        <source>What would you like to do?</source>
        <translation>Co chcesz zrobić?</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="86" />
        <source>Image Analysis</source>
        <translation>Analiza obrazu</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="163" />
        <source>Open a completed analysis for review: scan a folder for results or reopen a recent one.</source>
        <translation>Otwórz ukończoną analizę do przeglądu: przeskanuj folder w poszukiwaniu wyników lub otwórz ostatnie.</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="169" />
        <source>Review Results</source>
        <translation>Weryfikuj wyniki</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="252" />
        <source>Stream Analysis</source>
        <translation>Analiza strumienia</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="329" />
        <source>Pair with ADIAT Mobile drone controllers to receive their live camera feeds with detections.</source>
        <translation>Sparuj z kontrolerami dronów ADIAT Mobile, aby odbierać obraz z ich kamer na żywo z detekcjami.</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="246" />
        <source>RTMP, Video Files, HDMI Capture</source>
        <translation>RTMP, pliki wideo, przechwytywanie HDMI</translation>
    </message>
    <message>
        <location filename="../resources/views/SelectionDialog.ui" line="335" />
        <source>Flight Viewer</source>
        <translation>Przeglądarka lotu</translation>
    </message>
</context>
<context>
    <name>MissionGalleryContents</name>
    <message>
        <location filename="../resources/views/flight/mission_gallery_dock.ui" line="32" />
        <source>Filters</source>
        <translation>Filtry</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/mission_gallery_dock.ui" line="38" />
        <source>Feed</source>
        <translation>Kanał</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/mission_gallery_dock.ui" line="48" />
        <source>Detector</source>
        <translation>Detektor</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/mission_gallery_dock.ui" line="58" />
        <source>Min score</source>
        <translation>Min. wynik punktowy</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/mission_gallery_dock.ui" line="99" />
        <source>0 detections</source>
        <translation>0 wykryć</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/mission_gallery_dock.ui" line="119" />
        <source>Export</source>
        <translation>Eksportuj</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/mission_gallery_dock.ui" line="122" />
        <source>Export filtered detections to the standard ADIAT image-mode gallery format.</source>
        <translation>Eksportuj odfiltrowane detekcje do standardowego formatu galerii trybu zdjęć ADIAT.</translation>
    </message>
</context>
<context>
    <name>MissionGalleryDock</name>
    <message>
        <location filename="../app/core/views/flight/MissionGalleryDock.py" line="28" />
        <source>Mission Gallery</source>
        <translation>Galeria misji</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/MissionGalleryDock.py" line="53" />
        <source>All feeds</source>
        <translation>Wszystkie strumienie</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/MissionGalleryDock.py" line="59" />
        <source>All detectors</source>
        <translation>Wszystkie detektory</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/MissionGalleryDock.py" line="126" />
        <source>0 detections</source>
        <translation>0 wykryć</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/MissionGalleryDock.py" line="151" />
        <source>{n} detections</source>
        <translation>{n} detekcji</translation>
    </message>
</context>
<context>
    <name>NeighborGalleryView</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="172" />
        <source>Unknown</source>
        <translation>Nieznany</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOINeighborGalleryDialog.py" line="175" />
        <source> (Current)</source>
        <translation> (Bieżący)</translation>
    </message>
</context>
<context>
    <name>NeighborSearchWorker</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/neighbor/AOINeighborTrackingController.py" line="68" />
        <source>Locating the selected AOI...</source>
        <translation>Lokalizowanie wybranego AOI...</translation>
    </message>
</context>
<context>
    <name>PDFExportController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="151" />
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="160" />
        <source>No Images to Export</source>
        <translation>Brak obrazów do wyeksportowania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="153" />
        <source>There are no images available to include in the PDF report.

All images may be hidden or there are no images in the dataset.</source>
        <translation>Brak dostępnych obrazów do dołączenia do raportu PDF.

Wszystkie obrazy mogą być ukryte lub brak obrazów w zestawie danych.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="162" />
        <source>There are no images with flagged AOIs to include in the PDF report.

Please flag at least one AOI, or check 'Include images without flagged AOIs' to include all images in the report.</source>
        <translation>Brak obrazów z oznaczonymi AOI do dołączenia do raportu PDF.

Oznacz co najmniej jeden AOI lub zaznacz „Dołącz obrazy bez oznaczonych AOI”, aby uwzględnić wszystkie obrazy w raporcie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="172" />
        <source>Save PDF File</source>
        <translation>Zapisz plik PDF</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="174" />
        <source>PDF files (*.pdf)</source>
        <translation>Pliki PDF (*.pdf)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="216" />
        <source>Generating PDF Report</source>
        <translation>Generowanie raportu PDF</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="219" />
        <source>Generating PDF Report...</source>
        <translation>Generowanie raportu PDF...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="260" />
        <source>Failed to generate PDF file: {error}</source>
        <translation>Nie udało się wygenerować pliku PDF: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="276" />
        <source>Success</source>
        <translation>Sukces</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="277" />
        <source>PDF report generated successfully!</source>
        <translation>Raport PDF został wygenerowany pomyślnie!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="294" />
        <source>PDF generation failed: {error}</source>
        <translation>Generowanie pliku PDF nie powiodło się: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/PDFExportController.py" line="308" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
</context>
<context>
    <name>PDFExportDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="27" />
        <source>PDF Export Settings</source>
        <translation>Ustawienia eksportu PDF</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="35" />
        <source>Enter the following information for the PDF report:</source>
        <translation>Wprowadź następujące informacje do raportu PDF:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="44" />
        <source>Enter organization name</source>
        <translation>Wprowadź nazwę organizacji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="45" />
        <source>Organization:</source>
        <translation>Organizacja:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="49" />
        <source>Enter search name</source>
        <translation>Wprowadź nazwę poszukiwań</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="50" />
        <source>Search Name:</source>
        <translation>Nazwa poszukiwań:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="55" />
        <source>Export Options:</source>
        <translation>Opcje eksportu:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="60" />
        <source>Include images without flagged AOIs</source>
        <translation>Dołącz zdjęcia bez oflagowanych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="62" />
        <source>When checked, all images will be included in the PDF report, even if they don't have any flagged AOIs. When unchecked, only images with flagged AOIs will be included.</source>
        <translation>Gdy zaznaczone, wszystkie obrazy zostaną uwzględnione w raporcie PDF, nawet jeśli nie mają żadnych oznaczonych AOI. Gdy odznaczone, uwzględnione zostaną tylko obrazy z oznaczonymi AOI.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="69" />
        <source>Map Tiles:</source>
        <translation>Kafle mapy:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="71" />
        <source>Map</source>
        <translation>Mapa</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="72" />
        <source>Satellite</source>
        <translation>Satelita</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="73" />
        <source>Choose the background tiles for the PDF overview map.</source>
        <translation>Wybierz kafelki tła dla mapy poglądowej PDF.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="80" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PDFExportDialog.py" line="82" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
<context>
    <name>PathValidationController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="515" />
        <source>
  ... and {count} more</source>
        <translation>
  ... i jeszcze {count}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="131" />
        <source>{count} source image(s) not found at expected locations:

{files}

Please select the folder containing the source images.</source>
        <translation>Nie znaleziono {count} obrazów źródłowych w oczekiwanych lokalizacjach:

{files}

Wybierz folder zawierający obrazy źródłowe.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="129" />
        <source>Source Images Not Found</source>
        <translation>Nie znaleziono obrazów źródłowych</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="135" />
        <source>Select Source Images Folder</source>
        <translation>Wybierz folder obrazów źródłowych</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="136" />
        <source>Some Images Still Missing</source>
        <translation>Nadal brakuje niektórych obrazów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="165" />
        <source>{count} detection mask(s) not found at expected locations:

{files}

Please select the folder containing the mask files.</source>
        <translation>Nie znaleziono {count} masek detekcji w oczekiwanych lokalizacjach:

{files}

Wybierz folder zawierający pliki masek.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="163" />
        <source>Detection Masks Not Found</source>
        <translation>Nie znaleziono masek detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="138" />
        <source>Found {found} of {total} images.

Still missing:
{missing}</source>
        <translation>Znaleziono {found} z {total} zdjęć.

Nadal brakuje:
{missing}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="142" />
        <source>None of the {total} missing images were found in that folder (including its subfolders).

Expected to find files named:
{missing}</source>
        <translation>Żadne z {total} brakujących zdjęć nie zostało znalezione w tym folderze (ani jego podfolderach).

Oczekiwano plików o nazwach:
{missing}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="169" />
        <source>Select Masks Folder</source>
        <translation>Wybierz folder masek</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="170" />
        <source>Some Masks Still Missing</source>
        <translation>Nadal brakuje niektórych masek</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="172" />
        <source>Found {found} of {total} masks.

Still missing:
{missing}</source>
        <translation>Znaleziono {found} z {total} masek.

Nadal brakuje:
{missing}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="176" />
        <source>None of the {total} missing masks were found in that folder (including its subfolders).

Expected to find files named:
{missing}</source>
        <translation>Żadna z {total} brakujących masek nie została znaleziona w tym folderze (ani jego podfolderach).

Oczekiwano plików o nazwach:
{missing}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="410" />
        <source>

{count} of these appear more than once in that folder, so which capture they belong to cannot be determined:
{files}

Choose the specific flight/sortie folder rather than a folder containing several of them.</source>
        <translation>

{count} z nich występuje w tym folderze więcej niż raz, przez co nie można określić, do którego nalotu należą:
{files}

Wybierz folder konkretnego lotu/misji zamiast folderu zawierającego kilka z nich.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="421" />
        <source>Choose Another Folder</source>
        <translation>Wybierz inny folder</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/path/PathValidationController.py" line="428" />
        <source>Continue Anyway</source>
        <translation>Kontynuuj mimo to</translation>
    </message>
</context>
<context>
    <name>PersonReferenceDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="285" />
        <source>Person Size Reference</source>
        <translation>Wzorzec sylwetki osoby</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="292" />
        <source>Reference Person</source>
        <translation>Wzorzec sylwetki osoby</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="311" />
        <source>Standing</source>
        <translation>Stojący</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="313" />
        <source>Lying down</source>
        <translation>W pozycji leżącej</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="315" />
        <source>Sitting</source>
        <translation>Siedzący</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="324" />
        <source>Show shadows (from capture time)</source>
        <translation>Pokaż cienie (z czasu rejestracji)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="327" />
        <source>Use terrain elevation (DEM)</source>
        <translation>Użyj wysokości terenu (DEM)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="336" />
        <source>Rotate the person on the ground to line it up with an object</source>
        <translation>Obróć sylwetkę na ziemi, aby dopasować ją do obiektu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="341" />
        <source>Click to choose overlay color</source>
        <translation>Kliknij, aby wybrać kolor nakładki</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="349" />
        <source>Size:</source>
        <translation>Rozmiar:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="350" />
        <source>Show:</source>
        <translation>Pokaż:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="351" />
        <source>Rotation:</source>
        <translation>Obrót:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="354" />
        <source>Color:</source>
        <translation>Kolor:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="370" />
        <source>Adjust camera clock...</source>
        <translation>Ustaw zegar kamery...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="374" />
        <source>Drag the white handle to position the reference person. Silhouettes are drawn at true ground scale for this image's altitude and camera angle.</source>
        <translation>Przeciągnij biały uchwyt, aby ustawić sylwetkę referencyjną. Sylwetki są rysowane w rzeczywistej skali terenowej dla wysokości i kąta kamery tego zdjęcia.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="382" />
        <source>Recenter</source>
        <translation>Wyśrodkuj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="383" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="446" />
        <source>No camera clock fault or applied correction was found for this folder.</source>
        <translation>Nie znaleziono błędu zegara kamery ani zastosowanej korekty dla tego folderu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="490" />
        <source>Perspective overlay unavailable: this image is missing the altitude or lens metadata needed to project a person.</source>
        <translation>Nakładka perspektywy jest niedostępna: w tym obrazie brakuje metadanych wysokości lub obiektywu wymaganych do rzutowania sylwetki osoby.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="545" />
        <source>Zoomed to the reference person: at this altitude a person spans only a few pixels.</source>
        <translation>Przybliżono do sylwetki referencyjnej: na tej wysokości człowiek zajmuje tylko kilka pikseli.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="561" />
        <source>no image loaded</source>
        <translation>brak załadowanego obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="566" />
        <source>image metadata could not be read</source>
        <translation>nie można odczytać metadanych obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="570" />
        <source>image has no GPS coordinates</source>
        <translation>obraz nie zawiera współrzędnych GPS</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="582" />
        <source>capture time / timezone not in metadata</source>
        <translation>brak czasu wykonania / strefy czasowej w metadanych</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="588" />
        <source>sun position could not be computed</source>
        <translation>nie udało się obliczyć pozycji słońca</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="598" />
        <source>Sun at capture: {elev:.0f}° above horizon, azimuth {az:.0f}°.</source>
        <translation>Słońce podczas naświetlania: {elev:.0f}° nad horyzontem, azymut {az:.0f}°.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="603" />
        <source>Capture time zone estimated from GPS location.</source>
        <translation>Strefa czasowa wykonania zdjęcia oszacowana na podstawie lokalizacji GPS.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="606" />
        <source>Using repaired capture time (camera clock fault).</source>
        <translation>Używanie naprawionego czasu wykonania zdjęcia (błąd zegara aparatu).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="611" />
        <source>the sun was below the horizon at capture</source>
        <translation>słońce znajdowało się poniżej horyzontu w momencie wykonania zdjęcia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="613" />
        <source>sun position unavailable</source>
        <translation>pozycja słońca niedostępna</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="614" />
        <source>Shadow unavailable: {reason}.</source>
        <translation>Cień niedostępny: {reason}.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="713" />
        <source>Place the person and shadow on the DEM terrain surface</source>
        <translation>Umieść sylwetkę i cień na powierzchni terenu NMT/DEM</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="717" />
        <source>Terrain (DEM) data is not available for this image</source>
        <translation>Dane terenu (DEM) są niedostępne dla tego obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/PersonReferenceDialog.py" line="977" />
        <source>Choose Overlay Color</source>
        <translation>Wybierz kolor nakładki</translation>
    </message>
</context>
<context>
    <name>PlaybackControlBar</name>
    <message>
        <location filename="../app/core/views/streaming/components/PlaybackControlBar.py" line="54" />
        <source>Play/Pause (Space)</source>
        <translation>Odtwórz/Wstrzymaj (Spacja)</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/PlaybackControlBar.py" line="67" />
        <source>Seek through video</source>
        <translation>Przewijaj wideo</translation>
    </message>
</context>
<context>
    <name>Preferences</name>
    <message>
        <location filename="../resources/views/Preferences.ui" line="14" />
        <source>Preferences</source>
        <translation>Preferencje</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="55" />
        <source>Select the application theme appearance.
Changes the overall color scheme and visual style.</source>
        <translation>Wybierz motyw wyglądu aplikacji.
Zmienia ogólną kolorystykę i styl wizualny.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="59" />
        <source>Theme:</source>
        <translation>Motyw:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="71" />
        <source>Choose the application theme:
• Light: Bright theme with light backgrounds and dark text
• Dark: Dark theme with dark backgrounds and light text
Changes apply immediately to all windows.</source>
        <translation>Wybierz motyw aplikacji:
• Jasny: Jasny motyw z jasnym tłem i ciemnym tekstem
• Ciemny: Ciemny motyw z ciemnym tłem i jasnym tekstem
Zmiany są stosowane natychmiast we wszystkich oknach.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="78" />
        <source>Light</source>
        <translation>Jasny</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="83" />
        <source>Dark</source>
        <translation>Ciemny</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="114" />
        <source>Warning threshold for total AOIs detected across all images.
Prompts user when this limit is reached during processing.</source>
        <translation>Próg ostrzegawczy dla łącznej liczby AOI wykrytych na wszystkich obrazach.
Wyświetla monit dla użytkownika po osiągnięciu tego limitu podczas przetwarzania.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="118" />
        <source>Max Areas of Interest: </source>
        <translation>Maks. liczba obszarów zainteresowania (AOI): </translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="130" />
        <source>Set the warning threshold for total AOIs detected during processing.
• Range: 0 to 1000
• Default: 100
When this number of AOIs is detected across all images:
• UI displays a warning message
• User can cancel processing, adjust settings, and rerun
• If no action taken, detection continues automatically
Use lower values to catch high detection counts early.</source>
        <translation>Ustaw próg ostrzeżenia dla całkowitej liczby AOI wykrytych podczas przetwarzania.
• Zakres: od 0 do 1000
• Domyślnie: 100
Gdy ta liczba AOI zostanie wykryta we wszystkich obrazach:
• Interfejs wyświetla komunikat ostrzegawczy
• Użytkownik może anulować przetwarzanie, skorygować ustawienia i uruchomić ponownie
• W przypadku braku działania detekcja jest kontynuowana automatycznie
Użyj niższych wartości, aby wcześnie wychwycić zbyt dużą liczbę detekcji.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="161" />
        <source>Radius for combining neighboring AOIs into single detections.
AOIs within this distance are merged together.</source>
        <translation>Promień łączenia sąsiednich AOI w pojedyncze detekcje.
AOI w tej odległości są łączone w jeden.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="165" />
        <source>Area of Interest Circle Radius(px):</source>
        <translation>Promień okręgu obszaru zainteresowania (AOI) (px):</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="177" />
        <source>Set the radius for combining nearby AOIs during detection.
• Range: 0 to 100 pixels
• Default: 25 pixels
When AOIs are within this radius of each other:
• They are combined into a single AOI
• Process repeats until no neighbors remain within radius
• Larger values: Combines more distant detections (fewer total AOIs)
• Smaller values: Keeps detections separate (more individual AOIs)
Use to consolidate clustered detections into single objects.</source>
        <translation>Ustaw promień łączenia pobliskich AOI podczas detekcji.
• Zakres: od 0 do 100 pikseli
• Domyślnie: 25 pikseli
Gdy AOI znajdują się w granicach tego promienia od siebie:
• Zostają połączone w jeden AOI
• Proces powtarza się, dopóki w promieniu nie pozostaną żadni sąsiedzi
• Większe wartości: Łączy bardziej odległe detekcje (mniej całkowitych AOI)
• Mniejsze wartości: Zachowuje detekcje jako osobne (więcej pojedynczych AOI)
Służy do scalania skupisk detekcji w pojedyncze obiekty.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="209" />
        <source>Format for displaying geographic coordinates throughout the application.
Affects how GPS locations are shown in the viewer and exports.</source>
        <translation>Format wyświetlania współrzędnych geograficznych w całej aplikacji.
Wpływa na sposób prezentacji pozycji GPS w przeglądarce i plikach eksportu.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="213" />
        <source>Coordinate System:</source>
        <translation>Układ współrzędnych:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="225" />
        <source>Select the geographic coordinate display format:
• Lat/Long - Decimal Degrees: 34.123456, -118.987654 (most common, easy to use)
• Lat/Long - Degrees, Minutes, Seconds: 34° 7' 24.4416" N, 118° 59' 15.5424" W (traditional navigation)
• UTM: Universal Transverse Mercator grid system with zone, easting, northing (military, surveying)
This setting affects coordinate display in the viewer, exports, and overlays.</source>
        <translation>Wybierz format wyświetlania współrzędnych geograficznych:
• Szer./Dł. – Stopnie dziesiętne: 34.123456, -118.987654 (najpopularniejszy, prosty w użyciu)
• Szer./Dł. – Stopnie, minuty, sekundy: 34° 7' 24.4416" N, 118° 59' 15.5424" W (tradycyjna nawigacja)
• UTM: Układ siatki Universal Transverse Mercator ze strefą, współrzędnymi wschodnimi i północnymi (wojskowość, geodezja)
To ustawienie wpływa na wyświetlanie współrzędnych w przeglądarce, plikach eksportu i na nakładkach.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="233" />
        <source>Lat/Long - Decimal Degrees</source>
        <translation>Szer/Dług - Stopnie dziesiętne</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="238" />
        <source>Lat/Long - Degrees, Minutes, Seconds</source>
        <translation>Szer/Dług - Stopnie, minuty, sekundy</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="243" />
        <source>UTM</source>
        <translation>UTM</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="262" />
        <source>Unit for displaying temperature measurements from thermal imagery.
Used when analyzing thermal images from thermal cameras.</source>
        <translation>Jednostka wyświetlania pomiarów temperatury ze zdjęć termowizyjnych.
Używana podczas analizy obrazów z kamer termowizyjnych.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="266" />
        <source>Temperature Unit:</source>
        <translation>Jednostka temperatury:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="278" />
        <source>Select the temperature unit for thermal image analysis:
• Fahrenheit (°F): Imperial temperature scale (US standard)
  - Water freezes at 32°F, boils at 212°F
• Celsius (°C): Metric temperature scale (international standard)
  - Water freezes at 0°C, boils at 100°C
Applies to thermal camera data display and analysis results.</source>
        <translation>Wybierz jednostkę temperatury do analizy obrazów termowizyjnych:
• Fahrenheit (°F): Skala imperialna (standard USA)
  - Woda zamarza przy 32°F, wrze przy 212°F
• Celsjusz (°C): Skala metryczna (standard międzynarodowy)
  - Woda zamarza przy 0°C, wrze przy 100°C
Dotyczy wyświetlania danych z kamery termowizyjnej oraz wyników analizy.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="287" />
        <source>Fahrenheit</source>
        <translation>Fahrenheit</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="292" />
        <source>Celsius</source>
        <translation>Celsjusz</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="311" />
        <source>Unit for displaying distance and altitude measurements.
Used for drone altitude, object distances, and spatial calculations.</source>
        <translation>Jednostka wyświetlania pomiarów odległości i wysokości.
Używana dla wysokości drona, odległości obiektów i obliczeń przestrzennych.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="315" />
        <source>Distance Unit:</source>
        <translation>Jednostka odległości:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="327" />
        <source>Select the distance unit for measurements:
• Meters (m): Metric distance unit (international standard)
  - 1 meter = 3.281 feet
  - Used for altitude, GSD, and distance calculations
• Feet (ft): Imperial distance unit (US standard)
  - 1 foot = 0.3048 meters
  - Common in US aviation and surveying
Applies to altitude displays, GSD calculations, and distance measurements.</source>
        <translation>Wybierz jednostkę odległości dla pomiarów:
• Metry (m): Metryczna jednostka odległości (standard międzynarodowy)
  - 1 metr = 3,281 stopy
  - Używane do obliczeń wysokości, rozdzielczości terenowej (GSD) i odległości
• Stopy (ft): Imperialna jednostka odległości (standard USA)
  - 1 stopa = 0,3048 metra
  - Powszechne w lotnictwie i geodezji w USA
Dotyczy wyświetlania wysokości, obliczeń GSD i pomiarów odległości.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="338" />
        <source>Meters</source>
        <translation>Metry</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="343" />
        <source>Feet</source>
        <translation>Stopy</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="362" />
        <source>Toggle Offline Only mode.
When enabled, the app skips any network calls (map tiles, CalTopo exports) and works with cached data only.</source>
        <translation>Przełącz tryb wyłącznie offline.
Gdy włączony, aplikacja pomija połączenia sieciowe (kafelki mapy, eksport do CalTopo) i działa tylko na danych w pamięci podręcznej.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="366" />
        <source>Offline Only Mode:</source>
        <translation>Tryb wyłącznie offline:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="378" />
        <source>Disable online functionality (tile downloads, CalTopo integration) and work entirely offline.</source>
        <translation>Wyłącz funkcje online (pobieranie kafelków, integracja z CalTopo) i pracuj całkowicie w trybie offline.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="381" />
        <location filename="../resources/views/Preferences.ui" line="422" />
        <source>Enable</source>
        <translation>Włącz</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="399" />
        <source>Use terrain elevation data (DEM/DTM/DSM) for more accurate AOI GPS coordinate calculations.
When enabled, uses online or local elevation data to account for terrain variations.
When disabled, assumes flat terrain at takeoff altitude.</source>
        <translation>Użyj danych wysokościowych terenu (DEM/DTM/DSM) dla dokładniejszych obliczeń współrzędnych GPS AOI.
Gdy włączone, używa danych wysokościowych online lub lokalnych, aby uwzględnić rzeźbę terenu.
Gdy wyłączone, zakłada płaski teren na wysokości startu.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="416" />
        <source>Enable terrain-corrected AOI positioning using DEM/DTM/DSM elevation data.
• When enabled: Downloads and caches elevation tiles for accurate positioning
• When disabled: Uses flat terrain assumption (faster, works offline)
Terrain data is cached locally and works offline after first download.</source>
        <translation>Włącz pozycjonowanie AOI z korekcją rzeźby terenu przy użyciu danych wysokościowych DEM/DTM/DSM.
• Po włączeniu: pobiera i zapisuje w pamięci podręcznej kafelki wysokościowe dla dokładnego pozycjonowania
• Po wyłączeniu: zakłada płaski teren (szybsze, działa offline)
Dane terenu są zapisywane lokalnie i po pierwszym pobraniu działają w trybie offline.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="404" />
        <source>Use Terrain Elevation:</source>
        <translation>Użyj wysokości terenu:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="440" />
        <source>Manage the terrain elevation data cache.
Terrain tiles are downloaded and stored locally for offline use.</source>
        <translation>Zarządzaj pamięcią podręczną danych wysokościowych terenu.
Kafle terenu są pobierane i zapisywane lokalnie do użytku w trybie offline.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="444" />
        <source>Terrain Cache:</source>
        <translation>Pamięć podręczna terenu:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="456" />
        <source>0 tiles (0 MB)</source>
        <translation>0 kafelków (0 MB)</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="481" />
        <source>Clear all cached terrain elevation tiles.
This will require re-downloading tiles when terrain elevation is used.</source>
        <translation>Wyczyść wszystkie kafelki wysokości terenu z pamięci podręcznej.
Będzie to wymagało ponownego pobrania kafelków, gdy używana będzie wysokość terenu.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="485" />
        <source>Clear Cache</source>
        <translation>Wyczyść pamięć podręczną</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="517" />
        <source>Version of the current drone sensor configuration file.
Contains camera specifications, sensor dimensions, and focal length data for different drone models.</source>
        <translation>Wersja bieżącego pliku konfiguracji sensorów drona.
Zawiera specyfikacje kamer, wymiary matryc i dane ogniskowych dla różnych modeli dronów.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="521" />
        <source>Drone Sensor File Version:</source>
        <translation>Wersja pliku sensora drona:</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="546" />
        <source>Currently loaded drone sensor file version number.
The sensor file defines camera parameters for accurate GSD and AOI calculations.</source>
        <translation>Wersja aktualnie załadowanego pliku sensora drona.
Plik sensora definiuje parametry kamery niezbędne do dokładnych obliczeń GSD i AOI.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="550" />
        <source>TextLabel</source>
        <translation>TextLabel</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="578" />
        <source>Replace the current drone sensor configuration file.
Allows updating to a newer version or custom sensor specifications.
Required file format: JSON with drone models, sensors, focal lengths, and dimensions.
Use this when:
• New drone models are available
• Sensor specifications need updating
• Custom camera configurations are needed
Backup existing file before replacing.</source>
        <translation>Zastąp bieżący plik konfiguracji sensorów dronów.
Umożliwia aktualizację do nowszej wersji lub własnych specyfikacji sensorów.
Wymagany format pliku: JSON z modelami dronów, sensorami, ogniskowymi i wymiarami.
Użyj tego, gdy:
• Dostępne są nowe modele dronów
• Specyfikacje sensorów wymagają aktualizacji
• Potrzebne są niestandardowe konfiguracje kamer
Przed zastąpieniem wykonaj kopię zapasową istniejącego pliku.</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="588" />
        <source>Replace</source>
        <translation>Zastąp</translation>
    </message>
    <message>
        <location filename="../resources/views/Preferences.ui" line="609" />
        <source>Close the Preferences window.
All changes are saved automatically when modified.</source>
        <translation>Zamknij okno Preferencji.
Wszystkie zmiany są zapisywane automatycznie po ich modyfikacji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="69" />
        <source>Language:</source>
        <translation>Język:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="101" />
        <source>AWS Terrain Tiles (online, ~30 m) is always available as the baseline; local USGS 3DEP adds 1 m detail where downloaded.</source>
        <translation>Kafelki AWS Terrain Tiles (online, ~30 m) są zawsze dostępne jako poziom bazowy; lokalne dane USGS 3DEP dodają szczegółowość 1 m w miejscach ich pobrania.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="109" />
        <source>Elevation Source:</source>
        <translation>Źródło wysokości (DEM):</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="119" />
        <location filename="../app/core/controllers/Preferences.py" line="204" />
        <source>Manifest CSV:</source>
        <translation>Plik manifestu CSV:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="121" />
        <source>Path to dem_manifest.csv</source>
        <translation>Ścieżka do dem_manifest.csv</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="122" />
        <location filename="../app/core/controllers/Preferences.py" line="133" />
        <location filename="../app/core/controllers/Preferences.py" line="207" />
        <location filename="../app/core/controllers/Preferences.py" line="217" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="130" />
        <location filename="../app/core/controllers/Preferences.py" line="214" />
        <source>Tiles directory:</source>
        <translation>Katalog kafelków:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="132" />
        <location filename="../app/core/controllers/Preferences.py" line="216" />
        <source>Folder containing the GeoTIFF tiles</source>
        <translation>Folder zawierający kafelki GeoTIFF</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="142" />
        <location filename="../app/core/controllers/Preferences.py" line="378" />
        <source>3DEP is inactive until both paths are set — the AWS Terrain Tiles baseline is used. Use Download tiles… or Browse.</source>
        <translation>Usługa 3DEP jest nieaktywna, dopóki obie ścieżki nie zostaną ustawione — używany jest poziom odniesienia AWS Terrain Tiles. Użyj opcji Pobierz kafelki… lub Przeglądaj.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="174" />
        <source>Terrain</source>
        <translation>Teren</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="191" />
        <source>Canopy Data Source</source>
        <translation>Źródło danych koron drzew</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="195" />
        <source>Source:</source>
        <translation>Źródło:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="206" />
        <source>Path to the canopy manifest CSV</source>
        <translation>Ścieżka do pliku CSV manifestu koron drzew</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="226" />
        <location filename="../app/core/controllers/Preferences.py" line="451" />
        <source>Canopy is disabled until both paths are set — use Download tiles… or Browse.</source>
        <translation>Korony drzew są wyłączone, dopóki obie ścieżki nie zostaną ustawione — użyj opcji Pobierz kafelki… lub Przeglądaj.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="236" />
        <source>Download tiles...</source>
        <translation>Pobierz kafelki...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="238" />
        <source>Download DEM and/or canopy tiles for an area of interest and register them here. Note: the canopy download uses Meta/WRI data and registers it as the canopy source.</source>
        <translation>Pobierz kafelki DEM i/lub koron drzew dla obszaru zainteresowania i zarejestruj je tutaj. Uwaga: pobieranie koron drzew korzysta z danych Meta/WRI i rejestruje je jako źródło koron drzew.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="300" />
        <location filename="../app/core/controllers/Preferences.py" line="644" />
        <source>{version}_{date}</source>
        <translation>{version}_{date}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="384" />
        <source>The registered 3DEP files no longer exist on disk — the AWS Terrain Tiles baseline is used. Re-download or fix the paths.</source>
        <translation>Zarejestrowane pliki 3DEP już nie istnieją na dysku — użyto bazowych kafelków AWS Terrain Tiles. Pobierz ponownie lub popraw ścieżki.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="416" />
        <source>Select 3DEP manifest CSV</source>
        <translation>Wybierz plik CSV manifestu 3DEP</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="418" />
        <location filename="../app/core/controllers/Preferences.py" line="482" />
        <source>CSV files (*.csv);;All files (*)</source>
        <translation>Pliki CSV (*.csv);;Wszystkie pliki (*)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="428" />
        <source>Select 3DEP tiles directory</source>
        <translation>Wybierz katalog kafelków 3DEP</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="457" />
        <source>The registered canopy files no longer exist on disk — canopy is disabled. Re-download or fix the paths.</source>
        <translation>Zarejestrowane pliki koron drzew już nie istnieją na dysku — warstwa koron drzew jest wyłączona. Pobierz ponownie lub popraw ścieżki.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="481" />
        <source>Select canopy manifest CSV</source>
        <translation>Wybierz plik CSV manifestu koron drzew</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="490" />
        <source>Select canopy tiles directory</source>
        <translation>Wybierz katalog kafelków koron drzew</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="501" />
        <source>Download Tiles</source>
        <translation>Pobierz kafelki</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="502" />
        <source>The tile downloader is unavailable:
{error}</source>
        <translation>Pobieranie kafelków jest niedostępne:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="575" />
        <source>{tiles} tiles ({size_mb:.1f} MB)</source>
        <translation>{tiles} kafelków ({size_mb:.1f} MB)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="567" />
        <source>Not available</source>
        <translation>Niedostępne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="584" />
        <source>N/A (local tiles)</source>
        <translation>Nd. (lokalne kafle)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="587" />
        <location filename="../app/core/controllers/Preferences.py" line="595" />
        <location filename="../app/core/controllers/Preferences.py" line="623" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="596" />
        <source>Terrain service not available.</source>
        <translation>Usługa terenu jest niedostępna.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="602" />
        <source>Clear Terrain Cache</source>
        <translation>Wyczyść pamięć podręczną terenu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="604" />
        <source>Are you sure you want to clear all cached terrain elevation data?

This will require re-downloading tiles when terrain elevation is used.</source>
        <translation>Czy na pewno chcesz wyczyścić wszystkie dane wysokości terenu w pamięci podręcznej?

Będzie to wymagało ponownego pobrania kafelków, gdy używana będzie wysokość terenu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="617" />
        <source>Cache Cleared</source>
        <translation>Pamięć podręczna wyczyszczona</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="618" />
        <source>Cleared {count} cached terrain tiles.</source>
        <translation>Wyczyszczono {count} kafelków terenu z pamięci podręcznej.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="624" />
        <source>Failed to clear cache: {error}</source>
        <translation>Nie udało się wyczyścić pamięci podręcznej: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="631" />
        <source>Select a Drone Sensor File</source>
        <translation>Wybierz plik sensora drona</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="633" />
        <source>CSV Files (*.csv)</source>
        <translation>Pliki CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="659" />
        <source>Restart Required</source>
        <translation>Wymagany restart</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/Preferences.py" line="660" />
        <source>Please restart the application for language changes to take effect.</source>
        <translation>Uruchom ponownie aplikację, aby zmiany języka weszły w życie.</translation>
    </message>
</context>
<context>
    <name>QtImageViewer</name>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/QtImageViewer.py" line="384" />
        <source>Open image</source>
        <translation>Otwórz obraz</translation>
    </message>
</context>
<context>
    <name>RXAnomaly</name>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="29" />
        <source>Number of segments to divide each image into for analysis.
The RX algorithm analyzes each segment independently to detect local anomalies.
Performance impact:
• Higher number of segments: INCREASES processing time (more segments to analyze)
• Lower number of segments: DECREASES processing time (fewer segments to analyze)
• 1 segment: Fastest processing (analyzes whole image once)
Higher segment counts improve detection in images with varying backgrounds.</source>
        <translation>Liczba segmentów, na które dzielone jest każde zdjęcie do analizy.
Algorytm RX analizuje każdy segment niezależnie w celu wykrycia lokalnych anomalii.
Wpływ na wydajność:
• Większa liczba segmentów: ZWIĘKSZA czas przetwarzania (więcej segmentów do analizy)
• Mniejsza liczba segmentów: SKRACA czas przetwarzania (mniej segmentów do analizy)
• 1 segment: Najszybsze przetwarzanie (analizuje cały obraz naraz)
Większa liczba segmentów poprawia wykrywanie na zdjęciach o zróżnicowanym tle.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="38" />
        <source>Image Segments:</source>
        <translation>Segmenty obrazu:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="62" />
        <source>Select the number of segments to divide each image into.
• Options: 1, 2, 4, 6, 9, 16, 25, 36 segments
• Default: 1 (analyze entire image as one segment)
The RX Anomaly algorithm uses statistical analysis to detect unusual pixels:
• 1 segment: Analyzes the whole image at once (best for small images)
• More segments: Analyzes local regions independently (better for large images)
Higher segment counts improve detection in images with varying backgrounds.
Recommended: 4-9 segments for typical drone imagery.</source>
        <translation>Wybierz liczbę segmentów, na które ma zostać podzielony każdy obraz.
• Opcje: 1, 2, 4, 6, 9, 16, 25, 36 segmentów
• Domyślnie: 1 (analizuj cały obraz jako jeden segment)
Algorytm RX Anomaly wykorzystuje analizę statystyczną do wykrywania nietypowych pikseli:
• 1 segment: Analizuje cały obraz naraz (najlepsze dla małych obrazów)
• Więcej segmentów: Niezależna analiza lokalnych obszarów (lepsza dla dużych obrazów)
Wyższa liczba segmentów poprawia detekcję na obrazach o zróżnicowanym tle.
Zalecane: 4-9 segmentów dla typowych zdjęć z drona.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="73" />
        <source>1</source>
        <translation>1</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="78" />
        <source>2</source>
        <translation>2</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="83" />
        <source>4</source>
        <translation>4</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="88" />
        <source>6</source>
        <translation>6</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="93" />
        <source>9</source>
        <translation>9</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="98" />
        <source>16</source>
        <translation>16</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="103" />
        <source>25</source>
        <translation>25</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="108" />
        <source>36</source>
        <translation>36</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="137" />
        <source>Detection sensitivity for anomaly detection.
• Range: 1 to 10
• Default: 5
Controls how statistically different a pixel must be from the background to be detected:
• Lower values (1-3): DECREASE detections - less sensitive, only detects strong anomalies
• Higher values (7-10): INCREASE detections - more sensitive, detects subtle anomalies
Higher sensitivity finds more potential targets but may include noise/false positives.</source>
        <translation>Czułość detekcji anomalii.
• Zakres: od 1 do 10
• Domyślnie: 5
Określa, jak bardzo piksel musi różnić się statystycznie od tła, aby został wykryty:
• Niższe wartości (1–3): ZMNIEJSZAJĄ liczbę detekcji — mniejsza czułość, wykrywa tylko silne anomalie
• Wyższe wartości (7–10): ZWIĘKSZAJĄ liczbę detekcji — większa czułość, wykrywa subtelne anomalie
Wyższa czułość pozwala znaleźć więcej potencjalnych celów, ale może generować szum i fałszywe alarmy.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="146" />
        <source>Sensitivity:</source>
        <translation>Czułość:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="159" />
        <source>Adjust the detection sensitivity for anomaly detection.
• Range: 1 to 10
• Default: 5
The RX algorithm uses statistical analysis to find pixels that differ from the background:
• Lower values (1-3): Less sensitive, only detects strong anomalies (fewer false positives)
• Medium values (4-6): Balanced detection (recommended for most cases)
• Higher values (7-10): More sensitive, detects subtle anomalies (more detections, may include noise)
Anomalies are pixels that are statistically different from the surrounding background.
Use lower sensitivity for clean images, higher for finding subtle targets.</source>
        <translation>Dostosuj czułość wykrywania anomalii.
• Zakres: od 1 do 10
• Domyślnie: 5
Algorytm RX wykorzystuje analizę statystyczną do znajdowania pikseli różniących się od tła:
• Niższe wartości (1-3): Mniejsza czułość, wykrywa tylko silne anomalie (mniej fałszywych alarmów)
• Średnie wartości (4-6): Zrównoważone wykrywanie (zalecane w większości przypadków)
• Wyższe wartości (7-10): Większa czułość, wykrywa subtelne anomalie (więcej wykryć, może zawierać szum)
Anomalie to piksele statystycznie różniące się od otaczającego tła.
Użyj niższej czułości dla czystych obrazów, wyższej do znajdowania trudniejszych celów.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="205" />
        <source>Current sensitivity level for anomaly detection.
Displays the value selected on the sensitivity slider (1-10).</source>
        <translation>Bieżący poziom czułości detekcji anomalii.
Wyświetla wartość wybraną na suwaku czułości (1–10).</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomaly.ui" line="209" />
        <source>5</source>
        <translation>5</translation>
    </message>
</context>
<context>
    <name>RXAnomalyWizard</name>
    <message>
        <location filename="../resources/views/algorithms/RXAnomalyWizard.ui" line="29" />
        <source>Do your images contain complex scenes with buildings, vehicles, or mixed manmade ground cover?</source>
        <translation>Czy Twoje zdjęcia zawierają złożone sceny z budynkami, pojazdami lub zróżnicowanym pokryciem terenu pochodzenia sztucznego?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomalyWizard.ui" line="49" />
        <source>No</source>
        <translation>Nie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomalyWizard.ui" line="64" />
        <source>Yes</source>
        <translation>Tak</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomalyWizard.ui" line="100" />
        <source>How aggressively should ADIAT be searching for anomalies?</source>
        <translation>Jak agresywnie ADIAT ma szukać anomalii?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/RXAnomalyWizard.ui" line="113" />
        <source>Note: A higher setting will find more potential anomalies but may also increase false positives.</source>
        <translation>Uwaga: Wyższa wartość pozwoli znaleźć więcej potencjalnych anomalii, ale może również zwiększyć liczbę fałszywych alarmów.</translation>
    </message>
</context>
<context>
    <name>RXAnomalyWizardController</name>
    <message>
        <location filename="../app/algorithms/images/RXAnomaly/controllers/RXAnomalyWizardController.py" line="50" />
        <source>Very 
Conservative</source>
        <translation>Bardzo 
zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/RXAnomaly/controllers/RXAnomalyWizardController.py" line="51" />
        <source>Conservative</source>
        <translation>Zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/RXAnomaly/controllers/RXAnomalyWizardController.py" line="52" />
        <source>Moderate</source>
        <translation>Umiarkowany</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/RXAnomaly/controllers/RXAnomalyWizardController.py" line="53" />
        <source>Aggressive</source>
        <translation>Agresywna</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/RXAnomaly/controllers/RXAnomalyWizardController.py" line="54" />
        <source>Very 
Aggressive</source>
        <translation>Bardzo 
agresywny</translation>
    </message>
</context>
<context>
    <name>RecentColorWidget</name>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="68" />
        <source>&lt;b&gt;RGB:&lt;/b&gt; ({r}, {g}, {b})</source>
        <translation>&lt;b&gt;RGB:&lt;/b&gt; ({r}, {g}, {b})</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="97" />
        <source>&lt;br&gt;&lt;b&gt;H (°):&lt;/b&gt; {min}-{max}</source>
        <translation>&lt;br&gt;&lt;b&gt;H (°):&lt;/b&gt; {min}-{max}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="100" />
        <source> &lt;b&gt;S (%):&lt;/b&gt; {min}-{max}</source>
        <translation> &lt;b&gt;S (%):&lt;/b&gt; {min}-{max}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="103" />
        <source> &lt;b&gt;V (%):&lt;/b&gt; {min}-{max}</source>
        <translation> &lt;b&gt;V (%):&lt;/b&gt; {min}-{max}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="112" />
        <source>&lt;br&gt;&lt;b&gt;R:&lt;/b&gt; {min}-{max}</source>
        <translation>&lt;br&gt;&lt;b&gt;R:&lt;/b&gt; {min}-{max}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="115" />
        <source> &lt;b&gt;G:&lt;/b&gt; {min}-{max}</source>
        <translation> &lt;b&gt;G:&lt;/b&gt; {min}-{max}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="118" />
        <source> &lt;b&gt;B:&lt;/b&gt; {min}-{max}</source>
        <translation> &lt;b&gt;B:&lt;/b&gt; {min}-{max}</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="124" />
        <source>&lt;br&gt;&lt;b&gt;Threshold:&lt;/b&gt; {value}</source>
        <translation>&lt;br&gt;&lt;b&gt;Próg:&lt;/b&gt; {value}</translation>
    </message>
</context>
<context>
    <name>RecentColorsDialog</name>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="151" />
        <source>Recent Colors</source>
        <translation>Ostatnie kolory</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="162" />
        <source>Select a recently used color:</source>
        <translation>Wybierz ostatnio używany kolor:</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="178" />
        <source>No recent colors found</source>
        <translation>Nie znaleziono ostatnich kolorów</translation>
    </message>
    <message>
        <location filename="../app/algorithms/Shared/views/RecentColorsDialog.py" line="204" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
<context>
    <name>RenderingTab</name>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="44" />
        <source>Shape Options</source>
        <translation>Opcje kształtu</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="47" />
        <source>Shape Mode:</source>
        <translation>Tryb kształtu:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="49" />
        <source>Box</source>
        <translation>Ramka</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="50" />
        <source>Circle</source>
        <translation>Koło</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="51" />
        <source>Dot</source>
        <translation>Kropka</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="52" />
        <source>Off</source>
        <translation>Wył.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="55" />
        <source>Shape to draw around detections:

• Box: Rectangle around detection bounding box.
  Use for: Precise boundaries, technical visualization.

• Circle: Circle encompassing detection (150% of contour radius).
  Use for: General use, cleaner look (default).

• Dot: Small dot at detection centroid.
  Use for: Minimal overlay, fast rendering.

• Off: No shape overlay (only thumbnails/text if enabled).
  Use for: Clean video with minimal overlays.</source>
        <translation>Kształt rysowany wokół detekcji:

• Ramka: Prostokąt wokół ramki ograniczającej detekcji.
  Zastosowanie: Precyzyjne granice, wizualizacja techniczna.

• Okrąg: Okrąg obejmujący detekcję (150% promienia konturu).
  Zastosowanie: Ogólne zastosowanie, bardziej czytelny wygląd (domyślnie).

• Kropka: Mała kropka w środku ciężkości detekcji.
  Zastosowanie: Minimalistyczna nakładka, szybkie renderowanie.

• Wył.: Brak nakładki kształtu (tylko miniatury/tekst, jeśli włączone).
  Zastosowanie: Czysty obraz wideo z minimalną liczbą nakładek.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="70" />
        <source>Visual Options</source>
        <translation>Opcje wizualne</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="73" />
        <source>Show Text Labels (slower)</source>
        <translation>Pokaż etykiety tekstowe (wolniejsze)</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="75" />
        <source>Displays text labels near detections showing detection information.
Adds ~5-15ms processing overhead depending on detection count.
Labels show: detection type, confidence, area.
Recommended: OFF for speed, ON for debugging/analysis.</source>
        <translation>Wyświetla etykiety tekstowe przy detekcjach z informacjami o wykryciu.
Dodaje ~5–15 ms narzutu przetwarzania w zależności od liczby detekcji.
Etykiety pokazują: typ detekcji, pewność, powierzchnię.
Zalecane: WYŁĄCZONE dla szybkości, WŁĄCZONE do diagnostyki/analizy.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="82" />
        <source>Show Contours (slowest)</source>
        <translation>Pokaż kontury (najwolniejsze)</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="84" />
        <source>Draws exact detection contours (pixel-precise boundaries).
Adds ~10-20ms processing overhead (very expensive).
Shows exact shape detected by algorithm.
Recommended: OFF for speed, ON only for detailed analysis.</source>
        <translation>Rysuje dokładne kontury detekcji (granice z dokładnością do piksela).
Dodaje ~10–20 ms narzutu przetwarzania (bardzo wymagające obliczeniowo).
Pokazuje dokładny kształt wykryty przez algorytm.
Zalecane: WYŁĄCZONE dla szybkości, WŁĄCZONE tylko do szczegółowej analizy.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="92" />
        <source>Use Detection Color (hue @ 100% sat/val for color anomalies)</source>
        <translation>Użyj koloru detekcji (odcień przy 100% nasycenia/jasności dla anomalii barwnych)</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="95" />
        <source>Color the detection overlay based on detected color.
For color anomalies: Uses the detected hue at 100% saturation/value.
For motion detections: Uses default color (green/blue).
Helps visually identify what color was detected.
Recommended: ON for color detection, OFF for motion-only.</source>
        <translation>Pokoloruj nakładkę wykrywania w oparciu o wykryty kolor.
Dla anomalii barwnych: Używa wykrytego odcienia przy 100% nasycenia/jasności.
Dla detekcji ruchu: Używa koloru domyślnego (zielony/niebieski).
Pomaga wizualnie zidentyfikować wykryty kolor.
Zalecane: WŁ. dla wykrywania kolorów, WYŁ. tylko dla ruchu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="106" />
        <source>Performance Limits</source>
        <translation>Limity wydajności</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="109" />
        <source>Max Detections:</source>
        <translation>Maks. liczba detekcji:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="115" />
        <source>Maximum number of detections to render on screen (0-1000).
Prevents rendering slowdown when hundreds of detections occur.
Shows highest confidence detections first.
0 = Unlimited (may cause lag with many detections).
Recommended: 10 for general use, 50 for complex rendering (text+contours).</source>
        <translation>Maksymalna liczba detekcji renderowanych na ekranie (0-1000).
Zapobiega spadkom wydajności renderowania przy setkach detekcji.
Pokazuje najpierw detekcje o najwyższej pewności.
0 = Bez limitu (może powodować opóźnienia przy wielu detekcjach).
Zalecane: 10 do ogólnego użytku, 50 dla złożonego renderowania (tekst + kontury).</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="126" />
        <source>Temporal Voting</source>
        <translation>Głosowanie czasowe</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="129" />
        <source>Enable Temporal Voting (reduce flicker)</source>
        <translation>Włącz głosowanie czasowe (redukcja migotania)</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="132" />
        <source>Smooths detections across frames using temporal consistency.
Detections must appear in N out of M consecutive frames to be confirmed.
Significantly reduces flickering false positives.
Recommended: ON for all use cases (default).</source>
        <translation>Wygładza detekcje między klatkami przy użyciu spójności czasowej.
Detekcje muszą pojawić się w N z M kolejnych klatek, aby zostały potwierdzone.
Znacząco redukuje migoczące fałszywe alarmy.
Zalecane: WŁĄCZONE we wszystkich zastosowaniach (domyślnie).</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="142" />
        <source>Window Frames (M):</source>
        <translation>Klatki okna (M):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="147" />
        <source>Size of temporal voting window (2-30 frames).
Detections must appear in N out of M consecutive frames.
Larger values = longer memory, more stable, slower response to new objects.
Smaller values = shorter memory, faster response, less stable.
Recommended: 5 for 30fps (~167ms window), 7 for 60fps.</source>
        <translation>Rozmiar czasowego okna głosowania (2-30 klatek).
Detekcje muszą pojawić się w N z M kolejnych klatek.
Większe wartości = dłuższa pamięć, większa stabilność, wolniejsza reakcja na nowe obiekty.
Mniejsze wartości = krótsza pamięć, szybsza reakcja, mniejsza stabilność.
Zalecane: 5 dla 30 kl./s (okno ~167 ms), 7 dla 60 kl./s.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="155" />
        <source>Threshold (N of M):</source>
        <translation>Próg (N z M):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="160" />
        <source>Number of frames within window where detection must appear (N of M).
Higher values = more stringent, filters transient false positives.
Lower values = more lenient, faster response to new objects.
Must be ≤ Window Frames.
Recommended: 3 out of 5 (detection in 60% of frames).</source>
        <translation>Liczba klatek w oknie, w których musi pojawić się detekcja (N z M).
Wyższe wartości = bardziej rygorystyczne, filtruje chwilowe fałszywe alarmy.
Niższe wartości = bardziej tolerancyjne, szybsza reakcja na nowe obiekty.
Musi być ≤ Klatki okna.
Zalecane: 3 z 5 (detekcja w 60% klatek).</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="173" />
        <source>Detection Cleanup</source>
        <translation>Czyszczenie detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="177" />
        <source>Enable Aspect Ratio Filtering</source>
        <translation>Włącz filtrowanie proporcji boków</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="180" />
        <source>Filter out very thin or stretched detections based on width/height.
Useful for removing wires, long shadows, or other non-object shapes.
Most users can leave this OFF unless you see many long skinny false detections.</source>
        <translation>Odfiltruj bardzo wąskie lub rozciągnięte detekcje na podstawie proporcji szerokości do wysokości.
Przydatne do usuwania przewodów, długich cieni lub innych nienależących do obiektów kształtów.
Większość użytkowników może pozostawić tę opcję WYŁĄCZONĄ, chyba że pojawia się wiele długich i cienkich fałszywych detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="189" />
        <source>Min Ratio:</source>
        <translation>Min. współczynnik proporcji:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="195" />
        <source>Minimum width/height ratio to keep (0.1-10.0).
Lower values = allow taller, thinner detections.
Higher values = require detections to be more square.
Example: 0.2 ≈ reject if height is more than 5× width.</source>
        <translation>Minimalny stosunek szerokości do wysokości do zachowania (0.1-10.0).
Niższe wartości = dopuszczanie wyższych, węższych detekcji.
Wyższe wartości = wymaganie, aby detekcje były bardziej kwadratowe.
Przykład: 0.2 ≈ odrzucenie, jeśli wysokość jest ponad 5× większa niż szerokość.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="202" />
        <source>Max Ratio:</source>
        <translation>Maks. współczynnik proporcji:</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="208" />
        <source>Maximum width/height ratio to keep (0.1-20.0).
Lower values = reject very wide, thin detections.
Higher values = allow wider objects such as vehicles or long equipment.</source>
        <translation>Maksymalny stosunek szerokości do wysokości do zachowania (0.1-20.0).
Niższe wartości = odrzucanie bardzo szerokich, płaskich detekcji.
Wyższe wartości = dopuszczanie szerszych obiektów, takich jak pojazdy czy podłużny sprzęt.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="217" />
        <source>Detection Clustering</source>
        <translation>Grupowanie detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="220" />
        <source>Enable Detection Clustering</source>
        <translation>Włącz grupowanie detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="223" />
        <source>Optionally merge nearby detections into a single, larger detection.
Useful when one object appears as many small adjacent detections.
Most users can leave this OFF unless objects look fragmented.</source>
        <translation>Opcjonalnie łącz pobliskie detekcje w jedną większą detekcję.
Przydatne, gdy jeden obiekt pojawia się jako wiele małych, przylegających detekcji.
Większość użytkowników może pozostawić tę opcję WYŁĄCZONĄ, chyba że obiekty wydają się pofragmentowane.</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="232" />
        <source>Clustering Distance (px):</source>
        <translation>Odległość grupowania (px):</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/RenderingTab.py" line="237" />
        <source>Maximum distance between detection centers to merge them (0-500 pixels).
Lower values = only merge very close detections.
Higher values = merge detections that are farther apart (may over-merge).</source>
        <translation>Maksymalna odległość między środkami detekcji do ich połączenia (0-500 pikseli).
Niższe wartości = łączenie tylko bardzo bliskich detekcji.
Wyższe wartości = łączenie detekcji bardziej oddalonych (może łączyć zbyt wiele).</translation>
    </message>
</context>
<context>
    <name>ResultsFolderDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="115" />
        <source>Load Results Folder</source>
        <translation>Wczytaj folder wyników</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="124" />
        <source>Found {count} result(s)</source>
        <translation>Znaleziono {count} wyników</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="132" />
        <source>Folder</source>
        <translation>Folder</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="132" />
        <source>Algorithm</source>
        <translation>Algorytm</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="132" />
        <source>Images</source>
        <translation>Obrazy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="133" />
        <source>Missing</source>
        <translation>Brakujące</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="133" />
        <source>AOIs</source>
        <translation>AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="133" />
        <source>Map</source>
        <translation>Mapa</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="133" />
        <source>View</source>
        <translation>Widok</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="170" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="216" />
        <source>Open in Google Maps</source>
        <translation>Otwórz w Google Maps</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="226" />
        <source>No images available - cannot get GPS location</source>
        <translation>Brak dostępnych obrazów - nie można pobrać pozycji GPS</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="228" />
        <source>No GPS coordinates found in images</source>
        <translation>Nie znaleziono współrzędnych GPS na zdjęciach</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="248" />
        <source>Open in Results Viewer</source>
        <translation>Otwórz w Przeglądarce Wyników</translation>
    </message>
</context>
<context>
    <name>ResultsLoadingDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsLoadingDialog.py" line="29" />
        <source>Loading Results</source>
        <translation>Wczytywanie wyników</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsLoadingDialog.py" line="43" />
        <source>Opening results...</source>
        <translation>Otwieranie wyników...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsLoadingDialog.py" line="55" />
        <source>Preparing...</source>
        <translation>Przygotowywanie...</translation>
    </message>
</context>
<context>
    <name>ReviewOrNewPage</name>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ReviewOrNewPage.py" line="70" />
        <source>No file selected</source>
        <translation>Nie wybrano pliku</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ReviewOrNewPage.py" line="114" />
        <source>Select ADIAT Results File</source>
        <translation>Wybierz plik wyników ADIAT</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ReviewOrNewPage.py" line="116" />
        <source>XML Files (*.xml);;All Files (*)</source>
        <translation>Pliki XML (*.xml);;Wszystkie pliki (*)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ReviewOrNewPage.py" line="126" />
        <source>File Name Warning</source>
        <translation>Ostrzeżenie o nazwie pliku</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/ReviewOrNewPage.py" line="128" />
        <source>The selected file does not appear to be an ADIAT_Data.xml result or an ADIAT_Search project file.

Do you want to continue with this file?</source>
        <translation>Wybrany plik nie wygląda na plik wynikowy ADIAT_Data.xml ani plik projektu ADIAT_Search.

Czy chcesz kontynuować z tym plikiem?</translation>
    </message>
</context>
<context>
    <name>ReviewerNameDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="25" />
        <source>Reviewer Name</source>
        <translation>Nazwisko weryfikatora</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="45" />
        <source>Review Tracking</source>
        <translation>Śledzenie weryfikacji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="51" />
        <source>Enter your name to track your review activity.
This helps coordinate reviews across multiple reviewers.</source>
        <translation>Wprowadź swoje imię i nazwisko, aby rejestrować aktywność weryfikacji.
Pomaga to koordynować przegląd między wieloma weryfikatorami.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="60" />
        <source>Your Name:</source>
        <translation>Twoje imię i nazwisko:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="64" />
        <source>Enter your name</source>
        <translation>Wprowadź swoje imię i nazwisko</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="65" />
        <source>Enter your full name or identifier for review tracking</source>
        <translation>Wprowadź imię i nazwisko lub identyfikator do śledzenia weryfikacji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="71" />
        <source>Remember my name</source>
        <translation>Zapamiętaj moje nazwisko</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="74" />
        <source>Save your name for future review sessions.
You can change it later in Preferences or by clicking the reviewer name in the viewer.</source>
        <translation>Zapisz swoje nazwisko na przyszłe sesje weryfikacji.
Możesz je zmienić później w Preferencjach lub klikając nazwisko weryfikatora w przeglądarce.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="86" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="91" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="123" />
        <source>Name Required</source>
        <translation>Wymagana nazwa</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ReviewerNameDialog.py" line="124" />
        <source>Please enter your name to continue.</source>
        <translation>Wprowadź swoje imię i nazwisko, aby kontynuować.</translation>
    </message>
</context>
<context>
    <name>ScanProgressDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ResultsFolderDialog.py" line="51" />
        <source>Scanning for Results</source>
        <translation>Skanowanie w poszukiwaniu wyników</translation>
    </message>
</context>
<context>
    <name>SimilarityGalleryView</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="172" />
        <source>Reference</source>
        <translation>Referencja</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="181" />
        <source>Unknown</source>
        <translation>Nieznany</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="190" />
        <source>AOI #{number}</source>
        <translation>AOI #{number}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/AOISimilarityResultsDialog.py" line="192" />
        <source>AOI {index}</source>
        <translation>AOI {index}</translation>
    </message>
</context>
<context>
    <name>StatusController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="44" />
        <source>GPS Coordinates</source>
        <translation>Współrzędne GPS</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="45" />
        <source>Relative Altitude</source>
        <translation>Wysokość względna</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="46" />
        <source>Gimbal Orientation</source>
        <translation>Orientacja gimbala</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="47" />
        <source>Estimated Average GSD</source>
        <translation>Szacowane średnie GSD</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="48" />
        <source>Temperature</source>
        <translation>Temperatura</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="49" />
        <source>Color Values</source>
        <translation>Wartości kolorów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="50" />
        <source>Drone Orientation</source>
        <translation>Orientacja drona</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="51" />
        <source>Grid Review</source>
        <translation>Weryfikacja w siatce</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="116" />
        <source>Error Loading Images</source>
        <translation>Błąd ładowania zdjęć</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="122" />
        <source>No active images available.</source>
        <translation>Brak aktywnych obrazów.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/status/StatusController.py" line="126" />
        <source>No other images available.</source>
        <translation>Brak innych dostępnych obrazów.</translation>
    </message>
</context>
<context>
    <name>StreamAlgorithmPage</name>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmPage.py" line="90" />
        <source>Are you primarily looking for a person?</source>
        <translation>Czy szukasz przede wszystkim osoby?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmPage.py" line="156" />
        <source>Do you know a distinctive target color?</source>
        <translation>Czy znasz charakterystyczny kolor celu?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmPage.py" line="181" />
        <source>Color Detection</source>
        <translation>Wykrywanie kolorów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmPage.py" line="182" />
        <source>Color Anomaly &amp; Motion Detection</source>
        <translation>Wykrywanie anomalii barwnych i ruchu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmPage.py" line="183" />
        <source>AI Person Detector</source>
        <translation>Detektor osób AI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmPage.py" line="186" />
        <source>Selected Algorithm: {algorithm}</source>
        <translation>Wybrany algorytm: {algorithm}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmPage.py" line="191" />
        <source>{result}
Secondary Recommendation: {secondary}</source>
        <translation>{result}
Zalecenie dodatkowe: {secondary}</translation>
    </message>
</context>
<context>
    <name>StreamAlgorithmParametersPage</name>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmParametersPage.py" line="180" />
        <source>Color Detection</source>
        <translation>Wykrywanie kolorów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmParametersPage.py" line="181" />
        <source>Color Anomaly &amp; Motion Detection</source>
        <translation>Wykrywanie anomalii barwnych i ruchu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmParametersPage.py" line="182" />
        <source>AI Person Detector</source>
        <translation>Detektor osób AI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmParametersPage.py" line="189" />
        <source>Algorithm</source>
        <translation>Algorytm</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamAlgorithmParametersPage.py" line="191" />
        <source>{algorithm} Parameters</source>
        <translation>Parametry algorytmu {algorithm}</translation>
    </message>
</context>
<context>
    <name>StreamConnectionPage</name>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="92" />
        <source>Click Scan to find devices...</source>
        <translation>Kliknij Skanuj, aby znaleźć urządzenia...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="108" />
        <source>480p</source>
        <translation>480p</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="109" />
        <source>720p</source>
        <translation>720p</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="110" />
        <source>1080p</source>
        <translation>1080p</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="111" />
        <source>4K</source>
        <translation>4K</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="266" />
        <source>Choose the video file you want to analyze. Use Browse to pick a file from disk.</source>
        <translation>Wybierz plik wideo, który chcesz przeanalizować. Użyj opcji Przeglądaj, aby wybrać plik z dysku.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="268" />
        <source>Video File:</source>
        <translation>Plik wideo:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="269" />
        <source>Click Browse to select a video file...</source>
        <translation>Kliknij Przeglądaj, aby wybrać plik wideo...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="275" />
        <source>Click Scan to detect available capture devices, then select one from the dropdown.</source>
        <translation>Kliknij Skanuj, aby wykryć dostępne urządzenia przechwytujące, a następnie wybierz jedno z listy rozwijanej.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="277" />
        <source>Device:</source>
        <translation>Urządzenie:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="278" />
        <source />
        <translation />
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="298" />
        <source>OpenCV not available</source>
        <translation>OpenCV jest niedostępne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="344" />
        <source>Device {index} ({backend})</source>
        <translation>Urządzenie {index} ({backend})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="337" />
        <source>No capture devices found</source>
        <translation>Nie znaleziono urządzeń przechwytujących</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="284" />
        <source>Enter the RTMP URL provided by your streaming server (rtmp://server:port/app/key).</source>
        <translation>Wprowadź adres RTMP URL podany przez serwer strumieniowania (rtmp://serwer:port/app/klucz).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="286" />
        <source>Stream URL:</source>
        <translation>Adres URL strumienia:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="287" />
        <source>rtmp://server:port/app/streamKey</source>
        <translation>rtmp://server:port/app/streamKey</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="304" />
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="307" />
        <source>Scanning...</source>
        <translation>Skanowanie...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="331" />
        <source>Scan</source>
        <translation>Skanuj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="383" />
        <source>Select Video File</source>
        <translation>Wybierz plik wideo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamConnectionPage.py" line="386" />
        <source>Video Files (*.mp4 *.avi *.mov *.mkv *.flv *.wmv *.m4v *.3gp *.webm);;All Files (*)</source>
        <translation>Pliki wideo (*.mp4 *.avi *.mov *.mkv *.flv *.wmv *.m4v *.3gp *.webm);;Wszystkie pliki (*)</translation>
    </message>
</context>
<context>
    <name>StreamControlWidget</name>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="838" />
        <source>Stream Connection</source>
        <translation>Połączenie strumienia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="840" />
        <source>Configure and connect to video source (file, HDMI capture, or RTMP stream)</source>
        <translation>Skonfiguruj i połącz ze źródłem wideo (plik, przechwytywanie HDMI lub strumień RTMP)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="845" />
        <source>Stream Type:</source>
        <translation>Typ strumienia:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="847" />
        <source>File</source>
        <translation>Plik</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="848" />
        <source>HDMI Capture</source>
        <translation>Przechwytywanie HDMI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="849" />
        <source>RTMP Stream</source>
        <translation>Strumień RTMP</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="852" />
        <source>Select the type of video source:
• File: Pre-recorded video file with timeline controls
• HDMI Capture: Live capture from HDMI capture device
• RTMP Stream: Real-time streaming from RTMP/HTTP source</source>
        <translation>Wybierz typ źródła wideo:
• Plik: Wcześniej nagrany plik wideo ze sterowaniem osią czasu
• Przechwytywanie HDMI: Przechwytywanie na żywo z urządzenia HDMI
• Strumień RTMP: Transmisja na żywo ze źródła RTMP/HTTP</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="861" />
        <source>Stream URL/Path:</source>
        <translation>Adres URL / ścieżka strumienia:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="868" />
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1067" />
        <source>Click to browse for video file...</source>
        <translation>Kliknij, aby wyszukać plik wideo...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="872" />
        <source>Enter or browse for the video source:
• File: Click to browse for video file (MP4, AVI, MOV, etc.)
• RTMP Stream: Enter RTMP URL (rtmp://server:port/app/stream)</source>
        <translation>Wprowadź lub wskaż źródło wideo:
• Plik: Kliknij, aby wybrać plik wideo (MP4, AVI, MOV itp.)
• Strumień RTMP: Wprowadź adres RTMP URL (rtmp://serwer:port/app/strumień)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="881" />
        <source>Select HDMI capture device</source>
        <translation>Wybierz urządzenie przechwytujące HDMI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="883" />
        <source>Scanning for devices...</source>
        <translation>Skanowanie urządzeń...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="887" />
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1019" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="891" />
        <source>Open file browser to select a video file for analysis.
Supported formats: MP4, AVI, MOV, MKV, FLV, WMV, M4V, 3GP, WebM</source>
        <translation>Otwórz przeglądarkę plików, aby wybrać plik wideo do analizy.
Obsługiwane formaty: MP4, AVI, MOV, MKV, FLV, WMV, M4V, 3GP, WebM</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="898" />
        <source>Scan...</source>
        <translation>Skanuj...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="900" />
        <source>Scan for available HDMI capture devices</source>
        <translation>Skanuj w poszukiwaniu dostępnych urządzeń przechwytujących HDMI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="907" />
        <source>Connect</source>
        <translation>Połącz</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="910" />
        <source>Connect to the specified video source and begin processing.</source>
        <translation>Połącz z określonym źródłem wideo i rozpocznij przetwarzanie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="912" />
        <source>Disconnect</source>
        <translation>Rozłącz</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="916" />
        <source>Disconnect from the current video source and stop processing.</source>
        <translation>Rozłącz z bieżącym źródłem wideo i zatrzymaj przetwarzanie.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="923" />
        <source>Status: Disconnected</source>
        <translation>Status: Rozłączono</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="925" />
        <source>Current connection status</source>
        <translation>Bieżący stan połączenia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="928" />
        <source>Performance</source>
        <translation>Wydajność</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="929" />
        <source>Real-time performance metrics</source>
        <translation>Metryki wydajności w czasie rzeczywistym</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="933" />
        <source>Video: --</source>
        <translation>Wideo: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="934" />
        <source>Original video resolution</source>
        <translation>Oryginalna rozdzielczość wideo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="935" />
        <source>Processing: --</source>
        <translation>Przetwarzanie: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="937" />
        <source>Resolution used for detection processing</source>
        <translation>Rozdzielczość używana do przetwarzania detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="941" />
        <source>Source FPS: --</source>
        <translation>FPS źródła: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="942" />
        <source>Source frame rate and the applied processing cadence</source>
        <translation>Klatkarz źródłowy i zastosowane tempo przetwarzania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="943" />
        <source>Proc FPS: --</source>
        <translation>FPS przetwarzania: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="945" />
        <source>Actual frames per second being processed</source>
        <translation>Rzeczywista liczba przetwarzanych klatek na sekundę</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="949" />
        <source>Time: -- ms</source>
        <translation>Czas: -- ms</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="951" />
        <source>Time in milliseconds to process each frame</source>
        <translation>Czas przetwarzania każdej klatki w milisekundach</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="953" />
        <source>Latency: -- ms</source>
        <translation>Opóźnienie: -- ms</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="955" />
        <source>End-to-end latency from frame capture to display</source>
        <translation>Opóźnienie całkowite (end-to-end) od przechwycenia klatki do wyświetlenia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="959" />
        <source>Frames: --</source>
        <translation>Klatki: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="960" />
        <source>Total number of frames processed</source>
        <translation>Łączna liczba przetworzonych klatek</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="961" />
        <source>Detections: --</source>
        <translation>Detekcje: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="962" />
        <source>Number of detections in current frame</source>
        <translation>Liczba detekcji w bieżącej klatce</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="976" />
        <source>Recording</source>
        <translation>Nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="981" />
        <source>Start Recording</source>
        <translation>Rozpocznij nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="984" />
        <source>Start recording the video stream with detection overlays.</source>
        <translation>Rozpocznij nagrywanie strumienia wideo z nałożonymi detekcjami.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="986" />
        <source>Stop Recording</source>
        <translation>Zatrzymaj nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="989" />
        <source>Stop the current recording and save to file.</source>
        <translation>Zatrzymaj bieżące nagrywanie i zapisz do pliku.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="996" />
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1195" />
        <source>Status: Not Recording</source>
        <translation>Status: Brak nagrywania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="999" />
        <source>Current recording status and output file path</source>
        <translation>Bieżący stan nagrywania i ścieżka pliku wyjściowego</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1003" />
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1202" />
        <source>Duration: --</source>
        <translation>Czas trwania: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1005" />
        <source>Recording statistics: Duration, FPS, Frames</source>
        <translation>Statystyki nagrywania: Czas trwania, FPS, Klatki</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1014" />
        <source>Save to:</source>
        <translation>Zapisz w:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1017" />
        <source>Directory where video recordings will be saved.</source>
        <translation>Katalog, w którym będą zapisywane nagrania wideo.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1021" />
        <source>Choose a folder to store recordings.</source>
        <translation>Wybierz folder do przechowywania nagrań.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1075" />
        <source>rtmp://server:port/app/stream</source>
        <translation>rtmp://server:port/app/stream</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1092" />
        <source>Invalid Device</source>
        <translation>Nieprawidłowe urządzenie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1093" />
        <source>Please select a valid HDMI capture device.</source>
        <translation>Wybierz prawidłowe urządzenie przechwytujące HDMI.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1105" />
        <source>Invalid URL</source>
        <translation>Nieprawidłowy adres URL</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1106" />
        <source>Please enter a valid stream URL.</source>
        <translation>Wprowadź prawidłowy adres URL strumienia.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1123" />
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1144" />
        <source>Status: {message}</source>
        <translation>Status: {message}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1182" />
        <source>Status: Recording</source>
        <translation>Status: Nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1186" />
        <source>Output: {value}</source>
        <translation>Wyjście: {value}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1199" />
        <source>Duration: {value}</source>
        <translation>Czas trwania: {value}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1228" />
        <source>Select Recording Directory</source>
        <translation>Wybierz katalog nagrywania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1239" />
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1242" />
        <source>Scanning...</source>
        <translation>Skanowanie...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1266" />
        <source>Scan</source>
        <translation>Skanuj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1332" />
        <source>Source FPS: {source:.1f} (Applied {applied:.1f})</source>
        <translation>FPS źródła: {source:.1f} (Zastosowano {applied:.1f})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1339" />
        <source>Source FPS: {fps:.1f}</source>
        <translation>FPS źródła: {fps:.1f}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1279" />
        <source>Device {index} ({backend})</source>
        <translation>Urządzenie {index} ({backend})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1272" />
        <source>No capture devices found</source>
        <translation>Nie znaleziono urządzeń przechwytujących</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1309" />
        <source>Video: {width}x{height}</source>
        <translation>Wideo: {width}x{height}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1316" />
        <source>Processing: {width}x{height}</source>
        <translation>Przetwarzanie: {width}x{height}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1342" />
        <source>Proc FPS: {fps:.1f}</source>
        <translation>FPS przetwarzania: {fps:.1f}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1350" />
        <source>Time: {time:.1f} ms</source>
        <translation>Czas: {time:.1f} ms</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1353" />
        <source>Latency: {latency:.1f} ms</source>
        <translation>Opóźnienie: {latency:.1f} ms</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1361" />
        <source>Frames: {count}</source>
        <translation>Klatki: {count}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1364" />
        <source>Detections: {count}</source>
        <translation>Detekcje: {count}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1371" />
        <source>Select Video File</source>
        <translation>Wybierz plik wideo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/shared_widgets.py" line="1374" />
        <source>Video Files (*.mp4 *.avi *.mov *.mkv *.flv *.wmv *.m4v *.3gp *.webm *.mpg *.mpeg *.ts *.mts *.m2ts);;All Files (*)</source>
        <translation>Pliki wideo (*.mp4 *.avi *.mov *.mkv *.flv *.wmv *.m4v *.3gp *.webm *.mpg *.mpeg *.ts *.mts *.m2ts);;Wszystkie pliki (*)</translation>
    </message>
</context>
<context>
    <name>StreamImageCapturePage</name>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="66" />
        <source>Select Drone/Camera</source>
        <translation>Wybierz drona/kamerę</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="70" />
        <source>No drones available</source>
        <translation>Brak dostępnych dronów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="112" />
        <source>Other</source>
        <translation>Inne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="148" />
        <source>Error loading drone data</source>
        <translation>Błąd ładowania danych drona</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="222" />
        <source>-- (Invalid camera data)</source>
        <translation>-- (Nieprawidłowe dane kamery)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="423" />
        <source>{sensor_name}: Sensor dimensions not available</source>
        <translation>{sensor_name}: Wymiary matrycy niedostępne</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="430" />
        <source>-- (Missing camera data)</source>
        <translation>-- (Brak danych kamery)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="431" />
        <source>Unable to calculate GSD. Sensor dimensions are required.</source>
        <translation>Nie można obliczyć GSD. Wymiary matrycy są wymagane.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="437" />
        <source>-- (Error)</source>
        <translation>-- (Błąd)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="468" />
        <source>Sensor {n}</source>
        <translation>Sensor {n}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="470" />
        <source>Primary</source>
        <translation>Główny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamImageCapturePage.py" line="472" />
        <source>Sensor</source>
        <translation>Sensor</translation>
    </message>
</context>
<context>
    <name>StreamTargetSizePage</name>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="79" />
        <source>Hat, Helmet, Plastic Bag</source>
        <translation>Czapka, kask, plastikowa torba</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="80" />
        <source>Cat, Daypack</source>
        <translation>Kot, mały plecak</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="81" />
        <source>Large Pack, Medium Dog</source>
        <translation>Duży plecak, średni pies</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="82" />
        <source>Sleeping Bag, Large Dog</source>
        <translation>Śpiwór, duży pies</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="83" />
        <source>Small Boat, 2-Person Tent</source>
        <translation>Mała łódź, namiot 2-osobowy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="84" />
        <source>Car/SUV, Small Pickup Truck, Large Tent</source>
        <translation>Samochód/SUV, mały pickup, duży namiot</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="85" />
        <source>House</source>
        <translation>Dom</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="90" />
        <source>More Examples:</source>
        <translation>Więcej przykładów:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="103" />
        <source>sqm</source>
        <translation>m²</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/guidePages/StreamTargetSizePage.py" line="106" />
        <source>sqft</source>
        <translation>sqft</translation>
    </message>
</context>
<context>
    <name>StreamViewerWindow</name>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="105" />
        <source>Automated Drone Image Analysis Tool v{version} - Sponsored by TEXSAR</source>
        <translation>Automated Drone Image Analysis Tool v{version} — sponsorowane przez TEXSAR</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="218" />
        <source>Live View</source>
        <translation>Podgląd na żywo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="223" />
        <source>Gallery</source>
        <translation>Galeria</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="264" />
        <source>Menu</source>
        <translation>Menu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="265" />
        <source>Streaming Analysis Wizard</source>
        <translation>Kreator analizy strumieniowej</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="266" />
        <source>Image Analysis</source>
        <translation>Analiza obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="267" />
        <source>Flight Viewer</source>
        <translation>Przeglądarka lotu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="268" />
        <source>Preferences</source>
        <translation>Preferencje</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="278" />
        <source>Help</source>
        <translation>Pomoc</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="279" />
        <source>Check for Updates</source>
        <translation>Sprawdź aktualizacje</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="280" />
        <source>Manual</source>
        <translation>Ręczny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="281" />
        <source>Community Forum</source>
        <translation>Forum społeczności</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="282" />
        <source>YouTube Channel</source>
        <translation>Kanał YouTube</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="309" />
        <source>Start Recording</source>
        <translation>Rozpocznij nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="312" />
        <source>Start recording the video stream with detection overlays.</source>
        <translation>Rozpocznij nagrywanie strumienia wideo z nałożonymi detekcjami.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="314" />
        <source>Stop Recording</source>
        <translation>Zatrzymaj nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="317" />
        <source>Stop the current recording and save to file.</source>
        <translation>Zatrzymaj bieżące nagrywanie i zapisz do pliku.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="324" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1908" />
        <source>Status: Not Recording</source>
        <translation>Status: Brak nagrywania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="327" />
        <source>Current recording status and output file path</source>
        <translation>Bieżący stan nagrywania i ścieżka pliku wyjściowego</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="331" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1910" />
        <source>Duration: --</source>
        <translation>Czas trwania: --</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="333" />
        <source>Recording statistics: Duration, FPS, Frames</source>
        <translation>Statystyki nagrywania: Czas trwania, FPS, Klatki</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="338" />
        <source>Save to:</source>
        <translation>Zapisz w:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="342" />
        <source>Directory where video recordings will be saved.</source>
        <translation>Katalog, w którym będą zapisywane nagrania wideo.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="344" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="346" />
        <source>Choose a folder to store recordings.</source>
        <translation>Wybierz folder do przechowywania nagrań.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="397" />
        <source>Select Recording Directory</source>
        <translation>Wybierz katalog nagrywania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="417" />
        <source>Algorithm:</source>
        <translation>Algorytm:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="419" />
        <source>Select which streaming detection algorithm to use</source>
        <translation>Wybierz algorytm detekcji w strumieniu wideo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="425" />
        <source>Choose which streaming detection algorithm to run.
• Color Anomaly &amp; Motion Detection: fused anomaly detectors
• Color Detection: color-based highlighting</source>
        <translation>Wybierz algorytm wykrywania dla transmisji strumieniowej.
• Wykrywanie anomalii barwnych i ruchu: połączone detektory anomalii
• Wykrywanie kolorów: wyróżnianie oparte na barwie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="460" />
        <source>Gallery Threshold:</source>
        <translation>Próg galerii:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="463" />
        <source>Number of frames a detection must be seen before appearing in the Gallery tab</source>
        <translation>Liczba klatek, w których detekcja musi wystąpić, zanim pojawi się w zakładce Galeria</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="470" />
        <source> frames</source>
        <translation> klatek</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="473" />
        <source>Detections must be seen for this many consecutive frames
before appearing in the Gallery. Higher values reduce
false positives but delay detection appearance.</source>
        <translation>Detekcje muszą być widoczne przez tyle kolejnych klatek,
zanim pojawią się w Galerii. Wyższe wartości redukują
fałszywe alarmy, ale opóźniają pojawienie się detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="534" />
        <source>Device {index}</source>
        <translation>Urządzenie {index}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="728" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="747" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="761" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="784" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="798" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="812" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="826" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1944" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="729" />
        <source>Failed to open Streaming Analysis Guide:
{error}</source>
        <translation>Nie udało się otworzyć przewodnika analizy strumieniowej:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="748" />
        <source>Failed to open Image Analysis:
{error}</source>
        <translation>Nie udało się otworzyć analizy zdjęć:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="762" />
        <source>Failed to open Preferences:
{error}</source>
        <translation>Nie udało się otworzyć preferencji:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="785" />
        <source>Failed to open Flight Viewer:
{error}</source>
        <translation>Nie udało się otworzyć przeglądarki lotu:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="799" />
        <source>Failed to open Help documentation:
{error}</source>
        <translation>Nie udało się otworzyć dokumentacji pomocy:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="813" />
        <source>Failed to open Community Forum:
{error}</source>
        <translation>Nie udało się otworzyć forum społeczności:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="827" />
        <source>Failed to open YouTube Channel:
{error}</source>
        <translation>Nie udało się otworzyć kanału YouTube:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="937" />
        <source>Loaded: {algorithm}</source>
        <translation>Załadowano: {algorithm}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="953" />
        <source>Error loading algorithm: {error}</source>
        <translation>Błąd ładowania algorytmu: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="957" />
        <source>Algorithm Load Error</source>
        <translation>Błąd ładowania algorytmu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1465" />
        <source>Algorithm switched to {label}</source>
        <translation>Przełączono algorytm na {label}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1515" />
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1598" />
        <source>No Stream Connected</source>
        <translation>Brak połączonego strumienia</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1532" />
        <source>{state} - {message}</source>
        <translation>{state} - {message}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1533" />
        <source>Connected</source>
        <translation>Połączono</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1533" />
        <source>Disconnected</source>
        <translation>Rozłączono</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1545" />
        <source>✓ Connected: {message}</source>
        <translation>✓ Połączono: {message}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1580" />
        <source>✗ Disconnected: {message}</source>
        <translation>✗ Rozłączono: {message}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1801" />
        <source>No detections found.</source>
        <translation>Nie znaleziono detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1805" />
        <source>Detection Results ({count} found):</source>
        <translation>Wyniki detekcji (znaleziono: {count}):</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1817" />
        <source>#{index}: Type({cls}) Pos({x},{y}) Size({w}x{h})</source>
        <translation>#{index}: Typ({cls}) Poz({x},{y}) Rozmiar({w}x{h})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1827" />
        <source>#{index}: Type({cls})</source>
        <translation>#{index}: Typ({cls})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1832" />
        <source> Conf({confidence:.2f})</source>
        <translation> Pewność({confidence:.2f})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1877" />
        <source>Recording started: {path}</source>
        <translation>Rozpoczęto nagrywanie: {path}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1884" />
        <source>Recording stopped</source>
        <translation>Zatrzymano nagrywanie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1901" />
        <source>Status: Recording to {path}</source>
        <translation>Status: Nagrywanie do {path}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1924" />
        <source>Duration: {duration:.1f}s | FPS: {fps:.1f} | Frames: {frames} | Queue: {queue}</source>
        <translation>Czas trwania: {duration:.1f}s | FPS: {fps:.1f} | Klatki: {frames} | Kolejka: {queue}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="1942" />
        <source>✗ Error: {error}</source>
        <translation>✗ Błąd: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="2009" />
        <source>Live Stream</source>
        <translation>Strumień na żywo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamViewerWindow.py" line="2011" />
        <source>Cannot seek in live stream.

Detection was first seen at frame {frame}.</source>
        <translation>Nie można przewijać transmisji na żywo.

Wykrycie po raz pierwszy zauważono na klatce {frame}.</translation>
    </message>
</context>
<context>
    <name>StreamingGuide</name>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="14" />
        <source>Streaming Setup Guide</source>
        <translation>Przewodnik konfiguracji transmisji strumieniowej</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="51" />
        <source>Connect to Your Stream</source>
        <translation>Połącz ze swoim strumieniem</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="115" />
        <source>Pre-recorded video file with playback controls</source>
        <translation>Wcześniej nagrany plik wideo z elementami sterowania odtwarzaniem</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="122" />
        <source>File</source>
        <translation>Plik</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="161" />
        <source>Live HDMI capture device (enter device index)</source>
        <translation>Urządzenie przechwytujące HDMI na żywo (wprowadź indeks urządzenia)</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="168" />
        <source>HDMI</source>
        <translation>HDMI</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="204" />
        <source>Network stream via RTMP URL</source>
        <translation>Strumień sieciowy przez adres RTMP URL</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="211" />
        <source>RTMP</source>
        <translation>RTMP</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="254" />
        <source>File: Use local video files (MP4, MOV, etc.) with timeline controls.</source>
        <translation>Plik: Użyj lokalnych plików wideo (MP4, MOV itp.) ze sterowaniem osią czasu.</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="269" />
        <source>HDMI: Connect to a live HDMI capture device.</source>
        <translation>HDMI: Połącz z urządzeniem przechwytującym HDMI na żywo.</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="284" />
        <source>RTMP: Connect to a live network stream (rtmp://server:port/app/key).</source>
        <translation>RTMP: Połącz ze strumieniem sieciowym na żywo (rtmp://serwer:port/app/klucz).</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="328" />
        <source>Connection Details</source>
        <translation>Szczegóły połączenia</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="347" />
        <source>Provide the path or URL for your selected stream type. You can optionally auto-connect when the guide is finished.</source>
        <translation>Podaj ścieżkę lub adres URL dla wybranego typu strumienia. Możesz opcjonalnie połączyć automatycznie po zakończeniu przewodnika.</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="364" />
        <source>Stream URL/Path:</source>
        <translation>Adres URL / ścieżka strumienia:</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="373" />
        <source>Click Browse to select a file or enter a URL...</source>
        <translation>Kliknij Przeglądaj, aby wybrać plik, lub wprowadź adres URL...</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="385" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="399" />
        <source>Auto Connect:</source>
        <translation>Połącz automatycznie:</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="411" />
        <source>Connect as soon as the guide finishes</source>
        <translation>Połącz, gdy tylko przewodnik się zakończy</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="423" />
        <source>Capture Devices:</source>
        <translation>Urządzenia przechwytujące:</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="444" />
        <source>Scan...</source>
        <translation>Skanuj...</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="484" />
        <source>Processing Resolution:</source>
        <translation>Rozdzielczość przetwarzania:</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="532" />
        <source>Video Capture Information</source>
        <translation>Informacje o przechwytywaniu wideo</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="554" />
        <source>What drone/camera was used to capture the video?</source>
        <translation>Jaki dron/aparat został użyty do nagrania wideo?</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="584" />
        <source>At what above ground level (AGL) altitude was the drone flying?</source>
        <translation>Na jakiej wysokości nad poziomem gruntu (AGL) leciał dron?</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="636" />
        <source>ft</source>
        <translation>ft</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="641" />
        <source>m</source>
        <translation>m</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="679" />
        <source>Estimated Ground Sampling Distance (GSD):</source>
        <translation>Szacowana rozdzielczość terenowa (GSD):</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="700" />
        <source>&lt;!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.0//EN" "http://www.w3.org/TR/REC-html40/strict.dtd"&gt;
&lt;html&gt;&lt;head&gt;&lt;meta name="qrichtext" content="1" /&gt;&lt;meta charset="utf-8" /&gt;&lt;style type="text/css"&gt;
p, li { white-space: pre-wrap; }
hr { height: 1px; border-width: 0; }
li.unchecked::marker { content: "\2610"; }
li.checked::marker { content: "\2612"; }
&lt;/style&gt;&lt;/head&gt;&lt;body style=" font-family:'Segoe UI'; font-size:11pt; font-weight:400; font-style:normal;"&gt;
&lt;p style="-qt-paragraph-type:empty; margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px; font-family:'MS Shell Dlg 2'; font-size:9pt;"&gt;&lt;br /&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.0//EN" "http://www.w3.org/TR/REC-html40/strict.dtd"&gt;
&lt;html&gt;&lt;head&gt;&lt;meta name="qrichtext" content="1" /&gt;&lt;meta charset="utf-8" /&gt;&lt;style type="text/css"&gt;
p, li { white-space: pre-wrap; }
hr { height: 1px; border-width: 0; }
li.unchecked::marker { content: "\2610"; }
li.checked::marker { content: "\2612"; }
&lt;/style&gt;&lt;/head&gt;&lt;body style=" font-family:'Segoe UI'; font-size:11pt; font-weight:400; font-style:normal;"&gt;
&lt;p style="-qt-paragraph-type:empty; margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px; font-family:'MS Shell Dlg 2'; font-size:9pt;"&gt;&lt;br /&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="710" />
        <source>--</source>
        <translation>--</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="749" />
        <source>Search Target Size</source>
        <translation>Rozmiar celu poszukiwań</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="774" />
        <source>Approximately how large are the objects you're wanting to identify?</source>
        <translation>Jakiej w przybliżeniu wielkości są obiekty, które chcesz zidentyfikować?</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="805" />
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;More Examples:&lt;/span&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1 sqft – Hat, Helmet, Plastic Bag &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;3 sqft – Cat, Daypack &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;6 sqft – Large Pack, Medium Dog &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;12 sqft – Sleeping Bag, Large Dog &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;50 sqft – Small Boat, 2-Person Tent &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;200 sqft – Car/SUV, Small Pickup Truck, Large Tent &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1000 sqft – House &lt;/li&gt;&lt;/ul&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;Więcej przykładów:&lt;/span&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1 sqft – Czapka, kask, plastikowa torba &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;3 sqft – Kot, mały plecak &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;6 sqft – Duży plecak, średni pies &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;12 sqft – Śpiwór, duży pies &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;50 sqft – Mała łódź, namiot 2-osobowy &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;200 sqft – Samochód/SUV, mały pickup, duży namiot &lt;/li&gt;&lt;li&gt;&amp;nbsp;&amp;nbsp;1000 sqft – Dom &lt;/li&gt;&lt;/ul&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="847" />
        <source>Detection &amp; Processing</source>
        <translation>Detekcja i przetwarzanie</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="869" />
        <source>Are you looking for specific colors?</source>
        <translation>Czy szukasz określonych kolorów?</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="914" />
        <source>Yes</source>
        <translation>Tak</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="945" />
        <source>No</source>
        <translation>Nie</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="1018" />
        <source>Reset</source>
        <translation>Resetuj</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="1091" />
        <source>Algorithm Parameters</source>
        <translation>Parametry algorytmu</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="1126" />
        <source>Close</source>
        <translation>Zamknij</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="1138" />
        <source>Skip this streaming guide next time</source>
        <translation>Pomiń ten przewodnik po strumieniowaniu następnym razem</translation>
    </message>
    <message>
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="1166" />
        <source>Back</source>
        <translation>Wstecz</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamingGuide.py" line="138" />
        <location filename="../resources/views/streaming/StreamingGuide.ui" line="1178" />
        <source>Continue</source>
        <translation>Kontynuuj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamingGuide.py" line="84" />
        <source>ADIAT Streaming Setup Guide</source>
        <translation>Poradnik konfiguracji transmisji strumieniowej ADIAT</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/streaming/StreamingGuide.py" line="136" />
        <source>Open Stream Viewer</source>
        <translation>Otwórz podgląd strumienia</translation>
    </message>
</context>
<context>
    <name>StreamingVideoDisplay</name>
    <message>
        <location filename="../app/core/views/streaming/components/StreamingVideoDisplay.py" line="66" />
        <source>No Stream Connected</source>
        <translation>Brak połączonego strumienia</translation>
    </message>
</context>
<context>
    <name>TargetSizePage</name>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="79" />
        <source>Hat, Helmet, Plastic Bag</source>
        <translation>Czapka, kask, plastikowa torba</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="80" />
        <source>Cat, Daypack</source>
        <translation>Kot, mały plecak</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="81" />
        <source>Large Pack, Medium Dog</source>
        <translation>Duży plecak, średni pies</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="82" />
        <source>Sleeping Bag, Large Dog</source>
        <translation>Śpiwór, duży pies</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="83" />
        <source>Small Boat, 2-Person Tent</source>
        <translation>Mała łódź, namiot 2-osobowy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="84" />
        <source>Car/SUV, Small Pickup Truck, Large Tent</source>
        <translation>Samochód/SUV, mały pickup, duży namiot</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="85" />
        <source>House</source>
        <translation>Dom</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="90" />
        <source>More Examples:</source>
        <translation>Więcej przykładów:</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="103" />
        <source>sqm</source>
        <translation>m²</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/guidePages/TargetSizePage.py" line="106" />
        <source>sqft</source>
        <translation>sqft</translation>
    </message>
</context>
<context>
    <name>TeamPlanningController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="47" />
        <source>No Flagged AOIs</source>
        <translation>Brak oflagowanych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="49" />
        <source>There are no flagged AOIs to assign.

Flag at least one AOI in the viewer before using Plan Verification.</source>
        <translation>Brak oznaczonych AOI do przypisania.

Oznacz co najmniej jeden AOI w przeglądarce przed użyciem weryfikacji planu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="210" />
        <source>No Team Selected</source>
        <translation>Nie wybrano zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="211" />
        <source>Select a target team (or 'Unassigned') in the list first.</source>
        <translation>Najpierw wybierz zespół docelowy (lub „Nieprzypisane”) z listy.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="219" />
        <source>No AOIs Selected</source>
        <translation>Nie wybrano żadnych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="221" />
        <source>Select one or more AOIs on the map first.
Click on markers, or use Rectangle Select for area selection.</source>
        <translation>Najpierw wybierz jeden lub więcej AOI na mapie.
Kliknij znaczniki lub użyj Zaznaczania prostokątem, aby wybrać obszar.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="300" />
        <source>No AOIs</source>
        <translation>Brak AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="301" />
        <source>Team '{name}' has no assigned AOIs.</source>
        <translation>Zespół „{name}” nie ma przypisanych AOI.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="312" />
        <source>Save Team PDF</source>
        <translation>Zapisz PDF zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="314" />
        <source>PDF files (*.pdf)</source>
        <translation>Pliki PDF (*.pdf)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="326" />
        <source>Select Export Folder</source>
        <translation>Wybierz folder eksportu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="336" />
        <source>Exporting Team PDFs</source>
        <translation>Eksportowanie plików PDF zespołów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="354" />
        <source>Generating PDF for {name}...</source>
        <translation>Generowanie pliku PDF dla {name}...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="365" />
        <source>Generating master summary...</source>
        <translation>Generowanie podsumowania zbiorczego...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="373" />
        <source>Export complete</source>
        <translation>Eksport zakończony</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="406" />
        <source>Generating PDF Report</source>
        <translation>Generowanie raportu PDF</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="414" />
        <source>Done</source>
        <translation>Gotowe</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="418" />
        <source>Success</source>
        <translation>Sukces</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="419" />
        <source>PDF report generated successfully!</source>
        <translation>Raport PDF został wygenerowany pomyślnie!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="380" />
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="426" />
        <source>Export Error</source>
        <translation>Błąd eksportu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="381" />
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="427" />
        <source>PDF generation failed: {error}</source>
        <translation>Generowanie pliku PDF nie powiodło się: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="389" />
        <source>Export Complete</source>
        <translation>Eksport zakończony</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/TeamPlanningController.py" line="390" />
        <source>Team PDFs saved to:
{folder}</source>
        <translation>Pliki PDF zespołu zapisano w:
{folder}</translation>
    </message>
</context>
<context>
    <name>TeamPlanningDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="55" />
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="65" />
        <source>Plan Verification</source>
        <translation>Weryfikacja planu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="122" />
        <source>Teams</source>
        <translation>Zespoły</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="124" />
        <source>+ New</source>
        <translation>+ Nowy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="125" />
        <source>Create a new field team</source>
        <translation>Utwórz nowy zespół terenowy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="127" />
        <source>✕ Remove</source>
        <translation>✕ Usuń</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="128" />
        <source>Remove the selected team</source>
        <translation>Usuń wybrany zespół</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="143" />
        <source>Assign Selection ▶</source>
        <translation>Przypisz zaznaczenie ▶</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="145" />
        <source>Assign the selected AOIs on the map to the chosen team</source>
        <translation>Przypisz zaznaczone obszary AOI na mapie do wybranego zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="158" />
        <source>Team AOIs</source>
        <translation>AOI zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="172" />
        <source>Export Team PDF</source>
        <translation>Eksportuj PDF zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="174" />
        <source>Generate a PDF report for the selected team only</source>
        <translation>Wygeneruj raport PDF tylko dla wybranego zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="179" />
        <source>Export All PDFs</source>
        <translation>Eksportuj wszystkie pliki PDF</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="181" />
        <source>Generate one PDF per team plus a master summary PDF</source>
        <translation>Wygeneruj jeden plik PDF dla każdego zespołu oraz zbiorczy raport podsumowujący</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="86" />
        <source>Zoom In (+)</source>
        <translation>Przybliż (+)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="88" />
        <source>Zoom Out (-)</source>
        <translation>Oddal (-)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="90" />
        <source>Fit All (F)</source>
        <translation>Dopasuj całość (F)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="93" />
        <source>Rectangle Select</source>
        <translation>Zaznaczanie prostokątem</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="96" />
        <source>Draw a rectangle on the map to select multiple AOIs</source>
        <translation>Narysuj prostokąt na mapie, aby zaznaczyć wiele AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="100" />
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="316" />
        <source>Satellite View</source>
        <translation>Widok satelitarny</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="313" />
        <source>Map View</source>
        <translation>Widok mapy</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="195" />
        <source>Click to select AOI • Ctrl+Click to multi-select • Use Rectangle Select for area selection • Scroll to zoom</source>
        <translation>Kliknij, aby wybrać AOI • Ctrl+Klik: wybór wielokrotny • Zaznaczenie prostokątne: wybór obszaru • Kółko myszy: powiększenie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="222" />
        <source>Team</source>
        <translation>Zespół</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="239" />
        <source>New Team</source>
        <translation>Nowy zespół</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="239" />
        <source>Team name:</source>
        <translation>Nazwa zespołu:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="246" />
        <source>Duplicate Name</source>
        <translation>Zduplikowana nazwa</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="247" />
        <source>A team named '{name}' already exists.</source>
        <translation>Zespół o nazwie „{name}” już istnieje.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="265" />
        <source>Unassigned</source>
        <translation>Nieprzypisane</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="298" />
        <source>No Team Selected</source>
        <translation>Nie wybrano zespołu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="299" />
        <source>Please select a team to export.</source>
        <translation>Wybierz zespół do eksportu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="305" />
        <source>No Teams</source>
        <translation>Brak zespołów</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TeamPlanningDialog.py" line="306" />
        <source>Create at least one team before exporting.</source>
        <translation>Utwórz co najmniej jeden zespół przed eksportem.</translation>
    </message>
</context>
<context>
    <name>TelemetryHud</name>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="83" />
        <source>LAT {value}</source>
        <translation>SZER {value}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="86" />
        <source>LON {value}</source>
        <translation>DŁUG {value}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="122" />
        <source>FLY</source>
        <translation>FLY</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="147" />
        <source>stale {age}s</source>
        <translation>nieaktualne {age}s</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="167" />
        <location filename="../resources/views/flight/telemetry_hud.ui" line="57" />
        <source>ALT —</source>
        <translation>WYS —</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="178" />
        <source>ALT {msl} {msl_unit} / {agl} {agl_unit}</source>
        <translation>WYS {msl} {msl_unit} / {agl} {agl_unit}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="184" />
        <location filename="../resources/views/flight/telemetry_hud.ui" line="91" />
        <source>HDG —</source>
        <translation>HDG —</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="188" />
        <source>HDG {bearing:03d}° {cardinal}</source>
        <translation>HDG {bearing:03d}° {cardinal}</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="194" />
        <location filename="../resources/views/flight/telemetry_hud.ui" line="98" />
        <source>SPD —</source>
        <translation>PRĘD —</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="200" />
        <source>SPD {value} mph</source>
        <translation>PRĘD {value} mph</translation>
    </message>
    <message>
        <location filename="../app/core/views/flight/TelemetryHud.py" line="203" />
        <source>SPD {value} m/s</source>
        <translation>PRĘD {value} m/s</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/telemetry_hud.ui" line="43" />
        <source>LAT —</source>
        <translation>SZER —</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/telemetry_hud.ui" line="50" />
        <source>LON —</source>
        <translation>DŁUG —</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/telemetry_hud.ui" line="105" />
        <source>↕ —</source>
        <translation>↕ —</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/telemetry_hud.ui" line="112" />
        <source>BAT</source>
        <translation>BAT</translation>
    </message>
    <message>
        <location filename="../resources/views/flight/telemetry_hud.ui" line="119" />
        <location filename="../resources/views/flight/telemetry_hud.ui" line="126" />
        <source>—</source>
        <translation>—</translation>
    </message>
</context>
<context>
    <name>TextLabeledSlider</name>
    <message>
        <location filename="../app/core/views/components/LabeledSlider.py" line="259" />
        <source>Very Conservative</source>
        <translation>Bardzo zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/core/views/components/LabeledSlider.py" line="260" />
        <source>Conservative</source>
        <translation>Zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/core/views/components/LabeledSlider.py" line="261" />
        <source>Moderate</source>
        <translation>Umiarkowany</translation>
    </message>
    <message>
        <location filename="../app/core/views/components/LabeledSlider.py" line="262" />
        <source>Aggressive</source>
        <translation>Agresywna</translation>
    </message>
    <message>
        <location filename="../app/core/views/components/LabeledSlider.py" line="263" />
        <source>Very Aggressive</source>
        <translation>Bardzo agresywny</translation>
    </message>
</context>
<context>
    <name>ThermalAnomaly</name>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="29" />
        <source>Type of thermal anomaly to detect in thermal imagery.
Determines whether to find hot spots, cold spots, or both.</source>
        <translation>Typ anomalii termicznej do wykrywania na obrazach termowizyjnych.
Określa, czy wyszukiwać gorące punkty, zimne punkty, czy oba typy.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="33" />
        <source>Anomaly Type:</source>
        <translation>Typ anomalii:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="45" />
        <source>Select the type of thermal anomaly to detect:
• Above or Below Mean: Detects both hot and cold anomalies (default)
• Above Mean: Only detects hot spots (temperatures above average)
• Below Mean: Only detects cold spots (temperatures below average)
The algorithm compares each pixel's temperature to the mean temperature of its segment.
Use "Above Mean" for finding heat sources, "Below Mean" for cold objects.</source>
        <translation>Wybierz typ anomalii termicznej do wykrycia:
• Powyżej lub poniżej średniej: Wykrywa anomalie ciepłe i zimne (domyślnie)
• Powyżej średniej: Wykrywa tylko gorące punkty (temperatury powyżej średniej)
• Poniżej średniej: Wykrywa tylko zimne punkty (temperatury poniżej średniej)
Algorytm porównuje temperaturę każdego piksela ze średnią temperaturą jego segmentu.
Użyj „Powyżej średniej” do znajdowania źródeł ciepła, „Poniżej średniej” do zimnych obiektów.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="54" />
        <source>Above or Below Mean</source>
        <translation>Powyżej lub poniżej średniej</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="59" />
        <source>Above Mean</source>
        <translation>Powyżej średniej</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="64" />
        <source>Below Mean</source>
        <translation>Poniżej średniej</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="77" />
        <source>Temperature threshold for detecting thermal anomalies.
Measured in standard deviations from the mean temperature.</source>
        <translation>Próg temperatury do wykrywania anomalii termicznych.
Mierzony w odchyleniach standardowych od średniej temperatury.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="81" />
        <source>Anomaly Threshold:</source>
        <translation>Próg anomalii:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="88" />
        <source>Set the anomaly detection threshold in standard deviations.
• Range: 0 to 7 standard deviations
• Default: 4
Defines how different a temperature must be from the mean to be detected:
• Lower values (1-2): Very sensitive, detects subtle temperature differences (more detections)
• Medium values (3-5): Balanced detection (recommended for most cases)
• Higher values (6-7): Only detects extreme temperature differences (fewer detections)
Example: Value of 4 detects pixels 4 standard deviations above/below mean temperature.</source>
        <translation>Ustaw próg detekcji anomalii w odchyleniach standardowych.
• Zakres: od 0 do 7 odchyleń standardowych
• Domyślnie: 4
Określa, jak bardzo temperatura musi różnić się od średniej, aby została wykryta:
• Niższe wartości (1-2): Bardzo czułe, wykrywa subtelne różnice temperatur (więcej detekcji)
• Średnie wartości (3-5): Zrównoważona detekcja (zalecana w większości przypadków)
• Wyższe wartości (6-7): Wykrywa tylko skrajne różnice temperatur (mniej detekcji)
Przykład: Wartość 4 wykrywa piksele o 4 odchylenia standardowe powyżej/poniżej średniej temperatury.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="113" />
        <source>Number of segments to divide each thermal image into for analysis.
Each segment is analyzed independently for local thermal anomalies.
Performance impact:
• Higher number of segments: INCREASES processing time (more segments to analyze)
• Lower number of segments: DECREASES processing time (fewer segments to analyze)
• 1 segment: Fastest processing (analyzes whole image once)
Higher segment counts improve detection in scenes with temperature gradients.</source>
        <translation>Liczba segmentów, na które dzielone jest każde zdjęcie termowizyjne do analizy.
Każdy segment jest analizowany niezależnie pod kątem lokalnych anomalii termicznych.
Wpływ na wydajność:
• Większa liczba segmentów: ZWIĘKSZA czas przetwarzania (więcej segmentów do analizy)
• Mniejsza liczba segmentów: SKRACA czas przetwarzania (mniej segmentów do analizy)
• 1 segment: Najszybsze przetwarzanie (analizuje cały obraz naraz)
Większa liczba segmentów poprawia wykrywanie w scenach z gradientami temperatur.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="122" />
        <source>Image Segments:</source>
        <translation>Segmenty obrazu:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="146" />
        <source>Select the number of segments to divide each thermal image into.
• Options: 1, 2, 4, 6, 9, 16, 25, 36 segments
• Default: 1 (analyze entire image as one segment)
The algorithm calculates mean temperature for each segment independently:
• 1 segment: Global temperature analysis (best for uniform scenes)
• More segments: Local temperature analysis (better for varying backgrounds)
Higher segment counts improve detection in scenes with temperature gradients.
Recommended: 4-9 segments for typical thermal drone imagery.</source>
        <translation>Wybierz liczbę segmentów, na które ma zostać podzielony każdy obraz termowizyjny.
• Opcje: 1, 2, 4, 6, 9, 16, 25, 36 segmentów
• Domyślnie: 1 (analizuj cały obraz jako jeden segment)
Algorytm oblicza średnią temperaturę dla każdego segmentu niezależnie:
• 1 segment: Globalna analiza temperatury (najlepsza dla jednolitych scen)
• Więcej segmentów: Lokalna analiza temperatury (lepsza dla zróżnicowanego tła)
Wyższa liczba segmentów poprawia detekcję w scenach z gradientami temperatur.
Zalecane: 4-9 segmentów dla typowych zdjęć termowizyjnych z drona.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="157" />
        <source>1</source>
        <translation>1</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="162" />
        <source>2</source>
        <translation>2</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="167" />
        <source>4</source>
        <translation>4</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="172" />
        <source>6</source>
        <translation>6</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="177" />
        <source>9</source>
        <translation>9</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="182" />
        <source>16</source>
        <translation>16</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="187" />
        <source>25</source>
        <translation>25</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomaly.ui" line="192" />
        <source>36</source>
        <translation>36</translation>
    </message>
</context>
<context>
    <name>ThermalAnomalyWizard</name>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="37" />
        <source>Do your images contain complex scenes with buildings, vehicles, or mixed manmade ground cover?</source>
        <translation>Czy Twoje zdjęcia zawierają złożone sceny z budynkami, pojazdami lub zróżnicowanym pokryciem terenu pochodzenia sztucznego?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="57" />
        <source>No</source>
        <translation>Nie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="72" />
        <source>Yes</source>
        <translation>Tak</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="105" />
        <source>What type of anomalies are you looking for?</source>
        <translation>Jakiego typu anomalii szukasz?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="122" />
        <source>Warmer than surroundings</source>
        <translation>Cieplejszy niż otoczenie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="134" />
        <source>Cooler than surroundings</source>
        <translation>Chłodniejszy niż otoczenie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="146" />
        <source>Both</source>
        <translation>Oba</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="185" />
        <source>How aggressively should ADIAT be searching for anomalies?</source>
        <translation>Jak agresywnie ADIAT ma szukać anomalii?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalAnomalyWizard.ui" line="198" />
        <source>Note: A higher setting will find more potential anomalies but may also increase false positives.</source>
        <translation>Uwaga: Wyższa wartość pozwoli znaleźć więcej potencjalnych anomalii, ale może również zwiększyć liczbę fałszywych alarmów.</translation>
    </message>
</context>
<context>
    <name>ThermalAnomalyWizardController</name>
    <message>
        <location filename="../app/algorithms/images/ThermalAnomaly/controllers/ThermalAnomalyWizardController.py" line="45" />
        <source>Very 
Conservative</source>
        <translation>Bardzo 
zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalAnomaly/controllers/ThermalAnomalyWizardController.py" line="46" />
        <source>Conservative</source>
        <translation>Zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalAnomaly/controllers/ThermalAnomalyWizardController.py" line="47" />
        <source>Moderate</source>
        <translation>Umiarkowany</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalAnomaly/controllers/ThermalAnomalyWizardController.py" line="48" />
        <source>Aggressive</source>
        <translation>Agresywna</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalAnomaly/controllers/ThermalAnomalyWizardController.py" line="49" />
        <source>Very 
Aggressive</source>
        <translation>Bardzo 
agresywny</translation>
    </message>
</context>
<context>
    <name>ThermalHistogramChart</name>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/ThermalHistogramChart.py" line="98" />
        <source>No histogram data available</source>
        <translation>Brak danych histogramu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/ThermalHistogramChart.py" line="434" />
        <source>All Pixels</source>
        <translation>Wszystkie piksele</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/widgets/ThermalHistogramChart.py" line="445" />
        <location filename="../app/core/views/images/viewer/widgets/ThermalHistogramChart.py" line="456" />
        <source>AOI Pixels</source>
        <translation>Piksele AOI</translation>
    </message>
</context>
<context>
    <name>ThermalHistogramController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/ThermalHistogramController.py" line="32" />
        <source>Thermal Histogram Unavailable</source>
        <translation>Histogram termiczny niedostępny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/ThermalHistogramController.py" line="33" />
        <source>No thermal temperature data is available for the current image.</source>
        <translation>Brak danych o temperaturze termowizyjnej dla bieżącego obrazu.</translation>
    </message>
</context>
<context>
    <name>ThermalHistogramDialog</name>
    <message>
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="14" />
        <source>Thermal Histogram</source>
        <translation>Histogram termiczny</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="23" />
        <source>Gray bars show the full temperature distribution, orange bars mark AOI/anomaly bins, and hovering the chart highlights matching pixels in the image.</source>
        <translation>Szare słupki pokazują pełny rozkład temperatur, pomarańczowe oznaczają przedziały AOI/anomalii, a najechanie kursorem na wykres podświetla pasujące piksele na zdjęciu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="32" />
        <source>Drag on the histogram to zoom. Double-click or use Reset Zoom to return to the full range.</source>
        <translation>Przeciągnij po histogramie, aby powiększyć. Kliknij dwukrotnie lub użyj Resetuj powiększenie, aby powrócić do pełnego zakresu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="52" />
        <source>Reset Zoom</source>
        <translation>Resetuj powiększenie</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="64" />
        <source>Visible Temperature Range</source>
        <translation>Widoczny zakres temperatur</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="59" />
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="75" />
        <source>Minimum: --</source>
        <translation>Minimum: --</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="60" />
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="82" />
        <source>Maximum: --</source>
        <translation>Maksimum: --</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="105" />
        <source>Reset Range</source>
        <translation>Resetuj zakres</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="61" />
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="126" />
        <location filename="../resources/views/images/viewer/ThermalHistogramDialog.ui" line="117" />
        <source>Hover over the histogram to inspect a temperature band.</source>
        <translation>Najedź kursorem na histogram, aby zbadać pasmo temperatur.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="30" />
        <source>No thermal histogram data available</source>
        <translation>Brak danych histogramu termowizyjnego</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="131" />
        <source>Hover band: {lower:.1f} to {upper:.1f} °{unit}</source>
        <translation>Wskazywany zakres: {lower:.1f} do {upper:.1f} °{unit}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="141" />
        <source>Minimum: {minimum:.1f} °{unit}</source>
        <translation>Minimum: {minimum:.1f} °{unit}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ThermalHistogramDialog.py" line="147" />
        <source>Maximum: {maximum:.1f} °{unit}</source>
        <translation>Maksimum: {maximum:.1f} °{unit}</translation>
    </message>
</context>
<context>
    <name>ThermalRange</name>
    <message>
        <location filename="../resources/views/algorithms/ThermalRange.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalRange.ui" line="29" />
        <source>Minimum temperature threshold for detection in thermal images.
• Range: -30°C to 50°C
• Default: 35°C
Defines the lower bound of the temperature detection range:
• Lower values: INCREASE detections - accepts cooler objects
• Higher values: DECREASE detections - only warmer objects detected
Combined with Maximum Temp to create a detection range (e.g., 35-40°C for human body temperature).</source>
        <translation>Minimalny próg temperatury dla detekcji na obrazach termowizyjnych.
• Zakres: -30°C do 50°C
• Domyślnie: 35°C
Określa dolną granicę zakresu wykrywania temperatury:
• Niższe wartości: ZWIĘKSZAJĄ liczbę detekcji - dopuszczane chłodniejsze obiekty
• Wyższe wartości: ZMNIEJSZAJĄ liczbę detekcji - wykrywane tylko cieplejsze obiekty
W połączeniu z Maksymalną temp. tworzy zakres detekcji (np. 35-40°C dla temperatury ciała człowieka).</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalRange.ui" line="38" />
        <source>Minimum Temp (°C)</source>
        <translation>Minimalna temp. (°C)</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalRange.ui" line="50" />
        <source>Set the minimum temperature for detection in Celsius.
• Range: -30°C to 50°C
• Default: 35°C
Pixels with temperatures at or above this threshold will be detected.
• Lower values: Detect cooler objects (more detections)
• Higher values: Only detect warmer objects (fewer detections)
Note: Temperature displayed in Celsius, converted based on Preferences setting.
Use for finding objects within a specific temperature range (e.g., people 35-40°C).</source>
        <translation>Ustaw minimalną temperaturę detekcji w stopniach Celsjusza.
• Zakres: od -30°C do 50°C
• Domyślnie: 35°C
Piksele o temperaturze równej lub wyższej od tego progu zostaną wykryte.
• Niższe wartości: Wykrywanie chłodniejszych obiektów (więcej detekcji)
• Wyższe wartości: Wykrywanie tylko cieplejszych obiektów (mniej detekcji)
Uwaga: Temperatura wyświetlana w stopniach Celsjusza, przeliczana na podstawie ustawień w Preferencjach.
Służy do wyszukiwania obiektów w określonym zakresie temperatur (np. ludzie 35-40°C).</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalRange.ui" line="94" />
        <source>Maximum temperature threshold for detection in thermal images.
• Range: -30°C to 93°C
• Default: 40°C
Defines the upper bound of the temperature detection range:
• Lower values: DECREASE detections - only cooler objects detected
• Higher values: INCREASE detections - accepts warmer objects
Combined with Minimum Temp to create a detection range (e.g., 35-40°C for human body temperature).</source>
        <translation>Maksymalny próg temperatury dla detekcji na obrazach termowizyjnych.
• Zakres: -30°C do 93°C
• Domyślnie: 40°C
Określa górną granicę zakresu wykrywania temperatury:
• Niższe wartości: ZMNIEJSZAJĄ liczbę detekcji - wykrywane tylko chłodniejsze obiekty
• Wyższe wartości: ZWIĘKSZAJĄ liczbę detekcji - dopuszczane cieplejsze obiekty
W połączeniu z Minimalną temp. tworzy zakres detekcji (np. 35-40°C dla temperatury ciała człowieka).</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalRange.ui" line="103" />
        <source>Maximum Temp (°C)</source>
        <translation>Maksymalna temp. (°C)</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalRange.ui" line="115" />
        <source>Set the maximum temperature for detection in Celsius.
• Range: -30°C to 93°C
• Default: 40°C
Pixels with temperatures at or below this threshold will be detected.
• Lower values: Only detect cooler objects (fewer detections)
• Higher values: Detect warmer objects (more detections)
Note: Temperature displayed in Celsius, converted based on Preferences setting.
Detection occurs for pixels between minimum and maximum temperatures (inclusive).</source>
        <translation>Ustaw maksymalną temperaturę detekcji w stopniach Celsjusza.
• Zakres: od -30°C do 93°C
• Domyślnie: 40°C
Piksele o temperaturze równej lub niższej od tego progu zostaną wykryte.
• Niższe wartości: Wykrywanie tylko chłodniejszych obiektów (mniej detekcji)
• Wyższe wartości: Wykrywanie cieplejszych obiektów (więcej detekcji)
Uwaga: Temperatura wyświetlana w stopniach Celsjusza, przeliczana na podstawie ustawień w Preferencjach.
Detekcja obejmuje piksele pomiędzy temperaturą minimalną a maksymalną (włącznie).</translation>
    </message>
</context>
<context>
    <name>ThermalRangeController</name>
    <message>
        <location filename="../app/algorithms/images/ThermalRange/controllers/ThermalRangeController.py" line="108" />
        <source>Minimum Temp ({degree} F)</source>
        <translation>Minimalna temp. ({degree} F)</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalRange/controllers/ThermalRangeController.py" line="114" />
        <source>Maximum Temp ({degree} F)</source>
        <translation>Maksymalna temp. ({degree} F)</translation>
    </message>
</context>
<context>
    <name>ThermalRangeWizard</name>
    <message>
        <location filename="../resources/views/algorithms/ThermalRangeWizard.ui" line="34" />
        <source>What range of temperatures should ADIAT look for?</source>
        <translation>Jakiego zakresu temperatur ADIAT powinien szukać?</translation>
    </message>
</context>
<context>
    <name>ThermalResidualAnomaly</name>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="14" />
        <source>Form</source>
        <translation>Formularz</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="29" />
        <source>Type of local thermal residual anomaly to detect in radiometric imagery.
Determines whether to find warm anomalies, cool anomalies, or both.</source>
        <translation>Typ lokalnej rezydualnej anomalii temperatury do wykrywania na obrazach radiometrycznych.
Określa, czy wyszukiwać ciepłe anomalie, chłodne anomalie, czy oba typy.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="33" />
        <source>Anomaly Type:</source>
        <translation>Typ anomalii:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="45" />
        <source>Select the type of thermal residual anomaly to detect:
• Above or Below Mean: Detects both hot and cold anomalies (default)
• Above Mean: Only detects hot spots (temperatures above average)
• Below Mean: Only detects cold spots (temperatures below average)
The algorithm compares each pixel's temperature to its local background estimate.</source>
        <translation>Wybierz typ lokalnej anomalii termicznej:
• Powyżej średniej (cieplejsze): ZALECANE w poszukiwaniach ludzi — nawet osoba wychłodzona (po ~2 dniach) ma odsłonięte części ciała lub ubranie o +1..3°C cieplejsze od ściółki.
• Powyżej lub poniżej średniej: wykrywa zarówno miejsca cieplejsze, jak i chłodniejsze od otoczenia.
• Poniżej średniej (chłodniejsze): tylko obiekty zimniejsze od tła (np. mokra odzież na nagrzanym słońcem piasku).</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="53" />
        <source>Above or Below Mean</source>
        <translation>Powyżej lub poniżej średniej</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="58" />
        <source>Above Mean</source>
        <translation>Powyżej średniej (cieplejsze)</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="63" />
        <source>Below Mean</source>
        <translation>Poniżej średniej (chłodniejsze)</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="92" />
        <source>Detection sensitivity for thermal residual anomalies.
• Range: 1 to 10
• Default: 5
Lower values are more conservative (fewer detections).
Higher values are more aggressive (more detections).</source>
        <translation>Czułość wykrywania lokalnych anomalii termicznych (zakres 1–10):
• 4–5 (domyślna): świeżo zaginiona osoba, wyraźny kontrast cieplny.
• 6–7 (ZALECANA dla osoby wychłodzonej po ~2 dniach lub w gęstym lesie): wyłapuje słabe ślady ciepła (+1..2°C ponad tło) prześwitujące przez gałęzie.
• 8–10: bardzo wysoka czułość (może oznaczać również nagrzane pnie drzew).</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="99" />
        <source>Sensitivity:</source>
        <translation>Czułość:</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="112" />
        <source>Adjust detection sensitivity for local thermal residual anomalies.
• 1-3: Conservative
• 4-6: Moderate
• 7-10: Aggressive</source>
        <translation>Dostosuj czułość wykrywania lokalnych rezydualnych anomalii temperatury.
• 1-3: Ostrożna
• 4-6: Umiarkowana
• 7-10: Agresywna</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="153" />
        <source>Current sensitivity level for residual anomaly detection.</source>
        <translation>Bieżący poziom czułości detekcji rezydualnych anomalii temperatury.</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomaly.ui" line="156" />
        <source>5</source>
        <translation>5</translation>
    </message>
</context>
<context>
    <name>ThermalResidualAnomalyWizard</name>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomalyWizard.ui" line="37" />
        <source>What type of anomalies are you looking for?</source>
        <translation>Jakiego typu anomalii szukasz?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomalyWizard.ui" line="54" />
        <source>Warmer than surroundings</source>
        <translation>Cieplejszy niż otoczenie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomalyWizard.ui" line="66" />
        <source>Cooler than surroundings</source>
        <translation>Chłodniejszy niż otoczenie</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomalyWizard.ui" line="78" />
        <source>Both</source>
        <translation>Oba</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomalyWizard.ui" line="117" />
        <source>How aggressively should ADIAT be searching for anomalies?</source>
        <translation>Jak agresywnie ADIAT ma szukać anomalii?</translation>
    </message>
    <message>
        <location filename="../resources/views/algorithms/ThermalResidualAnomalyWizard.ui" line="130" />
        <source>Note: A higher setting will find more potential anomalies but may also increase false positives.</source>
        <translation>Uwaga: Wyższa wartość pozwoli znaleźć więcej potencjalnych anomalii, ale może również zwiększyć liczbę fałszywych alarmów.</translation>
    </message>
</context>
<context>
    <name>ThermalResidualAnomalyWizardController</name>
    <message>
        <location filename="../app/algorithms/images/ThermalResidualAnomaly/controllers/ThermalResidualAnomalyWizardController.py" line="33" />
        <source>Very 
Conservative</source>
        <translation>Bardzo 
zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalResidualAnomaly/controllers/ThermalResidualAnomalyWizardController.py" line="34" />
        <source>Conservative</source>
        <translation>Zachowawczy</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalResidualAnomaly/controllers/ThermalResidualAnomalyWizardController.py" line="35" />
        <source>Moderate</source>
        <translation>Umiarkowany</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalResidualAnomaly/controllers/ThermalResidualAnomalyWizardController.py" line="36" />
        <source>Aggressive</source>
        <translation>Agresywna</translation>
    </message>
    <message>
        <location filename="../app/algorithms/images/ThermalResidualAnomaly/controllers/ThermalResidualAnomalyWizardController.py" line="37" />
        <source>Very 
Aggressive</source>
        <translation>Bardzo 
agresywny</translation>
    </message>
</context>
<context>
    <name>TileFetchController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="150" />
        <source>Invalid Area</source>
        <translation>Nieprawidłowy obszar</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="151" />
        <source>Please enter a valid bounding box.</source>
        <translation>Wprowadź prawidłową ramkę ograniczającą (bounding box).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="154" />
        <source>No Output Folder</source>
        <translation>Brak folderu wyjściowego</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="155" />
        <source>Please choose an output folder.</source>
        <translation>Wybierz folder wyjściowy.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="158" />
        <source>No Dataset</source>
        <translation>Brak zbioru danych</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="159" />
        <source>Please select at least one dataset.</source>
        <translation>Wybierz co najmniej jeden zestaw danych.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="286" />
        <source>No GPS Found</source>
        <translation>Nie znaleziono GPS</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="287" />
        <source>No GPS positions were found in the {source} images.</source>
        <translation>Nie znaleziono pozycji GPS na zdjęciach źródła {source}.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="302" />
        <source>Select image folder</source>
        <translation>Wybierz folder obrazów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="311" />
        <source>No Images</source>
        <translation>Brak obrazów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="312" />
        <source>No images were found in the selected folder.</source>
        <translation>W wybranym folderze nie znaleziono żadnych zdjęć.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="358" />
        <source>Replace Canopy Source?</source>
        <translation>Zastąpić źródło koron drzew?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="359" />
        <source>A LANDFIRE canopy source is currently configured.

Register the downloaded Meta/WRI canopy tiles instead? (Your LANDFIRE files stay on disk; only the selected source changes.)</source>
        <translation>Obecnie skonfigurowane jest źródło koron drzew LANDFIRE.

Czy zarejestrować pobrane kafelki koron drzew Meta/WRI? (Pliki LANDFIRE pozostaną na dysku; zmieni się tylko wybrane źródło).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="368" />
        <source>Elevation (DEM)</source>
        <translation>Wysokość n.p.m. (DEM)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="368" />
        <source>Canopy height</source>
        <translation>Wysokość koron drzew</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="385" />
        <source>{product}: cancelled before completion.</source>
        <translation>{product}: anulowano przed ukończeniem.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="387" />
        <source>{product}: {failed} tile(s) failed to download.</source>
        <translation>{product}: nie udało się pobrać {failed} kafelków.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="390" />
        <source>{product}: no data covers this area.</source>
        <translation>{product}: brak danych pokrywających ten obszar.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="392" />
        <source>{product}: nothing was downloaded.</source>
        <translation>{product}: nic nie pobrano.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="399" />
        <source>{product}: registered as the active source.</source>
        <translation>{product}: zarejestrowano jako aktywne źródło.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="402" />
        <source>{product}: NOT registered (no usable tiles).</source>
        <translation>{product}: NIE zarejestrowano (brak użytecznych kafelków).</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="411" />
        <source>Download Finished with Problems</source>
        <translation>Pobieranie zakończone z problemami</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="417" />
        <source>Download Complete</source>
        <translation>Pobieranie zakończone</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="406" />
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="413" />
        <source>Downloaded {count} tiles.</source>
        <translation>Pobrano {count} kafelków.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="428" />
        <source>Download Cancelled</source>
        <translation>Pobieranie anulowane</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="429" />
        <source>The download was cancelled. No tiles were registered.</source>
        <translation>Pobieranie zostało anulowane. Żadne kafelki nie zostały zarejestrowane.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="436" />
        <source>Download Error</source>
        <translation>Błąd pobierania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/TileFetchController.py" line="437" />
        <source>Tile download failed:
{error}</source>
        <translation>Pobieranie kafelków nie powiodło się:
{error}</translation>
    </message>
</context>
<context>
    <name>TileFetchDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="48" />
        <source>Download Coverage Data</source>
        <translation>Pobierz dane pokrycia</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="58" />
        <source>Area of Interest (WGS84)</source>
        <translation>Obszar zainteresowania (AOI) (WGS84)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="68" />
        <source>Fill area from</source>
        <translation>Wypełnij obszar z</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="73" />
        <source>Fill the area from the loaded mission's image GPS, or from an image folder.</source>
        <translation>Wypełnij obszar z danych GPS zdjęć wczytanej misji lub z folderu ze zdjęciami.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="70" />
        <source>Loaded mission extent</source>
        <translation>Załadowano zasięg misji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="71" />
        <source>Image folder...</source>
        <translation>Folder obrazów...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="93" />
        <source>Min longitude:</source>
        <translation>Min. długość geograficzna:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="95" />
        <source>Min latitude:</source>
        <translation>Min. szerokość geograficzna:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="97" />
        <source>Max longitude:</source>
        <translation>Maks. długość geograficzna:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="99" />
        <source>Max latitude:</source>
        <translation>Maks. szerokość geograficzna:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="104" />
        <source>Footprint buffer (m):</source>
        <translation>Bufor rzutu (m):</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="109" />
        <source>Padding added around the camera positions so downloaded tiles cover the image footprints. Auto-sized from the mission; edit and re-fill to change.</source>
        <translation>Margines dodany wokół pozycji kamer, aby pobrane kafelki pokrywały zasięg zdjęć. Dobierany automatycznie z misji; edytuj i wypełnij ponownie, aby zmienić.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="118" />
        <source>Datasets</source>
        <translation>Zbiory danych</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="120" />
        <source>USGS 3DEP DEM</source>
        <translation>USGS 3DEP DEM</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="123" />
        <source>USGS 3DEP provides 1 m local elevation. Optional when you already have a terrain source configured (AWS Terrain Tiles online, or downloaded 3DEP) — enable it to download higher-resolution data.</source>
        <translation>USGS 3DEP zapewnia lokalną wysokość o rozdzielczości 1 m. Opcjonalne, gdy masz już skonfigurowane źródło terenu (online AWS Terrain Tiles lub pobrane 3DEP) — włącz, aby pobrać dane o wyższej rozdzielczości.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="127" />
        <source>Meta/WRI Canopy Height</source>
        <translation>Wysokość koron drzew Meta/WRI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="142" />
        <source>Store in:</source>
        <translation>Zapisz w:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="144" />
        <source>Central tile library (recommended)</source>
        <translation>Centralna biblioteka kafelków (zalecana)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="146" />
        <source>Mission results folder</source>
        <translation>Folder wyników misji</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="147" />
        <source>Custom folder...</source>
        <translation>Własny folder...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="149" />
        <source>The central library collects tiles from all missions in one place (they merge, nothing gets replaced) and registers automatically. Choose the results folder or a custom folder to keep tiles beside a specific mission instead.</source>
        <translation>Biblioteka centralna gromadzi kafelki ze wszystkich misji w jednym miejscu (są łączone, nic nie jest zastępowane) i rejestruje je automatycznie. Wybierz folder wyników lub folder niestandardowy, aby przechowywać kafelki przy konkretnej misji.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="158" />
        <source>Output folder:</source>
        <translation>Folder wyjściowy:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="162" />
        <source>Browse...</source>
        <translation>Przeglądaj...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="168" />
        <source>Register in Preferences when complete</source>
        <translation>Zarejestruj w Preferencjach po zakończeniu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="177" />
        <source>Download</source>
        <translation>Pobierz</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="180" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="206" />
        <source>This area is already covered by your registered tiles.</source>
        <translation>Ten obszar jest już pokryty zarejestrowanymi kafelkami.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="208" />
        <source>Partially covered by your registered tiles — downloading fills the gaps.</source>
        <translation>Częściowo pokryte przez zarejestrowane kafelki — pobieranie uzupełni luki.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="214" />
        <source>Your downloaded 1 m tiles don't include this area — without this download, online AWS Terrain Tiles (~30 m) are used here instead.</source>
        <translation>Pobrane kafelki 1 m nie obejmują tego obszaru — bez tego pobrania zamiast nich zostaną użyte kafelki online AWS Terrain Tiles (~30 m).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="217" />
        <source>Your downloaded canopy tiles don't include this area — without this download, POD runs with no canopy attenuation here.</source>
        <translation>Pobrane kafelki koron drzew nie obejmują tego obszaru — bez tego pobrania POD działa tutaj bez tłumienia przez korony drzew.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="222" />
        <source>No local elevation tiles registered — online AWS Terrain Tiles (~30 m) serve as the baseline.</source>
        <translation>Brak zarejestrowanych lokalnych kafli wysokościowych — internetowe kafle terenu AWS Terrain Tiles (~30 m) służą jako baza odniesienia.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="224" />
        <source>No canopy source is configured yet.</source>
        <translation>Nie skonfigurowano jeszcze źródła danych o koronach drzew.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/TileFetchDialog.py" line="276" />
        <source>Select output folder</source>
        <translation>Wybierz folder wyjściowy</translation>
    </message>
</context>
<context>
    <name>TrackGalleryWidget</name>
    <message>
        <location filename="../app/core/views/streaming/components/TrackGalleryWidget.py" line="41" />
        <source>Detection Gallery</source>
        <translation>Galeria detekcji</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/TrackGalleryWidget.py" line="82" />
        <source>0 detections</source>
        <translation>0 wykryć</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/TrackGalleryWidget.py" line="149" />
        <source>1 detection</source>
        <translation>1 wykrycie</translation>
    </message>
    <message>
        <location filename="../app/core/views/streaming/components/TrackGalleryWidget.py" line="151" />
        <source>{count} detections</source>
        <translation>{count} detekcji</translation>
    </message>
</context>
<context>
    <name>UnifiedMapExportController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="439" />
        <source>No Data Selected</source>
        <translation>Nie wybrano danych</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="440" />
        <source>Please select at least one type of data to export.</source>
        <translation>Wybierz co najmniej jeden typ danych do eksportu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="470" />
        <source>Select folder for POD coverage files</source>
        <translation>Wybierz folder na pliki pokrycia POD</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="478" />
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="585" />
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="886" />
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="924" />
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="969" />
        <source>Export Error</source>
        <translation>Błąd eksportu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="479" />
        <source>An error occurred during export:
{error}</source>
        <translation>Wystąpił błąd podczas eksportu:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="497" />
        <source>Save Map Export</source>
        <translation>Zapisz eksport mapy</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="499" />
        <source>KML files (*.kml);;KMZ files (*.kmz)</source>
        <translation>Pliki KML (*.kml);;Pliki KMZ (*.kmz)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="586" />
        <source>Failed to export to KML:
{error}</source>
        <translation>Nie udało się wyeksportować do KML:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="653" />
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="845" />
        <source>POD Error</source>
        <translation>Błąd POD</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="654" />
        <source>Could not start the POD calculation:
{error}</source>
        <translation>Nie udało się uruchomić obliczeń POD:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="704" />
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="716" />
        <source>POD coverage complete</source>
        <translation>Pokrycie POD ukończone</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="713" />
        <source>POD coverage complete — {count} frame(s) used online elevation (outside local DEM)</source>
        <translation>Pokrycie POD ukończone — {count} klatek użyło wysokości online (poza lokalnym NMT/DEM)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="721" />
        <source>POD complete — {skipped} of {total} frames skipped</source>
        <translation>POD zakończone — pominięto {skipped} z {total} klatek</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="724" />
        <source>({count} without elevation data)</source>
        <translation>({count} bez danych wysokości)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="732" />
        <source>(canopy data covered {pct}% of the searched area)</source>
        <translation>(dane o koronach drzew pokryły {pct}% przeszukanego obszaru)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="743" />
        <source>(takeoff elevation {elev})</source>
        <translation>(wysokość startu {elev})</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="747" />
        <source>(no takeoff elevation — POD is approximate over changing terrain)</source>
        <translation>(brak wysokości startu — POD jest przybliżone na zmiennym terenie)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="754" />
        <source>{value} ft</source>
        <translation>{value} ft</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="755" />
        <source>{value} m</source>
        <translation>{value} m</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="808" />
        <source>Terrain and canopy aware probability-of-detection heatmap.</source>
        <translation>Mapa ciepła prawdopodobieństwa detekcji (POD) uwzględniająca ukształtowanie terenu i pokrycie koronami drzew.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="812" />
        <source>Mean POD over covered area: {pod}%</source>
        <translation>Średnie POD na pokrytym obszarze: {pod}%</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="815" />
        <source>POD Coverage</source>
        <translation>Pokrycie POD</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="823" />
        <source>POD Overlay</source>
        <translation>Nakładka POD</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="824" />
        <source>The POD coverage was computed, but embedding it into the exported file failed:
{error}

The POD GeoTIFF products were still written next to the export.</source>
        <translation>Pokrycie POD zostało obliczone, ale osadzenie go w wyeksportowanym pliku nie powiodło się:
{error}

Warstwy GeoTIFF POD zostały mimo to zapisane obok eksportu.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="837" />
        <source>POD calculation cancelled</source>
        <translation>Anulowano obliczanie POD</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="846" />
        <source>POD calculation failed:
{error}</source>
        <translation>Obliczanie POD nie powiodło się:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="887" />
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="925" />
        <source>Failed to export to CalTopo:
{error}</source>
        <translation>Nie udało się wyeksportować do CalTopo:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="941" />
        <source>Map export completed successfully!</source>
        <translation>Eksport mapy zakończony pomyślnie!</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="956" />
        <source>Map export cancelled</source>
        <translation>Eksport mapy anulowany</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/UnifiedMapExportController.py" line="970" />
        <source>Map export failed:
{error}</source>
        <translation>Eksport mapy nie powiódł się:
{error}</translation>
    </message>
</context>
<context>
    <name>UpdateController</name>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="52" />
        <source>Disabled while Offline Only mode is enabled.</source>
        <translation>Zablokowane, gdy włączony jest tryb Tylko offline.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="56" />
        <source>Check the update feed for a newer ADIAT installer.</source>
        <translation>Sprawdź kanał aktualizacji pod kątem nowszego instalatora ADIAT.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="85" />
        <source>Updates Disabled</source>
        <translation>Aktualizacje wyłączone</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="87" />
        <source>Update checks are disabled while Offline Only mode is enabled.</source>
        <translation>Sprawdzanie aktualizacji jest wyłączone w trybie wyłącznie offline.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="101" />
        <source>Update Check Failed</source>
        <translation>Sprawdzanie aktualizacji nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="102" />
        <source>Unable to check for updates:
{error}</source>
        <translation>Nie można sprawdzić aktualizacji:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="110" />
        <source>No Updates Available</source>
        <translation>Brak dostępnych aktualizacji</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="112" />
        <source>You are already running the latest available version of ADIAT.</source>
        <translation>Używasz już najnowszej dostępnej wersji ADIAT.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="130" />
        <source>Installer Launch Failed</source>
        <translation>Uruchomienie instalatora nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="131" />
        <source>The installer was downloaded but could not be launched:
{error}</source>
        <translation>Instalator został pobrany, ale nie można go było uruchomić:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="137" />
        <source>Installer Started</source>
        <translation>Instalator został uruchomiony</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="139" />
        <source>The installer has been launched. Close ADIAT when you are ready to continue the update.</source>
        <translation>Instalator został uruchomiony. Zamknij ADIAT, gdy będziesz gotowy do kontynuowania aktualizacji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="148" />
        <source>Update Available</source>
        <translation>Dostępna aktualizacja</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="150" />
        <source>ADIAT {new_version} is available. You are running {current_version}.</source>
        <translation>Dostępna jest nowa wersja ADIAT {new_version}. Używasz wersji {current_version}.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="156" />
        <source>Do you want to download and launch the installer now?</source>
        <translation>Czy chcesz teraz pobrać i uruchomić instalator?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="159" />
        <source>Download and Install</source>
        <translation>Pobierz i zainstaluj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="168" />
        <source>Downloading ADIAT {version}...</source>
        <translation>Pobieranie ADIAT {version}...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="169" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="174" />
        <source>Downloading Update</source>
        <translation>Pobieranie aktualizacji</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="190" />
        <location filename="../app/core/controllers/UpdateController.py" line="192" />
        <source>{value} MB</source>
        <translation>{value} MB</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="193" />
        <source>unknown</source>
        <translation>nieznany</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="196" />
        <source>Downloading ADIAT {version}...
{downloaded} of {total}</source>
        <translation>Pobieranie ADIAT {version}...
{downloaded} z {total}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="204" />
        <location filename="../app/core/controllers/UpdateController.py" line="210" />
        <source>Update download canceled.</source>
        <translation>Pobieranie aktualizacji anulowane.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="215" />
        <source>Download Failed</source>
        <translation>Pobieranie nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/UpdateController.py" line="216" />
        <source>Unable to download the update installer:
{error}</source>
        <translation>Nie można pobrać instalatora aktualizacji:
{error}</translation>
    </message>
</context>
<context>
    <name>UpscaleDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="187" />
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="367" />
        <source>Upscaled View - {level}x</source>
        <translation>Widok powiększony - {level}x</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="229" />
        <source>Upscale Method:</source>
        <translation>Metoda powiększania:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="233" />
        <source>Auto (Recommended)</source>
        <translation>Automatycznie (zalecane)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="234" />
        <source>Fast (Lanczos)</source>
        <translation>Szybkie (Lanczos)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="236" />
        <source>Balanced (OpenCV EDSR)</source>
        <translation>Zrównoważony (OpenCV EDSR)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="264" />
        <source>Upres Again</source>
        <translation>Zwiększ rozdzielczość ponownie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="267" />
        <source>Upscale the currently visible portion by {factor}x</source>
        <translation>Powiększ widoczny fragment {factor}x</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="271" />
        <source>Quit</source>
        <translation>Zakończ</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="274" />
        <source>Close this upscale window</source>
        <translation>Zamknij to okno skalowania</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="302" />
        <source>Resolution: {width} × {height} pixels | Original: {orig_w} × {orig_h} pixels | Upscale: {level}x | Use mouse wheel to zoom, right-click to pan</source>
        <translation>Rozdzielczość: {width} × {height} pikseli | Oryginał: {orig_w} × {orig_h} pikseli | Skalowanie: {level}x | Kółko myszy – powiększenie, prawy przycisk – przesuwanie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="375" />
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="387" />
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="467" />
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="532" />
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="564" />
        <source>Upscale Error</source>
        <translation>Błąd powiększania</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="376" />
        <source>Error during initial upscale: {error}</source>
        <translation>Błąd podczas wstępnego skalowania (upscale): {error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="388" />
        <source>Unable to extract visible image portion.</source>
        <translation>Nie można wyodrębnić widocznej części obrazu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="397" />
        <source>Maximum Upscale Reached</source>
        <translation>Osiągnięto maksymalne powiększenie</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="399" />
        <source>Maximum upscale level of {level}x has been reached.
Further upscaling is not allowed to prevent memory issues.</source>
        <translation>Osiągnięto maksymalny poziom powiększenia {level}x.
Dalsze powiększanie jest zablokowane, aby zapobiec problemom z pamięcią.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="413" />
        <source>Image Too Large</source>
        <translation>Obraz zbyt duży</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="415" />
        <source>Upscaling would result in an image of {width}×{height} pixels.
Maximum allowed dimension is {max_dim} pixels.

Try zooming in to a smaller area before upscaling.</source>
        <translation>Powiększenie spowodowałoby powstanie obrazu o wymiarach {width}×{height} pikseli.
Maksymalny dozwolony wymiar to {max_dim} pikseli.

Spróbuj przybliżyć mniejszy obszar przed powiększeniem.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="426" />
        <source>Image Too Small</source>
        <translation>Obraz zbyt mały</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="428" />
        <source>Visible portion is too small ({width}×{height} pixels).
Please zoom in to a larger area before upscaling.</source>
        <translation>Widoczny fragment jest zbyt mały ({width}×{height} pikseli).
Przybliż większy obszar przed powiększeniem.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="468" />
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="565" />
        <source>An error occurred during upscaling:
{error}</source>
        <translation>Wystąpił błąd podczas skalowania (upscaling):
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="487" />
        <source>Upscaling image with AI enhancement...
From {width}×{height} to {new_width}×{new_height} pixels
This may take a few seconds.</source>
        <translation>Powiększanie obrazu z ulepszeniem SI...
Z {width}×{height} do {new_width}×{new_height} pikseli
Może to potrwać kilka sekund.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="499" />
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="760" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="504" />
        <source>Upscaling (OpenCV EDSR)</source>
        <translation>Powiększanie (OpenCV EDSR)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="533" />
        <source>Failed to start upscaling:
{error}</source>
        <translation>Nie udało się uruchomić skalowania (upscaling):
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="603" />
        <source>Method Not Available</source>
        <translation>Metoda niedostępna</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="605" />
        <source>Real-ESRGAN is not yet implemented.
Falling back to Lanczos interpolation.</source>
        <translation>Algorytm Real-ESRGAN nie jest jeszcze zaimplementowany.
Przełączanie awaryjne na interpolację Lanczosa.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/UpscaleDialog.py" line="759" />
        <source>Downloading {model_name} model...</source>
        <translation>Pobieranie modelu {model_name}...</translation>
    </message>
</context>
<context>
    <name>VideoParser</name>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="14" />
        <source>Video Parser</source>
        <translation>Parser wideo</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="45" />
        <source>Path to the video file to extract frames from.
Supported formats: MP4, AVI, MOV, MKV, and other common video formats.
Click the Select button to browse for a video file.</source>
        <translation>Ścieżka do pliku wideo, z którego mają zostać wyodrębnione klatki.
Obsługiwane formaty: MP4, AVI, MOV, MKV oraz inne popularne formaty wideo.
Kliknij przycisk Wybierz, aby wskazać plik wideo.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="62" />
        <source>Metadata file containing GPS telemetry data.
Supports DJI SRT subtitle files and Skydio CSV flight logs.
Optional: Provides location information for extracted frames.
Without a metadata file, frames will have no GPS data.</source>
        <translation>Plik metadanych zawierający dane telemetryczne GPS.
Obsługuje pliki napisów DJI SRT i dzienniki lotów Skydio CSV.
Opcjonalnie: Zapewnia informacje o lokalizacji dla wyodrębnionych klatek.
Bez pliku metadanych klatki nie będą miały danych GPS.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="68" />
        <source>The metadata file contains timestamped GPS information for the video.  It is optional, but without it output images won't include location information.  Supports SRT (DJI) and CSV (Skydio) formats.</source>
        <translation>Plik metadanych zawiera informacje GPS z sygnaturami czasowymi dla wideo. Jest opcjonalny, ale bez niego obrazy wyjściowe nie będą zawierały informacji o lokalizacji. Obsługuje formaty SRT (DJI) i CSV (Skydio).</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="71" />
        <source>Metadata File (optional): </source>
        <translation>Plik metadanych (opcjonalnie): </translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="83" />
        <source>Destination folder where extracted frame images will be saved.
Each frame is saved as a separate image file with timestamp information.</source>
        <translation>Folder docelowy, w którym zostaną zapisane wyodrębnione klatki.
Każda klatka jest zapisywana jako osobny plik obrazu z informacją o znaczniku czasu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="87" />
        <source>Output Folder:</source>
        <translation>Folder wyjściowy:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="99" />
        <source>Path to the output folder for extracted frame images.
All frames will be saved in this directory with sequential naming.
Click the Select button to choose a different folder.</source>
        <translation>Ścieżka do folderu wyjściowego na wyodrębnione klatki wideo.
Wszystkie klatki zostaną zapisane w tym katalogu z numeracją sekwencyjną.
Kliknij przycisk Wybierz, aby wskazać inny folder.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="116" />
        <source>Browse for output folder to save extracted frames.
Opens a folder selection dialog.</source>
        <translation>Wskaż folder wyjściowy do zapisu wyodrębnionych klatek.
Otwiera okno wyboru folderu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="120" />
        <location filename="../resources/views/images/VideoParser.ui" line="162" />
        <location filename="../resources/views/images/VideoParser.ui" line="200" />
        <source>Select</source>
        <translation>Wybierz</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="130" />
        <source>folder.png</source>
        <translation>folder.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="142" />
        <source>Select the source video file to parse.
Video will be split into individual frame images.</source>
        <translation>Wybierz źródłowy plik wideo do parsowania.
Wideo zostanie podzielone na pojedyncze klatki obrazu.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="146" />
        <source>Video File:</source>
        <translation>Plik wideo:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="158" />
        <source>Browse for video file to extract frames from.
Opens a file selection dialog for video files (MP4, AVI, MOV, etc.).</source>
        <translation>Wskaż plik wideo, z którego mają zostać wyodrębnione klatki.
Otwiera okno wyboru pliku wideo (MP4, AVI, MOV itp.).</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="177" />
        <source>Path to the optional metadata file with GPS telemetry data.
Supports DJI SRT subtitle files and Skydio CSV flight logs.
If provided, extracted frames will include GPS metadata (latitude, longitude, altitude).
Can be left empty if location data is not needed.</source>
        <translation>Ścieżka do opcjonalnego pliku metadanych z danymi telemetrycznymi GPS.
Obsługuje pliki napisów DJI SRT oraz dzienniki lotów Skydio CSV.
Jeśli zostanie podany, wyodrębnione klatki będą zawierać metadane GPS (szerokość, długość i wysokość geograficzna).
Można pozostawić puste, jeśli dane lokalizacyjne nie są potrzebne.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="195" />
        <source>Browse for optional metadata file containing GPS telemetry.
Supports DJI SRT subtitle files and Skydio CSV flight logs.
Opens a file selection dialog for SRT and CSV files.</source>
        <translation>Wyszukaj opcjonalny plik metadanych zawierający telemetrię GPS.
Obsługuje pliki napisów DJI SRT oraz dzienniki lotów Skydio CSV.
Otwiera okno wyboru plików SRT i CSV.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="301" />
        <source>Start extracting frames from the video file.
Requirements:
• Video file must be selected
• Output folder must be selected
• Time interval must be set (default: 5 seconds)
The process will extract frames at the specified interval and save them as images.
If a metadata file (SRT or CSV) is provided, GPS metadata will be embedded in the extracted frames.</source>
        <translation>Rozpocznij wyodrębnianie klatek z pliku wideo.
Wymagania:
• Plik wideo musi być wybrany
• Folder wyjściowy musi być wybrany
• Interwał czasowy musi być ustawiony (domyślnie: 5 sekund)
Proces wyodrębni klatki w zadanym interwale i zapisze je jako obrazy.
Jeśli podano plik metadanych (SRT lub CSV), metadane GPS zostaną osadzone w wyodrębnionych klatkach.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="219" />
        <source>Time interval between extracted frames.
Determines how frequently frames are captured from the video.
Smaller intervals = More frames extracted (larger output)</source>
        <translation>Interwał czasowy między wyodrębnianymi klatkami.
Określa częstotliwość przechwytywania klatek z wideo.
Mniejsze interwały = więcej wyodrębnionych klatek (większy rozmiar wyjściowy)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="224" />
        <source>Time Interval (seconds):</source>
        <translation>Interwał czasowy (sekundy):</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="236" />
        <source>Set the time interval in seconds between frame extractions.
• Range: 0.1 to unlimited seconds
• Default: 5.0 seconds (extracts 1 frame every 5 seconds)
• Lower values: More frames extracted (e.g., 0.5s = 2 frames per second)
• Higher values: Fewer frames extracted (e.g., 10s = 1 frame every 10 seconds)
Recommendation: 3-5 seconds for most drone footage analysis</source>
        <translation>Ustaw interwał czasu w sekundach między wyodrębnianiem klatek.
• Zakres: od 0,1 do nieskończoności sekund
• Domyślnie: 5,0 sekund (wyodrębnia 1 klatkę co 5 sekund)
• Niższe wartości: Więcej wyodrębnionych klatek (np. 0,5 s = 2 klatki na sekundę)
• Wyższe wartości: Mniej wyodrębnionych klatek (np. 10 s = 1 klatka co 10 sekund)
Zalecenie: 3-5 sekund dla większości analiz nagrań z drona</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="320" />
        <source>Start</source>
        <translation>Start</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="351" />
        <source>Cancel the frame extraction process.
Stops the operation immediately and returns to the ready state.
Any frames already extracted will be saved in the output folder.
Click to abort the current parsing operation.</source>
        <translation>Anuluj proces wyodrębniania klatek.
Natychmiast zatrzymuje operację i powraca do stanu gotowości.
Wszelkie klatki już wyodrębnione zostaną zapisane w folderze wyjściowym.
Kliknij, aby przerwać bieżącą operację parsowania.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="360" />
        <source> Cancel</source>
        <translation> Anuluj</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="367" />
        <source>cancel.png</source>
        <translation>cancel.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/VideoParser.ui" line="397" />
        <source>Progress and status output window.
Displays real-time information during frame extraction:
• Current frame being processed
• Frame timestamps and numbers
• GPS coordinates (if SRT file is provided)
• Progress percentage and completion status
• Any errors or warnings encountered
Shows total frames extracted when complete.</source>
        <translation>Okno postępu i stanu.
Wyświetla informacje w czasie rzeczywistym podczas wyodrębniania klatek:
• Aktualnie przetwarzana klatka
• Znaczniki czasu i numery klatek
• Współrzędne GPS (jeśli podano plik SRT)
• Procent postępu i stan ukończenia
• Wszelkie napotkane błędy lub ostrzeżenia
Po zakończeniu pokazuje całkowitą liczbę wyodrębnionych klatek.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="57" />
        <source>Select a Video File</source>
        <translation>Wybierz plik wideo</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="72" />
        <source>Select a Metadata File</source>
        <translation>Wybierz plik metadanych</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="73" />
        <source>Metadata Files (*.srt *.csv);;SRT Files (*.srt);;CSV Flight Logs (*.csv)</source>
        <translation>Pliki metadanych (*.srt *.csv);;Pliki SRT (*.srt);;Dzienniki lotu CSV (*.csv)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="90" />
        <source>Select Directory</source>
        <translation>Wybierz katalog</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="110" />
        <source>Please set the video file and output directory.</source>
        <translation>Wskaż plik wideo i katalog wyjściowy.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="115" />
        <source>--- Starting video processing ---</source>
        <translation>--- Rozpoczynanie przetwarzania wideo ---</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="164" />
        <source>Confirmation</source>
        <translation>Potwierdzenie</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="165" />
        <source>Are you sure you want to cancel the video processing in progress?</source>
        <translation>Czy na pewno chcesz anulować trwające przetwarzanie wideo?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="201" />
        <source>--- Video Processing Completed ---</source>
        <translation>--- Zakończono przetwarzanie wideo ---</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="203" />
        <source>{count} images created</source>
        <translation>Utworzono {count} obrazów</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/VideoParser.py" line="256" />
        <source>Error Starting Processing</source>
        <translation>Błąd uruchamiania przetwarzania</translation>
    </message>
</context>
<context>
    <name>Viewer</name>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="14" />
        <source>Automated Drone Image Analysis Tool :: Viewer - Sponsored by TEXSAR</source>
        <translation>Automated Drone Image Analysis Tool :: Przeglądarka — sponsorowane przez TEXSAR</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="112" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="133" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="994" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="1165" />
        <source>TextLabel</source>
        <translation>TextLabel</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="161" />
        <source>View keyboard shortcuts and help</source>
        <translation>Wyświetl skróty klawiszowe i pomoc</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="199" />
        <source>Toggle the detection overlay on the image.
When enabled, shows processed image with detected objects highlighted.
When disabled, shows the original unprocessed image.
Use to compare original image with detection results.</source>
        <translation>Przełącz nakładkę detekcji na obrazie.
Gdy włączona, wyświetla przetworzony obraz z podświetlonymi wykrytymi obiektami.
Gdy wyłączona, wyświetla oryginalny, nieprzetworzony obraz.
Użyj do porównania oryginalnego obrazu z wynikami detekcji.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="460" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="205" />
        <source>Show Overlay</source>
        <translation>Pokaż nakładkę</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1302" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="225" />
        <source>Toggle Gallery Mode (G)
Shows all AOIs from all images in a grid view</source>
        <translation>Przełącz tryb galerii (G)
Pokazuje wszystkie AOI ze wszystkich obrazów w widoku siatki</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="255" />
        <source>Highlight Pixels of Interest(H)</source>
        <translation>Wyróżnij piksele zainteresowania (H)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="277" />
        <source>Show AOIs</source>
        <translation>Pokaż AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1322" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="328" />
        <source>Open Histogram</source>
        <translation>Otwórz histogram</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="344" />
        <source>Map with Image Locations (M)</source>
        <translation>Mapa z lokalizacjami zdjęć (M)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="360" />
        <source>North-Oriented View of Image (R)</source>
        <translation>Widok zdjęcia zorientowany na północ (R)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="376" />
        <source>Adjust Image (Ctrl+H)</source>
        <translation>Dopasuj obraz (Ctrl+H)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="379" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="407" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="430" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="449" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="485" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="529" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="566" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="608" />
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="392" />
        <source>adjustments.png</source>
        <translation>adjustments.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="404" />
        <source>Measure Distance (Ctrl+M)</source>
        <translation>Zmierz odległość (Ctrl+M)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="420" />
        <source>ruler.png</source>
        <translation>ruler.png</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="2091" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="427" />
        <source>Person Size Reference (Ctrl+P)</source>
        <translation>Wzorzec sylwetki osoby (Ctrl+P)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="299" />
        <source>Toggle the measurement ruler drawn over the selected AOI</source>
        <translation>Przełącz linijkę pomiarową na wybranym AOI</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="439" />
        <source>person.png</source>
        <translation>person.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="446" />
        <source>Toggle Grid Review Mode (S) — sweep the image cell by cell; Shift+S for grid settings</source>
        <translation>Przełącz tryb przeglądu siatki (S) — przeszukuj obraz komórka po komórce; Shift+S dla ustawień siatki</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="461" />
        <source>grid.png</source>
        <translation>grid.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="468" />
        <source>Toggle Magnifying Glass (Middle Mouse)</source>
        <translation>Przełącz lupę (środkowy przycisk myszy)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="498" />
        <source>magnify.png</source>
        <translation>magnify.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="512" />
        <source>Map Export (KML / CalTopo)</source>
        <translation>Eksport mapy (KML / CalTopo)</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="542" />
        <source>map.png</source>
        <translation>map.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="549" />
        <source>Generate PDF Report</source>
        <translation>Generuj raport PDF</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="579" />
        <source>pdf.png</source>
        <translation>pdf.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="591" />
        <source>Generate Zip Bundle</source>
        <translation>Generuj pakiet ZIP</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="621" />
        <source>zip.png</source>
        <translation>zip.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="646" />
        <source>Skip hidden images when navigating.
When enabled, Previous/Next buttons will skip over images marked as hidden.
Use to focus on images that haven't been reviewed or marked for exclusion.
Keyboard shortcut: H to hide/unhide current image</source>
        <translation>Pomiń ukryte obrazy podczas nawigacji.
Gdy włączone, przyciski Poprzedni/Następny będą pomijać obrazy oznaczone jako ukryte.
Służy do skupienia się na obrazach, które nie zostały jeszcze zweryfikowane lub wykluczone.
Skrót klawiszowy: H ukrywa/odkrywa bieżący obraz</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="652" />
        <source>Skip Hidden</source>
        <translation>Pomiń ukryte</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="691" />
        <source>Mark current image as hidden.
Hidden images can be excluded from reports, exports, and navigation.
Use to remove images with false positives or no relevant detections.
When "Skip Hidden" is enabled, hidden images are skipped during navigation.
Keyboard shortcut: H</source>
        <translation>Oznacz bieżący obraz jako ukryty.
Ukryte obrazy można wykluczyć z raportów, eksportów i nawigacji.
Użyj, aby usunąć obrazy z fałszywymi alarmami lub bez istotnych detekcji.
Gdy włączona jest opcja „Pomiń ukryte”, ukryte obrazy są pomijane podczas nawigacji.
Skrót klawiszowy: H</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="698" />
        <location filename="../resources/views/images/viewer/Viewer.ui" line="718" />
        <source>Hide Image</source>
        <translation>Ukryj obraz</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="710" />
        <source>Displays the name of the currently hidden image.
When an image is marked as hidden, its filename appears here.
Hidden images are excluded from navigation when "Skip Hidden" is enabled.</source>
        <translation>Wyświetla nazwę aktualnie ukrytego zdjęcia.
Gdy zdjęcie jest oznaczone jako ukryte, jego nazwa pojawia się tutaj.
Ukryte zdjęcia są pomijane w nawigacji, gdy włączona jest opcja "Pomijaj ukryte".</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="746" />
        <source>Jump directly to a specific image number.
Enter an image number and press Enter to navigate instantly.
Useful for reviewing specific images or returning to a noted location.</source>
        <translation>Przejdź bezpośrednio do określonego numeru zdjęcia.
Wpisz numer zdjęcia i naciśnij Enter, aby przejść natychmiast.
Przydatne do przeglądania konkretnych zdjęć lub powrotu do zanotowanego miejsca.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="751" />
        <source>Jump To:</source>
        <translation>Przejdź do:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="776" />
        <source>Enter an image number (1 to total) and press Enter.
Quickly navigate to any image in the analysis results.
Example: Type "25" and press Enter to jump to image #25</source>
        <translation>Wprowadź numer zdjęcia (od 1 do łącznej liczby) i naciśnij Enter.
Szybko przejdź do dowolnego zdjęcia w wynikach analizy.
Przykład: Wpisz "25" i naciśnij Enter, aby przejść do zdjęcia nr 25</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="790" />
        <source>Jump to a specific AOI by its run-wide number.
Enter an AOI number and press Enter to select and scroll to it.</source>
        <translation>Przejdź do konkretnego AOI według jego numeru z całej serii.
Wpisz numer AOI i naciśnij Enter, aby go zaznaczyć i przewinąć do niego.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="794" />
        <source>Go to AOI #:</source>
        <translation>Przejdź do AOI nr:</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="819" />
        <source>Enter an AOI number and press Enter.
Selects that AOI and scrolls it into view in the gallery or single-image list.</source>
        <translation>Wprowadź numer AOI i naciśnij Enter.
Zaznacza ten AOI i przewija widok w galerii lub na liście pojedynczego zdjęcia.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="832" />
        <source>Previous Image</source>
        <translation>Poprzedni obraz</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="839" />
        <source>previous.png</source>
        <translation>previous.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="854" />
        <source>Next Image</source>
        <translation>Następny obraz</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="861" />
        <source>next.png</source>
        <translation>next.png</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="1004" />
        <source>Filter AOIs by color and pixel area</source>
        <translation>Filtruj AOI według koloru i powierzchni w pikselach</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="1076" />
        <source>Sort By</source>
        <translation>Sortuj według</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="1088" />
        <source>Sort Areas of Interest (AOIs) in the list.
Choose how to order the detected objects:
• Pixel Area: Sort by size (largest to smallest)
• Distance: Sort by distance from image center or reference point
• Color: Group by similar colors
• Detection Order: Original order from analysis
Sorting helps prioritize review of larger or closer objects.</source>
        <translation>Sortuj Obszary zainteresowania (AOI) na liście.
Wybierz sposób uporządkowania wykrytych obiektów:
• Powierzchnia w pikselach: Sortuj według rozmiaru (od największego do najmniejszego)
• Odległość: Sortuj według odległości od środka obrazu lub punktu odniesienia
• Kolor: Grupuj według podobnych kolorów
• Kolejność detekcji: Pierwotna kolejność z analizy
Sortowanie pomaga ustalić priorytety weryfikacji większych lub bliższych obiektów.</translation>
    </message>
    <message>
        <location filename="../resources/views/images/viewer/Viewer.ui" line="1176" />
        <source>Open</source>
        <translation>Otwórz</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="134" />
        <source>Automated Drone Image Analysis Tool v{version} - Sponsored by TEXSAR</source>
        <translation>Automated Drone Image Analysis Tool v{version} — sponsorowane przez TEXSAR</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="146" />
        <source>Reading result file...</source>
        <translation>Odczytywanie pliku wyników...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="163" />
        <source>Checking image dimensions ({n} images)...</source>
        <translation>Sprawdzanie wymiarów zdjęć ({n} zdjęć)...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="173" />
        <source>Validating image paths...</source>
        <translation>Weryfikowanie ścieżek obrazów...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="180" />
        <source>Load Results Failed</source>
        <translation>Wczytywanie wyników nie powiodło się</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="182" />
        <source>Cannot load results without valid image and mask locations.

The viewer will now close.</source>
        <translation>Nie można wczytać wyników bez prawidłowych lokalizacji zdjęć i masek.

Przeglądarka zostanie teraz zamknięta.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="189" />
        <source>Scanning source folder for full flight...</source>
        <translation>Skanowanie folderu źródłowego pod kątem pełnego lotu...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="205" />
        <source>Initialising controllers...</source>
        <translation>Inicjalizacja kontrolerów...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="216" />
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1565" />
        <source>Skip Hidden ({count}) </source>
        <translation>Pomiń ukryte ({count}) </translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="248" />
        <source>Loading detection results from {n} images...</source>
        <translation>Wczytywanie wyników detekcji z {n} obrazów...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="287" />
        <source>Image metadata and information.
Click on GPS Coordinates to copy, share, or open in mapping applications.</source>
        <translation>Metadane i informacje o zdjęciu.
Kliknij współrzędne GPS, aby je skopiować, udostępnić lub otworzyć w aplikacji mapowej.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="327" />
        <source>Loading first image...</source>
        <translation>Wczytywanie pierwszego obrazu...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="342" />
        <source>Preparing thumbnails...</source>
        <translation>Przygotowywanie miniatur...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="678" />
        <source>No Dataset</source>
        <translation>Brak zbioru danych</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="679" />
        <source>No dataset is currently loaded.</source>
        <translation>Obecnie żaden zbiór danych nie jest załadowany.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="686" />
        <source>Generate Cache</source>
        <translation>Generuj pamięć podręczną</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="688" />
        <source>This will regenerate thumbnail and color caches for all AOIs in this dataset.

This may take a few minutes depending on the dataset size.

Continue?</source>
        <translation>Spowoduje to ponowne wygenerowanie pamięci podręcznej miniatur i kolorów dla wszystkich AOI w tym zestawie danych.

Może to potrwać kilka minut w zależności od rozmiaru zestawu danych.

Kontynuować?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="701" />
        <source>Initializing cache generation...</source>
        <translation>Inicjalizacja generowania pamięci podręcznej...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="702" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="707" />
        <source>Generating Cache</source>
        <translation>Generowanie pamięci podręcznej</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="744" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="745" />
        <source>Failed to start cache generation:
{error}</source>
        <translation>Nie udało się uruchomić generowania pamięci podręcznej:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="763" />
        <source>Cache Generated</source>
        <translation>Wygenerowano pamięć podręczną</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="765" />
        <source>Cache generation complete!

Processed {images} images with {aois} AOIs.

The viewer will now load thumbnails and colors much faster.</source>
        <translation>Generowanie pamięci podręcznej zakończone!

Przetworzono {images} zdjęć z {aois} AOI.

Przeglądarka będzie teraz znacznie szybciej ładować miniatury i kolory.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="796" />
        <source>Cache Generation Error</source>
        <translation>Błąd generowania pamięci podręcznej</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="798" />
        <source>An error occurred during cache generation:

{error}</source>
        <translation>Wystąpił błąd podczas generowania pamięci podręcznej:

{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="985" />
        <source>AOI Not Visible</source>
        <translation>AOI niewidoczny</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="987" />
        <source>The AOI at the cursor position cannot be selected because it is currently hidden due to active filters.

To select this AOI, please clear or adjust your filters.</source>
        <translation>AOI na pozycji kursora nie może zostać wybrany, ponieważ jest obecnie ukryty z powodu aktywnych filtrów.

Aby wybrać ten AOI, wyczyść lub dostosuj filtry.</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1181" />
        <source>Update Image Dimensions</source>
        <translation>Zaktualizuj wymiary obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1183" />
        <source>This dataset is missing image dimensions needed for heatmap filtering ({count} images).

Would you like to read dimensions from the image files and update the results file?</source>
        <translation>W tym zestawie danych brakuje wymiarów obrazów potrzebnych do filtrowania mapy ciepła ({count} obrazów).

Czy chcesz odczytać wymiary z plików obrazów i zaktualizować plik wyników?</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1222" />
        <source>Reading image dimensions ({done}/{total})...</source>
        <translation>Odczytywanie wymiarów obrazów ({done}/{total})...</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1313" />
        <source>Show Pixels of Interest (H or Ctrl+I)</source>
        <translation>Pokaż piksele zainteresowania (H lub Ctrl+I)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1328" />
        <source>Toggle AOI Circles</source>
        <translation>Przełącz okręgi AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1335" />
        <source>Toggle AOI Ruler</source>
        <translation>Przełącz linijkę AOI</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1751" />
        <source>Missing Dependency</source>
        <translation>Brakująca zależność</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1753" />
        <source>The qimage2ndarray module is required for the upscale feature.
Please install it using: pip install qimage2ndarray</source>
        <translation>Moduł qimage2ndarray jest wymagany do funkcji powiększania (upscale).
Zainstaluj go poleceniem: pip install qimage2ndarray</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1762" />
        <source>Upscale Error</source>
        <translation>Błąd powiększania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="1764" />
        <source>An error occurred while opening the upscale dialog:
{error}</source>
        <translation>Wystąpił błąd podczas otwierania okna skalowania:
{error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="2095" />
        <source>Person Size Reference is unavailable: no GSD for this image</source>
        <translation>Wzorzec sylwetki osoby jest niedostępny: brak rozdzielczości terenowej (GSD) dla tego obrazu</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="2192" />
        <source>Unknown Reviewer</source>
        <translation>Nieznany weryfikator</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/Viewer.py" line="2255" />
        <source>Loading gallery...</source>
        <translation>Wczytywanie galerii...</translation>
    </message>
</context>
<context>
    <name>WaldoClockCorrectionDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="77" />
        <source>WALDO Camera Clock Correction</source>
        <translation>Korekta zegara aparatu WALDO</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="99" />
        <source>The camera clock on these images appears to be misconfigured:</source>
        <translation>Zegar aparatu na tych zdjęciach wydaje się niepoprawnie skonfigurowany:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="108" />
        <source>ADIAT can stamp a corrected capture time into the image metadata. This is non-destructive: the original EXIF fields are not changed, and sun/shadow calculations will use the corrected time. Check the preview against when the flight actually flew - if it is off by 12 hours, adjust the clock face error.</source>
        <translation>ADIAT może zapisać skorygowany czas wykonania w metadanych zdjęcia. Działanie to nie niszczy danych: oryginalne pola EXIF nie ulegają zmianie, a obliczenia słońca/cienia będą korzystać ze skorygowanego czasu. Sprawdź podgląd względem rzeczywistego czasu lotu — jeśli różni się o 12 godzin, skoryguj błąd tarczy zegara.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="120" />
        <source> hours</source>
        <translation> godz.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="121" />
        <source>Clock face error to remove:</source>
        <translation>Błąd tarczy zegara do usunięcia:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="128" />
        <source>IANA time zone name (e.g. America/Los_Angeles) or a fixed UTC offset in hours (e.g. -7)</source>
        <translation>Nazwa strefy czasowej IANA (np. America/Los_Angeles) lub stałe przesunięcie UTC w godzinach (np. -7)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="130" />
        <source>True camera time zone:</source>
        <translation>Rzeczywista strefa czasowa kamery:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="139" />
        <source>Remember my choice for this folder</source>
        <translation>Zapamiętaj mój wybór dla tego folderu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="159" />
        <source>Apply Correction</source>
        <translation>Zastosuj korektę</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="163" />
        <source>Not Now</source>
        <translation>Nie teraz</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="166" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="170" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="231" />
        <source>Enter a valid time zone (IANA name or UTC offset in hours).</source>
        <translation>Wprowadź prawidłową strefę czasową (nazwa IANA lub przesunięcie UTC w godzinach).</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="239" />
        <source>{name}: camera says {before}  →  corrected {after}</source>
        <translation>{name}: aparat wskazuje {before}  →  skorygowano {after}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="245" />
        <source>Correction preview unavailable.</source>
        <translation>Podgląd korekcji niedostępny.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="272" />
        <source>Stamping corrected capture times...</source>
        <translation>Zapisywanie skorygowanego czasu wykonania zdjęć...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="292" />
        <source>Cancelling...</source>
        <translation>Anulowanie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="308" />
        <source>Corrected:        {n}</source>
        <translation>Skorygowane:      {n}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="309" />
        <source>Already corrected: {n}</source>
        <translation>Już skorygowane: {n}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="310" />
        <source>Errors:           {n}</source>
        <translation>Błędy:            {n}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoClockCorrectionDialog.py" line="313" />
        <source>Cancelled - remaining images are uncorrected.</source>
        <translation>Anulowano — pozostałe zdjęcia nie zostały skorygowane.</translation>
    </message>
</context>
<context>
    <name>WaldoPrePassDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="58" />
        <source>Preparing WALDO Images</source>
        <translation>Przygotowywanie obrazów WALDO</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="70" />
        <source>Synthesising WALDO metadata...</source>
        <translation>Syntetyzowanie metadanych WALDO...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="82" />
        <source>Initialising...</source>
        <translation>Inicjalizacja...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="93" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="96" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="146" />
        <source>WALDO Pre-Pass Complete</source>
        <translation>Wstępny przebieg WALDO ukończony</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="147" />
        <source>WALDO Pre-Pass Cancelled</source>
        <translation>Wstępny przebieg WALDO anulowany</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="154" />
        <source>Processed:        {n}</source>
        <translation>Przetworzono:     {n}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="155" />
        <source>Already up-to-date: {n}</source>
        <translation>Już aktualne: {n}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="156" />
        <source>Skipped (non-WALDO): {n}</source>
        <translation>Pominięto (spoza WALDO): {n}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="157" />
        <source>Errors:           {n}</source>
        <translation>Błędy:            {n}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="164" />
        <source>⚠ Metadata warnings:</source>
        <translation>⚠ Ostrzeżenia o metadanych:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="169" />
        <source>Per-image errors:</source>
        <translation>Błędy dla poszczególnych obrazów:</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="183" />
        <source>Cancelling...</source>
        <translation>Anulowanie...</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WaldoPrePassDialog.py" line="184" />
        <source>Cancellation requested...</source>
        <translation>Zażądano anulowania...</translation>
    </message>
</context>
<context>
    <name>WingtraDataDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="44" />
        <source>Wingtra Data Import</source>
        <translation>Import danych Wingtra</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="54" />
        <source>Import Summary</source>
        <translation>Podsumowanie importu</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="58" />
        <source>&lt;b&gt;Matched images:&lt;/b&gt; {matched}&lt;br&gt;&lt;b&gt;CSV entries without match:&lt;/b&gt; {unmatched_csv}&lt;br&gt;&lt;b&gt;Result images without CSV data:&lt;/b&gt; {unmatched_images}</source>
        <translation>&lt;b&gt;Dopasowane zdjęcia:&lt;/b&gt; {matched}&lt;br&gt;&lt;b&gt;Wpisy CSV bez dopasowania:&lt;/b&gt; {unmatched_csv}&lt;br&gt;&lt;b&gt;Zdjęcia wynikowe bez danych CSV:&lt;/b&gt; {unmatched_images}</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="73" />
        <source>Altitude &amp; GSD</source>
        <translation>Wysokość i GSD</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="78" />
        <source>&lt;b&gt;AGL computed from terrain:&lt;/b&gt; {agl_count} of {matched_count} images&lt;br&gt;&lt;br&gt;Per-image AGL is derived from the CSV altitude (ASL) minus terrain elevation at each GPS location. GSD will be calculated automatically using the camera sensor data and focal length.</source>
        <translation>&lt;b&gt;Wysokość AGL obliczona na podstawie terenu:&lt;/b&gt; {agl_count} z {matched_count} zdjęć&lt;br&gt;&lt;br&gt;Wysokość AGL dla każdego zdjęcia jest wyliczana z wysokości n.p.m. (ASL) z pliku CSV minus wysokość terenu w danej lokalizacji GPS. Wartość GSD zostanie obliczona automatycznie na podstawie danych matrycy kamery i ogniskowej.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="89" />
        <source>&lt;b&gt;Terrain data unavailable&lt;/b&gt; - AGL could not be computed.&lt;br&gt;&lt;br&gt;Orientation (yaw/pitch/roll) will still be applied from the CSV. GSD and altitude displays require terrain data or a manual altitude override (Shift+O) after import.</source>
        <translation>&lt;b&gt;Dane terenu są niedostępne&lt;/b&gt; — nie można obliczyć wysokości AGL.&lt;br&gt;&lt;br&gt;Orientacja (odchylenie/pochylenie/przechylenie) zostanie mimo to zastosowana z pliku CSV. Wyświetlanie GSD i wysokości wymaga danych terenu lub ręcznego nadpisania wysokości (Shift+O) po zaimportowaniu.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="106" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/WingtraDataDialog.py" line="110" />
        <source>Apply Wingtra Data</source>
        <translation>Zastosuj dane Wingtra</translation>
    </message>
</context>
<context>
    <name>ZipExportController</name>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/ZipExportController.py" line="130" />
        <source>Save Zip File</source>
        <translation>Zapisz plik ZIP</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/ZipExportController.py" line="132" />
        <source>Zip files (*.zip)</source>
        <translation>Pliki ZIP (*.zip)</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/ZipExportController.py" line="163" />
        <source>No images to export</source>
        <translation>Brak obrazów do wyeksportowania</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/ZipExportController.py" line="397" />
        <source>ZIP file created</source>
        <translation>Utworzono plik ZIP</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/ZipExportController.py" line="403" />
        <source>Failed to generate Zip file: {error}</source>
        <translation>Nie udało się wygenerować pliku ZIP: {error}</translation>
    </message>
    <message>
        <location filename="../app/core/controllers/images/viewer/exports/ZipExportController.py" line="424" />
        <source>Error</source>
        <translation>Błąd</translation>
    </message>
</context>
<context>
    <name>ZipExportDialog</name>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="18" />
        <source>ZIP Export Options</source>
        <translation>Opcje eksportu ZIP</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="26" />
        <source>Choose what to export:

- Native: Original images, TIFF masks, and XML (paths made portable).
- Augmented: What you see in the viewer (AOIs/POIs), keeps EXIF/XMP.</source>
        <translation>Wybierz format eksportu:

- Natywny: Oryginalne zdjęcia, maski TIFF i plik XML (ścieżki przenośne).
- Rozszerzony: Widok z przeglądarki (AOI/POI), z zachowaniem EXIF/XMP.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="34" />
        <source>Export Native data (original files + XML)</source>
        <translation>Eksportuj dane natywne (oryginalne pliki + XML)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="35" />
        <source>Export Augmented images (viewer overlays + metadata)</source>
        <translation>Eksportuj przetworzone zdjęcia (nakładki przeglądarki + metadane)</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="50" />
        <source>Include images without flagged AOIs</source>
        <translation>Dołącz zdjęcia bez oflagowanych AOI</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="53" />
        <source>When unchecked, only images with at least one flagged AOI will be exported.
When checked, all images will be exported regardless of flagged AOI status.</source>
        <translation>Gdy odznaczone, wyeksportowane zostaną tylko obrazy z co najmniej jednym oznaczonym AOI.
Gdy zaznaczone, wyeksportowane zostaną wszystkie obrazy bez względu na status oznaczenia AOI.</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="59" />
        <source>OK</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../app/core/views/images/viewer/dialogs/ZipExportDialog.py" line="60" />
        <source>Cancel</source>
        <translation>Anuluj</translation>
    </message>
</context>
</TS>