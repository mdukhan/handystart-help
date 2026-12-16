# HandyStart

Eine mobile-first React-App mit leicht verständlichen Handy-Anleitungen, häufigen Fragen und einem Support-Ticket-Prototyp.

## Lokal starten

Voraussetzung: Node.js 18 oder neuer.

```bash
npm install
npm run dev
```

Die von Vite angezeigte lokale Adresse im Browser öffnen.

## Produktion

```bash
npm run build
npm run preview
```

## Hinweis zum Support-Formular

Support-Anfragen werden im Browser unter `localStorage` gespeichert, damit der Demo-Ablauf ausprobiert werden kann. Es gibt noch keinen Server, keinen E-Mail-Versand und keine Verbindung zu einem Ticketsystem. Für den Produktivbetrieb muss das Formular an einen autorisierten Backend-Dienst angebunden und die Datenschutzhinweise müssen angepasst werden.
