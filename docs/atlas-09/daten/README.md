# Μητρώο 09 · Nummern und Karten

[Χάρτης 92 σελίδων / Kartenatlas](../Koroni-Atlas.pdf) · [Δύο παραδείγματα / Zwei Kirchen](../Kirchen.png) · [Έλεγχος / Rechentest](../K09-001.md) · [GitHub #4](https://github.com/koroni-3d/koroni-3d.github.io/issues/4)

**29.12.2026 · Καμία έγκριση κτιρίου / Noch keine Gebäudefreigabe nach der neuen Regel.**

![Κορώνη, πλέγμα ελέγχου / Koroni, Prüfraster](../Raster.png)

| Αρχείο / Datei | Γραμμές / Zeilen | Περιεχόμενο / Zweck |
|---|---:|---|
| [gebaeude.csv](gebaeude.csv) | 7 | Αρχικοί φάκελοι ναών / Erste Gebäudeakten für namentlich erfasste Kirchen |
| [umrisse.csv](umrisse.csv) | 1 079 | Όλα τα περιγράμματα των δύο αποσπασμάτων / Sämtliche Umrisse beider Auszüge |
| [ueberlagerungen.csv](ueberlagerungen.csv) | 337 | Ζεύγη με κοινή επιφάνεια / Paare mit positiver Schnittfläche |
| [wege.csv](wege.csv) | 193 | Τμήματα δρόμων, μονοπατιών και κλιμάκων / Abschnitte einschließlich 25 Treppen |
| [raster.csv](raster.csv) | 89 | Φύλλα με εγγραφές / Felder mit mindestens einem Bezugspunkt |

## Ελληνικά

Στην πρώτη σελίδα του PDF πάτησε ένα τετράγωνο ή αναζήτησε π.χ. `P-000060`. Αν η προεπισκόπηση του GitHub δεν ενεργοποιεί τους συνδέσμους, άνοιξε το PDF στον αναγνώστη του προγράμματος περιήγησης. Η σελίδα 2 δείχνει τις επικαλύψεις και η 3 εξηγεί τα σύμβολα. Το H05 βρίσκεται στη σελίδα 35, το I06 στη 48 και το K08 στη 77. Τα πεδία είναι 125 × 125 m. Υπάρχει ένα φύλλο ανά πεδίο με εγγραφές. Τα υπόλοιπα πεδία και οι εκτός χάρτη παρυφές χρειάζονται επίσης έλεγχο.

**Κάθε κωδικός έχει μία σημασία.** Το `P` ανήκει σε ένα περίγραμμα και το `B` σε έναν φάκελο κτιρίου. Το `W` είναι τμήμα δρόμου και το `V` είναι χρήση ενός χώρου. Το `K09` δείχνει εργασία. Ο πρώτος ναός έχει τον κωδικό `B-000001`. Τα `P-000060` και `P-000942` πρέπει να συγκριθούν. Στην Ελεήστρια εξετάζουμε τρία περιγράμματα. Δεν αθροίζουμε τις επιφάνειες. Η διασταύρωση γίνεται με τοίχους, στέγες, προεξοχές και επαφή με τους γείτονες. Τα επτά αρχικά ονόματα προέρχονται από το πεδίο της πηγής. Δεν δηλώνουν κατάλογο όλων των ναών.

Ο δείκτης στο εσωτερικό ενός σχήματος ορίζει το φύλλο. Οι συντεταγμένες του δεν είναι είσοδος, κέντρο κτιρίου ή μετρημένο σημείο. Για τους δρόμους χρησιμοποιείται το μέσο της γραμμής. Το `plan_length_m` είναι μήκος σε οριζόντια προβολή. Ο δρόμος `369888152` εμφανίζεται σε δύο αποσπάσματα με χωριστή αρίθμηση. Οι 25 εγγραφές `steps` δεν είναι καταμέτρηση όλων των κλιμάκων ούτε των μεμονωμένων βαθμίδων.

Ο πίνακας `town` περιέχει 657 από τις 1 079 εγγραφές. Από αυτές 369 έχουν ίδια επιφάνεια (`SAME`), 288 τροποποιήθηκαν (`EDIT`) και 422 ακόμη περιγράμματα βρίσκονται εκτός του πίνακα (`OUT`). Μπορεί να υπάρχουν χωριστά μοντέλα. Ο λόγος `fraction_smaller` είναι η τομή προς τη μικρότερη επιφάνεια. Η κατηγορία A έχει 73 ζεύγη με λόγο ≥ 0,50, η B 143 με λόγο από 0,10 έως κάτω από 0,50 και η C 121 με λόγο μεγαλύτερο από μηδέν και κάτω από 0,10. Μια ελάχιστη τομή μπορεί να προκύψει από στρογγυλοποίηση. Η κοινή πλευρά χωρίς κοινή επιφάνεια εξαιρείται. Το `iou` χρησιμοποιεί την ένωση ως παρονομαστή. Καμία κατηγορία δεν συνεπάγεται συγχώνευση.

Νέοι κωδικοί προστίθενται στο τέλος κάθε σειράς. Διατήρησε τον παλιό κωδικό σε συγχώνευση, διάσπαση ή κατεδάφιση και κατέγραψε τους διαδόχους, το χρονικό διάστημα και τα τεκμήρια. Αλλαγή καταστήματος δεν αλλάζει το κτίριο. Ολοκλήρωσε τον έλεγχο των κενών τετραγώνων, των μικρών βοηθητικών κτισμάτων και των ορίων πριν υπολογίσεις κάλυψη.

## Deutsch

Im PDF ein Feld anklicken oder die vollständige Nummer suchen. Falls GitHub die Sprünge unterdrückt, das PDF im PDF-Betrachter des Browsers öffnen. Auf Seite 2 stehen die beiden Kirchen, auf Seite 3 die Legende. H05 liegt auf Seite 35, I06 auf Seite 48, K08 auf Seite 77. Jedes Feld misst 125 × 125 m.

**Eine Nummer pro Sachverhalt.** `P` bezeichnet den Quellumriss. `B` ist die Gebäudeakte, `W` ein Wegabschnitt, `V` die Nutzung eines Lokals, `K09` ein Arbeitspaket. Beispiel `B-000001` verbindet die Prüfung von `P-000060` und `P-000942`. Für die Eleistria sind es drei Umrisse. Wand, Dachüberstand, Anbau und Nachbarfläche müssen einzeln gegen Aufmaß und Ansichten geprüft werden. Die ersten sieben Akten übernehmen die Kirchenbezeichnungen aus der Quelle. Sie bilden kein vollständiges Kirchenverzeichnis.

- `marker_*` bezeichnet einen Punkt im Quellpolygon. Er ordnet genau ein Blatt zu. Die angezeigten Nachkommastellen dienen dem Wiederfinden. Der Punkt ist weder Hauseingang noch amtlicher Messpunkt. Bei Wegen entscheidet der Halbierungspunkt der Linie. `plan_length_m` ist die horizontale Länge. Die 193 Abschnitte stammen von 192 Wegkennungen. Weg `369888152` liegt in zwei Ausschnitten vor. Treppen an Gebäuden können ganz fehlen.
- `town_08` vergleicht die bearbeitete Grundrissliste mit den Quellflächen. `SAME` umfasst 369 deckungsgleiche Formen und `EDIT` 288 veränderte. `OUT` bezeichnet 422 weitere Umrisse außerhalb der Liste. Für diese können Einzelmodelle existieren. Sichtbarkeit und Hausanzahl lassen sich daraus nicht ableiten.
- `fraction_smaller` teilt die Schnittfläche durch die kleinere Fläche. A umfasst 73 Paare ab 50 %, B 143 Paare ab 10 % bis unter 50 %, C 121 Paare über 0 % bis unter 10 %. Die kleinsten Überschneidungen können durch Rundung entstehen. Reine Kantenkontakte zählen nicht. `iou` verwendet die Vereinigungsfläche als Nenner. Keine automatische Zusammenlegung.
- Vergabe nur am Ende der jeweiligen Nummernfolge. Alte Zuordnungen bei Teilung, Neubau, Zusammenlegung und Abriss mit Nachfolger, Zeitpunkt und Beleg erhalten. Ein Geschäftswechsel ändert die Hausnummer im Register nicht. Der öffentliche Quellstand bleibt als Eingangsprotokoll erhalten. Korrekturen gehören in einen neuen, datierten Zuordnungsstand.
- Bevor eine Quote möglich ist, müssen Nachträge aus der Ortsbegehung, Nebenbauten, leere Rasterfelder, die unkartierten Randzonen und alle strittigen Fälle erfasst werden. Der Zielbereich darf über den Ausschnitt hinausreichen. `OPEN` und `NO` bedeuten offen und nicht freigegeben.

## Προέλευση · Herkunft und Rechte

[Σύνολο 08 / Ausgangsdatei](../../Koroni-ODbL.json) · [Μόνιμη έκδοση / Fester Stand](https://github.com/koroni-3d/koroni-3d.github.io/blob/8902ad830b30e236592ff5fda92afda15843814e/docs/Koroni-ODbL.json)

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Auszug 20.12.2026. Παράγωγη βάση δεδομένων / Die daraus abgeleiteten Kartentabellen stehen unter der [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). © Microsoft Corporation, [Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints), Greece 122011333, 23.02.2026, [CDLA-Permissive-2.0](https://cdla.dev/permissive-2-0/). Οι αρχικές άδειες παρατίθενται στο αρχείο 08. Die Lizenztexte für die Quelldaten sind in der Ausgangsdatei verlinkt bzw. enthalten. Οι ημερομηνίες αφορούν τα σύνολα δεδομένων. Die Datenstände belegen weder ein Aufnahmejahr des Hauses noch dessen Baujahr.
