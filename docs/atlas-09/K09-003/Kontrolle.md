# K09-003 · Ανεξάρτητος έλεγχος / Unabhängige Kontrolle

[16 σκηνές / Übersicht](README.md) · [Διαδρομές / Ausgabewege](Wege.md) · [Περιγράμματα / Umrisse](Faelle.md) · [Πρόοδος / Status #6](https://github.com/koroni-3d/koroni-3d.github.io/issues/6)

**29.12.2026 · Europe/Athens** · [Δημόσια έκδοση 08 / Öffentlicher Programmstand 08](https://github.com/koroni-3d/koroni-3d.github.io/commit/8902ad830b30e236592ff5fda92afda15843814e)

**Η αυτόματη πορεία προς τη δεύτερη στάση αποτυγχάνει σε έξι ιστορικές σκηνές.** Το σφάλμα εμφανίζεται κατά τη σύνδεση του κλάδου `dimin` στον Άγιο Δημήτριο. Η εντολή για μετάβαση μπορεί να αποτύχει ακόμη κι όταν ο προορισμός βρίσκεται έξω από τον ναό. Στη σημερινή σκηνή η πρώτη διαδρομή υπολογίζεται και με την αγορά και χωρίς αυτήν.

**In sechs historischen Szenen scheitert die automatische Route zum zweiten Halt.** Der Aufbau des Wegenetzes bricht beim Seitenweg `dimin` an Agios Dimitrios ab. Das kann auch Ziele vor der Kirche betreffen. Für die Gegenwart lässt sich die erste Strecke mit und ohne Markt berechnen.

## 1 · Διαδρομή ανά σκηνή / Route je Szene

Ζητήθηκε ο υπολογισμός της πορείας από την πρώτη στη δεύτερη στάση και ο έλεγχος του δικτύου για κάθε σκηνή. Μήκος σε μέτρα του μοντέλου. Η τελευταία στήλη δείχνει πόσες από τις προετοιμασμένες πρόσθετες συνδέσεις δέχτηκε η εφαρμογή. Η παύλα σημαίνει ότι ο έλεγχος των συνδέσεων δεν εκτελέστηκε.

Je Szene wurden die Wegberechnung zwischen den ersten beiden Stationskameras und der Aufbau des Netzes aufgerufen. Längen in Modellmetern. Die letzte Spalte zählt die vom Programm angenommenen vorbereiteten Querverbindungen. Der Strich kennzeichnet einen Abbruch vor dieser Prüfung.

| Σκηνή / Szene | Αφετηρία → Στάση / Start → Halt | Πορεία / Route | Κόμβοι / Netzknoten | Πρόσθετες / Zusätze |
|---|---|---:|---:|---:|
| `asine` | `asine` → `dim` | 152,747 m | 1056 | 0 / 34 |
| `roman` | `asine` → `dim` | 152,747 m | 1133 | 0 / 38 |
| `byz` | `strand` → `dim` | 152,747 m | 1063 | 0 / 39 |
| `mar` | `strand` → `dimdoor` | 148,753 m | 1058 | 0 / 28 |
| `ven` | `strand` → `dimdoor` | `dimin` | – | – |
| `ott` | `strand` → `dimdoor` | `dimin` | – | – |
| `letter` | `strand` → `dimdoor` | `dimin` | – | – |
| `exp` | `strand` → `dimdoor` | `dimin` | – | – |
| `mor` | `strand` → `dimdoor` | `dimin` | – | – |
| `port` | `quay1898` → `dim` | `dimin` | – | – |
| `post` | `quay1898` → `dim` | 340,507 m | 3238 | 0 / 60 |
| `sixty` | `october` → `dim` | 178,950 m | 3364 | 0 / 54 |
| `fire` | `start` → `dim` | 172,524 m | 4255 | 52 / 52 |
| `rest` | `start` → `dim` | 172,524 m | 4698 | 55 / 55 |
| `now` | `start` → `dim` | 161,365 m | 5093 | 60 / 60 |
| `market` | `start` → `dim` | 161,365 m | 5085 | 57 / 57 |

**Πού διακόπτεται η σύνδεση.** Ο έλεγχος βρήκε πέντε γειτονικούς κόμβους σε ακτίνα 2,4 m για κάθε αποτυχημένη σύνδεση. Κανένας δεν ικανοποίησε τα κριτήρια ταύτισης ή αμφίδρομης κίνησης. Στις `ven`, `ott`, `letter`, `exp` και `mor` το σημείο διακλάδωσης βρίσκεται 0,409 m πάνω από το δάπεδο της σκηνής. Στην `port` η διαφορά είναι 0,479 m. Οι διαφορές αφορούν συντεταγμένες του προγράμματος.

**Wo der Anschluss scheitert.** Der Verzweigungspunkt liegt in den fünf Szenen von `ven` bis `mor` bei 5,349 m, der dort berechnete Boden bei 4,940 m. In `port` stehen 5,335 m dem Boden bei 4,856 m gegenüber. In allen sechs Fällen fand das Programm fünf Nachbarknoten innerhalb von 2,4 m. Keiner stimmte hinreichend überein oder bestand die Bewegungsprobe in beiden Richtungen. Der Befund betrifft die Höhendaten im Modell. Die passende historische Höhe muss separat belegt werden.

**Πρόσθετες συνδέσεις.** Το `dimin` διακόπτει τη διαδικασία πριν ελεγχθούν οι πρόσθετες συνδέσεις. Στις `asine`, `roman`, `byz` και `mar` το πλήθος κόμβων ταιριάζει, αλλά ο έλεγχος των συντεταγμένων αποτυγχάνει. Στις `post` και `sixty` διαφέρει και το πλήθος τους. Οι βασικές διαδρομές αυτών των έξι σκηνών μπορούν να λειτουργήσουν χωρίς τις πρόσθετες συνδέσεις.

**Querverbindungen.** Der Abbruch bei `dimin` erfolgt vor der Prüfung der Zusätze. In `asine`, `roman`, `byz` und `mar` stimmt die Zahl der Knoten, doch die Prüfsumme ihrer Koordinaten weicht ab. In `post` und `sixty` weichen schon die Anzahlen ab. Das Programm übernimmt die vorbereiteten Zusätze in diesen sechs Fällen nicht. Die getestete erste Strecke funktioniert dort über das Grundnetz.

**Αντιπαράδειγμα / Gegenprobe.** Στην `port` λειτουργεί η σύντομη πορεία προς τον Άγιο Νικόλαο και η επιστροφή. In `port` ließ sich die kurze Verbindung `nik` ↔ `nikin` in der Quellenprüfung über jeweils 15,859 m berechnen. Geeignete Direktwege unter 21 m können vor der Netzabfrage gelingen. Über manuelles Gehen an anderen Stellen lässt sich daraus keine Aussage ableiten.

**`fire` · `rest` · `now` · `market`** Η εφαρμογή δέχεται και τα τέσσερα σύνολα πρόσθετων συνδέσεων. Alle vier vorbereiteten Ergänzungen passen zum jeweiligen Netz. Die Annahme der Daten allein belegt noch keine vollständige Begehbarkeit.

## 2 · Δύο έλεγχοι κτιρίων / Zwei Gebäudeproben

- **I06 · `m40939`** · Ο μηχανισμός παραγωγής κατοικιών δεν έλαβε τον κωδικό σε καμία σκηνή. Το κτίσμα του Αγίου Νικολάου ελέγχεται χωριστά. Der allgemeine Hausbau erhielt die Kennung in keiner Szene. Die separat erzeugte Kirche Άγιος Νικόλαος und die Kartendarstellung sind eigene Prüfobjekte.
- **H05 · `m53089`** · Στα `fire`, `rest`, `now` και `market` ελέγχθηκαν οι πέντε γωνίες και τα οκτώ σημεία της στέγης. Σε τρεις γωνίες η απόκλιση φτάνει τα 1,100, 5,152 και 5,335 μέτρα. In diesen vier Szenen stimmen alle fünf Ecken der Sperrfläche und alle acht Dachpunkte mit der Gegenrechnung überein. Zwei Ecken blieben an ihrem Platz. Gegenüber dem für den Hausbau vorbereiteten Polygon verschoben sich die drei übrigen um 1,100 m, 5,152 m und 5,335 m.

| x, z in m | Έλεγχος / Probe | Αποτέλεσμα στην τετράδα / Ergebnis in allen vier Szenen |
|---|---|---|
| −156 / −226 | Βυζαντινό · Αίθουσα / Gastraum | Ελεύθερο δάπεδο / Freier Boden bei 3,817 m |
| −156 / −235 | Εσωτερικό όριο / Innerer Hausblock | Εμπόδιο του κτιρίου / Haus selbst sperrt den Punkt |
| −155,5 / −241 | Παλαιό πίσω τμήμα / Alter Rückraum | Διαφορετικό εμπόδιο / Andere Sperre trotz verkürztem Haus |
| −108 / −118 | Άγιος Νικόλαος | Ελεύθερο δάπεδο / Freier Boden bei 35,870 m |

Οι συντεταγμένες ανήκουν στο τοπικό σύστημα της εφαρμογής. Μετρήθηκε το δάπεδο σε κάθε σημείο, χωρίς μετακίνηση της κάμερας από σημείο σε σημείο. Die Werte beziehen sich auf das [lokale System](../K09-001.md). Einzelne Bodenabfragen belegen keine durchgehende Laufstrecke oder vermessene Höhe.

## 3 · Έλεγχος αρχείων / Paketvergleich

Η έκδοση ιστού, το πλήρες αρχείο και το Mini εκτελούν τον ίδιο βασικό κώδικα. Το Mini χρησιμοποιεί 838 άμεσες εγγραφές και 176 παραπομπές σε μικρές εικόνες αρχείου. Οι 432 απόψεις, τα 93 ευθυγραμμισμένες εικόνες σύγκρισης και τα 31 πανοράματα έχουν διαφορετικά δεδομένα εικόνας στην ελαφριά έκδοση.

Web, vollständige Offline-Ausgabe und Mini enthalten denselben Anwendungscode. Mini ergänzt eine Umschaltung auf kleinere Bilder. 838 direkt eingebettete Einträge und 176 Verweise auf Archivvorschauen decken zusammen die 1.014 Medienschlüssel ab. Bei 432 Ansichten, 93 ausgerichteten Vergleichsbildern und 31 Panoramen unterscheiden sich die Bilddateien zwischen Mini und Vollversion.

| Έλεγχος / Prüfobjekt | Byte | SHA-256 |
|---|---:|---|
| [Πρόγραμμα / Anwendung](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/koroni.js) | 12 621 846 | `e2c2be91a55facf0e41e3bafe9c696cbc96409a92c6c44512762896d3a01ee63` |
| [Μικρή έκδοση / Mini](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/Koroni-Mini.html) | 58 085 503 | `b64f55ff756dd1943e254d6f732b6431c70f3f9466799aac26a0670030afcdba` |
| [Πλήρες αρχείο / Fertige Offline-Datei](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/edition/contents.json) | 282 320 403 | `fcd34d39dbf6f522e568cca8c3433a27436475f118ca6c058046c61642608e33` |

Το `Koroni.html` του αποθετηρίου συναρμολογεί την πλήρη έκδοση. Το τελευταίο άθροισμα αφορά το τελικό αρχείο. Die letzte Prüfsumme gilt für das zusammengesetzte HTML. Die kleine Datei `Koroni.html` im Repository startet die Zusammenstellung.

## 4 · Ο ίδιος κωδικός, δύο εικόνες / Zwei Ansichten unter derselben Kennung

**Άγιος Δημήτριος · `dimin`** · [Πανόραμα ιστού / Webpanorama](https://koroni-3d.github.io/?lang=el&pano=dimin) · [Αυτοτελής έκδοση / Separate 360°-Datei](https://koroni-3d.github.io/Koroni-360.html?lang=el&pano=dimin)

Η αυτοτελής έκδοση περιέχει 26 από τα 31 πανοράματα του ιστού. Από τις 26 κοινές εικόνες οι 25 συμπίπτουν ακριβώς. Στην εικόνα `dimin` ο ναός παρουσιάζεται με διαφορετικό εξοπλισμό. Η αυτοτελής έκδοση δείχνει ξύλινους πάγκους και κόκκινο διάδρομο. Στην εικόνα του ιστού φαίνονται καρέκλες, δίχρωμο καρό δάπεδο και ξύλινη σκάλα δίπλα στην είσοδο. Οι πέντε θέσεις της Ζάγκας λείπουν από το αυτοτελές αρχείο.

Die separate 360°-Datei enthält 26 der 31 Panoramakennungen der Webausgabe. 25 Bilder stimmen bytegenau überein. Bei `dimin` zeigen beide Renderings mit 3.584 × 1.792 Pixeln sichtbar verschiedene Innenräume. Die separate Datei zeigt Holzbänke und einen roten Läufer. Das Webpanorama zeigt Einzelstühle, einen Schachbrettboden und eine Holztreppe am Eingang. Fünf Zaga-Panoramen fehlen in der separaten Datei. Die beiden Bilder belegen unterschiedliche Modellstände. Aus ihnen lässt sich kein historischer Zustand der Kirche ableiten.

| Αρχείο / Datei | Byte für `dimin` | SHA-256 |
|---|---:|---|
| [`Koroni-360.html`](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/Koroni-360.html) · ενσωματωμένη εικόνα / eingebettetes Bild | 630 720 | `0602f132a5f890857e6cbece888ce5429b027b57218fe0688fc890a454c7815f` |
| [`panorama/dimin.webp`](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/assets/panorama/dimin.webp) · ιστός / Web | 815 838 | `75fa6d0c0b950bb009a6d9cdf3d635a1e5c6889ad6e19b28761d6ffe5e5fda3d` |

**Άλλα αρχεία / Weitere Dateien.** Ο χάρτης περιπάτων, το βιβλίο περιήγησης και η παρουσίαση του 1972 έχουν δικές τους εικόνες. Τα PDF και το βίντεο ελέγχθηκαν ως αρχεία. Die Wegekarte, das Lesebuch und die Präsentation von 1972 binden Bilder separat ein. Beide PDF-Führer und der Film wurden dem Paket zugeordnet. Ein Abgleich sämtlicher Bildmotive oder Filmsequenzen steht aus. Die Speicherung der Sprache im Browser, das im Arbeitsspeicher gehaltene Wegenetz und bereits heruntergeladene Ausgaben sind getrennt zu behandeln. Ein bestehender Browsercache wurde nicht untersucht.

## 5 · Επανάληψη / Nachprüfung

1. **Έκδοση / Stand** · Χρησιμοποίησε το παραπάνω commit με το [ευρετήριο αρχείων](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/edition/contents.json). Prüfe jede dort angegebene Länge und Prüfsumme. Die sechs Schriften sind bereits im HTML-Kopf enthalten. Der Aufbau folgt dem [Offline-Helfer](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/edition/offline.js).
2. **Σκηνές / Szenen** · Για κάθε γραμμή επίλεξε την πρώτη στάση, μετά πορεία προς τη δεύτερη. Η `market` είναι η σημερινή σκηνή με την κυριακάτικη αγορά. Je Zeile mit einer frisch geladenen Szene an Halt 1 beginnen und für Halt 2 den Fußweg wählen. `market` verwendet `now` mit `day=market`. Ein Direktsprung überspringt die Wegberechnung.
3. **Σημεία / Punkte** · Βρες τους δύο κωδικούς στα [δεδομένα 08](../../Koroni-ODbL.json) και στο [μητρώο](../daten/umrisse.csv). In der Datendatei liegen die gesuchten Einträge in `town` an Index 308 und 353, gezählt ab null. Vergleiche ihre Kennungen und die gleich nummerierten `roofs`-Einträge mit dem Modell.
4. **Μέθοδος / Methode** · Σε Linux με Node.js 24.22.3 έγινε δεύτερος έλεγχος του μεταγλωττισμένου προγράμματος στη μνήμη. Offline unter Linux x64 mit Node.js 24.22.3 und esbuild 0.28.2. Zuerst Anwendung und CSS aus den Quellen mit den veröffentlichten Bytes verglichen. Anschließend die Modell- und Wegfunktionen des kompilierten Programms im Speicher ausgeführt. Messpunkte protokollierten Eingaben und Ergebnisse. Die Paketprüfung bildete die vollständige Offline-Ausgabe als Datenstrom nach.

**Όρια / Grenzen** · Δεν έγινε επιτόπια μέτρηση, πλήρης δοκιμή σε συσκευές ή διόρθωση της 08. Die technische Kontrolle erfasst Berechnungen und Dateien. Browserdarstellung, Geräteleistung, freie Begehbarkeit des gesamten Ortes und historische Richtigkeit bleiben offen. Für die Freigabe eines Gebäudes ist ein eigener Nachweis nötig.

[Πηγές και άδειες / Datenquellen und Lizenzen](../daten/README.md) · © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · © Microsoft Corporation, [Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints) · [CDLA-Permissive 2.0](https://cdla.dev/permissive-2-0/)
