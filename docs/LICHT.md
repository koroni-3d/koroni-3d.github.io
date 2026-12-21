# Φως στην Κορώνη · Das Licht von Koroni

[Προκυμαία](https://koroni-3d.github.io/?lang=el&hdr=1) · [Προς το Αθηναϊκόν](https://koroni-3d.github.io/?lang=el&hdr=1&era=now&place=athinaikonin&walk=1) · [Μέσα στον Καγγελάριο](https://koroni-3d.github.io/?lang=el&hdr=1&place=kaggein) · [Ελαφρά λειτουργία](https://koroni-3d.github.io/?lang=el&safe=1)

## Μια δοκιμή με τα μάτια σου

Διάλεξε **HDR** στην αρχική οθόνη. Περπάτησε με W, A, S, D. Το Q δεσμεύει το ποντίκι για ελεύθερη ματιά και το Esc το απελευθερώνει. Σε οθόνη αφής χρησιμοποίησε το χειριστήριο και σύρε με το άλλο χέρι. Με το Κ διάλεξε το Αθηναϊκόν και πέρασε από το φως του δρόμου στο κατάστημα. Παρατήρησε την προσαρμογή της φωτεινότητας, τις ανακλάσεις στη βιτρίνα και το φως κάτω από τα ράφια.

Πάτησε **Ν** δύο φορές μένοντας στο ίδιο σημείο. Ο ήλιος και η βασική συνιστώσα του ουρανού παραμένουν. Αλλάζει η συμβολή του έμμεσου φωτός από τον χώρο. Ο υπολογισμός αρχίζει αφού φορτωθεί η γεωμετρία. Στη βοήθεια Η η ένδειξη GI εμφανίζεται όταν το πεδίο φωτισμού είναι έτοιμο. Με το L αλλάζει το φως της ημέρας και με το P αποθηκεύεις την εικόνα.

## Πώς παράγεται η εικόνα

Η μηχανή της περιήγησης συνδυάζει τον χάρτη, τη γεωμετρία ανά εποχή, το βάδισμα, τις συγκρούσεις, την κίνηση των κατοίκων, την κάμερα και τον φωτισμό. Ο κώδικας JavaScript και GLSL χρησιμοποιεί το WebGL 2 και τη βιβλιοθήκη Three.js για τις μαθηματικές πράξεις, την οργάνωση της σκηνής και τη σχεδίαση των τριγώνων.

- **HDR**. Ο έγχρωμος ενταμιευτής RGBA16F διατηρεί γραμμικές τιμές και πάνω από το λευκό της οθόνης. Η έκθεση προσαρμόζεται με βάση τη λογαριθμική φωτεινότητα. Οι πολύ φωτεινές περιοχές διαχέουν λίγο φως στα γειτονικά εικονοστοιχεία. Η έξοδος του προγράμματος περιήγησης και τα στιγμιότυπα είναι sRGB με τυπικό δυναμικό εύρος.
- **Καθολικός φωτισμός**. Ένα ανεξάρτητο νήμα μετατρέπει τη γεωμετρία γύρω από τον επισκέπτη σε τρισδιάστατο πλέγμα. Υπολογίζει τη σκιά προς τον ήλιο και τα τοπικά φώτα. Σε 26 κατευθύνσεις ελέγχει τι βλέπει κάθε επιφάνεια, ακόμη κι αν το αντικείμενο βρίσκεται πίσω από την κάμερα. Σε κάθε επανάληψη οι επιφάνειες ανταλλάσσουν διάχυτο φως ανάλογα με το χρώμα τους. Το αποτέλεσμα αποθηκεύεται ως σφαιρικές αρμονικές πρώτης τάξης.
- **Δύο επίπεδα λεπτομέρειας**. Η επιλογή `hdr=1` χρησιμοποιεί 76 × 40 × 76 κελιά των 46 εκ. και δύο ανακλάσεις. Η επιλογή `hdr=2` χρησιμοποιεί 96 × 48 × 96 κελιά των 36 εκ. και τρεις ανακλάσεις. Το πλέγμα ακολουθεί την κάμερα και καλύπτει περίπου 35 μέτρα οριζόντια. Ο φωτισμός αλλάζει ομαλά στις επικαλύψεις. Σε μεγαλύτερες αποστάσεις κυριαρχεί ο γενικός φωτισμός του ουρανού.
- **Σκιές και γυαλί**. Οι κοντινοί πεζοί έχουν ξεχωριστό κινούμενο χάρτη βάθους. Στην υψηλότερη ποιότητα η σκιά του κτιρίου γίνεται απαλότερη όσο μεγαλώνει η απόσταση ανάμεσα στο εμπόδιο και την επιφάνεια. Στις δύο βιτρίνες η ανάκλαση προέρχεται από δεύτερη κάμερα με επίπεδο αποκοπής στο τζάμι.
- **Προσαρμογή στη συσκευή**. Σε κατάλληλο υπολογιστή η μηχανή συνδυάζει διαδοχικά καρέ για ομαλότερες ακμές. Μειώνει προσωρινά την εσωτερική ανάλυση όταν η κίνηση γίνεται αργή και την επαναφέρει όταν σταματάς.

Τα δεδομένα ουρανού HDR προέρχονται από το [Poly Haven](https://polyhaven.com/license) με άδεια CC0. Χρησιμοποιούνται ως φωτιστικά περιβάλλοντα. Δεν καταγράφουν τον πραγματικό καιρό της Κορώνης κάποια συγκεκριμένη ημερομηνία. Στο συνηθισμένο γαλάζιο φως ο λόγος της άμεσης ακτινοβολίας σε επιφάνεια κάθετη στον ήλιο προς τη διάχυτη σε οριζόντιο επίπεδο προκύπτει από τον χάρτη HDR.

Η απόδοση είναι προσέγγιση. Λεπτά αντικείμενα και γωνίες μικρότερες από το κελί χάνουν λεπτομέρεια στο έμμεσο φως. Κινούμενα σώματα, το νερό και το γυαλί έχουν ξεχωριστή επεξεργασία. Οι προβολές **X** είναι πραγματικά πανοράματα από το Blender Cycles σε σταθερές θέσεις. Η τοπική έκδοση με το Blender μπορεί να αποδώσει και τη δική σου θέση με το J.

---

[Zum Kai](https://koroni-3d.github.io/?lang=de&hdr=1) · [Zu Fuß ins Athinaikon](https://koroni-3d.github.io/?lang=de&hdr=1&era=now&place=athinaikonin&walk=1) · [In den Saal des Kaggelarios](https://koroni-3d.github.io/?lang=de&hdr=1&place=kaggein) · [Leichter Start](https://koroni-3d.github.io/?lang=de&safe=1)

## Der Lichtvergleich

Wähle auf der Startseite **HDR**. Mit W, A, S und D bewegst du dich. Drücke Q, um dich frei mit der Maus umzusehen. Esc gibt den Mauszeiger zurück. Auf dem Handy bewegst du dich mit dem Steuerkreis und streichst mit der anderen Hand über das Bild. Wähle mit K das Athinaikon. Achte beim Schritt von der Straße in den Laden darauf, wie sich die Belichtung einpendelt. Beobachte die Reflexion in der Scheibe und das Licht unter den Regalen.

Bleib an einer Stelle stehen und drücke zweimal **N**. Sonne und Grundlicht des Himmels bleiben an. Du siehst, welchen Anteil das vom Raum zurückgeworfene Licht hat. Die Berechnung startet nach dem Laden der Geometrie. Die Hilfe H zeigt GI an, sobald das Lichtfeld bereitsteht. L ändert das Tageslicht, P speichert die Aufnahme.

## Wie das Bild entsteht

Die eigene Spiel-Engine verbindet die Karte, die baulichen Veränderungen der Epochen, das Gehen, die Kollisionen, die Bewegung der Bewohner, die Kamera und die Beleuchtung. Der JavaScript- und GLSL-Code nutzt WebGL 2 sowie Three.js für Mathematik, Szenenverwaltung und die Darstellung der Dreiecke.

- **HDR**. Der Farbpuffer RGBA16F erhält lineare Helligkeiten auch oberhalb des Bildschirmweißes. Die Belichtungssteuerung misst logarithmische Helligkeiten. Sehr helle Flächen streuen etwas Licht in benachbarte Pixel. Browserbild und Bilder zum Speichern verwenden sRGB mit normalem Ausgabedynamikumfang.
- **Globale Beleuchtung**. Ein eigener Web Worker bildet die Oberflächen rund um den Besucher in einem räumlichen Gitter ab. Er prüft Sichtstrahlen zur Sonne und zu örtlichen Leuchten. In 26 Richtungen ermittelt er, welche Flächen einander sehen. Damit tragen auch Wände hinter der Kamera zum Licht bei. Mit jedem Rechenschritt geben die Flächen farbiges, diffus reflektiertes Licht weiter. Die Engine speichert das Ergebnis als sphärische Harmonische erster Ordnung.
- **Zwei Qualitätsstufen**. Bei `hdr=1` wird mit 76 × 40 × 76 Zellen von je 46 Zentimetern und zwei Reflexionen gerechnet. Bei `hdr=2` sind es 96 × 48 × 96 Zellen von je 36 Zentimetern und drei Reflexionen. Das Gitter folgt der Kamera und ist horizontal rund 35 Meter breit. Wo zwei Berechnungen überlappen, blendet die Engine zwischen den entsprechenden Weltpunkten über. In der Ferne dominiert das allgemeine Himmelslicht.
- **Schatten und Glas**. Die Fußgänger in der Nähe haben eine eigene bewegte Tiefenkarte. Auf höchster Stufe wird auch der Gebäudeschatten mit wachsendem Abstand zwischen Hindernis und Empfänger weicher. Die beiden Ladenscheiben spiegeln die Straße mithilfe einer zweiten Kamera, deren Aufnahme an der Glasfläche endet.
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
node tools/build.mjs --dev --bench
python3 tools/lighting/in_town.py daylight +start +kaggein dim sofin gate
```

Για τις δοκιμές εικόνας χρειάζονται το Chromium, το Playwright και η Pillow. Für die Bildprüfungen brauchst du Chromium, Playwright und Pillow.

