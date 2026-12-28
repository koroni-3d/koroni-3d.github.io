# Ζωή στην Κορώνη · Menschen, Sprache und Wetter

[Σχέδιο / Status #4](https://github.com/koroni-3d/koroni-3d.github.io/issues/4) · [Καταστήματα / Geschäfte](Betriebe.md) · [Κανόνες / Bauweise](Arbeitsregel.md)

**Προδιαγραφή, 29.12.2026 · Technischer Plan.** Die nachstehenden Zielwerte sind Prüfvorschläge. Es wurde kein Wetterdienst aktiviert und kein Sprachmodell heruntergeladen. Οι στόχοι δοκιμών δεν αποτελούν μετρημένη απόδοση. Δεν ενεργοποιήθηκε εξωτερική υπηρεσία.

## Πεζοί · Ein Gespräch am Ladentisch

**Πιλοτική σκηνή / Erster Versuch** · Ein Gast nähert sich einem nachgewiesenen Verkaufstresen. Eine zweite Person wartet, bis der Zugang frei ist. Die erste fragt nach einem Gegenstand. Die Bedienung dreht sich um, nimmt den Gegenstand und stellt ihn ab. Erst dann darf der Gast zugreifen. Geht jemand weg, wird der Weg freigegeben. Die Situation ist sichtbar als Simulation gekennzeichnet. Die Figuren stellen keine realen Betreiber dar.

Σε ελεγμένο πάγκο ένας επισκέπτης πλησιάζει και ο επόμενος περιμένει ώσπου να ελευθερωθεί η πρόσβαση. Ο πρώτος ζητά ένα αντικείμενο. Ο υπάλληλος στρέφεται, πιάνει το αντικείμενο και το ακουμπά. Μόνο τότε το παραλαμβάνει ο επισκέπτης. Αν κάποιος αποχωρήσει, η θέση ελευθερώνεται. Είναι προσομοίωση, χωρίς απομίμηση πραγματικού επαγγελματία.

| Μηχανισμός / Mechanismus | Δοκιμή / Abnahme |
|---|---|
| Διαδρομή / Weg | Πεζοί και κάμερα μοιράζονται το ίδιο δάπεδο. Einheitliche begehbare Flächen mit Gefälle, Stufen, Bordsteinen und Engstellen. Zwei Gegenläufer müssen ausweichen oder warten. |
| Σκελετός / Körper | Πέλματα στο έδαφος, όρια άρθρωσης, βλέμμα και στροφή πριν από την κίνηση. Füße auf dem Boden, keine verdrehten Gelenke. Bei zu großer Distanz zuerst herantreten. |
| Αντικείμενο / Gegenstand | Κάθε στιγμή υπάρχει το πολύ ένας κάτοχος. Höchstens eine Hand oder Ablage hat die Kontrolle. Ablegen, Abbruch, aus dem Blick gehen und Neuladen geben die Reservierung frei. |
| Φυσική / Physik | Σταθερό χρονικό βήμα, βαρύτητα, τριβή, μάζα και έλεγχος γρήγορων κινήσεων. Feste Simulationsschritte, nachvollziehbare Massen und Reibung, Bewegung zwischen zwei Zeitschritten auf Kollision prüfen. |
| Αλληλεπίδραση / Dialog | Σειρά ομιλίας, χειρονομία, διακοπή και αποχώρηση. Niemand redet durch Wände oder setzt ein Gespräch mit einem verschwundenen Teilnehmer fort. |
| Απόδειξη / Nachweis | 100 επαναλήψεις σε 15, 30 και 60 καρέ ανά δευτερόλεπτο με καταγεγραμμένο αρχικό σπόρο. Pro Bildrate 100 reproduzierbare Abläufe. Keine Doppelübergabe, verlorenen Objekte, dauerhaften Sperren oder Durchdringungen. |

Für historische Besuche nur belegte Kleidung, Tätigkeiten, Geräte und Nutzungen. Frei erfundene Alltagsszenen dürfen keine historischen Personen, Ereignisse oder Zitate vortäuschen. Die Szene ist unabhängig von der Anzahl sichtbarer Figuren sicher begehbar.

Σε ιστορικές φάσεις χρησιμοποιούμε τεκμηριωμένο ρουχισμό, δραστηριότητες και αντικείμενα. Η προσομοίωση δεν αποδίδει ανύπαρκτες πράξεις ή λόγια σε ιστορικά πρόσωπα. Η μείωση του πλήθους δεν αλλάζει τη βατότητα.

## Συζήτηση χωρίς κλειδί · Gespräche ohne API-Schlüssel

1. **Τοπικές απαντήσεις / Sofort nutzbarer Ansatz.** Greek-first mit Deutsch. Eingabe vereinheitlichen, Akzente und Namensvarianten erkennen. Suche in freigegebenen Datensätzen des gewählten Orts und Jahres. Antwort aus kurzen redigierten Texten mit Quellenlink, Datum und sicherer Rückfrage. Alle Funktionen bleiben lokal. Keine Anmeldung, keine Schlüssel, keine Chatprotokolle. Beispiel bei unbekannter Öffnungszeit »Δεν έχω επιβεβαιωμένο ωράριο για σήμερα.« / „Für heute liegt mir keine bestätigte Öffnungszeit vor.“
2. **Ήχος / Sprache.** Texteingabe und Untertitel immer verfügbar. Sprachausgabe nur mit geeigneter Geräte-Stimme. Mikrofon nur nach bewusster Aktion und Einwilligung. Für die Spracherkennung nachweislich lokale Verarbeitung verlangen. Fehlt das griechische Sprachpaket, auf Text zurückfallen. Laut [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API) können Browser Aufnahmen an Server senden.
3. **Προαιρετικό γλωσσικό μοντέλο / Optionales kleines Modell.** Einen getrennten lokalen Test mit [Transformers.js](https://huggingface.co/docs/transformers.js/en/index) und einem geprüften, lizenzkompatiblen Modell in einem Web Worker vorbereiten. WebGPU nur bei freier Kapazität. Rechenzeit und Speicher mit der gleichzeitigen 3D-Szene messen. Nur Umformulieren belegter Texte zulassen. Preise, Zeiten, Zitate, historische Angaben und Bestätigungen direkt aus Daten ausgeben. Keine externe Modell-URL oder API als stillen Ersatz verwenden.
4. **Έλεγχος / Testkorpus.** Je 30 Fragen in Griechisch und Deutsch zu Wegen, Jahren, Geschäften, Umzügen, unbekannten Informationen und missbräuchlichen Eingaben. Vergleich mit erwarteter Quelle und gültigem Datum. Keine erfundenen Geschäfte, Bestellungen oder Aussagen. Lokale Suche im 95. Perzentil unter 250 ms. Optionales Modell erst bei brauchbarer Sprachqualität und sichtbarer erster Antwort in höchstens zwei Sekunden im warmen Zustand erwägen. Kalten Download und Start separat messen.

Στην πρώτη φάση ο επισκέπτης γράφει ελεύθερα ή επιλέγει θέμα. Το σύστημα βρίσκει εγκεκριμένες απαντήσεις ανά τόπο και έτος, με πηγή και ημερομηνία. Αγνοεί τόνους κατά την αναζήτηση. Δεν καταγράφει συνομιλίες. Αν δεν ξέρει, το λέει. Οι διάλογοι λειτουργούν χωρίς εγγραφή ή κλειδί. Η εκφώνηση είναι προαιρετική. Το μικρόφωνο λειτουργεί μόνο κατόπιν συναίνεσης και εφόσον η αναγνώριση γίνεται αποδεδειγμένα στη συσκευή.

Προαιρετικό μικρό μοντέλο μπορεί να αναδιατυπώνει τεκμηριωμένο κείμενο σε ξεχωριστή διεργασία. Δεν επινοεί γεγονότα και δεν εκτελεί συναλλαγές. Έλεγχος με 30 ερωτήσεις ανά γλώσσα σε κινητό και GEEKOM, μαζί με την περιήγηση. Στόχος τοπικής αναζήτησης κάτω από 250 ms στο 95ο εκατοστημόριο. Για το μοντέλο, πρώτη ορατή απάντηση εντός δύο δευτερολέπτων μετά την προθέρμανση. Καταγράφουμε χωριστά την αρχική λήψη και την εκκίνηση.

**Όριο μεγέθους / Platzbedarf.** Der öffentliche Git-Baum von [08](https://github.com/koroni-3d/koroni-3d.github.io/tree/8902ad830b30e236592ff5fda92afda15843814e) enthielt 1 123 Dateien mit 404 752 232 Bytes. Das ist die Summe im Quellbaum, kein Messwert für den Seitenaufruf. [Qwen3‑0.6B](https://huggingface.co/Qwen/Qwen3-0.6B) ist ein Kandidat unter Apache‑2.0. Die Datei `model_q4f16.onnx` der [Community-Konvertierung](https://huggingface.co/api/models/onnx-community/Qwen3-0.6B-ONNX/tree/main/onnx) hat allein 569 789 750 Bytes. Zusammen 974 541 982 Bytes vor weiterer Ausstattung. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) begrenzt die veröffentlichte Website auf 1 GB. Kein Modell in das Startpaket oder unkontrolliert auf Pages legen. Ein kostenloser, anonymer, dauerhaft verfügbarer Fremddienst mit garantierter Kostenfreiheit ist nicht belegt.

Ο δημόσιος κλάδος περιείχε περίπου 405 MB αρχείων, όχι ανά επίσκεψη. Μία υποψήφια έκδοση ONNX απαιτεί περίπου 570 MB μόνο για το μοντέλο. Το όριο του GitHub Pages είναι 1 GB. Δεν ενσωματώνουμε βάρη στην αρχική φόρτωση. Δεν θεωρούμε δεδομένη τη διαθεσιμότητα δωρεάν εξωτερικής υπηρεσίας. Η ποιότητα των ελληνικών και η απόδοση στη συσκευή παραμένουν προς δοκιμή.

## Φως και ώρα · Tageslicht und Uhr

- **Σήμερα / Heute** · UTC als gemeinsame Zeitbasis, [Europe/Athens](https://www.iana.org/time-zones) für die Anzeige. Kirchturmuhr und Glocke folgen in 08 bereits der Gerätezeit in Griechenland. Lichtstimmungen sind eigene Vorgaben. Sonnenhöhe, Azimut und Dämmerung an den Koordinaten und dem echten Datum berechnen. Die Sonne bleibt bei der Umstellung der Uhr kontinuierlich. Falsche Gerätezeit als Grenze ausweisen.
- **Ιστορική επίσκεψη / Historischer Besuch** · Η λήψη κρατά το δικό της φως. Καμία σημερινή πρόγνωση στο παρελθόν. Kamera und Belichtung für Fotoprüfungen einfrieren. Datumsspezifische Beleuchtung nur nach Beleg. Kein aktuelles Wetter in alten Epochen.
- **Λάμπες / Leuchten** · Μία θέση ανά φωτιστικό, τεκμήριο ημέρας και νύχτας, ιστός, ύψος, κατεύθυνση, χρώμα, ημερομηνία. Standorte mit Tag- und Nachtaufnahme verifizieren. Vorhandensein einer Lampe und Betriebszeit getrennt prüfen. Kein Licht durch Wände. Sommer- und Wintersonnenwende, beide Zeitumstellungen, Mitternacht und Wiederaufnahme aus einem Hintergrundtab testen. Die Uhr darf beim Zurückkehren keine versäumten Schläge nachholen.

## Καιρός, νερό και θάλασσα · Wetter, Regen und Meer

| Πηγή / Quelle | Απόφαση / Entscheidung |
|---|---|
| [MET Norway · FAQ](https://api.met.no/doc/FAQ) · [Bedingungen](https://api.met.no/doc/TermsOfService) · [Locationforecast](https://api.met.no/weatherapi/locationforecast/2.0/documentation) | Υποψήφια δωρεάν πρόγνωση με αναφορά προέλευσης CC BY 4.0. Für die Wettervorhersage ohne bezahlten Tarif grundsätzlich auch bei kommerzieller Verwendung prüfbar. Vor Aktivierung müssen Verantwortliche die Bedingungen lesen und akzeptieren. Identifikation, Datenschutz, Cache und Abrufgrenzen einhalten. Bei weltweiten Punkten identische Anfragen höchstens alle drei Stunden. Für die statische Website fehlen ein bestätigter zulässiger Zugriffsweg und ein kostenfreier gemeinsamer Zwischenspeicher. |
| [MET Oceanforecast](https://api.met.no/weatherapi/oceanforecast/2.0/documentation) | Βορειοδυτική Ευρώπη. Keine Basis für Messinien. |
| [Open-Meteo](https://open-meteo.com/en/terms) · [Wetter](https://open-meteo.com/en/docs) · [Meer](https://open-meteo.com/en/docs/marine-weather-api) | Δωρεάν υπηρεσία μόνο για επιλέξιμη μη εμπορική χρήση. Nur bei eindeutig zulässiger nichtkommerzieller Nutzung und eingehaltenen Grenzen erproben. Bei Werbung oder Geschäftsförderung nicht kostenfrei voraussetzen. |
| Τοπική λειτουργία / Lokal | Χωρίς κατάλληλη πηγή εμφανίζεται «Προσομοίωση καιρού». Ohne zulässige aktuelle Quelle nur eindeutig bezeichnetes Simulationswetter und auf Wunsch letzter Datenstand samt Alter. |

Στην επίσκεψη «Σήμερα» μετατρέπουμε μία χρονική στιγμή UTC σε ώρα Ελλάδας και υπολογίζουμε τον ήλιο στη θέση της Κορώνης. Η ώρα συσκευής μπορεί να είναι λάθος. Ο έλεγχος περιλαμβάνει θερινή και χειμερινή ώρα, ηλιοστάσια και επάνοδο από αδρανή καρτέλα. Δεν προσθέτουμε φωτιστικά από αισθητική επιλογή.

Για τον καιρό εξετάζουμε πρώτα τα δεδομένα MET Norway με αναφορά πηγής, όρους που αποδέχεται ο υπεύθυνος, ασφαλή προσωρινή αποθήκευση και αναγνωρίσιμο πελάτη. Τα όρια αφορούν ολόκληρη την εφαρμογή. Δεν υλοποιούμε ανεξέλεγκτες κλήσεις ανά επισκέπτη. Το Oceanforecast δεν καλύπτει την Κορώνη. Για Open-Meteo απαιτείται επιβεβαιωμένη μη εμπορική χρήση πριν από δωρεάν πρόσβαση.

1. **Πρόγνωση ή μέτρηση / Messung oder Prognose.** Quelle, Koordinaten des Ortes, Rasterpunkt, Entfernung zur Küste, Modelllauf, Gültigkeitsintervall, Zeitpunkt des Abrufs und Unsicherheit speichern. Keine Besucherkoordinate übertragen. Αποθηκεύουμε πηγή, θέση Κορώνης, χρόνο πρόγνωσης, περίοδο ισχύος και χρόνο λήψης. Ποτέ θέση επισκέπτη. Nach Ablauf, fehlendem Wert, Zeitfehler, HTTP 429 oder Netzfehler den Live-Hinweis entfernen. Ein Wettermodell ersetzt keine Messstation am Kai.
2. **Απορροή / Abfluss.** Regenmenge durch die Intervalllänge teilen. 1 mm auf 1 m² entspricht 1 Liter. Ein synthetischer Test mit 10 mm auf 100 m² liefert 1 000 Liter vor Abzug der Verluste. Wasserbilanz aus Zufluss, Speicher, Versickerung, Verdunstung und Abfluss prüfen. Κατεύθυνση ροής από την κλίση, με ρείθρα, στέγες, υδρορροές, σκαλοπάτια και φρεάτια μόνο όπου τεκμηριώνονται. Wasser darf nicht bergauf laufen oder geschlossene Mauern durchqueren. Unbelegte Abläufe offenlassen.
3. **Λιμάνι / Hafen.** Κυματισμός, άνεμος και στάθμη νερού είναι χωριστά δεδομένα. Position des Meeresrasters, Richtungskonvention, Zeitraum, Pegelnull, Abschirmung durch die Mole, Auftrieb, Leinenlänge und Pierkontakte prüfen. Keine offene See unverändert auf den Hafen übertragen. Χωρίς μετρήσεις στο λιμάνι η απόδοση παραμένει προσομοίωση. Keine Navigationsauskunft.
4. **Συνέπεια / Zusammenspiel.** Ein gemeinsames Feld für Windrichtung, Wasser, Regen, Flaggen, Bäume, Planen und Kleidung. Personen suchen nur erreichbaren Schutz. Δοκιμές άπνοιας, ριπών, βροχής, διακοπής δεδομένων και στεγνώματος. Windstille, Böen, Trockenphase, Starkregen, Unterbrechung und allmähliches Abtrocknen testen. Wellen oder Menschen dürfen nicht springen, wenn der Datenstand wechselt.

## Απόδοση και πρόσβαση · Geräte

Γειτονιές φορτώνονται τμηματικά. Αρχικός στόχος 30 καρέ ανά δευτερόλεπτο στο πραγματικό κινητό και GEEKOM μετά την προθέρμανση. Ελέγχουμε και μνήμη, χρόνο λήψης και απώλεια περιβάλλοντος WebGL. Χειρισμός με αφή και πλήκτρα, υπότιτλοι, μειωμένη κίνηση, σίγαση και εναλλακτική ξενάγηση.

Pro Viertel laden, geprüfte Detailstufen, komprimierte Texturen und wiederverwendbare Materialien. Budget anhand realer Zielgeräte festlegen. Vorschlag nach Warmlauf mindestens 30 Bilder/s, 95 % der Bildzeiten unter 33,4 ms. Speicher, Download, Pause, lokaler Ausfall des 3D-Kontexts und Wiederaufnahme testen. Griechisch als Standard, Deutsch wählbar. Ton freischalten, sobald der Browser es nach Nutzeraktion erlaubt. Untertitel, Stummschaltung, reduzierte Bewegung, Tastatur, Touch und alternative Ansichten für Treppen. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) als Prüfreferenz.
