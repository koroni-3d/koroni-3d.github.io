# K09-003 · Πότε εμφανίζεται ένα κτίριο / Wann erscheint ein Gebäude?

[Σχέδιο 09 / Plan 09](../README.md) · [Διαδρομές / Ausgabewege](Wege.md) · [Δύο περιγράμματα / Zwei Fälle](Faelle.md) · [Ανεξάρτητος έλεγχος / Gegenprobe](Kontrolle.md)

**Έκδοση / Version 08 · 29.12.2026 · Europe/Athens**

`8902ad830b30e236592ff5fda92afda15843814e`

**Το περίγραμμα στον χάρτη δεν αρκεί για να προβλέψουμε τι θα δει ο επισκέπτης.** Στον Άγιο Νικόλαο η 08 παραλείπει ένα περίγραμμα και κατασκευάζει χωριστά τον ναό. Στην πλατεία αλλάζει την πίσω πλευρά ενός κτιρίου. Εκεί μπορεί να εμποδίζει τη διέλευση ένα άλλο κτίριο της προκυμαίας. Ο χάρτης και οι αποθηκευμένες εικόνες ακολουθούν χωριστές διαδικασίες.

**Der Kartenumriss allein sagt noch nicht, was im Rundgang erscheint.** Bei Άγιος Νικόλαος lässt die 08 ein Haus weg und baut die Kirche separat. Am Platz verändert sie die Rückseite eines Hauses. Dort kann ein anderes Gebäude am Kai weiterhin den Weg versperren. Karte und gespeicherte Bilder entstehen auf eigenen Wegen.

## 16 σκηνές / 16 Varianten

Οι 15 χρονικές επιλογές και η προαιρετική λαϊκή αγορά της σημερινής σκηνής δίνουν 16 κλειδιά διαδρομών. Το `market` δηλώνει εδώ τη λαϊκή. Υπάρχει επίσης ομώνυμη θέση της κάμερας. Die 15 Zeitwerte und der optionale Sonntagsmarkt ergeben 16 Schlüssel im Wegenetz. Die Variante `market` verwendet das Besuchsdatum `now`. Es gibt außerdem ein gleichnamiges Kameraziel.

| Κλειδί / Schlüssel | Χρόνος / Zeit | Σχέδιο / Plan | A | H | S | K | L | Z | V | Netz / Δίκτυο |
|---|---|---|---|---|---|---|---|---|---|---|
| `asine` | 5ος αι. π.Χ. / 5. Jh. v. Chr. | asine | 0 | 77 | 2818 | 17 | 11 | 10 | 7 | ✓ |
| `roman` | 2ος αι. μ.Χ. / 2. Jh. n. Chr. | roman | 0 | 118 | 2918 | 21 | 16 | 13 | 10 | ✓ |
| `byz` | περ. / ca. 1150 | byz | 0 | 24 | 2770 | 13 | 8 | 7 | 4 | ✓ |
| `mar` | περ. / ca. 1350 | mar | 60 | 47 | 2853 | 13 | 8 | 7 | 2 | ✓ |
| `ven` | περ. / ca. 1690 | ven | 77 | 48 | 3077 | 54 | 43 | 42 | 5 | dimin |
| `ott` | περ. / ca. 1750 | ott | 110 | 60 | 3113 | 65 | 54 | 53 | 17 | dimin |
| `letter` | Ιούνιος / Juni 1797 | ott | 110 | 60 | 3113 | 69 | 57 | 55 | 4 | dimin |
| `exp` | Μάιος / Mai 1829 | mor | 48 | 70 | 5312 | 68 | 56 | 53 | 7 | dimin |
| `mor` | 1835 | mor | 136 | 70 | 3503 | 91 | 81 | 79 | 48 | dimin |
| `port` | Αύγουστος / August 1898 | port | 243 | – | 4932 | 93 | 80 | 79 | 20 | dimin |
| `post` | περ. / ca. 1935–1938 | post | 291 | – | 5255 | 115 | 102 | 101 | 24 | ✓ |
| `sixty` | 23.10.1969 | sixty | 410 | – | 4811 | 100 | 87 | 85 | 15 | ✓ |
| `fire` | τέλη / Ende 2012 | now | 610 | – | 7365 | 188 | 171 | 163 | 9 | ✓ |
| `rest` | Αύγουστος / August 2017 | now | 610 | – | 7682 | 205 | 187 | 180 | 12 | ✓ |
| `now` | σήμερα / heute | now | 610 | – | 7670 | 267 | 265 | 237 | 248 | ✓ |
| `market` | λαϊκή / Sonntagsmarkt 2024 | now | 610 | – | 7714 | 267 | 265 | 241 | 248 | ✓ |

| Μέτρηση | Was gezählt wurde | Τι μετρήθηκε |
|---|---|---|
| A | reguläre Hausaufrufe aus der Karte, einschließlich einzelner Sonderfassaden | συνήθεις κλήσεις κατασκευής σπιτιών από τον χάρτη, μαζί με ειδικές όψεις |
| H | interner Zähler der historischen Siedlung, Strich bei inaktivem Verfahren | εσωτερικός μετρητής ιστορικού οικισμού, παύλα όταν δεν λειτουργεί |
| S | verbleibende Sperren der ganzen Welt, auch Bäume und Ausstattung | εμπόδια που παραμένουν στη σκηνή, μαζί με δέντρα και εξοπλισμό |
| K | auswählbare Kamerapositionen mit berechnetem Standort, auch Luftbilder | επιλέξιμες θέσεις κάμερας με υπολογισμένες συντεταγμένες, μαζί με τις εναέριες |
| L | Stellen mit gültigem Direktlink für das Besuchsdatum | θέσεις με έγκυρο σύνδεσμο για τη συγκεκριμένη επίσκεψη |
| Z | eingetragene Ziele zu Fuß ohne Hilfsknoten | καταχωρισμένοι πεζοί προορισμοί χωρίς ενδιάμεσους κόμβους |
| V | gespeicherte Modellansichten der Galerie je Besuchsdatum | αποθηκευμένες εικόνες του μοντέλου ανά χρονολογική επιλογή |

**Deutsch.** Die Zähler beschreiben verschiedene Arbeitsschritte. Sie dürfen nicht zu einer Gebäudezahl addiert werden. Die beiden letzten Zeilen teilen sich die gleichen 248 Galeriebilder einschließlich vier Marktansichten. Insgesamt sind 432 Bildschlüssel und 31 getrennte Panoramen zugeordnet. Beim Markt kommen 44 Sperren, 26 Gruppen von Dreiecken und vier Fußziele hinzu. Die separate 360°-Ausgabe enthält nur 26 der 31 Panoramakennungen. Bei `dimin` zeigt sie einen anderen Innenraum als die Webausgabe. Der [Bildvergleich](Kontrolle.md) belegt die Abweichung.

**Ελληνικά.** Οι στήλες αφορούν διαφορετικά στάδια και δεν αθροίζονται για καταμέτρηση κτιρίων. Οι δύο τελευταίες γραμμές μοιράζονται τις ίδιες 248 εικόνες, μεταξύ τους τέσσερις της λαϊκής. Συνολικά αντιστοιχίστηκαν 432 κωδικοί εικόνων και 31 χωριστά πανοράματα. Η λαϊκή προσθέτει 44 εμπόδια, 26 ομάδες τριγώνων και τέσσερις πεζούς προορισμούς. Η αυτοτελής έκδοση 360° περιέχει μόνο 26 από τους 31 κωδικούς πανοραμάτων. Στο `dimin` δείχνει διαφορετική διαμόρφωση του εσωτερικού από την έκδοση ιστού. Η [σύγκριση των εικόνων](Kontrolle.md) τεκμηριώνει τη διαφορά.

## Τι έδειξε η δοκιμή / Was der Test ergab

**Deutsch.** Für jeden Schlüssel sollten sich die Welt, die Kamerastandorte und das Wegenetz aufbauen lassen. Zwei lokale Durchläufe unter Linux x86-64 mit Node.js 24.22.3 und Three.js 0.187.0 lieferten in allen 16 Varianten übereinstimmende Zahlen für Sperren, Bodenflächen und Geometriegruppen. Jede ausgewählte Kamera erhielt eine Position. Die letzte Spalte prüft ausschließlich den Aufbau des Grundnetzes.

- **✓** Das Netz ließ sich aufbauen. Das belegt weder sämtliche Verbindungen noch die Übernahme der ergänzenden Querverbindungen. Bei `post` und `sixty` weichen die Knotenzahlen ab. Bei `asine`, `roman`, `byz` und `mar` stimmt die Zahl, aber der Prüfwert der Positionen weicht ab. Die [Paketprüfung](Kontrolle.md) weist die Übernahme der Querverbindungen gesondert aus.
- **dimin** In sechs Varianten fand die 08 keinen Anschluss für den Zugang zum Innenziel von Agios Dimitrios. Der Netzaufbau brach ab. Die Kamera kann das Ziel trotzdem anspringen. Auch kurze direkte Wege können weiter funktionieren.
- **Prüfgrenze.** Die [Ausgabewege](Wege.md) trennen Programmbefund, Messung vor der Bildausgabe und gespeicherte Medien. Die [Gegenprobe](Kontrolle.md) behandelt das gebaute Paket. Dieser Bericht erteilt keine Gebäudefreigabe und ändert die 08 nicht.

**Ελληνικά.** Για κάθε κλειδί ελέγξαμε αν δημιουργούνται η σκηνή, οι θέσεις κάμερας και το δίκτυο διαδρομών. Δύο τοπικές εκτελέσεις σε Linux x86-64 με Node.js 24.22.3 και Three.js 0.187.0 έδωσαν και στις 16 περιπτώσεις ίδιους αριθμούς εμποδίων, δαπέδων και ομάδων γεωμετρίας. Υπολογίστηκαν όλες οι επιλεγμένες θέσεις κάμερας. Η τελευταία στήλη αφορά μόνο τη δημιουργία του βασικού δικτύου.

- **✓** Το δίκτυο δημιουργήθηκε. Αυτό δεν επιβεβαιώνει κάθε διαδρομή ή την ένταξη των πρόσθετων συνδέσεων. Στις `post` και `sixty` διαφέρει ο αριθμός κόμβων. Στις `asine`, `roman`, `byz` και `mar` συμφωνεί το πλήθος αλλά διαφέρει το άθροισμα ελέγχου των θέσεων. Ο [έλεγχος του πακέτου](Kontrolle.md) καταγράφει χωριστά ποιες συνδέσεις εφαρμόζονται.
- **dimin** Σε έξι περιπτώσεις η 08 δεν βρήκε σύνδεση προς το εσωτερικό του Αγίου Δημητρίου. Η δημιουργία του δικτύου σταμάτησε. Η κάμερα μπορεί να μεταβεί απευθείας στη θέση. Σύντομες απευθείας διαδρομές μπορούν επίσης να λειτουργούν.
- **Όρια.** Οι [διαδρομές παραγωγής](Wege.md) διακρίνουν ευρήματα κώδικα, μετρήσεις πριν από την απεικόνιση και αποθηκευμένα μέσα. Ο [δεύτερος έλεγχος](Kontrolle.md) καλύπτει το έτοιμο πακέτο. Η έκθεση δεν εγκρίνει κανένα κτίριο και δεν αλλάζει την 08.

[Πηγές χαρτών και άδειες / Kartenquellen und Lizenzen](../daten/README.md) · [Ανάθεση / Auftrag](../Aufgaben.md#k09-003) · [Σύστημα αναφοράς / Raumbezug](../K09-001.md)
