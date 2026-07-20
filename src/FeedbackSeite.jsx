import { useState } from 'react'
import HilfeLeiste from './HilfeLeiste'
import ProjektNavigation from './ProjektNavigation'
import './App.css'

const FEEDBACK_ARTEN = [
  { wert: 'allgemein', label: 'allgemein' },
  { wert: 'idee', label: 'eine idee' },
  { wert: 'problem', label: 'ein problem' },
  { wert: 'sonstiges', label: 'sonstiges' },
]

export default function FeedbackSeite() {
  const startseite = window.location.pathname
  const [art, setArt] = useState('allgemein')
  const [nachricht, setNachricht] = useState('')
  const [kontakt, setKontakt] = useState('')
  const [website, setWebsite] = useState('')
  const [sendet, setSendet] = useState(false)
  const [status, setStatus] = useState(null)

  async function feedbackSenden(event) {
    event.preventDefault()
    if (sendet || nachricht.trim().length < 3) return

    setSendet(true)
    setStatus(null)

    try {
      const antwort = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/feedback-senden`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_KEY}`,
          },
          body: JSON.stringify({ art, nachricht, kontakt, website }),
        }
      )

      const daten = await antwort.json().catch(() => ({}))

      if (!antwort.ok) {
        throw new Error(daten.error || 'dein feedback konnte gerade nicht gesendet werden.')
      }

      setNachricht('')
      setKontakt('')
      setArt('allgemein')
      setStatus({ typ: 'erfolg', text: 'danke. dein feedback ist angekommen.' })
    } catch (fehler) {
      setStatus({
        typ: 'fehler',
        text: fehler instanceof Error
          ? fehler.message
          : 'dein feedback konnte gerade nicht gesendet werden.',
      })
    } finally {
      setSendet(false)
    }
  }

  return (
    <>
      <HilfeLeiste />
      <ProjektNavigation aktiv="feedback" />

      <div className="hintergrund">
        <div className="rauch rauch-1" />
        <div className="rauch rauch-2" />
        <div className="rauch rauch-3" />
      </div>

      <main className="feedback-seite">
        <div className="feedback-inhalt">
          <a className="ueber-zurueck" href={startseite}>
            zurück zu den schnipseln
          </a>

          <header className="feedback-kopf">
            <span className="ueber-kicker">deine gedanken zum projekt</span>
            <h1>feedback</h1>
            <p>
              Sag mir, was dir fehlt, was nicht funktioniert oder was diesen Ort
              ein kleines Stück besser machen könnte.
            </p>
          </header>

          <div className="feedback-raster">
            <section className="feedback-zettel">
              <span className="ueber-nummer">direkt hier</span>
              <h2>eine nachricht hinterlassen</h2>
              <p className="feedback-einleitung">
                Dein Feedback wird nicht öffentlich angezeigt. Du kannst es anonym
                senden oder freiwillig eine Kontaktmöglichkeit angeben, falls du
                eine Antwort möchtest.
              </p>

              <form className="feedback-formular" onSubmit={feedbackSenden}>
                <fieldset className="feedback-feldgruppe">
                  <legend>worum geht es?</legend>
                  <div className="feedback-arten">
                    {FEEDBACK_ARTEN.map(option => (
                      <button
                        key={option.wert}
                        type="button"
                        className={`feedback-art${art === option.wert ? ' feedback-art--aktiv' : ''}`}
                        onClick={() => setArt(option.wert)}
                        aria-pressed={art === option.wert}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="feedback-label" htmlFor="feedback-nachricht">
                  was möchtest du mir sagen?
                </label>
                <textarea
                  id="feedback-nachricht"
                  className="feedback-textarea"
                  value={nachricht}
                  onChange={event => {
                    setNachricht(event.target.value)
                    setStatus(null)
                  }}
                  maxLength={1500}
                  rows={8}
                  placeholder="dein gedanke, eine idee oder etwas, das dir aufgefallen ist ..."
                  required
                />
                <div className="feedback-meta">
                  <span>mindestens 3 zeichen</span>
                  <span>{nachricht.length} / 1500</span>
                </div>

                <label className="feedback-label" htmlFor="feedback-kontakt">
                  kontakt für eine antwort <span>optional</span>
                </label>
                <input
                  id="feedback-kontakt"
                  className="feedback-eingabe"
                  type="text"
                  value={kontakt}
                  onChange={event => setKontakt(event.target.value)}
                  maxLength={200}
                  autoComplete="off"
                  placeholder="zum beispiel dein handle oder deine e-mail"
                />

                <div className="feedback-honigtopf" aria-hidden="true">
                  <label htmlFor="feedback-website">website</label>
                  <input
                    id="feedback-website"
                    type="text"
                    value={website}
                    onChange={event => setWebsite(event.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {status && (
                  <p
                    className={`feedback-status feedback-status--${status.typ}`}
                    role="status"
                  >
                    {status.text}
                  </p>
                )}

                <button
                  className="feedback-senden"
                  type="submit"
                  disabled={sendet || nachricht.trim().length < 3}
                >
                  {sendet ? 'wird gesendet ...' : 'feedback senden'}
                </button>
              </form>
            </section>

            <aside className="feedback-seitenleiste">
              <section className="feedback-kontaktkarte">
                <span className="ueber-nummer">direkter kontakt</span>
                <h2>direkt schreiben</h2>
                <p>
                  Du kannst mich auch direkt erreichen. Dort ist deine Nachricht
                  natürlich nicht anonym und unterliegt den Regeln der jeweiligen
                  Plattform.
                </p>
                <div className="feedback-sozial">
                  <a className="feedback-sozial-kachel" href="mailto:gefuehlsschnipsel@tutanota.de">
                    <span>E-Mail</span>
                    <strong>gefuehlsschnipsel@tutanota.de</strong>
                  </a>
                  <a className="feedback-sozial-kachel" href="https://instagram.com/lca.lsnr" target="_blank" rel="noopener noreferrer">
                    <span>Instagram</span>
                    <strong>@lca.lsnr</strong>
                  </a>
                  <a className="feedback-sozial-kachel" href="https://threads.com/@lca.lsnr" target="_blank" rel="noopener noreferrer">
                    <span>Threads</span>
                    <strong>@lca.lsnr</strong>
                  </a>
                  <div className="feedback-sozial-kachel">
                    <span>Discord</span>
                    <strong>mrglubschii25</strong>
                  </div>
                </div>
              </section>

              <section className="feedback-hinweis">
                <h2>einen schnipsel melden</h2>
                <p>
                  Geht es um einen konkreten Beitrag, nutze bitte direkt darunter
                  die Funktion „melden“. So weiß ich genau, welcher Schnipsel
                  gemeint ist.
                </p>
              </section>
            </aside>
          </div>

          <footer className="feedback-abschluss">
            <p>
              Dieses Projekt wächst nicht durch möglichst viele Funktionen,
              sondern durch Rückmeldungen, die wirklich etwas verbessern.
            </p>
          </footer>
        </div>
      </main>
    </>
  )
}