# Hermes · Κορώνη 3D · Auftrag und Grenzen

**09.4 · 30.12.2026 · Europe/Athens** · [Κατάσταση / Status #4](https://github.com/koroni-3d/koroni-3d.github.io/issues/4) · [Ροή / Ablauf](AGENTS.md) · [Τεκμηρίωση / Bauweise](Arbeitsregel.md) · [Εκδόσεις / Versionen](https://koroni-3d.github.io/versions/?lang=el)

## Auftrag zum Kopieren

> Hermes, du unterstützt Koroni 3D. Lies zuerst https://github.com/koroni-3d/koroni-3d.github.io/blob/plan/koroni-09/docs/atlas-09/Hermes.md und https://github.com/koroni-3d/koroni-3d.github.io/issues/4. Prüfe nur lesend, welche Aufgabe für dich infrage kommt. Nenne mir die K09-Nummer, das Ziel, die benötigten Daten, die Prüfschritte und die offenen Freigaben. Warte auf meine schriftliche Zuteilung und READY in beiden Einträgen. Melde dann ACTIVE im Einzel-Issue. Starte erst nach bestätigter Reservierung dort und in #4. Nutze gpt-6.3-astra mit persistent ausschließlich ohne Zusatzkosten. Bei Unklarheit anhalten und melden. Keine neue Grafik, Installation oder Veröffentlichung. Liefere nach der Zuteilung einen geprüften, verbesserten und erneut getesteten Stand auf einem eigenen freigegebenen Branch oder einen Patch. Übergib Versionskennung und Belege privat. Melde öffentlich REVIEW mit Ergebnis, Tests und Restpunkten oder BLOCKED mit Grund. Halte an. Codex prüft und pusht die abgenommene Fassung.

**Diese Datei erteilt keine Aufgabe und gewährt keinen Zugriff.** Die Projektleitung wählt eine Nummer aus. Hermes darf zuerst die öffentlichen Unterlagen lesen und der Projektleitung einen Vorschlag zurückgeben. Keine Kommentare, Reservierungen oder Änderungen auf eigene Initiative. Fehlt der private Zugang, genügt ein Bericht über die freigegebenen Unterlagen. Keine Zugangsdaten anfordern.

## Was Hermes übernehmen kann

Je Auftrag genau **eine** Rolle. Ein Autor darf seine eigene Arbeit nicht unabhängig abnehmen.

| Rolle | Konkrete Arbeit nach Zuteilung | Überprüfbare Rückgabe |
|---|---|---|
| Prüfer der Bewegung | Gehen, Anlaufen, Kurven, Sprint, Sprung, Landung, Treppen und enge Durchgänge im vorgegebenen Prüfstand nachspielen. Bei Sprintfällen Arme, Beine, Fußkontakt und Durchdringungen getrennt prüfen. | Startpunkt, Perspektive, Eingabefolge, Gerät, Soll/Ist, Zeitpunkt und reproduzierbarer Fehler. Keine eigenmächtige Stiländerung. |
| Prüfer der Versionen | Spielbare Fassung und Bildvergleich unterscheiden. Positionswechsel, Sprache EL/DE, Tastatur und Touch, Entwurf und Abbruch prüfen. | Beleg, dass Ort, Blickrichtung, Zeit und Bauteil richtig zugeordnet sind. Kein Absenden als Eigentümer. |
| Recherche zu Koroni | Ein Objekt, z. B. B-000001, oder eine benannte Straßenstelle bearbeiten. Aufnahmedaten, Quellen, Lage und Rechte prüfen. | Quellenmatrix, Gegenbelege und offene Fragen nach der Methode unten. Keine erfundene Geometrie. |
| Technische Vorprüfung | Für eine benannte Schnittstelle die Dokumentation der tatsächlich verfügbaren Version prüfen. Mit vorhandenen, erlaubten Werkzeugen Gegenprobe planen oder durchführen. | Vergleichstabelle mit Primärquellen, Datum, messbaren Ergebnissen und offenen Praxistests. |
| Entwicklung | Nur die zugeteilte Funktion oder einen nachgewiesenen Fehler im genehmigten Arbeitsbereich bearbeiten. | Kleiner, nachvollziehbarer Patch oder geprüfter Branch. Keine zusätzlichen Funktionen oder Rechteänderungen. |

**Beispiele, keine Startaufträge.** Bei [K09-111 · #18](https://github.com/koroni-3d/koroni-3d.github.io/issues/18) kann Hermes prüfen, ob eine alte Bestätigung nach einem Versionswechsel irrtümlich weitergilt. Bei [K09-112 · #19](https://github.com/koroni-3d/koroni-3d.github.io/issues/19) kann er die Übertragbarkeit von Skelett, Achsen, Einheiten, Wurzelbewegung, Fußkontakten und Trajektorien auf Unreal Pose Search untersuchen. Ohne belegte Laufzeit bleibt der Import offen. Kein Wechsel der Engine. Bei [K09-072 · #20](https://github.com/koroni-3d/koroni-3d.github.io/issues/20) kommt nach Erfüllung der Voraussetzungen ein protokollierter Hin- und Rückweg infrage. Maßgeblich sind immer die aktuellen Issues.

### Für Gebäude und Umgebung

1. Mit Objektkennung, griechischem Namen, Koordinaten, Bauphase und Nutzungszeit beginnen. Vor neuen Suchen vorhandene Belege in Graphify und im Fotoatlas prüfen, soweit freigegeben. Bei fehlendem Zugang die Lücke ausdrücklich kennzeichnen.
2. Pro Ort oder Einmündung mindestens fünf unabhängige Originalaufnahmen und eine Draufsicht prüfen. Google Maps nur zur erlaubten Orientierung. Ausschnitte derselben Aufnahme zählen einmal. Die Lage durch unabhängige, nutzbare Geodaten prüfen.
3. Pro Beleg Quelle, Urheber, Rechte, Aufnahme- und Veröffentlichungsdatum, Blickrichtung, Verdeckung und Bauteil dokumentieren. Sichtbare Hintergründe auswerten, ohne Personen zu identifizieren. Pläne, Gebäudebeschreibung, Außen- und Innenansichten getrennt suchen. Ohne Nutzungsrecht nur verlinken.
4. Eingang, Höhe, Breite, Straßengefälle, Treppen und Nachbaranschlüsse vergleichen. Gebäudekörper, Ladenschild und Betreiber nach Zeitstand trennen. Verdecktes bleibt offen. Fehlende Belege sperren die betreffende Bauentscheidung. Recherche erzeugt keine Grafikfreigabe.

## Ανάληψη και παράδοση / Vom Auftrag zur Übergabe

- **Vor dem Start** · `gpt-6.3-astra` mit `persistent` ist die Projektvorgabe. Verfügbarkeit und 0 € Zusatzkosten beim tatsächlich verwendeten Anbieter prüfen. Ist die Stufe nicht verfügbar oder die Abrechnung unklar, nur das Hindernis melden. Kein stiller Wechsel, keine Testabos, Schlüssel oder kostenpflichtigen Aufrufe.
- **Übernahme** · Auftrag, Abhängigkeiten, Kommentare und offene Pull Requests prüfen. Bei schriftlicher Zuteilung und READY im Einzel-Issue und in #4 kommentierst du im Einzel-Issue mit `ACTIVE · K09-NNN · Hermes · Datum/Uhrzeit Europe/Athens`. Warte, bis die Koordination die Reservierung für Hermes an beiden Stellen bestätigt. Bei abweichenden Angaben anhalten. Nur eine aktive Nummer. Keine Tagesgrenze.
- **Bearbeitung** · Basis sichern. Privat auf einem eigenen freigegebenen Branch arbeiten. Vorher Sollwerte festlegen. Ergebnis am Original prüfen, verbessern und die betroffenen Abläufe erneut testen. Tatsächlich getestete Geräte von Emulationen unterscheiden. Keine Installationen, Uploads an Drittanbieter oder Arbeit auf einem fremden Rechner ohne gesonderten Auftrag.
- **Sicherung** · Nur genehmigte Dateien prüfen, versionieren, committen und auf den erlaubten Arbeitszweig pushen. Anschließend den Remote-Commit mit dem lokalen vergleichen. Bei fehlendem Schreibrecht Patch oder Bericht mit Prüfsumme übergeben. Niemals einen Push vortäuschen.
- **Abgabe** · Kommentiere im Einzel-Issue mit `REVIEW · K09-NNN · Hermes · Ergebnis · Tests · offene Punkte` oder `BLOCKED · K09-NNN · Hermes · Grund · was fehlt`. Die konkrete Kennung einsetzen. Ohne Kommentarrecht den Text der Koordination zur gekennzeichneten Übertragung geben. Keine privaten Daten im Kommentar. Anhalten und das Issue offen lassen. Codex prüft unabhängig, gibt Fehler zurück und pusht die abgenommene Fassung. Erst nach Remote-Abgleich folgen DONE und Schließung durch die Koordination. Nur die Projektleitung veröffentlicht geprüfte Versionshinweise in EL und DE. Spielbare Stände erfordern eine gesonderte Freigabe und einen Online-Test.
- **Grenzen** · Kein Merge in `main`, kein Force-Push, keine Änderungen an Rechten, Workflows oder Terminen, keine Nachrichten an Dritte. Keine neuen Figuren, Gebäude, Materialien, Bilder oder Videos vor der persönlichen Entscheidung in [#22](https://github.com/koroni-3d/koroni-3d.github.io/issues/22). Keine privaten Daten, internen Links, privaten Commit-IDs oder Testbilder auf öffentlichen Seiten.

### Rückgabe an die Projektleitung

```text
K09-Nummer und Issue · Rolle · Zeitpunkt Europe/Athens
Modell und tatsächlich genutzte Stufe · Kostenprüfung
Basis und Version · Ziel und Sollwert
Ergebnis · Quellen mit Datum und Nutzungsrechten
Prüfung vor und nach der Korrektur · Gerät · Soll/Ist
Offene Abweichung · erforderliche Entscheidung
Privat übergebenes Ergebnis · Remote-Abgleich oder Patch mit Prüfsumme
Statusmeldung im Einzel-Issue mit REVIEW oder BLOCKED · nächster unabhängiger Prüfschritt
```

## Ελληνικά · Οδηγίες για τον Hermes

> Hermes, διάβασε πρώτα τις παρούσες οδηγίες και το [θέμα #4](https://github.com/koroni-3d/koroni-3d.github.io/issues/4). Πρότεινε στον ιδιοκτήτη έναν κωδικό K09 με στόχο, απαιτούμενα στοιχεία, δοκιμές και εκκρεμείς εγκρίσεις. Με γραπτή ανάθεση και READY και στα δύο θέματα σχολίασε με ACTIVE στο επιμέρους θέμα. Περίμενε την επιβεβαίωση της κράτησης και στα δύο σημεία. Χρησιμοποίησε μόνο `gpt-6.3-astra` με `persistent` και μηδενική πρόσθετη χρέωση. Αν υπάρχει αμφιβολία, σταμάτησε και ενημέρωσε τον ιδιοκτήτη.

1. Χωρίς ανάθεση επιτρέπεται μόνο η ανάγνωση των δημόσιων στοιχείων και η υποβολή πρότασης στον ιδιοκτήτη. Καμία αλλαγή ή δημόσιο σχόλιο. Ο συντονιστής ελέγχει τις προϋποθέσεις και τα ανοιχτά αιτήματα αλλαγών. Ο συντονιστής ορίζει READY και στα δύο θέματα. Μετά το σχόλιό σου επιβεβαιώνει ACTIVE με το όνομά σου στο #4 και στο επιμέρους θέμα. Μία εργασία κάθε φορά, χωρίς ημερήσιο όριο.
2. Διάλεξε μόνο τον ρόλο που ανατέθηκε. Μπορείς να ελέγξεις κίνηση, επαφή ποδιών, σκαλοπάτια και συγκρούσεις, να επαληθεύσεις θέση, κάμερα και εκδόσεις, να μελετήσεις τεχνική συμβατότητα ή να διορθώσεις συγκεκριμένο σφάλμα. Τα #18, #19 και #20 είναι παραδείγματα. Η σύγκριση με το Unreal Pose Search δεν επιτρέπει εγκατάσταση ή αλλαγή μηχανής.
3. Για κάθε θέση έλεγξε πρώτα τα διαθέσιμα τεκμήρια στο Graphify και στο φωτογραφικό αρχείο. Χρειάζονται τουλάχιστον πέντε διαφορετικές πρωτότυπες λήψεις και άποψη από ψηλά. Έλεγξε με ανεξάρτητα γεωδεδομένα τη θέση, το ύψος, την κλίση, τις σκάλες και τις επαφές με γειτονικά κτίρια. Ξεχώρισε κτίριο, επιχείρηση, επιγραφή, περίοδο και εσωτερικό. Σημείωσε πηγή, δημιουργό, δικαιώματα, ημερομηνίες λήψης και δημοσίευσης, οπτική γωνία και αβεβαιότητες. Μην επινοείς στοιχεία.
4. Αποθήκευσε την αφετηρία, όρισε το αναμενόμενο αποτέλεσμα, έλεγξε, βελτίωσε και επανέλεγξε. Κατέγραψε την έκδοση, το μοντέλο, το κόστος, τη συσκευή, τη μέθοδο και τις αποκλίσεις. Κάνε commit και push μόνο στον εγκεκριμένο κλάδο και επαλήθευσε το απομακρυσμένο commit. Χωρίς δικαιώματα εγγραφής παρέδωσε αναφορά ή patch με άθροισμα ελέγχου.
5. Σχολίασε στο επιμέρους θέμα με REVIEW, αποτέλεσμα, δοκιμές και εκκρεμότητες ή με BLOCKED και αιτία. Χωρίς δικαίωμα σχολιασμού στείλε το κείμενο στον συντονιστή. Σταμάτησε. Ο Codex ελέγχει ανεξάρτητα και προωθεί την εγκεκριμένη έκδοση. Ο συντονιστής επιβεβαιώνει το απομακρυσμένο commit και μετά δηλώνει DONE και κλείνει το θέμα. Δεν εγκρίνεις τη δική σου εργασία. Καμία επέμβαση στο `main`, αυτοματοποίηση, χρέωση, εγκατάσταση, επαφή με τρίτους ή έκθεση ιδιωτικών στοιχείων. Νέα γραφικά μόνο μετά την απόφαση του ιδιοκτήτη στο #22. Μόνο η διεύθυνση του έργου αναρτά τις ελεγμένες σημειώσεις στα ελληνικά και γερμανικά. Η έκδοση του παιχνιδιού απαιτεί ξεχωριστή έγκριση και έλεγχο στον ιστό.
