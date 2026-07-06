import { useState, useEffect } from 'react'

const STORAGE_KEY = 'gefuehlsschnipsel_besucht'

export default function IntroOverlay() {
  const [zeigen, setZeigen] = useState(false)
  const [schliesst, setSchliesst] = useState(false)

  useEffect(() => {
    const besucht = localStorage.getItem(STORAGE_KEY)
    if (!besucht) setZeigen(true)
  }, [])

  function schliessen() {
    localStorage.setItem(STORAGE_KEY, 'true')
    setSchliesst(true)
    setTimeout(() => setZeigen(false), 600)
  }

  function zuSeite(seite) {
    localStorage.setItem(STORAGE_KEY, 'true')
    window.location.href = `${window.location.pathname}?seite=${seite}`
  }

  if (!zeigen) return null

  return (
    <div className={`intro${schliesst ? ' intro--aus' : ''}`} onClick={schliessen}>
      <div className="intro-inhalt" onClick={e => e.stopPropagation()}>
        <h1 className="intro-titel">gefühlsschnipsel</h1>
        <p className="intro-text">ein stiller ort im netz.</p>
        <p className="intro-text">
          hier kannst du gedanken ablegen, die nirgendwo sonst hingehören.
          kein name, kein profil, kein urteil. nur worte, die jemand vielleicht
          liest und sich darin wiedererkennt.
        </p>
        <p className="intro-text">lass etwas da. oder lies nur. beides ist willkommen.</p>
        <p className="intro-hinweis">
          wenn du wissen willst, was mit deinen daten passiert und was hier gilt,
          schau gern auf die seiten unten.
        </p>
        <button className="intro-button" onClick={schliessen}>eintreten</button>
        <p className="intro-verweise">
          mehr erfahren:{' '}
          <button className="intro-verweis" onClick={() => zuSeite('ueber')}>über das projekt</button>
          <span className="intro-trenner">·</span>
          <button className="intro-verweis" onClick={() => zuSeite('regeln')}>regeln</button>
          <span className="intro-trenner">·</span>
          <button className="intro-verweis" onClick={() => zuSeite('feedback')}>feedback</button>
        </p>
      </div>
    </div>
  )
}