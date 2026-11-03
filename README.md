# Online-Shop – Kursprojekt mit eigenen Erweiterungen

Ein Online-Shop im Stil von Amazon, gebaut mit **HTML, CSS und JavaScript** (ohne Framework).

Die Grundlage stammt aus dem Kurs **"JavaScript Tutorial Full Course – Beginner to Pro" von SuperSimpleDev** (YouTube). Nach dem Kurs habe ich die Übungen vom Kursende umgesetzt und eigene Funktionen ergänzt. Unten steht genau, was woher kommt.

🔗 **Live-Demo:** `https://DEIN-GITHUB-NAME.github.io/DEIN-REPO-NAME/amazon.html`

🔑 **Test-Zugang:** Name `Kunde`, Passwort `1234`

---

## Was man machen kann

- Produkte ansehen, **suchen**, nach **Prime** filtern und nach **Preis sortieren**
- Produkte in den **Warenkorb** legen (auch ohne Login)
- Im **Checkout** Menge und Lieferart wählen, die Kosten werden live berechnet
- **Einloggen**, dann bestellen
- Die eigenen **Bestellungen** ansehen und den **Lieferstatus** eines Pakets verfolgen

---

## Was woher kommt

### Aus dem Kurs (SuperSimpleDev)
- Grundaufbau, Design und Produktdaten
- Produktliste mit Klassen (`Product`, `Clothing`)
- Warenkorb mit `localStorage`
- Checkout: Lieferoptionen, Lieferdatum mit dayjs, Kostenübersicht mit Steuer
- Bestellung an einen Übungs-Server senden (`fetch`, `async/await`)

### Kursübungen, die ich umgesetzt habe
- **Bestellseite** wird mit JavaScript aus den gespeicherten Bestellungen gebaut, inklusive "Buy it again"
- **Tracking-Seite** liest Bestellung und Produkt aus der URL und zeigt einen Fortschrittsbalken
- **Suche** in Namen und Stichwörtern, Groß-/Kleinschreibung egal, auch mit Enter

### Eigene Erweiterungen
- **Prime-Filter**: "Alle / Nur Prime / Ohne Prime" und ein ✓-prime-Schild auf den Karten (Prime steht als `true/false` in der Produkt-JSON)
- **Preis sortieren**: aufsteigend und absteigend, kombinierbar mit Filter und Suche
- **"Keine Produkte gefunden"**, wenn Suche und Filter nichts übrig lassen
- **Warenkorb-Zahl** stimmt auf allen Seiten (gemeinsame Funktion per `export`)
- **Login-Fenster** über der Startseite, mit Test-Zugang
- **Login erst beim Bezahlen**: Stöbern und Warenkorb gehen ohne Login, für "Place your order" und die Bestellseite muss man eingeloggt sein. Nach dem Login landet man automatisch wieder dort, wo man hinwollte
- Produkte werden aus einer eigenen Datei (`backend/products.json`) geladen

---

## Was ich dabei gelernt habe

- DOM: Elemente finden und ändern (`querySelector`, `innerHTML`, `classList`)
- Events: `click`, `change`, `keydown`
- Arrays: `forEach`, `filter`, `sort`, `find`, `includes`
- ES-Module mit `import` / `export`
- Daten speichern mit `localStorage` und `JSON`
- Daten laden mit `fetch` und `async/await`
- Werte über die URL weitergeben (`URLSearchParams`)

---

## Ehrlicher Hinweis zum Login

Der Login ist ein **Übungs-Login**. Er läuft nur im Browser, die Konten stehen in einer JavaScript-Datei, und "eingeloggt" bedeutet nur, dass ein Name in `localStorage` steht. Das ist **kein echter Schutz**. Ein richtiger Login bräuchte einen Server mit verschlüsselten Passwörtern. Das lerne ich als Nächstes.

---

## Projektstruktur

```
amazon.html        Startseite mit Produkten, Suche, Filter und Login-Fenster
checkout.html      Warenkorb und Bezahlen
orders.html        Bestellungen
tracking.html      Lieferstatus
backend/           products.json (Produktdaten)
data/              Daten und Logik: Warenkorb, Produkte, Bestellungen, Konten
scripts/           Seiten-Logik (eine Datei pro Seite) + checkout/ + utils/
styles/            CSS (shared = für alle Seiten, pages = pro Seite)
images/            Produktbilder und Icons
```

---

## Lokal starten

Das Projekt benutzt **ES-Module**, deshalb funktioniert ein Doppelklick auf die HTML-Datei nicht. So geht's:

1. Ordner in **VS Code** öffnen
2. Erweiterung **Live Server** installieren
3. Rechtsklick auf `amazon.html` → **"Open with Live Server"**

---

## Credits

- Kurs, Grundcode und Produktbilder: [SuperSimpleDev](https://www.youtube.com/@SuperSimpleDev)
- Das Projekt ist ein Lernprojekt und hat nichts mit Amazon zu tun.
