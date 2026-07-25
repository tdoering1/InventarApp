# Bordvorrat: Einrichtung auf dem iPhone

Vorratsverwaltung für das Wohnmobil mit MHD-Überwachung und Barcode-Scanner.

## Inhalt des Pakets

| Datei | Zweck |
|---|---|
| `index.html` | die komplette App, Oberfläche und Logik |
| `zxing.min.js` | Barcode-Decoder, 336 KB, wird von Safari benötigt |
| `manifest.webmanifest` | macht die Seite als App installierbar |
| `sw.js` | Service Worker, hält die App offline verfügbar |
| `icon-192.png`, `icon-512.png` | Symbol auf dem Homescreen |

Alle Dateien müssen im gleichen Ordner liegen und ihre Namen behalten.

## Warum HTTPS nötig ist

Safari und Chrome geben die Kamera nur in einem sicheren Kontext frei, das heißt über
`https://` oder über `localhost`. Öffnest du die Datei direkt aus dem Handyspeicher,
läuft sie unter `file://` und der Kamerazugriff wird ohne Rückfrage verweigert. Das ist
eine Schutzmaßnahme der Browser und lässt sich nicht per Einstellung umgehen.

Die App funktioniert ohne HTTPS weiterhin, nur der Scan fällt aus. In der Scan-Ansicht
kannst du die Nummer dann von Hand eintippen.

## Einrichtung über GitHub Pages, kostenlos

1. Konto auf `github.com` anlegen, falls noch nicht vorhanden.
2. Neues Repository erstellen, Name zum Beispiel `bordvorrat`, Sichtbarkeit **Public**.
   Private Repositories können auf dem kostenlosen Plan keine Pages veröffentlichen.
3. Auf der Startseite des Repositories **Add file**, dann **Upload files** wählen und alle
   sechs Dateien aus diesem Paket hochladen. Danach **Commit changes**.
4. **Settings**, links **Pages**. Unter *Build and deployment* bei *Source* den Eintrag
   **Deploy from a branch** wählen, als Branch `main` und als Ordner `/ (root)`. **Save**.
5. Nach etwa einer Minute erscheint oben die Adresse in der Form
   `https://DEINNAME.github.io/bordvorrat/`. Diese Adresse im Safari auf dem iPhone öffnen.

Wenn dir ein öffentliches Repository nicht behagt: Bei **Netlify Drop**
(`app.netlify.com/drop`) ziehst du den Ordner ohne Konto in das Browserfenster und
bekommst sofort eine HTTPS-Adresse. Die ist dafür schlechter merkbar und an die Sitzung
gebunden.

## Als App auf dem iPhone einrichten

1. Adresse in **Safari** öffnen. Chrome auf dem iPhone kann keine Web-Apps installieren.
2. Teilen-Symbol antippen, dann **Zum Home-Bildschirm**.
3. App vom Homescreen starten. Sie läuft ohne Adressleiste und startet auch offline.
4. Beim ersten Scan fragt iOS nach der Kameraerlaubnis. Diese muss erteilt werden.
   Falls du versehentlich abgelehnt hast: Einstellungen, Safari, Kamera, dort auf
   *Fragen* oder *Erlauben* stellen und die App neu starten.

**Wichtig zur Datensicherheit auf iOS:** Safari löscht Website-Daten nach sieben Tagen
ohne Nutzung. Für Web-Apps, die auf dem Homescreen liegen, gilt diese Löschung nicht.
Nutze die App daher unbedingt vom Homescreen und nicht als Safari-Tab, und exportiere
regelmäßig eine JSON-Sicherung über *Einstellungen, Sicherung*.

## Was der Scanner leistet

**EAN-Barcode, der übliche Strichcode**

Liefert Bezeichnung, Marke und Füllmenge aus den offenen Datenbanken Open Food Facts
und Open Beauty Facts. Ein MHD ist im Strichcode nicht enthalten, er identifiziert nur
das Produkt, nicht die Charge. Die App springt deshalb nach dem Scan direkt in das
MHD-Feld, damit du das Datum von der Packung abtippst.

Abdeckung: gut bei Lebensmitteln und Getränken, dünn bei Kosmetik, praktisch nicht
vorhanden bei Bekleidung, Technik und Camping-Ausrüstung. Diese Positionen erfasst du
weiter von Hand.

**DataMatrix auf Arzneimitteln, der kleine quadratische Code**

Enthält seit der EU-Fälschungsschutzrichtlinie neben der Artikelnummer auch Chargen-
nummer und Verfallsdatum. Beides wird automatisch übernommen, das MHD musst du dort
nicht abtippen. Für die Bordapotheke ist das der eigentliche Gewinn.

**Bereits erfasster Artikel**

Wird eine Nummer erkannt, die schon im Bestand liegt, fragt die App, ob die Menge um
eins erhöht werden soll. So lässt sich der Einkauf zügig einbuchen.

**Netzverbindung**

Der Scan selbst arbeitet ohne Netz, der Decoder liegt lokal. Die Produktabfrage braucht
Netz. Ohne Verbindung wird die Nummer gespeichert und du trägst die Bezeichnung selbst
ein.

## Warnsystem

| Stufe | Auslöser |
|---|---|
| Abgelaufen | MHD überschritten |
| Kritisch | MHD in 7 Tagen oder weniger |
| Bald fällig | MHD in 30 Tagen oder weniger |
| Haltbar | darüber |
| Nachkaufen | Menge hat den Mindestbestand erreicht |

Die beiden Fristen sind unter *Einstellungen* änderbar. Der Fälligkeits-Horizont im
Dashboard zeigt alle Artikel mit MHD auf einer Zeitachse von minus 30 bis plus 90 Tagen.

## Bekannte Grenzen

- Die Erkennung von Strichcodes im Browser ist träger als in einer nativen App. Bei
  schlechtem Licht oder gewölbten Verpackungen kann sie mehrere Sekunden brauchen.
  Die Handeingabe in der Scan-Ansicht ist der Ausweg.
- Open Food Facts wird von Freiwilligen gepflegt. Bezeichnungen sind gelegentlich
  unvollständig oder englisch. Sie sind nach dem Scan frei überschreibbar.
- Die Daten liegen ausschließlich auf dem Gerät. Es gibt keine Synchronisation zwischen
  zwei Geräten. Der Austausch läuft über den JSON-Export.
