import HilfeLeiste from './HilfeLeiste'
import ProjektNavigation from './ProjektNavigation'

export default function ImpressumSeite() {
  const startseite = window.location.pathname

  return (
    <>
      <HilfeLeiste />
      <ProjektNavigation aktiv="impressum" />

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
            <span className="ueber-kicker">Pflichtangaben</span>
            <h1>Impressum</h1>
            <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).</p>
          </header>

          <section className="ueber-zettel ueber-zettel--einstieg">
            <h2>Zum Projekt</h2>
            <p className="ueber-text">
              gefühlsschnipsel ist ein privates, nicht-kommerzielles Projekt. Die
              Website ist kostenlos, enthält keine Werbung und verfolgt keine
              Absicht der Gewinnerzielung.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">01</span>
            <h2>Diensteanbieter</h2>
            <p className="ueber-text">
              Luca Leisner<br />
              c/o Block Services<br />
              Stuttgarter Str. 106<br />
              70736 Fellbach<br />
              Deutschland
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">02</span>
            <h2>Kontakt</h2>
            <p className="ueber-text">
              E-Mail: <a href="mailto:gefuehlsschnipsel@tutanota.de">gefuehlsschnipsel@tutanota.de</a><br />
              Instagram: <a href="https://instagram.com/lca.lsnr" target="_blank" rel="noopener noreferrer">@lca.lsnr</a><br />
              Threads: <a href="https://threads.com/@lca.lsnr" target="_blank" rel="noopener noreferrer">@lca.lsnr</a>
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">03</span>
            <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p className="ueber-text">
              Luca Leisner<br />
              c/o Block Services<br />
              Stuttgarter Str. 106<br />
              70736 Fellbach
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">04</span>
            <h2>Haftung für Inhalte</h2>
            <p className="ueber-text">
              Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 DDG bin ich als Diensteanbieter
              jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die
              auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
            <p className="ueber-text">
              Nutzerinnen und Nutzer können auf dieser Seite anonym eigene Texte
              veröffentlichen. Für diese fremden Inhalte übernehme ich keine
              Gewähr. Verpflichtungen zur Entfernung oder Sperrung der Nutzung
              von Informationen nach den allgemeinen Gesetzen bleiben hiervon
              unberührt. Eine diesbezügliche Haftung ist erst ab dem Zeitpunkt
              der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
              Bekanntwerden entsprechender Rechtsverletzungen werden diese
              Inhalte umgehend entfernt.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">05</span>
            <h2>Haftung für Links</h2>
            <p className="ueber-text">
              Dieses Angebot enthält Links zu externen Websites Dritter, auf
              deren Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese
              fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
              verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber
              der Seiten verantwortlich. Bei Bekanntwerden von Rechtsverletzungen
              werden derartige Links umgehend entfernt.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">06</span>
            <h2>Urheberrecht</h2>
            <p className="ueber-text">
              Die durch den Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge
              Dritter sind als solche gekennzeichnet oder ergeben sich aus dem
              Zusammenhang. Die Urheberrechte an von Nutzerinnen und Nutzern
              eingestellten Beiträgen verbleiben bei diesen.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">07</span>
            <h2>Verbraucherstreitbeilegung</h2>
            <p className="ueber-text">
              Ich bin nicht bereit und nicht verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
              teilzunehmen.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">08</span>
            <h2>Hinweis zu rechtlichen und medizinischen Themen</h2>
            <p className="ueber-text">
              Die Inhalte dieser Website ersetzen keine professionelle
              psychologische, psychiatrische oder medizinische Beratung, Diagnose
              oder Behandlung.
            </p>
            <p className="ueber-text">
              In einer akuten Krise oder einem Notfall sind die lokale
              Notrufnummer oder entsprechende Krisen- und Notdienste zuständig.
              Entsprechende Hilfsangebote sind auch über die Hilfeleiste auf
              dieser Website erreichbar.
            </p>
          </section>

          <footer className="ueber-abschluss">
            <a href={startseite}>zurück zu den schnipseln</a>
          </footer>
        </div>
      </main>
    </>
  )
}