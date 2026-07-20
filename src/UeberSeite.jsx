import HilfeLeiste from './HilfeLeiste'
import ProjektNavigation from './ProjektNavigation'

export default function UeberSeite() {
  const startseite = window.location.pathname

  return (
    <>
      <HilfeLeiste />
      <ProjektNavigation aktiv="ueber" />

      <div className="hintergrund">
        <div className="rauch rauch-1" />
        <div className="rauch rauch-2" />
        <div className="rauch rauch-3" />
      </div>

      <main className="ueber-seite">
        <div className="ueber-inhalt">
          <a className="ueber-zurueck" href={startseite}>
            zurück zu den schnipseln
          </a>

          <header className="ueber-kopf">
            <span className="ueber-kicker">über diesen ort</span>
            <h1>gefühlsschnipsel</h1>
            <p>ein stiller ort für das, was sonst keinen platz findet.</p>
          </header>

          <section className="ueber-zettel ueber-zettel--einstieg">
            <p className="ueber-leitsatz">
              Manchmal braucht ein Gefühl keine Lösung. Es braucht nur einen Ort,
              an dem es für einen Moment liegen darf.
            </p>
            <p className="ueber-text">
              Gefühlsschnipsel ist genau dafür entstanden. Du kannst hier einen
              Gedanken, Frust, Angst, Leichtigkeit oder etwas völlig Ungeordnetes
              hinterlassen. Ohne Konto, ohne Profil und ohne deinen Namen erklären
              zu müssen.
            </p>
          </section>

          <a
            className="partner-karte"
            href="https://seelen.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="partner-kopf">
              <span className="partner-siegel" aria-hidden="true">🤝</span>
              <span>
                <span className="partner-titel">ein befreundetes projekt</span>
                <span className="partner-marke">seelen.app</span>
              </span>
            </div>
            <p>
              Gefühlsschnipsel steht nicht ganz allein. seelen.app ist eine kleine
              Sammlung kostenloser, werbefreier Werkzeuge rund um die seelische
              Gesundheit, von Atemübungen für Momente der Überforderung über
              Impulse zur Selbstfürsorge bis zu Begleitern für schwere Tage.
            </p>
            <p>
              Wir verfolgen dieselbe Idee, jeder mit seinem eigenen Projekt, und
              unterstützen uns gegenseitig, statt nebeneinanderher zu arbeiten. Es
              geht nicht um Reichweite oder Geld, sondern darum, dass Menschen
              Orte und Mittel haben, die ihnen guttun. Zwei davon sind besser als
              einer.
            </p>
            <span className="partner-fuss">
              seelen.app besuchen
              <span className="partner-pfeil" aria-hidden="true">→</span>
            </span>
          </a>

          <div className="ueber-raster">
            <section className="ueber-zettel">
              <span className="ueber-nummer">01</span>
              <h2>das prinzip</h2>
              <p className="ueber-text">
                Du schreibst auf, was du gerade mit dir trägst. Eine Stimmung kann
                helfen, den Schnipsel einzuordnen, ist aber kein Muss. Danach wird
                er für andere sichtbar, ohne dass deine Identität daran hängt.
              </p>
              <p className="ueber-text">
                Andere Menschen können eine Kerze anzünden. Nicht als Bewertung
                und nicht als schnelle Lösung, sondern als stilles Zeichen:
                Ich habe dich gesehen.
              </p>
            </section>

            <section className="ueber-zettel ueber-zettel--versetzt">
              <span className="ueber-nummer">02</span>
              <h2>warum anonym?</h2>
              <p className="ueber-text">
                Ehrlichkeit wird manchmal erst möglich, wenn man keine Reaktion
                aus dem eigenen Umfeld fürchten muss. Hier musst du weder stark
                wirken noch deine Gefühle rechtfertigen.
              </p>
              <p className="ueber-text">
                Die Anonymität soll keine Distanz schaffen. Sie soll den Druck
                herausnehmen, damit etwas ausgesprochen werden kann, bevor es im
                eigenen Kopf immer schwerer wird.
              </p>
            </section>
          </div>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">03</span>
            <h2>was hier mit deinen daten passiert</h2>
            <p className="ueber-text">
              Es gibt keine Anmeldung, keine Profile, keine Werbung und keine
              Analyse deines Verhaltens. Ein Schnipsel wird ohne Namen
              veröffentlicht und enthält nur den Text, die freiwillig gewählte
              Stimmung und den Zeitpunkt der Veröffentlichung.
            </p>
            <p className="ueber-text">
              Zum Schutz vor Spam wird beim Absenden technisch eine IP Adresse für
              die zeitliche Begrenzung weiterer Beiträge verarbeitet. Sie wird
              nicht am Schnipsel angezeigt und nicht mit deinem Text veröffentlicht.
              Dein Browser merkt sich lokal lediglich, ob du eine Kerze angezündet
              oder einen Beitrag gemeldet hast.
            </p>
            <p className="ueber-text">
              Wenn du die Feedbackseite nutzt, werden die gewählte Kategorie, deine
              Nachricht, der Zeitpunkt und eine freiwillige Kontaktangabe gespeichert.
              Dieses Feedback wird nicht öffentlich angezeigt. Auch dort dient die
              IP Adresse nur der zeitlichen Begrenzung wiederholter Einsendungen und
              wird nicht zusammen mit deinem Feedback gespeichert.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--person">
            <span className="ueber-nummer">04</span>
            <h2>wer dahinter steckt</h2>
            <p className="ueber-text">
              Ich bin Luca. Ich arbeite in der IT, schreibe selbst viel und denke
              vermutlich öfter über Dinge nach, als mir manchmal guttut.
            </p>
            <p className="ueber-text">
              Ich kenne den Wunsch, etwas auszusprechen, ohne gleich die ganze
              Geschichte erklären zu müssen. Aus genau diesem Gedanken ist
              Gefühlsschnipsel entstanden. Nicht, weil ich glaube, jede Last lösen
              zu können, sondern weil ich einen kleinen Ort schaffen wollte, der
              zunächst nichts von einem Menschen verlangt.
            </p>
            <p className="ueber-text">
              Ich entwickle und finanziere dieses Projekt allein. Es soll kostenlos
              und für jeden zugänglich bleiben. Was hier zählt, ist nicht, wer du
              bist, sondern was du gerade mit dir trägst.
            </p>
          </section>

          <section className="ueber-hinweis" aria-label="wichtiger hinweis">
            <h2>ein ort zum hinterlassen, kein ersatz für hilfe</h2>
            <p>
              Gefühlsschnipsel ersetzt keine Therapie, Beratung oder akute Hilfe.
              Wenn du dich oder einen anderen Menschen in Gefahr siehst, nutze bitte
              die Hilfe unten rechts oder wende dich direkt an eine Notfallstelle.
            </p>
          </section>

          <footer className="ueber-abschluss">
            <p>
              Du musst hier nicht erklären, wer du bist. Für einen Moment darf
              genügen, was du fühlst.
            </p>
            <a href={startseite}>einen schnipsel hinterlassen</a>
            <a
              className="ueber-abschluss-partner"
              href="https://seelen.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              seelen.app besuchen →
            </a>
          </footer>
        </div>
      </main>
    </>
  )
}