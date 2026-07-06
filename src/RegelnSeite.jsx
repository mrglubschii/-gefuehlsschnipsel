import HilfeLeiste from './HilfeLeiste'
import ProjektNavigation from './ProjektNavigation'

export default function RegelnSeite() {
  const startseite = window.location.pathname

  return (
    <>
      <HilfeLeiste />
      <ProjektNavigation aktiv="regeln" />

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
            <span className="ueber-kicker">was hier gilt</span>
            <h1>die regeln</h1>
            <p>ein paar leitplanken, damit dieser ort ein sicherer bleibt.</p>
          </header>

          <section className="ueber-zettel ueber-zettel--einstieg">
            <p className="ueber-leitsatz">
              Damit ein offener Ort offen bleiben kann, braucht er ein wenig Schutz.
              Nicht viele Regeln. Nur die, die zählen.
            </p>
            <p className="ueber-text">
              Gefühlsschnipsel lebt davon, dass Menschen sich hier trauen, ehrlich
              zu sein. Diese Ehrlichkeit funktioniert nur, wenn niemand fürchten
              muss, hier verletzt zu werden. Die folgenden Punkte sollen genau das
              sicherstellen.
            </p>
          </section>

          <div className="ueber-raster">
            <section className="ueber-zettel">
              <span className="ueber-nummer">01</span>
              <h2>was hier willkommen ist</h2>
              <p className="ueber-text">
                Alles, was du gerade mit dir trägst. Trauer, Wut, Angst, Zweifel,
                Freude, Leichtigkeit oder etwas völlig Ungeordnetes. Es muss nicht
                schön formuliert sein und keinen Sinn ergeben.
              </p>
              <p className="ueber-text">
                Du darfst schwer sein. Du darfst dich wiederholen. Du darfst etwas
                hinterlassen, das nur für diesen einen Moment gilt. All das gehört
                hierher.
              </p>
            </section>

            <section className="ueber-zettel ueber-zettel--versetzt">
              <span className="ueber-nummer">02</span>
              <h2>was hier nicht geht</h2>
              <p className="ueber-text">
                Beleidigungen, Hetze und alles, was andere Menschen oder Gruppen
                herabwürdigt. Aufrufe zu Gewalt, Bedrohungen und Inhalte, die
                jemanden gezielt verletzen sollen.
              </p>
              <p className="ueber-text">
                Ebenso: Werbung und Spam, das Preisgeben persönlicher Daten anderer
                sowie alles Illegale. Dieser Ort ist zum Ablegen von Gefühlen da,
                nicht als Bühne, um sie gegen andere zu richten.
              </p>
            </section>
          </div>

          <section className="ueber-zettel ueber-zettel--breit">
            <span className="ueber-nummer">03</span>
            <h2>über dich selbst schreiben, nicht über andere</h2>
            <p className="ueber-text">
              Schreib von dir, aus deiner Sicht, über das, was du fühlst. Was hier
              nicht hingehört, sind Namen, erkennbare Beschreibungen oder Details,
              an denen sich eine echte Person wiedererkennen ließe, ob du sie
              schützen oder bloßstellen willst.
            </p>
            <p className="ueber-text">
              Das schützt nicht nur andere, sondern auch dich. Ein Gefühl braucht
              keinen Adressaten, um wahr zu sein. Es genügt, dass es deins ist.
            </p>
          </section>

          <section className="ueber-zettel ueber-zettel--person">
            <span className="ueber-nummer">04</span>
            <h2>melden und löschen</h2>
            <p className="ueber-text">
              Unter jedem Schnipsel findest du einen kleinen melden-Link. Wenn dir
              etwas begegnet, das gegen diese Regeln verstößt, darfst du ihn ohne
              Zögern nutzen. Du kannst dabei kurz sagen, was los ist, musst es aber
              nicht.
            </p>
            <p className="ueber-text">
              Gemeldete Schnipsel werden geprüft. Was diese Regeln verletzt, wird
              entfernt. Das geschieht ruhig und ohne öffentliche Diskussion, damit
              der Ort bleibt, was er sein soll: geschützt.
            </p>
            <p className="ueber-text">
              Ein Wort zum Melden selbst: Es ist zum Schutz gedacht, nicht als
              Werkzeug gegen unbequeme Gefühle. Ein schwerer Schnipsel ist kein
              Regelverstoß. Er ist genau das, wofür dieser Ort da ist.
            </p>
          </section>

          <section className="ueber-hinweis" aria-label="wichtiger hinweis">
            <h2>wenn es um mehr als worte geht</h2>
            <p>
              Diese Regeln schützen den Ort, aber sie ersetzen keine Hilfe. Wenn du
              dich oder einen anderen Menschen in Gefahr siehst, nutze bitte die
              Hilfe unten rechts oder wende dich direkt an eine Notfallstelle.
            </p>
          </section>

          <footer className="ueber-abschluss">
            <p>
              Kurz gesagt: sei ehrlich, sei du selbst, und lass diesen Ort ein
              sicherer für alle bleiben.
            </p>
            <a href={startseite}>einen schnipsel hinterlassen</a>
          </footer>
        </div>
      </main>
    </>
  )
}