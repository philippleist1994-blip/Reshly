# Smart Einkauf – Hosting in 3 Schritten

Die App besteht nur aus statischen Dateien. Du brauchst keinen Server und keine Datenbank.

## 1. Kostenlos veröffentlichen (eine Möglichkeit reicht)
- **Netlify Drop:** app.netlify.com/drop öffnen und den entpackten Ordner hineinziehen. Du erhältst sofort einen https-Link.
- **Cloudflare Pages:** Pages-Projekt anlegen, „Direct Upload“ wählen, Ordner hochladen.
- **GitHub Pages:** Dateien in ein Repository legen und unter „Settings → Pages“ aktivieren.

Der Link muss mit https beginnen, sonst ist die App nicht installierbar.

## 2. Installieren
Link am Smartphone öffnen, dann „Zum Startbildschirm“ (iPhone: Teilen-Menü, Android: Browser-Menü „App installieren“).

## 3. KI-Schlüssel eintragen (jeder Nutzer selbst, einmalig)
1. aistudio.google.com/apikey öffnen, mit Google-Konto anmelden, Schlüssel erstellen.
2. In der App unter „KI-Einstellungen“ einfügen. Er bleibt nur auf dem Gerät.

Danach: Rezepte einlesen, Zutaten prüfen, zur Liste hinzufügen.

## Hinweise
- Das Modell steht in den KI-Einstellungen (Standard: gemini-3.5-flash-lite). Falls Google es umbenennt, dort ändern.
- Im kostenlosen Google-Tarif gelten Tageslimits, und Google darf die gesendeten Bilder zur Produktverbesserung nutzen.
- Nach Änderungen an den Dateien in sw.js die Version „se-v14“ hochzählen, damit Geräte die neue Fassung laden. 
