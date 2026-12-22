# Φως στην Κορώνη · Das Licht von Koroni

[Προκυμαία](https://koroni-3d.github.io/?lang=el&hdr=1) · [Προς το Αθηναϊκόν](https://koroni-3d.github.io/?lang=el&hdr=1&era=now&place=athinaikonin&walk=1) · [Μέσα στον Καγγελάριο](https://koroni-3d.github.io/?lang=el&hdr=1&place=kaggein) · [Ελαφρά λειτουργία](https://koroni-3d.github.io/?lang=el&safe=1)

## Μια δοκιμή με τα μάτια σου

Διάλεξε **HDR** στην αρχική οθόνη. Περπάτησε με W, A, S, D. Το Q δεσμεύει το ποντίκι για ελεύθερη ματιά και το Esc το απελευθερώνει. Σε οθόνη αφής χρησιμοποίησε το χειριστήριο και σύρε με το άλλο χέρι. Με το Κ διάλεξε το Αθηναϊκόν και πέρασε από το φως του δρόμου στο κατάστημα. Παρατήρησε την προσαρμογή της φωτεινότητας, τις ανακλάσεις στη βιτρίνα και το φως κάτω από τα ράφια.

Πάτησε **Ν** δύο φορές μένοντας στο ίδιο σημείο. Ο ήλιος και η βασική συνιστώσα του ουρανού παραμένουν. Αλλάζει η συμβολή του έμμεσου φωτός από τον χώρο. Ο υπολογισμός αρχίζει αφού φορτωθεί η γεωμετρία. Στη βοήθεια Η η ένδειξη GI εμφανίζεται όταν το πεδίο φωτισμού είναι έτοιμο. Με το L αλλάζει το φως της ημέρας και με το P αποθηκεύεις την εικόνα.

[Το φως στις πλαγιές και στον ορίζοντα](Messenien.md) · Η ετήσια διάμεσος Sentinel-2 του 2021 δίνει τις αποχρώσεις της βλάστησης. Η θέση του ήλιου αλλάζει τον φωτισμό του ανάγλυφου.

## Πώς παράγεται η εικόνα

Η μηχανή της περιήγησης συνδυάζει τον χάρτη, τη γεωμετρία ανά εποχή, το βάδισμα, τις συγκρούσεις, την κίνηση των κατοίκων, την κάμερα και τον φωτισμό. Ο κώδικας JavaScript και GLSL χρησιμοποιεί το WebGL 2 και τη βιβλιοθήκη Three.js για τις μαθηματικές πράξεις, την οργάνωση της σκηνής και τη σχεδίαση των τριγώνων.

- **HDR**. Ο έγχρωμος ενταμιευτής RGBA16F διατηρεί γραμμικές τιμές και πάνω από το λευκό της οθόνης. Η έκθεση προσαρμόζεται με βάση τη λογαριθμική φωτεινότητα. Οι πολύ φωτεινές περιοχές διαχέουν λίγο φως στα γειτονικά εικονοστοιχεία. Η κανονική προβολή και οι λήψεις JPEG χρησιμοποιούν sRGB. Η εσωτερική απόδοση HDR λειτουργεί και σε απλή οθόνη.
- **Οθόνη HDR**. Αν η συσκευή δηλώνει υψηλό δυναμικό εύρος και προσφέρει συμβατό WebGPU σε ασφαλή σύνδεση, η μηχανή δοκιμάζει προβολή σε `rgba16float` με `toneMapping: extended`. Η καμπύλη διατηρεί ένταση έως τετραπλάσια του λευκού αναφοράς. Η τελική φωτεινότητα εξαρτάται από την οθόνη, τις ρυθμίσεις του λειτουργικού συστήματος και τον φυλλομετρητή. Η ένδειξη «WebGPU HDR» στο H αφορά την ενεργή έξοδο. Αν υπάρξει πρόβλημα, πρόσθεσε `&screen=0` στον σύνδεσμο με HDR για συμβατική προβολή.
- **Φωτογραφία HDR**. Στην ελεύθερη περιήγηση πάτησε Shift+P για γραμμικό OpenEXR 16 bit ανά κανάλι RGB. Το αρχείο περιέχει το φως της τρισδιάστατης σκηνής πριν την αυτόματη έκθεση, τη διάχυση στις φωτεινές περιοχές, το τελικό πέρασμα κοντινού φωτισμού και τη ρύθμιση της αντίθεσης. Άνοιξέ το στο Blender και ρύθμισε την έκθεση. Το P δίνει JPEG με τους συντελεστές κάτω από την εικόνα.
- **Καθολικός φωτισμός**. Ένα ανεξάρτητο νήμα μετατρέπει τη γεωμετρία γύρω από τον επισκέπτη σε τρισδιάστατο πλέγμα. Υπολογίζει τη σκιά προς τον ήλιο και τα τοπικά φώτα. Σε 26 κατευθύνσεις ελέγχει τι βλέπει κάθε επιφάνεια, ακόμη κι αν το αντικείμενο βρίσκεται πίσω από την κάμερα. Σε κάθε επανάληψη οι επιφάνειες ανταλλάσσουν διάχυτο φως ανάλογα με το χρώμα τους. Το αποτέλεσμα αποθηκεύεται ως σφαιρικές αρμονικές πρώτης τάξης.
- **Δύο επίπεδα λεπτομέρειας**. Η επιλογή `hdr=1` χρησιμοποιεί 76 × 40 × 76 κελιά των 46 εκ. και δύο ανακλάσεις. Η επιλογή `hdr=2` χρησιμοποιεί 96 × 48 × 96 κελιά των 36 εκ. και τρεις ανακλάσεις. Το πλέγμα ακολουθεί την κάμερα και καλύπτει περίπου 35 μέτρα οριζόντια. Ο φωτισμός αλλάζει ομαλά στις επικαλύψεις. Σε μεγαλύτερες αποστάσεις κυριαρχεί ο γενικός φωτισμός του ουρανού.
- **Σκιές και γυαλί**. Οι κοντινοί πεζοί έχουν ξεχωριστό κινούμενο χάρτη βάθους. Στην υψηλότερη ποιότητα η σκιά του κτιρίου γίνεται απαλότερη όσο μεγαλώνει η απόσταση ανάμεσα στο εμπόδιο και την επιφάνεια. Στις δύο βιτρίνες η ανάκλαση προέρχεται από δεύτερη κάμερα με επίπεδο αποκοπής στο τζάμι.
- **Έμμεσο φως από κοντά**. Στην πολύ υψηλή ποιότητα η μηχανή ελέγχει επιπλέον οκτώ κατευθύνσεις και τέσσερις αποστάσεις ανά κατεύθυνση. Μετρά ποιο μέρος της ορατής επιφάνειας γύρω από το σημείο καλύπτει ένας γειτονικός τοίχος ή ένα έπιπλο, μέχρι τα 84 εκ. Προσθέτει λίγο από το χρώμα που επιστρέφει από εκεί. Αυτός ο τοπικός υπολογισμός χρησιμοποιεί μόνο ό,τι βλέπει η κάμερα. Το τρισδιάστατο πλέγμα εξακολουθεί να περιλαμβάνει επιφάνειες εκτός κάδρου.
- **Σκιές πάνω από την πόλη**. Ένας χάρτης βάθους 2048 × 2048 ή 3072 × 3072 καλύπτει και τις στέγες πέρα από τον περιπατητή. Ανανεώνεται όταν αλλάζει ο ήλιος ή η σκηνή.
- **Στο αγκυροβόλιο**. Στη σημερινή εποχή, με ενεργό HDR, 45 σκάφη ακολουθούν την τοπική στάθμη και κλίση του νερού. Από αυτά τα τρία βρίσκονται στον όρμο της Ζάγκας. Έξι συνιστώσες κύματος κινούν τη γάστρα, τα εξαρτήματα και τα σχοινιά της. Τα σημεία πρόσδεσης στον μόλο μένουν σταθερά. Η κίνηση παύει στη σύγκριση με παλιές φωτογραφίες.
- **Θάλασσα**. Οι 18 ή 27 συνιστώσες κύματος ακολουθούν σχέση διασποράς με βαρύτητα και επιφανειακή τάση. Η γωνία θέασης καθορίζει την ανάκλαση Fresnel. Σε κατάλληλη συσκευή ο καθρέφτης του νερού κρατά χρώμα και βάθος. Το χρώμα του βυθού και η μεταβολή βάθους κοντά στην ακτή είναι εκτιμήσεις. Η μορφή των κυμάτων δεν αναπαριστά καταγεγραμμένο καιρό. Οι ειδικές λήψεις του αρχείου, το δειλινό και η νύχτα έχουν δική τους απόδοση.
- **Προσαρμογή στη συσκευή**. Σε κατάλληλο υπολογιστή η μηχανή συνδυάζει διαδοχικά καρέ για ομαλότερες ακμές. Μειώνει προσωρινά την εσωτερική ανάλυση όταν η κίνηση γίνεται αργή και την επαναφέρει όταν σταματάς.

Τα δεδομένα ουρανού HDR προέρχονται από το [Poly Haven](https://polyhaven.com/license) με άδεια CC0. Χρησιμοποιούνται ως φωτιστικά περιβάλλοντα. Δεν καταγράφουν τον πραγματικό καιρό της Κορώνης κάποια συγκεκριμένη ημερομηνία. Στο συνηθισμένο γαλάζιο φως ο λόγος της άμεσης ακτινοβολίας σε επιφάνεια κάθετη στον ήλιο προς τη διάχυτη σε οριζόντιο επίπεδο προκύπτει από τον χάρτη HDR.

Η απόδοση είναι προσέγγιση. Λεπτά αντικείμενα και γωνίες μικρότερες από το κελί χάνουν λεπτομέρεια στο έμμεσο φως. Κινούμενα σώματα, το νερό και το γυαλί έχουν ξεχωριστή επεξεργασία. Οι προβολές **X** είναι πραγματικά πανοράματα από το Blender Cycles σε σταθερές θέσεις. Η τοπική έκδοση με το Blender μπορεί να αποδώσει και τη δική σου θέση με το J.

---

[Zum Kai](https://koroni-3d.github.io/?lang=de&hdr=1) · [Zu Fuß ins Athinaikon](https://koroni-3d.github.io/?lang=de&hdr=1&era=now&place=athinaikonin&walk=1) · [In den Saal des Kaggelarios](https://koroni-3d.github.io/?lang=de&hdr=1&place=kaggein) · [Leichter Start](https://koroni-3d.github.io/?lang=de&safe=1)

## Der Lichtvergleich

Wähle auf der Startseite **HDR**. Mit W, A, S und D bewegst du dich. Drücke Q, um dich frei mit der Maus umzusehen. Esc gibt den Mauszeiger zurück. Auf dem Handy bewegst du dich mit dem Steuerkreis und streichst mit der anderen Hand über das Bild. Wähle mit K das Athinaikon. Achte beim Schritt von der Straße in den Laden darauf, wie sich die Belichtung einpendelt. Beobachte die Reflexion in der Scheibe und das Licht unter den Regalen.

Bleib an einer Stelle stehen und drücke zweimal **N**. Sonne und Grundlicht des Himmels bleiben an. Du siehst, welchen Anteil das vom Raum zurückgeworfene Licht hat. Die Berechnung startet nach dem Laden der Geometrie. Die Hilfe H zeigt GI an, sobald das Lichtfeld bereitsteht. L ändert das Tageslicht, P speichert die Aufnahme.

[Licht an den Hängen und am Horizont](Messenien.md) · Der Sentinel-2-Jahresmedian von 2021 liefert die Farbverteilung der Vegetation. Der Sonnenstand bestimmt das Licht auf den Hängen.

## Wie das Bild entsteht

Die eigene Spiel-Engine verbindet die Karte, die baulichen Veränderungen der Epochen, das Gehen, die Kollisionen, die Bewegung der Bewohner, die Kamera und die Beleuchtung. Der JavaScript- und GLSL-Code nutzt WebGL 2 sowie Three.js für Mathematik, Szenenverwaltung und die Darstellung der Dreiecke.

- **HDR**. Der Farbpuffer RGBA16F erhält lineare Helligkeiten auch oberhalb des Bildschirmweißes. Die Belichtungssteuerung misst logarithmische Helligkeiten. Sehr helle Flächen streuen etwas Licht in benachbarte Pixel. Die Standardausgabe und JPEG-Aufnahmen verwenden sRGB. Die interne HDR-Berechnung funktioniert auch auf einem gewöhnlichen Monitor.
- **HDR-Bildschirm**. Meldet die Anzeige einen hohen Dynamikumfang und bietet der Browser in sicherer Umgebung ein geeignetes WebGPU-Gerät, versucht die Engine die Ausgabe in `rgba16float` mit `toneMapping: extended`. Die Kamera erhält Helligkeiten bis zum Vierfachen des Referenzweißes. Die sichtbare Leuchtkraft hängt von Display, Betriebssystem und Browser ab. „WebGPU HDR“ unter H zeigt den aktiven Ausgabeweg. Mit `&screen=0` am HDR-Link kannst du zur normalen Anzeige zurückkehren.
- **HDR-Aufnahme**. Im freien Rundgang speichert Shift+P ein lineares OpenEXR mit 16 Bit je RGB-Kanal. Es enthält das Licht der 3D-Szene vor Belichtungsautomatik, Streulicht, abschließendem Nahlicht und Kontrastkurve. Öffne es in Blender und stelle die Belichtung ein. Mit P erhältst du ein fertiges JPEG mit Bildnachweis am unteren Rand.
- **Globale Beleuchtung**. Ein eigener Web Worker bildet die Oberflächen rund um den Besucher in einem räumlichen Gitter ab. Er prüft Sichtstrahlen zur Sonne und zu örtlichen Leuchten. In 26 Richtungen ermittelt er, welche Flächen einander sehen. Damit tragen auch Wände hinter der Kamera zum Licht bei. Mit jedem Rechenschritt geben die Flächen farbiges, diffus reflektiertes Licht weiter. Die Engine speichert das Ergebnis als sphärische Harmonische erster Ordnung.
- **Zwei Qualitätsstufen**. Bei `hdr=1` wird mit 76 × 40 × 76 Zellen von je 46 Zentimetern und zwei Reflexionen gerechnet. Bei `hdr=2` sind es 96 × 48 × 96 Zellen von je 36 Zentimetern und drei Reflexionen. Das Gitter folgt der Kamera und ist horizontal rund 35 Meter breit. Wo zwei Berechnungen überlappen, blendet die Engine zwischen den entsprechenden Weltpunkten über. In der Ferne dominiert das allgemeine Himmelslicht.
- **Schatten und Glas**. Die Fußgänger in der Nähe haben eine eigene bewegte Tiefenkarte. Auf höchster Stufe wird auch der Gebäudeschatten mit wachsendem Abstand zwischen Hindernis und Empfänger weicher. Die beiden Ladenscheiben spiegeln die Straße mithilfe einer zweiten Kamera, deren Aufnahme an der Glasfläche endet.
- **Licht im Nahbereich**. In der Stufe „Sehr fein“ prüft die Engine zusätzlich acht Richtungen mit je vier Entfernungen. Sie schätzt, wie viel der Umgebung ein nahes Möbelstück oder eine Wand innerhalb von 84 cm verdeckt, und übernimmt einen Teil der zurückgeworfenen Farbe. Diese Korrektur nutzt nur sichtbare Oberflächen. Das räumliche Lichtgitter berücksichtigt weiterhin Flächen außerhalb des Bildes.
- **Schlagschatten in der Stadt**. Eine Tiefenkarte mit 2048 × 2048 oder 3072 × 3072 Pixeln erfasst auch Dächer jenseits der unmittelbaren Umgebung. Sie wird beim Wechsel von Sonnenstand oder Szene erneuert.
- **Im Hafen**. In der heutigen Epoche folgen bei aktiviertem HDR 45 Boote dem örtlichen Wasserstand und seiner Neigung. Drei davon liegen in der Bucht von Zaga. Sechs Wellenanteile bewegen Rumpf, Ausrüstung und Taue. Die Befestigungspunkte am Kai bleiben fest. Beim Vergleich mit Originalfotos ruht die Bewegung.
- **Meer**. Die 18 oder 27 Wellenanteile folgen einer Dispersionsgleichung mit Schwerkraft und Oberflächenspannung. Der Blickwinkel bestimmt die Fresnel-Reflexion. Wo das Gerät es erlaubt, speichert das Spiegelbild Farbe und Tiefe. Gewässertiefe nahe der Küste und Farbe des Meeresbodens sind geschätzt. Die Wellen stehen für eine mögliche Wetterlage. Fotovergleiche mit eigenem Licht, Abend und Nacht verwenden gesonderte Einstellungen.
- **Anpassung an das Gerät**. Auf geeigneten Rechnern glättet die Engine Kanten über mehrere Bilder hinweg. Werden die Schritte auf dem Bildschirm langsam, sinkt vorübergehend die interne Auflösung. Beim Stehenbleiben kehrt die volle eingestellte Auflösung zurück.

Die HDR-Himmel von [Poly Haven](https://polyhaven.com/license) unter CC0 dienen als Lichtquellen. Sie dokumentieren kein bestimmtes Wetter in Koroni. Im üblichen blauen Tageslicht leitet die Engine das Verhältnis von direkter Strahlung senkrecht zur Sonne zu diffusem Licht auf einer horizontalen Fläche aus den HDR-Werten ab.

Die Berechnung ist eine Näherung. Im indirekten Licht verlieren feine Objekte und Ecken unterhalb der Gitterweite Details. Bewegte Körper, Wasser und Glas haben eigene Verfahren. **X** öffnet echte, vorab berechnete Panoramen aus Blender Cycles an festen Punkten. In der lokalen Ausgabe mit Blender kannst du über J auch deinen eigenen Standort berechnen lassen.

## Έλεγχοι · Nachvollziehbare Prüfungen

```sh
node tools/lighting/frame-budget.mjs
node tools/lighting/mask.mjs
node tools/lighting/reflection.mjs
python3 tools/lighting/witness.py
python3 tools/lighting/witness.py temporal
python3 tools/lighting/witness.py shadows
python3 tools/lighting/witness.py contact
python3 tools/lighting/witness.py marine
python3 tools/lighting/witness.py district
python3 tools/lighting/witness.py negative
node tools/lighting/swell.mjs
python3 tools/lighting/extended.py
node tools/lighting/marine.mjs
node tools/lighting/gear.mjs
node tools/build.mjs --dev --bench
SITE=work/bench-dev python3 tools/lighting/lagoon.py
SITE=work/bench-dev python3 tools/lighting/negative_run.py
python3 tools/lighting/in_town.py daylight +start +kaggein dim sofin gate
```

Για τις δοκιμές εικόνας χρειάζονται το Chromium, το Playwright και η Pillow. Für die Bildprüfungen brauchst du Chromium, Playwright und Pillow.

