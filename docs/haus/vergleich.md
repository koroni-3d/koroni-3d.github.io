# Haus Tarsouli-Axelou · Fotovergleich

Die drei Bilder von C messier zeigen das Haus 2017. Für diese Ansichten wurden 197 markante Stellen von Hand zugeordnet. Dazu zählen die Ecken der Fensteröffnungen, die Scheitel der Bögen und die äußeren Kanten der Balkone. Ausgangspunkt war die [Bauaufnahme in der Arbeit von P. V. Kapelios](https://dspace.lib.ntua.gr/xmlui/handle/123456789/55421). Die Kamerapositionen sind Schätzungen im Koordinatensystem des Modells. Die EXIF-Brennweiten dienten als Ausgangswerte für die perspektivische Ausgleichung.

## Wie weit weichen die Bilder voneinander ab?

Die nachstehende Prüfung rechnet die [Passpunkte](vergleich-punkte.json) mit der Three.js-Kamera bei 960 Bildpunkten Breite nach. Die mittleren Bildabweichungen beschreiben die zur Anpassung verwendeten Punkte am Haus. Daraus lässt sich keine Vermessungsgenauigkeit der Architektur oder der geographischen Lage ableiten. Die Abweichungen zwischen den Punkten und in der Umgebung können größer sein.

| Ansicht | Punkte | Median der einfachen Pose | Median im Vergleich | Quadratisches Mittel im Vergleich | Maximum im Vergleich |
|---|---:|---:|---:|---:|---:|
| Hafen | 68 | 3,38 px | 3,38 px | 4,61 px | 15,04 px |
| Nordseite | 61 | 6,89 px | 5,46 px | 6,85 px | 18,74 px |
| Ostarkade | 68 | 8,71 px | 4,70 px | 8,84 px | 33,11 px |

Die [Kameradaten](vergleich.json) enthalten unter `pose` drei Koordinaten der Kamera, drei Koordinaten des Blickziels und den vertikalen Bildwinkel in Grad. Die alternative Projektion ergänzt in den Nahansichten einen geschätzten Rollwinkel und eine Verschiebung des Bildzentrums. Für die Ostarkade weicht die linke Dachkante am weitesten ab. Der Bildausschnitt zeigt dort mehr Dachfläche als auf dem Foto.

Für die Teleaufnahme vom Hafen bleibt die einfache Pose erhalten. Damit der Balkon im Vergleich erkennbar ist, können die simulierten Boote, Sonnenschirme und Palmen im Vordergrund im 3D-Bild vorübergehend ausgeblendet werden. Diese Vereinfachung sollte die Bildunterschrift ausweisen. Die Nachtaufnahmen zeigen andere Lichtverhältnisse und teilweise geöffnete Türen. Die digitale Besichtigung öffnet die Balkontüren. Das westliche Nebenhaus wurde mit zwei Fotos abgeglichen. Die Tiefe seines Dachs und die Materialien sind Annäherungen.

## Quellen und Nachrechnung

Alle drei Fotos stammen von C messier, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Die Datumsangaben folgen den Aufnahmedaten.

- [Hafen](https://commons.wikimedia.org/wiki/File:%CE%91%CF%81%CF%87%CE%BF%CE%BD%CF%84%CE%B9%CE%BA%CF%8C_%CE%A4%CE%B1%CF%81%CF%83%CE%BF%CF%8D%CE%BB%CE%B7%2C_%CE%9A%CE%BF%CF%81%CF%8E%CE%BD%CE%B7_2016.jpg), 2017-08-12, 82 mm
- [Nordseite](https://commons.wikimedia.org/wiki/File:%CE%91%CF%81%CF%87%CE%BF%CE%BD%CF%84%CE%B9%CE%BA%CF%8C_%CE%A4%CE%B1%CF%81%CF%83%CE%BF%CF%8D%CE%BB%CE%B7%2C_%CE%9A%CE%BF%CF%81%CF%8E%CE%BD%CE%B7_2105-HDR.jpg), 2017-08-13, 14 mm
- [Ostarkade](https://commons.wikimedia.org/wiki/File:%CE%91%CF%81%CF%87%CE%BF%CE%BD%CF%84%CE%B9%CE%BA%CF%8C_%CE%A4%CE%B1%CF%81%CF%83%CE%BF%CF%8D%CE%BB%CE%B7-%CE%91%CE%BE%CE%B5%CE%BB%CE%BF%CF%8D_1270.jpg), 2017-08-05, 14 mm

Die [Prüfung](vergleich-pruefung.mjs) lässt sich aus dem Projektordner nach `npm ci` mit `node work/villa/vergleich-pruefung.mjs` wiederholen. Die [Ergebnisse](vergleich-pruefung.json) enthalten auch die Differenzen zur numerischen Anpassung. Kleine Abweichungen entstehen durch die Rundung auf ganze Bildhöhen.
