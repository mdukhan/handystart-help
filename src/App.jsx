import { useMemo, useState } from "react";

const guides = [
  {
    id: "first-steps",
    category: "Erste Schritte",
    title: "Dein Handy startklar machen",
    description: "Die wichtigsten Einstellungen für deinen Start.",
    time: "5 Min.",
    icon: "✦",
    color: "blue",
    steps: [
      { title: "Handy einschalten", text: "Halte die Ein-/Aus-Taste gedrückt, bis das Herstellerlogo erscheint. Folge anschließend den Hinweisen auf dem Bildschirm." },
      { title: "Sprache und Region auswählen", text: "Wähle Deutsch als Sprache und Deutschland als Region. So stimmen Datums-, Uhrzeit- und Tastatureinstellungen." },
      { title: "Mit WLAN verbinden", text: "Wähle dein vertrautes WLAN aus und gib das WLAN-Passwort ein. Das erleichtert die nächsten Einrichtungsschritte." },
      { title: "Mit deinem Konto anmelden", text: "Melde dich mit deinem persönlichen Apple- oder Google-Konto an. Damit kannst du Apps und Einstellungen sichern." },
    ],
  },
  {
    id: "contacts",
    category: "Kontakte",
    title: "Kontakte übertragen",
    description: "So nimmst du deine Kontakte einfach mit.",
    time: "4 Min.",
    icon: "↗",
    color: "mint",
    steps: [
      { title: "Altes Handy bereithalten", text: "Lade dein altes Handy auf und verbinde es mit dem WLAN. Lass beide Geräte während der Übertragung eingeschaltet." },
      { title: "Übertragungsoption wählen", text: "Android bietet die Übertragung über Google an. Bei iPhones kannst du die Funktion „Schnellstart“ oder iCloud verwenden." },
      { title: "Kontakte synchronisieren", text: "Melde dich auf dem neuen Handy mit demselben Konto an und aktiviere die Kontaktsynchronisierung in den Einstellungen." },
    ],
  },
  {
    id: "whatsapp",
    category: "Apps & Nachrichten",
    title: "WhatsApp einrichten",
    description: "WhatsApp installieren und Nachrichten übernehmen.",
    time: "6 Min.",
    icon: "✉",
    color: "yellow",
    steps: [
      { title: "WhatsApp installieren", text: "Öffne den Google Play Store oder Apples App Store. Suche nach „WhatsApp Messenger“ und tippe auf „Installieren“." },
      { title: "Nummer bestätigen", text: "Öffne WhatsApp und gib deine Telefonnummer ein. Bestätige sie mit dem Code aus der SMS." },
      { title: "Backup wiederherstellen", text: "Wenn du ein Backup hast, folge der angezeigten Anleitung. Verwende dafür dasselbe Google- oder iCloud-Konto wie zuvor." },
    ],
  },
  {
    id: "wifi",
    category: "Internet & WLAN",
    title: "Mit dem WLAN verbinden",
    description: "Verbinde dein Handy mit dem Internet zu Hause.",
    time: "2 Min.",
    icon: "⌁",
    color: "purple",
    steps: [
      { title: "WLAN-Einstellungen öffnen", text: "Öffne „Einstellungen“ und tippe auf „WLAN“ oder „Netzwerk & Internet“." },
      { title: "Netzwerk auswählen", text: "Tippe auf den Namen deines Heimnetzwerks. Du findest ihn oft auf der Rückseite deines Routers." },
      { title: "Passwort eingeben", text: "Gib den WLAN-Schlüssel ein und tippe auf „Verbinden“. Das Passwort unterscheidet zwischen Groß- und Kleinschreibung." },
    ],
  },
];

const faqs = [
  { question: "Was mache ich, wenn ich mein WLAN-Passwort vergessen habe?", answer: "Das WLAN-Passwort steht häufig auf einem Aufkleber an deinem Router. Du kannst es auch in den WLAN-Einstellungen eines bereits verbundenen Geräts nachsehen oder bei deinem Internetanbieter erfragen." },
  { question: "Wie kann ich meine Fotos auf das neue Handy übertragen?", answer: "Am einfachsten geht es über ein Backup in Google Fotos oder iCloud. Öffne die Foto-App auf dem neuen Handy und melde dich mit demselben Konto an. Je nach Menge der Fotos kann der Download etwas dauern." },
  { question: "Warum wird meine SIM-Karte nicht erkannt?", answer: "Schalte dein Handy aus und prüfe, ob die SIM-Karte richtig im Kartenfach liegt. Starte das Gerät danach neu. Wenn die SIM weiterhin nicht erkannt wird, hilft dein Mobilfunkanbieter weiter." },
  { question: "Wie mache ich die Schrift auf dem Bildschirm größer?", answer: "Öffne die Einstellungen und suche nach „Schriftgröße“ oder „Anzeige“. Dort kannst du die Schrift vergrößern. Je nach Handy-Modell kann die Bezeichnung leicht abweichen." },
  { question: "Kann ich meine Handynummer beim Wechsel behalten?", answer: "Ja, normalerweise kannst du deine Rufnummer mitnehmen. Kontaktiere dafür deinen bisherigen oder neuen Mobilfunkanbieter. Die Rufnummernmitnahme ist nicht an die Übertragung deiner Kontakte gebunden." },
  { question: "Was kann ich tun, wenn eine App nicht funktioniert?", answer: "Schließe die App vollständig und öffne sie erneut. Prüfe, ob es ein Update gibt und ob dein Handy mit dem Internet verbunden ist. Ein Neustart des Handys hilft bei vielen vorübergehenden Problemen." },
];

const navigation = [
  { id: "start", label: "Startseite", icon: "⌂" },
  { id: "anleitungen", label: "Anleitungen", icon: "▤" },
  { id: "fragen", label: "Häufige Fragen", icon: "?" },
  { id: "support", label: "Support", icon: "♡" },
];

function Icon({ children, className = "" }) {
  return <span aria-hidden="true" className={`icon ${className}`}>{children}</span>;
}

function Header({ active, onNavigate }) {
  return (
    <header className="topbar">
      <a className="university-brand" href="#start" onClick={() => onNavigate("start")} aria-label="HandyStart Startseite">
        <span className="uh-mark"><span>UH</span><span className="uh-building">♜</span></span>
        <span className="university-name">Universität Hamburg<small>DER FORSCHUNG | DER LEHRE | DER BILDUNG</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Hauptnavigation">
        {navigation.map((item) => (
          <button key={item.id} className={active === item.id ? "nav-link active" : "nav-link"} onClick={() => onNavigate(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>
      <button className="header-help" onClick={() => onNavigate("support")}><span>Fragen?</span><b>Hilfe bekommen</b><Icon>↗</Icon></button>
    </header>
  );
}

function MobileNav({ active, onNavigate }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile Navigation">
      {navigation.map((item) => (
        <button key={item.id} className={active === item.id ? "mobile-nav-item active" : "mobile-nav-item"} onClick={() => onNavigate(item.id)}>
          <span>{item.icon}</span><small>{item.label}</small>
        </button>
      ))}
    </nav>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
    </div>
  );
}

function GuideCard({ guide, onClick, compact = false }) {
  return (
    <button className={`guide-card ${compact ? "compact" : ""}`} onClick={() => onClick(guide)}>
      <span className={`guide-icon ${guide.color}`}><Icon>{guide.icon}</Icon></span>
      <span className="guide-card-copy"><small>{guide.category}</small><strong>{guide.title}</strong><span>{guide.description}</span></span>
      <span className="guide-card-meta"><small>{guide.time} lesen</small><span aria-hidden="true">↗</span></span>
    </button>
  );
}

function GuideDialog({ guide, onClose }) {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  if (!guide) return null;
  const current = guide.steps[step];

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="guide-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="dialog-top">
          <span className={`guide-icon ${guide.color}`}><Icon>{guide.icon}</Icon></span>
          <button className="close-button" onClick={onClose} aria-label="Anleitung schließen">×</button>
        </div>
        {completed ? (
          <div className="guide-complete">
            <span className="complete-mark">✓</span>
            <p className="eyebrow">GESCHAFFT</p>
            <h2 id="dialog-title">Gut gemacht!</h2>
            <p>Du hast die Anleitung „{guide.title}“ abgeschlossen.</p>
            <button className="primary-button" onClick={onClose}>Zurück zur Übersicht</button>
          </div>
        ) : (
          <>
            <p className="eyebrow">{guide.category.toUpperCase()} · {guide.time.toUpperCase()}</p>
            <h2 id="dialog-title">{guide.title}</h2>
            <div className="step-progress">
              <div><span>Schritt {step + 1} von {guide.steps.length}</span><span>{Math.round(((step + 1) / guide.steps.length) * 100)} %</span></div>
              <span className="progress-track"><span style={{ width: `${((step + 1) / guide.steps.length) * 100}%` }} /></span>
            </div>
            <article className="instruction">
              <span className="instruction-number">{String(step + 1).padStart(2, "0")}</span>
              <div><h3>{current.title}</h3><p>{current.text}</p></div>
            </article>
            <div className="dialog-actions">
              <button className="secondary-button" onClick={() => setStep((value) => value - 1)} disabled={step === 0}>Zurück</button>
              <button className="primary-button" onClick={() => step === guide.steps.length - 1 ? setCompleted(true) : setStep((value) => value + 1)}>
                {step === guide.steps.length - 1 ? "Anleitung abschließen" : "Weiter"} <span>→</span>
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("start");
  const [query, setQuery] = useState("");
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [showAllFaq, setShowAllFaq] = useState(false);
  const [ticketStatus, setTicketStatus] = useState("");
  const [tickets, setTickets] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("handystart-tickets") || "[]");
    } catch {
      return [];
    }
  });

  const filteredGuides = useMemo(() => guides.filter((guide) =>
    `${guide.category} ${guide.title} ${guide.description}`.toLowerCase().includes(query.toLowerCase()),
  ), [query]);
  const filteredFaqs = useMemo(() => faqs.filter((faq) =>
    `${faq.question} ${faq.answer}`.toLowerCase().includes(query.toLowerCase()),
  ), [query]);

  function navigate(section) {
    setActive(section);
    if (section === "start") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function submitTicket(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const ticket = {
      id: `HS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      name: formData.get("name").toString().trim(),
      email: formData.get("email").toString().trim(),
      topic: formData.get("topic").toString(),
      message: formData.get("message").toString().trim(),
      created: new Date().toLocaleDateString("de-DE"),
    };
    const updatedTickets = [ticket, ...tickets];
    try {
      localStorage.setItem("handystart-tickets", JSON.stringify(updatedTickets));
    } catch {
      setTicketStatus("Deine Anfrage konnte nicht gespeichert werden. Prüfe, ob dein Browser das Speichern erlaubt.");
      return;
    }
    setTickets(updatedTickets);
    setTicketStatus(`Deine Anfrage ${ticket.id} wurde auf diesem Gerät gespeichert.`);
    event.currentTarget.reset();
  }

  const hasSearch = query.trim().length > 0;

  return (
    <>
      <Header active={active} onNavigate={navigate} />
      <main>
        <section className="hero" id="start">
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-dash" /> HANDYSTART · DEIN DIGITALER WEGWEISER</p>
            <h1>Dein neues Handy.<br /><span>Einfach startklar.</span></h1>
            <p className="hero-description">Schritt für Schritt zu deinem neuen Handy – verständlich erklärt, ganz in deinem Tempo.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => navigate("anleitungen")}>Anleitungen entdecken <span>→</span></button>
              <button className="quiet-button" onClick={() => navigate("fragen")}>Häufige Fragen</button>
            </div>
            <div className="hero-proof"><span className="proof-check">✓</span> Einfach erklärt <i /> <span className="proof-check">✓</span> Jederzeit nachlesen</div>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="hero-circle circle-large" /><div className="hero-circle circle-small" />
            <div className="phone phone-back"><div className="phone-camera" /><div className="phone-screen-back"><span>Hallo!</span><b>Schön, dass du da bist.</b><i>Dein Start. Ganz einfach.</i></div></div>
            <div className="phone phone-front"><div className="phone-speaker" /><div className="phone-screen"><span className="screen-greeting">DEIN HANDY-START</span><b>Alles<br />bereit.</b><span className="screen-check">✓</span><i>Schritt für Schritt</i></div></div>
            <span className="float-star star-a">✳</span><span className="float-star star-b">✦</span>
            <span className="float-pill">Ganz in deinem Tempo <b>↗</b></span>
          </div>
        </section>

        <section className="quick-stats" aria-label="Das findest du hier">
          <div><span className="stat-icon">▤</span><p><strong>Schritt für Schritt</strong><small>Leicht verständliche Anleitungen</small></p></div>
          <div><span className="stat-icon">?</span><p><strong>Die häufigsten Fragen</strong><small>Schnelle Antworten für dich</small></p></div>
          <div><span className="stat-icon">♡</span><p><strong>Persönliche Hilfe</strong><small>Wir sind für dich da</small></p></div>
        </section>

        <section className="content-section guide-section" id="anleitungen">
          <SectionHeading eyebrow="GUT ANGELEITET" title="Womit möchtest du starten?" />
          <div className="guide-grid">
            {filteredGuides.map((guide) => <GuideCard key={guide.id} guide={guide} onClick={setSelectedGuide} />)}
            {hasSearch && filteredGuides.length === 0 && <p className="empty-results">Keine passende Anleitung gefunden. Such nach einem anderen Begriff.</p>}
          </div>
        </section>

        <section className="faq-section" id="fragen">
          <div className="faq-layout">
            <div className="faq-intro">
              <p className="eyebrow">SCHON MAL GEFRAGT?</p>
              <h2>Die häufigsten<br />Fragen.</h2>
              <p>Hier findest du schnelle Antworten auf das, was viele beim Start wissen möchten.</p>
              <div className="faq-search"><Icon>⌕</Icon><input aria-label="Anleitungen und Fragen durchsuchen" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Frage oder Thema suchen" /><span>↵</span></div>
            </div>
            <div className="faq-list">
              {(hasSearch || showAllFaq ? filteredFaqs : faqs.slice(0, 4)).map((faq, index) => (
                <article className={openFaq === index ? "faq-item open" : "faq-item"} key={faq.question}>
                  <button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                    <span>{faq.question}</span><b>{openFaq === index ? "−" : "+"}</b>
                  </button>
                  {openFaq === index && <p>{faq.answer}</p>}
                </article>
              ))}
              {hasSearch && filteredFaqs.length === 0 && <p className="empty-results">Keine passende Frage gefunden. Versuch einen anderen Suchbegriff.</p>}
              {!hasSearch && !showAllFaq && <button className="text-action faq-more" onClick={() => setShowAllFaq(true)}>Alle Fragen entdecken <span>→</span></button>}
            </div>
          </div>
        </section>

        <section className="support-section" id="support">
          <div className="support-copy">
            <span className="support-sticker">PERSÖNLICH FÜR DICH DA</span>
            <p className="eyebrow">WIR HELFEN WEITER</p>
            <h2>Manchmal hilft<br />ein Mensch am besten.</h2>
            <p>Du kommst nicht weiter oder hast eine andere Frage? Erstelle hier eine Anfrage – im Prototyp bleibt sie auf diesem Gerät gespeichert.</p>
            <div className="support-points"><span>✓ Anfrage übersichtlich erfasst</span><span>✓ Auf diesem Gerät gespeichert</span></div>
            {tickets.length > 0 && <div className="ticket-receipt"><strong>Deine letzte Anfrage</strong><span>{tickets[0].id} · {tickets[0].created}</span><small>Auf diesem Gerät gespeichert</small></div>}
          </div>
          <form className="ticket-form" onSubmit={submitTicket}>
            <div className="form-heading"><div><p className="eyebrow">SUPPORT-TICKET</p><h3>Wie können wir helfen?</h3></div><span className="form-icon">↗</span></div>
            <label>Dein Name<input name="name" autoComplete="name" placeholder="z. B. Alex Beispiel" required /></label>
            <label>Deine E-Mail-Adresse<input name="email" type="email" autoComplete="email" placeholder="name@beispiel.de" required /></label>
            <label>Worum geht es?
              <select name="topic" defaultValue="" required>
                <option value="" disabled>Bitte Thema auswählen</option>
                <option>Erste Einrichtung</option><option>Kontakte oder Daten übertragen</option><option>Apps und Nachrichten</option><option>Internet und WLAN</option><option>Sonstiges</option>
              </select>
            </label>
            <label>Deine Nachricht<textarea name="message" rows="3" placeholder="Beschreibe kurz, wobei du Hilfe brauchst …" required /></label>
            <button className="primary-button submit-button" type="submit">Anfrage absenden <span>→</span></button>
            <p className="privacy-note">Prototyp: Deine Anfrage wird nur in diesem Browser gespeichert und nicht an ein Support-Team gesendet.</p>
            {ticketStatus && <p className="form-status" role="status">{ticketStatus}</p>}
          </form>
        </section>

      </main>
      <footer className="footer">
        <a className="university-brand footer-brand" href="#start" onClick={() => navigate("start")}><span className="uh-mark"><span>UH</span><span className="uh-building">♜</span></span><span className="university-name">Universität Hamburg<small>DER FORSCHUNG | DER LEHRE | DER BILDUNG</small></span></a>
        <span>HandyStart · Gut ankommen, ganz einfach.</span>
        <span className="footer-note">Ein digitales Beispielprojekt</span>
      </footer>
      <MobileNav active={active} onNavigate={navigate} />
      <GuideDialog key={selectedGuide?.id || "closed"} guide={selectedGuide} onClose={() => setSelectedGuide(null)} />
    </>
  );
}

export default App;
