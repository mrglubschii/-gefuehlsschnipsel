export default function ProjektNavigation({ aktiv = null }) {
  const basis = window.location.pathname

  return (
    <nav className="projekt-navigation" aria-label="weitere seiten">
      <a className={`projekt-link${aktiv === 'ueber' ? ' projekt-link--aktiv' : ''}`} href={`${basis}?seite=ueber`}>
        über das projekt
      </a>
      <a className={`projekt-link${aktiv === 'regeln' ? ' projekt-link--aktiv' : ''}`} href={`${basis}?seite=regeln`}>
        regeln
      </a>
      <a className={`projekt-link${aktiv === 'datenschutz' ? ' projekt-link--aktiv' : ''}`} href={`${basis}?seite=datenschutz`}>
        datenschutz
      </a>
      <a className={`projekt-link${aktiv === 'impressum' ? ' projekt-link--aktiv' : ''}`} href={`${basis}?seite=impressum`}>
        impressum
      </a>
      <a className={`projekt-link${aktiv === 'feedback' ? ' projekt-link--aktiv' : ''}`} href={`${basis}?seite=feedback`}>
        feedback
      </a>
      <a className="projekt-link projekt-link--partner" href="https://seelen.app" target="_blank" rel="noopener noreferrer">
        seelen.app ↗
      </a>
    </nav>
  )
}