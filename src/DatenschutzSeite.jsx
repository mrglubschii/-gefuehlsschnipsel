import HilfeLeiste from './HilfeLeiste'
import ProjektNavigation from './ProjektNavigation'

export default function DatenschutzSeite() {
  const startseite = window.location.pathname

  return (
    <>
      <HilfeLeiste />
      <ProjektNavigation aktiv="datenschutz" />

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
            <span className="ueber-kicker">transparenz</span>
            <h1>datenschutz</h1>
            <p>was mit deinen daten passiert, in klaren worten.</p>
          </header>

          <section className="ueber-zettel ueber-zettel--einstieg">
            <p className="ueber-leitsatz">
              Dieser Ort ist so gebaut, dass er so wenig wie möglich über dich
              weiß. Was trotzdem technisch anfällt, steht hier ehrlich.
            </p>
            <p className="ueber-text">
              Die folgenden Angaben erfüllen die Informationspflichten der
              Datenschutz-Grundverordnung (DSGVO). Wenn du Fragen hast oder eines
              deiner Rechte ausüben möchtest, findest du unten die Kontaktangabe.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">01</span>
            <h2>verantwortlich</h2>
            <p className="ueber-text">
              Verantwortlich für die Datenverarbeitung auf dieser Seite im Sinne
              der DSGVO ist:
            </p>
            <p className="ueber-text">
              Luca Leisner<br />
              lucaleisner+schnipsel@gmail.com
            </p>
          </section>

          <div className="ueber-raster">
            <section className="ueber-zettel">
              <span className="ueber-nummer">02</span>
              <h2>beim einfachen besuch</h2>
              <p className="ueber-text">
                Diese Seite wird bei einem externen Anbieter gehostet. Wenn du sie
                aufrufst, verarbeitet dieser Anbieter technisch notwendige
                Verbindungsdaten wie deine IP-Adresse, damit die Seite überhaupt an
                deinen Browser ausgeliefert werden kann.
              </p>
              <p className="ueber-text">
                Rechtsgrundlage ist das berechtigte Interesse an einem sicheren und
                stabilen Betrieb der Seite (Art. 6 Abs. 1 lit. f DSGVO). Ohne diese
                Verarbeitung ist ein Betrieb technisch nicht möglich.
              </p>
            </section>

            <section className="ueber-zettel ueber-zettel--versetzt">
              <span className="ueber-nummer">03</span>
              <h2>wenn du einen schnipsel schreibst</h2>
              <p className="ueber-text">
                Gespeichert werden nur dein Text, die freiwillig gewählte Stimmung
                und der Zeitpunkt. Ohne Namen, ohne Konto. Rechtsgrundlage ist dein
                freiwilliges Absenden (Art. 6 Abs. 1 lit. a und f DSGVO).
              </p>
              <p className="ueber-text">
                Zum Schutz vor Spam wird beim Absenden kurz deine IP-Adresse
                verarbeitet, um kurz aufeinanderfolgende Einträge zu begrenzen. Sie
                wird dabei nicht gespeichert, sondern sofort in einen anonymen
                Prüfwert umgewandelt, aus dem sich deine Adresse nicht zurückrechnen
                lässt. Auch ich kann sie nicht sehen.
              </p>
            </section>
          </div>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">04</span>
            <h2>kerzen, melden und feedback</h2>
            <p className="ueber-text">
              Wenn du eine Kerze anzündest oder einen Schnipsel meldest, merkt sich
              das nur dein eigener Browser lokal, damit du dasselbe nicht doppelt
              tust. Diese Information verlässt dein Gerät nicht als personenbezogenes
              Merkmal. Beim Melden und beim Senden von Feedback wird, wie beim
              Schreiben, die IP-Adresse ausschließlich als anonymer Prüfwert zur
              Spam-Begrenzung verwendet und nicht im Klartext gespeichert.
            </p>
            <p className="ueber-text">
              Wenn du die Feedback-Seite nutzt, werden die gewählte Kategorie, deine
              Nachricht, der Zeitpunkt und eine freiwillige Kontaktangabe
              gespeichert. Die Kontaktangabe brauchst du nur einzutragen, wenn du
              eine Antwort möchtest. Dieses Feedback wird nicht öffentlich angezeigt.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--person">
            <span className="ueber-nummer">05</span>
            <h2>dienstleister und speicherort</h2>
            <p className="ueber-text">
              Die Inhalte dieser Seite werden in einer Datenbank des Anbieters
              Supabase gespeichert. Der Serverstandort ist London im Vereinigten
              Königreich. Für das Vereinigte Königreich besteht ein
              Angemessenheitsbeschluss der Europäischen Kommission, das
              Datenschutzniveau gilt also als gleichwertig zur EU.
            </p>
            <p className="ueber-text">
              Das Hosting der Seite selbst erfolgt über einen Anbieter, dessen
              Mutterunternehmen in den USA sitzt. Dabei kann es zu einer Übermittlung
              von Verbindungsdaten in die USA kommen. Grundlage dafür sind die
              Standardvertragsklauseln der EU beziehungsweise ein bestehender
              Angemessenheitsrahmen.
            </p>
            <p className="ueber-text">
              Mit den eingesetzten Anbietern werden Verträge zur Auftragsverarbeitung
              nach Art. 28 DSGVO geschlossen.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">06</span>
            <h2>kein tracking, keine werbung</h2>
            <p className="ueber-text">
              Diese Seite nutzt keine Analyse-Werkzeuge, keine Werbung und keine
              Tracking-Cookies. Es werden ausschließlich technisch notwendige
              Speicherungen im lokalen Speicher deines Browsers verwendet, etwa um
              dir das Willkommensfenster nicht bei jedem Besuch erneut zu zeigen oder
              um Kerzen und Meldungen nicht doppelt zu zählen. Auch die Schriftart
              wird lokal ausgeliefert, es besteht dafür keine Verbindung zu Dritten.
              In der Datenbank dieses Projekts ist keine einzige IP-Adresse im
              Klartext gespeichert.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">07</span>
            <h2>deine rechte</h2>
            <p className="ueber-text">
              Du hast das Recht auf Auskunft über die zu dir gespeicherten Daten, auf
              Berichtigung, auf Löschung, auf Einschränkung der Verarbeitung sowie
              auf Datenübertragbarkeit. Soweit eine Verarbeitung auf berechtigtem
              Interesse beruht, kannst du ihr widersprechen.
            </p>
            <p className="ueber-text">
              Da Schnipsel bewusst ohne persönliche Kennung gespeichert werden, ist
              eine Zuordnung eines einzelnen Schnipsels zu dir in der Regel technisch
              nicht möglich. Für Anliegen wende dich bitte an die oben genannte
              Kontaktadresse.
            </p>
            <p className="ueber-text">
              Außerdem hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde
              zu beschweren, etwa bei der für deinen Wohnort zuständigen
              Landesdatenschutzbehörde.
            </p>
          </section>

          <footer className="ueber-abschluss">
            <p>
              So wenig wie möglich, so ehrlich wie nötig. Das ist der anspruch
              hinter diesem ort.
            </p>
            <a href={startseite}>zurück zu den schnipseln</a>
          </footer>
        </div>
      </main>
    </>
  )
}