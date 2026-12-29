# K09-002 · Ανεξάρτητος έλεγχος / Unabhängige Gegenrechnung

[Έρευνα / Ergebnis](README.md) · [Διάγραμμα / Karte](Vergleich.pdf) · [Ακμές / Kanten](Kanten.md) · [Φωτογραφίες / Fotos](Quellen.md) · [Μετρήσεις / Messplan](Messplan.md) · [#5](https://github.com/koroni-3d/koroni-3d.github.io/issues/5)

**B-000001 · 29.12.2026 · Europe/Athens · Έλεγχος στοιχείων / Prüfung der Belege · Freigabe NO**

Η γεωμετρία της 08 ακολουθεί πολύ στενά το περίγραμμα O. Η γραμμή M τέμνει τον χαρτογραφημένο άξονα του δρόμου. **Η θέση της τοιχοποιίας στο έδαφος παραμένει ανοικτή.** Η λήψη τριών μη συνευθειακών σημείων και δύο ανεξάρτητων σημείων ελέγχου με κοινή υψομετρική αναφορά έχει προτεραιότητα.

Der rechteckige Grundkörper in Version 08 folgt fast genau der Linie O. Die Linie M schneidet die kartierte Straßenachse. **Wo die Mauer am Boden steht, bleibt offen.** Zuerst braucht es drei nicht auf einer Geraden liegende Festpunkte und zwei unabhängige Kontrollpunkte mit gemeinsamem Höhenbezug.

## 1 · Κάτοψη και οδός / Grundriss und Straße

**Ταυτότητα / Identität.** Οι τρεις δείκτες του Μανιατακείου μεταφέρθηκαν στο τοπικό σύστημα με τα πλήρη ψηφία της πηγής. Το σημείο [61](https://www.maniatakeion.gr/el/landmarks.html?lc=1&l=61) είναι μέσα και στα δύο περιγράμματα. Οι δείκτες [62](https://www.maniatakeion.gr/el/landmarks.html?lc=1&l=62) και [58](https://www.maniatakeion.gr/el/landmarks.html?lc=1&l=58) απέχουν αντίστοιχα περίπου 117 και 194 m από το 61.

Mit den ungerundeten Ortsmarken der Stiftung und der Projektion aus K09-001 liegt der Punkt für Άγιος Δημήτριος bei etwa x = −173,66 m und z = −202,43 m in **beiden** Vierecken. Die Marken für Άγιος Νικόλαος und Άγιος Γεώργιος liegen etwa 117 m bzw. 194 m davon entfernt. Das sind Abstände zwischen Kartenmarken. Die Gegenprobe trennt die Kirchen, entscheidet aber keine Wandlage.

[Συντεταγμένες 08 / Koordinaten 08](../../Koroni-ODbL.json) · [Προβολή / Projektion](../K09-001.md) · [W-0061](https://www.openstreetmap.org/way/138973198)

| Μέγεθος / Merkmal | O · P-000060 | M · P-000942 |
|---|---:|---:|
| Εμβαδόν / Fläche | 324,84 m² | 358,09 m² |
| Βόρεια ακμή / Nordkante · s | −5,736 … −5,734 m | −10,080 … −9,014 m |
| Νότια ακμή / Südkante · s | +5,745 … +5,746 m | +2,764 … +3,831 m |
| ΒΔ γωνία ως προς W-0061 / NW-Ecke zur Straßenachse¹ | +3,97 m | −0,39 m |
| Άξονας εντός / Straßenachse innerhalb | 0 m | 4,985 m |

¹ Πρόσημο θετικό προς τον ναό, αρνητικό προς την απέναντι πλευρά. Positiv auf der Kirchenseite, negativ jenseits der eingezeichneten Achse. Περικλή Ράλλη, τμήμα / Segment W-0061.

- **Μέθοδος.** Υπολογισμός εμβαδού από τα διαδοχικά ζεύγη κορυφών, τομή με τα τέσσερα ημιεπίπεδα του άλλου πολυγώνου και επανάληψη με αντίστροφη σειρά. Κοινό εμβαδόν 245,02 m², δηλαδή 75,43 % του μικρότερου και 55,95 % της ένωσης. Το κέντρο M βρίσκεται 1,20 m δυτικά και 3,04 m βόρεια του O. Η συνολική απόσταση είναι 3,27 m. Κάθε κέντρο είναι ο μέσος όρος των τεσσάρων κορυφών χωρίς επανάληψη της πρώτης.
- **Verfahren.** Flächen per Gaußscher Trapezformel, Schnitt an den vier Halbebenen des jeweils anderen Vierecks, Gegenprobe in vertauschter Reihenfolge. Gemeinsame Fläche 245,02 m², also 75,43 % der kleineren Fläche und 55,95 % der Vereinigungsfläche. Die vier Eckpunkte ohne Schlusspunkt ergeben je einen rechnerischen Mittelpunkt. M liegt 1,20 m westlich und 3,04 m nördlich von O, zusammen 3,27 m.

**Τοπικά / Lokales System.** `x` → Osten / ανατολικά, `z` → Süden / νότια. `s` → ungefähr Süd / περίπου νότια, `t` → ungefähr West / περίπου δυτικά. Modellmeter / μέτρα μοντέλου.

`A = −π/2 + 0,0839` · `x = −172,62 + s cos A + t sin A` · `z = −202,60 − s sin A + t cos A`

Το ορθογώνιο της 08 με `s = ±5,74` και `t = ±14,15` διαφέρει από τις γωνίες του O κατά 4,2 έως 10,2 mm στο αρχείο. Αυτό δείχνει την εξάρτηση του μοντέλου από τα ίδια δεδομένα. Η M προχωρεί πέρα από τη βόρεια πλευρά και υποχωρεί μέσα στη νότια. Η υπόθεση συμμετρικής προεξοχής στέγης δεν εξηγεί τη μετατόπιση.

Die Ecken des Rechtecks der 08 mit `s = ±5,74` und `t = ±14,15` weichen rechnerisch nur um 4,2 bis 10,2 mm von O ab. Der enge Zusammenhang macht O als unabhängige Bestätigung der 08 ungeeignet. M ragt im Norden über das Rechteck hinaus und bleibt im Süden darin. Ein gleichmäßiger Dachüberstand erklärt diesen Versatz nicht.

**Περικλή Ράλλη.** Από δύση προς ανατολή ο άξονας διασχίζει M2 και M1. Die Strecke von `(−198,39 / −209,74)` nach `(−153,70 / −215,30)` schneidet M2 bei `(−188,012 / −211,031)` und M1 bei `(−183,066 / −211,647)`. Die Länge dazwischen beträgt 4,985 m gerundet auf Millimeter im Datensatz. Η πραγματική παρειά του πεζοδρομίου και το πλάτος της οδού χρειάζονται μέτρηση. Verlauf der Bordkante und Straßenbreite vor Ort bleiben ungemessen.

## 2 · Ο ίδιος στόχος, δύο προβολές / Ein Bildpunkt, zwei Projektionen

[Φωτογραφίες AD01, AD05 / Bilder und Rechte](../B-000001.md) · [Δεδομένα 960 / Daten 960](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/docs/Agios-Dimitrios.json) · [Όρια / Arbeitsziele](../Arbeitsregel.md)

| Φωτογραφία / Foto | Πλέγμα / Raster | Πλήθος / Punkte | Διάμεσος / Median | ΝΑ στέγη / Dach SO | Μέγιστο / Maximum |
|---|---|---:|---:|---:|---|
| AD01 · 2009 | A · 960 × 873 | 52 | 14,41 px | 55,07 px | 55,07 px · ΝΑ / SO |
| AD05 · 2017 | A · 960 × 741 | 52 | 7,25 px | 24,34 px | 24,34 px · ΝΑ / SO |
| AD01 · 2009 | B · 720 × 654,5 | 29 | 4,87 px | 4,12 px | 15,56 px · Γείσο πύργου Α / Turmgesims A |
| AD05 · 2017 | B · 720 × 556 | 29 | 3,50 px | 2,25 px | 10,20 px · Γείσο πύργου Α / Turmgesims A |

Στο A ελέγχθηκαν οι παλιές αποκλίσεις και η προβολή της κάμερας της 08 χωρίς περιθώρια, μετατόπιση χρήστη ή μεγέθυνση. Στο B χρησιμοποιήθηκαν οι πίνακες περιστροφής και οι χωριστές εστιακές κλίμακες των δύο αξόνων. Το 654,5 είναι ύψος αναφοράς. Οι λήψεις είναι οι ίδιες. Τα σημεία και η κάμερα διαφέρουν. Η νεότερη προσαρμογή δεν είναι ανεξάρτητη επαλήθευση.

Für A wurden die gespeicherten Abweichungen und die Kameraprojektion der 08 ohne Rand, Benutzerschwenk oder Zoom geprüft. Für B wurden die Drehmatrizen und unterschiedliche Brennweitenskalen beider Achsen angesetzt. 654,5 ist eine rechnerische Bezugshöhe. Die Fotos sind identisch, die Punktwahl und die Kameramodelle unterscheiden sich. B ist daher keine unabhängige Bestätigung.

**Κέντρο εικονοστοιχείου / Pixelmitte.** Για τα 104 σημεία του A, η διαφορά `προβολή − ακέραιη μέτρηση − αποθηκευμένη απόκλιση` είναι +0,5000 px ανά άξονα, με ανοχή 0,000051 px. Το 2017 η μέγιστη απόκλιση υπερβαίνει το 2 % της διαγωνίου μόνο κατά 0,085 px περίπου. Διατηρούμε τη σύμβαση του αρχείου.

Für alle 104 Punkte aus A gilt je Achse `Projektion − ganzzahliger Messpunkt − gespeicherter Fehler = +0,5000 px` mit einer Toleranz von 0,000051 px. Das entspricht der Pixelmitte. 2017 liegen 24,339 px knapp über dem rechnerischen Richtwert von 24,254 px. Ohne den halben Pixel je Achse ergäben sich 23,647 px. Wir behalten die archivierte Konvention bei. 2009 bleiben beide Varianten mit 55,072 bzw. 54,365 px weit über dem Richtwert von 25,952 px.

### Δοκιμή ευαισθησίας / Empfindlichkeit am südöstlichen Dachrand

Κρατάμε σταθερό τον στόχο του A και αλλάζουμε χωριστά προβολή και τρισδιάστατο σημείο. Ο πρώτος χαρακτήρας δηλώνει προβολή και ο δεύτερος σημείο. Με παραδοχή ίδιου κάδρου, οι συντεταγμένες του B πολλαπλασιάζονται χωριστά με `πλάτος A / πλάτος B` και `ύψος A / ύψος B`. Η στήλη BB διαφέρει από τη δοκιμή του B με τους δικούς του στόχους.

Der erste Buchstabe bezeichnet die Projektion, der zweite den 3D-Punkt. Der Bildzielpunkt aus A bleibt fest. Unter der Annahme eines identischen Ausschnitts wird B je Achse mit `Breite A / Breite B` bzw. `Höhe A / Höhe B` umgerechnet. BB unterscheidet sich deshalb von B mit dessen eigenen Bildzielen bei (709 | 445) und (536 | 346).

- `A ≈ (6,000 | 9,264 | −14,411)` · `B = (6,330 | 9,273 | −14,395)` · `(s | y − 5,68 | t)` σε μέτρα μοντέλου / in Modellmetern.
- `d = √((u − u₀)² + (v − v₀)²)`. Στον πίνακα δίνονται οι προβολές και το d σε px. Gerundete Projektionen und Abstand d in Pixeln.

| Προβολή και σημείο / Kamera und Punkt | AD01 · Ziel (947,5 / 593,5) | d | AD05 · Ziel (713,5 / 460,5) | d |
|---|---:|---:|---:|---:|
| AA | 907,752 / 555,381 | 55,07 | 700,088 / 440,190 | 24,34 |
| AB | 916,231 / 554,777 | 49,77 | 705,416 / 439,938 | 22,09 |
| BA | 932,623 / 589,376 | 15,44 | 706,630 / 459,624 | 6,93 |
| BB | 942,616 / 588,778 | 6,79 | 712,271 / 459,326 | 1,70 |

Στο συγκεκριμένο σημείο η αλλαγή προβολής έχει μεγαλύτερη επίδραση από την αλλαγή του σημείου στο μοντέλο. Η δοκιμή δεν απομονώνει φακό, στάση ή παραμόρφωση. Δεν προκύπτει απόσταση μετακίνησης της στέγης. Για έλεγχο χρειάζεται ξεχωριστή λήψη με σταθερό ορισμό του σημείου, των άκρων του κάδρου και του κέντρου κάθε εικονοστοιχείου.

An dieser Ecke verändert der alleinige Wechsel der Projektion den Abstand stärker als der alleinige Wechsel des 3D-Punkts. Der Versuch trennt Objektiv, Kamerapose und Verzeichnung nicht voneinander. Er liefert kein Maß zum Verschieben des Dachs. Vor der Prüfung mit einem unabhängigen Foto müssen Dachpunkt, Ausschnitt und Pixelkonvention feststehen.

**Περιβάλλον / Umgebung.** Node.js 24.22.3 · Three.js r187 · getrennte Gegenrechnung zu den Flächen und zur Fotoprojektion / ανεξάρτητος επανυπολογισμός εμβαδών και προβολής. Keine Änderung an der 08 / Καμία αλλαγή στην 08.

**Δεδομένα / Daten.** © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · © Microsoft Corporation · [Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints) · [CDLA-Permissive-2.0](https://cdla.dev/permissive-2-0/) · [Προέλευση / Datenstände](../daten/README.md).
